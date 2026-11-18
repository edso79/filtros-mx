#!/usr/bin/env node
// Prueba de punta a punta de "¿Algo se ve mal?" (1.2.1), SIN manos humanas.
//
// El boton dejo de abrir solo el correo: ahora ofrece bajar un escalon el modo
// de ESE sitio (Completo -> Basico -> Apagado) y recargar. Existe porque las
// estadisticas del 4 al 10-nov-2026 dan un 25% de usuarios diarios con la
// extension inhabilitada entera, y la salida por sitio habia que conocerla.
//
// Que verifica, con el popup abierto como pestana y los clics de verdad:
//   1. En Completo: aparece el panel, el boton guarda el sitio en Basico.
//   2. En Basico:   el boton guarda el sitio en Apagado.
//   3. En Apagado:  no hay boton de bajar, solo el correo.
//   4. Los demas sitios NO cambian de modo (es el punto: no apagar todo).
//
// Uso:  node herramientas/extension/probar-arreglo.mjs [carpeta-extension] [--captura <png>]
//       (sin carpeta, prueba extension/ tal como esta en el repositorio)

import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import { spawn } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const argv = process.argv.slice(2);
const captura = argv.includes('--captura') ? path.resolve(argv[argv.indexOf('--captura') + 1]) : null;
const EXT = path.resolve(argv.find((a, i) => !a.startsWith('--') && argv[i - 1] !== '--captura') || path.join(HERE, '..', '..', 'extension'));
const PAGINA = path.join(HERE, 'pagina-prueba', 'index.html');
const PUERTO_WEB = 8126;
const PUERTO_CDP = 9391;
const dormir = (ms) => new Promise((r) => setTimeout(r, ms));

function buscarChrome() {
  if (process.env.CHROME_PRUEBAS && fs.existsSync(process.env.CHROME_PRUEBAS)) return process.env.CHROME_PRUEBAS;
  const base = path.join(os.homedir(), '.cache', 'puppeteer', 'chrome');
  for (const v of fs.existsSync(base) ? fs.readdirSync(base).sort().reverse() : []) {
    for (const c of ['chrome-win64', 'chrome-linux64', 'chrome-mac-x64']) {
      const exe = path.join(base, v, c, process.platform === 'win32' ? 'chrome.exe' : 'chrome');
      if (fs.existsSync(exe)) return exe;
    }
  }
  return null;
}
const CHROME = buscarChrome();
if (!CHROME) { console.error('No encuentro Chrome for Testing: npx @puppeteer/browsers install chrome@stable'); process.exit(2); }

const servidor = http.createServer((req, res) => {
  res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
  res.end(fs.readFileSync(PAGINA));
}).listen(PUERTO_WEB);

const perfil = fs.mkdtempSync(path.join(os.tmpdir(), 'filtros-mx-arreglo-'));
const chrome = spawn(CHROME, [
  `--load-extension=${EXT}`, `--user-data-dir=${perfil}`, `--remote-debugging-port=${PUERTO_CDP}`,
  '--no-first-run', '--no-default-browser-check', '--disable-sync', '--lang=es-MX', '--window-size=1280,900',
  `http://localhost:${PUERTO_WEB}/`,
], { stdio: 'ignore' });

async function json(ruta, metodo = 'GET') {
  return (await fetch(`http://localhost:${PUERTO_CDP}${ruta}`, { method: metodo })).json();
}
function conectar(wsUrl) {
  return new Promise((ok, mal) => {
    const ws = new WebSocket(wsUrl); let n = 1; const p = new Map();
    ws.onopen = () => ok({
      llamar(m, a = {}) { return new Promise((r, j) => { const id = n++; p.set(id, { r, j }); ws.send(JSON.stringify({ id, method: m, params: a })); }); },
      cerrar() { try { ws.close(); } catch {} },
    });
    ws.onerror = () => mal(new Error('ws'));
    ws.onmessage = (e) => { const d = JSON.parse(e.data); if (d.id && p.has(d.id)) { const { r, j } = p.get(d.id); p.delete(d.id); d.error ? j(new Error(d.error.message)) : r(d.result); } };
  });
}
async function evaluar(c, expresion) {
  const r = await c.llamar('Runtime.evaluate', { expression: expresion, awaitPromise: true, returnByValue: true });
  if (r.exceptionDetails) throw new Error(r.exceptionDetails.exception?.description || r.exceptionDetails.text);
  return r.result.value;
}

let salida = 0;
const fallos = [];
const exigir = (cond, que) => { console.log((cond ? '  ok  ' : '  FALLO  ') + que); if (!cond) fallos.push(que); };

try {
  for (let i = 0; i < 60; i++) { try { await json('/json/version'); break; } catch { await dormir(500); } }
  await dormir(3000);
  const sw = (await json('/json/list')).find((t) => t.url.includes('/src/fondo.js'));
  if (!sw) throw new Error('no aparece el service worker de la extension');
  const idExt = new URL(sw.url).host;

  // Una pagina de la extension que se queda abierta: desde ella se lee lo guardado.
  const pc = await json('/json/new?url=about:blank', 'PUT');
  const cCtl = await conectar(pc.webSocketDebuggerUrl);
  await cCtl.llamar('Page.enable');
  await cCtl.llamar('Page.navigate', { url: `chrome-extension://${idExt}/opciones/opciones.html` });
  let version = null;
  for (let i = 0; i < 20 && !version; i++) { await dormir(400); version = await evaluar(cCtl, 'chrome?.runtime?.getManifest?.().version ?? null').catch(() => null); }
  console.log(`Filtros MX v${version}`);
  const tabId = await evaluar(cCtl, `chrome.tabs.query({}).then(ts => (ts.find(t => (t.url || '').startsWith('http://localhost:${PUERTO_WEB}')) || {}).id ?? null)`);
  if (tabId == null) throw new Error('no encuentro la pestana de la pagina de prueba');
  // Otro sitio con modo propio: tiene que salir intacto de toda la prueba.
  await evaluar(cCtl, `chrome.runtime.sendMessage({ tipo: 'fijarModo', host: 'otro-sitio.example', modo: 'basico' })`);

  const sitios = () => evaluar(cCtl, `chrome.runtime.sendMessage({ tipo: 'listaSitios' })`);

  // Abre el popup como pestana, le dice sobre que sitio actua (igual que
  // capturar-tienda.mjs) y pulsa "¿Algo se ve mal?".
  async function abrirPanel(modo) {
    const p = await json('/json/new?url=about:blank', 'PUT');
    const c = await conectar(p.webSocketDebuggerUrl);
    await c.llamar('Page.enable');
    await c.llamar('Page.navigate', { url: `chrome-extension://${idExt}/popup/popup.html` });
    await dormir(1500);
    await evaluar(c, `estado = { host: 'localhost', modo: ${JSON.stringify(modo)}, tabId: ${tabId}, excluido: false, ajustes: {}, contador: {} }; pintarEstado(); document.getElementById('problema').click(); true`);
    await dormir(300);
    const visto = await evaluar(c, `({
      panel: !document.getElementById('arreglo').hidden,
      boton: !document.getElementById('arregloBoton').hidden,
      texto: document.getElementById('arregloTexto').textContent,
      rotulo: document.getElementById('arregloBoton').textContent,
      correo: document.getElementById('arregloCorreo').textContent,
    })`);
    return { c, p, visto };
  }
  async function pulsar(c) {
    await evaluar(c, `document.getElementById('arregloBoton').click(); true`).catch(() => {});
    await dormir(1800); // guarda, recarga la pagina y cierra el popup
  }

  console.log('\n1. Sitio en Completo');
  let a = await abrirPanel('completo');
  console.log('     «' + a.visto.texto + '» [' + a.visto.rotulo + '] · ' + a.visto.correo);
  exigir(a.visto.panel && a.visto.boton, 'aparece el panel con el boton de bajar a Basico');
  exigir(!/^arreglo/.test(a.visto.texto) && !/^arreglo/.test(a.visto.rotulo) && !/^arreglo/.test(a.visto.correo), 'los textos estan traducidos (no sale el nombre de la clave)');
  if (captura) {
    await a.c.llamar('Emulation.setDeviceMetricsOverride', { width: 340, height: 620, deviceScaleFactor: 2, mobile: false });
    await a.c.llamar('Page.bringToFront');
    await dormir(400);
    const { data } = await a.c.llamar('Page.captureScreenshot', { format: 'png' });
    fs.writeFileSync(captura, Buffer.from(data, 'base64'));
    console.log('     captura: ' + captura);
  }
  await pulsar(a.c);
  let s = await sitios();
  exigir(s.basicos.includes('localhost'), 'localhost quedo en Basico');
  exigir(!s.apagados.includes('localhost'), 'y NO en Apagado');

  console.log('\n2. Sitio en Basico');
  a = await abrirPanel('basico');
  console.log('     «' + a.visto.texto + '» [' + a.visto.rotulo + ']');
  exigir(a.visto.panel && a.visto.boton, 'aparece el panel con el boton de apagar aqui');
  await pulsar(a.c);
  s = await sitios();
  exigir(s.apagados.includes('localhost') && !s.basicos.includes('localhost'), 'localhost quedo en Apagado y ya no en Basico');

  console.log('\n3. Sitio en Apagado');
  a = await abrirPanel('apagado');
  console.log('     «' + a.visto.texto + '»');
  exigir(a.visto.panel && !a.visto.boton, 'panel sin boton de bajar: solo queda el correo');
  await json(`/json/close/${a.p.id}`).catch(() => {});

  console.log('\n4. Los demas sitios');
  s = await sitios();
  exigir(s.basicos.includes('otro-sitio.example') && s.apagados.length === 1, 'otro-sitio.example sigue en Basico y solo hay un sitio apagado');

  console.log('\n=== VEREDICTO ===');
  if (fallos.length) { console.log('HAY DEFECTO:\n  - ' + fallos.join('\n  - ')); salida = 1; }
  else console.log('«¿Algo se ve mal?» baja el modo de ESE sitio, escalon por escalon, y no toca los demas.');
  cCtl.cerrar();
} catch (e) {
  console.error('ARNES FALLO:', e.message);
  salida = 1;
} finally {
  try { chrome.kill(); } catch {}
  servidor.close();
  await dormir(600);
  try { fs.rmSync(perfil, { recursive: true, force: true }); } catch {}
}
process.exit(salida);
