# Mantenimiento

Esta lista promete algo incómodo en su README: **si deja de mantenerse, se retira.** Este archivo dice qué significa eso en concreto, para que se pueda comprobar en vez de creer.

## Por qué hace falta escribirlo

Una regla cosmética **no avisa cuando se muere**. El sitio cambia el nombre de su contenedor, la regla deja de coincidir con nada, y el usuario sigue viendo el anuncio creyendo que está protegido.

No es hipotético. EasyList —un proyecto con equipo, proceso y quince años de rodaje— tiene una regla para `elsiglodetorreon.com.mx` que hoy **coincide con cero elementos**. Se murió cuando el sitio se rehizo, y nadie lo había notado. Una lista mantenida por una persona no va a ser más afortunada; solo puede ser más honesta sobre ello.

## El compromiso

No está expresado en horas al mes, porque nadie puede estimar eso de verdad. Está expresado en **una acción concreta con una periodicidad concreta**:

> **Una revisión al mes.** Se comprueba que cada regla siga coincidiendo con algo en su sitio. Está automatizado: es un comando y tarda menos de un minuto.
>
> **Una revisión con ojos cada tres meses.** Abrir los sitios y confirmar que las reglas siguen ocultando publicidad y no contenido. Esto no se puede automatizar.
>
> **Si se dejan de hacer, la respuesta es graduada** (acordado el 10-ago-2026, contando desde la última revisión anotada abajo):
>
> - **A los 60 días:** aviso de abandono al inicio de este repositorio y en la ficha de la Chrome Web Store — *"sin mantenimiento desde [fecha]"*.
> - **A los 90 días:** se despublica la lista y se retira la extensión.

**Por qué el aviso va antes que el retiro.** Lo que este compromiso protege es que **nadie se crea protegido cuando no lo está**. Decirlo a los 60 días cumple eso de inmediato y es reversible en un minuto; retirar a los 60 castigaría una ausencia temporal —una enfermedad, un cambio de trabajo— con un daño total e irreversible para quien ya la tenía instalada. El detalle y las razones, en `documentos/acuerdo-mantenimiento-2026-08-10.md`, que es el documento que manda si alguna vez discrepan.

## Qué comprueba la revisión automática, y qué no

**Sí detecta:** que una regla haya quedado muerta porque el sitio cambió el nombre de su contenedor. Es la forma de podrirse más común y la más silenciosa.

**No detecta —y por eso hace falta la revisión trimestral con ojos:**

- Que el sitio **reutilice la clase para contenido editorial**. Si eso pasa, la regla empieza a ocultar notas y la comprobación automática lo sigue reportando como correcto. Es el daño más grave que esta lista puede causar.
- Contenedores que inyecta JavaScript, que no aparecen en el HTML servido.

*(Aquí decía que la regla más delicada era `eldiariodechihuahua.mx##.banner`, por ser `.banner` un nombre genérico. Se retiró el 3-ago-2026 al aceptarse aguas arriba — y **el riesgo no desapareció, cambió de dueño**: ahora `.banner` sobre ese dominio lo mantiene EasyList Spanish. Si alguna vez ese sitio reutiliza la clase para contenido editorial, se reporta allá.)*

## Qué se revisa cuando la lista está vacía

Desde el 3-ago-2026 la lista tiene **0 reglas activas**: las 6 se aceptaron aguas arriba. Una lista vacía no puede pudrirse por reglas muertas, así que la revisión mensual cambia de objeto — **no se suspende**:

1. **¿Siguen cubiertos los 9 sitios aguas arriba?** Si EasyList Spanish borra o rompe alguna de las reglas que aportamos, el hueco vuelve y esta lista vuelve a tener trabajo. Es lo que sustituye a "¿siguen vivas mis reglas?".
2. **¿Apareció un hueco nuevo?** El corpus de 17 sitios sigue ahí para volver a medirlo.
3. **La revisión trimestral con ojos sigue igual**, aplicada a los 9 sitios: confirmar que las reglas de aguas arriba ocultan publicidad y no contenido.

**El compromiso sigue vigente y se mide igual:** aviso a los 60 días sin revisión, retiro a los 90 (ver arriba). Estar vacía no es excusa para dejar de mirar — es cuando más fácil sería olvidarla.

## YouTube: lo único que caduca en días (desde la extensión 1.1.0, 7-oct-2026)

La extensión quita los anuncios de video de YouTube con los *scriptlets* de uBlock Origin, compilados dentro del paquete. YouTube cambia su reproductor para esquivarlos, y uBlock publica los arreglos en sus listas en cuestión de horas. **Aquí cada arreglo tiene que salir en una versión nueva, y cada versión pasa unos 4 días por la revisión de la tienda.** Por eso YouTube tiene su propia regla:

1. **En cada revisión mensual**, y antes de empaquetar cualquier versión: `node herramientas/extension/medir-youtube.mjs`. Doce videos; el criterio de aprobado está fijado en el propio script: **cero con anuncio y los doce reproduciéndose**.
2. **Si falla:** recompilar (`construir.mjs` baja las reglas nuevas de uBlock), volver a medir y, si pasa, publicar versión.
3. **Si no hay arreglo en una semana**, se quita la frase de YouTube de la ficha de la tienda hasta que lo haya. Prometer algo que ya no funciona es exactamente lo que este documento existe para evitar.

Esto **no** cambia los plazos de arriba: el aviso de los 60 días y el retiro de los 90 cuentan igual. Lo que cambia es que YouTube puede romperse entre revisiones, y eso se dice en vez de esconderlo.

## La fecha única: 10 de agosto

Es el único día del año con obligaciones fijas: se revisa el acuerdo de mantenimiento, se confirma que el dominio `filtrosmx.com` se renovó, y que la tarjeta asociada en Cloudflare sigue vigente. Con la renovación automática activada, lo que puede matar el dominio ya no es el olvido sino una tarjeta caducada.

## Registro de revisiones

| Fecha | Resultado | Quién |
|---|---|---|
| 2026-07-31 | 6 de 6 reglas vivas. Sin cambios | Revisión inicial |
| 2026-08-03 | **Las 5 incidencias aguas arriba se aceptaron. Las 6 reglas se retiran; la lista queda en 0.** Verificado contra la lista publicada (`202608031801`) y contra el DOM de `periodicocorreo.com.mx` y `eldiariodechihuahua.mx`: ninguna de las 6 aporta ya nada medible | Revisión por evento (cierre de #357–#361) |
| 2026-08-10 | **Los 5 sitios de julio siguen cubiertos.** Cerraron #362 y #363, las dos con arreglos distintos a lo propuesto: `tribuna.com.mx` **cubierto** (verificado en 3 plantillas), `quadratin.com.mx` **cubierto a medias** — sobreviven `.banner--faro` y `#custom_html-2` con anuncio servido, 256,000 px², pendiente de segunda observación. Enviada #364 (`elmanana.com`). Verificado contra la lista publicada `202608101702` | Revisión por evento (cierre de #362–#363) |
| 2026-08-21 | **Los 5 sitios siguen cubiertos**, verificado contra la lista publicada `202608211543`. **#364 y #365 siguen ABIERTAS sin respuesta del mantenedor** —comprobado también contra la lista, donde no aparece ni `elmanana.com` ni `imagendelgolfo`— y el **residuo de #363 sigue sin atender** (las reglas por medidas de agosto siguen siendo las únicas de `quadratin`). Contraste anotado: los 5 de julio cerraron en 3 días; #364 lleva 11 abierta. Un lote no es tendencia, y esto tampoco lo es | Revisión mensual, automatizada |
| 2026-08-24 | **#364 y #365 ACEPTADAS y VERIFICADAS**, lista publicada `202608241622` (commits `a6bfa0b` y `fa4fc86`). Comprobadas contra la lista **y contra el DOM** con bloqueo real y Reforzado: `elmanana.com` **0/24 contenedores visibles** (había 23 y 1,095,977 px²) e `imagendelgolfo.mx` **0 visibles en portada y en dos notas** (había 1,746,600 px² en portada). El mantenedor amplió las dos reglas por su cuenta: `class*=` en vez de `class^=`, y `.bannersaas` a tres dominios. **Del residuo de #363 tomó `.banner--faro`** (ahora 0×0) y dejó `#custom_html-2`, que encogió a 350×96 sin anuncio servido: **se decide no insistir**, queda por debajo del estándar propio. **Y esta revisión pasó a vigilar 9 sitios en vez de 5** — los 4 de #362–#365 no los miraba nadie. **La misma tarde se envió [#366](https://github.com/easylist/easylistspanish/issues/366)** (`diariodemorelos.com`, `.c-banner`, 818,793 px² repetidos al píxel el 21 y el 24-ago), así que el proyecto vuelve a tener un reporte abierto | Revisión por evento (cierre de #364–#365) |
| 2026-08-26 | **#366 ACEPTADA y VERIFICADA en dos días**, lista publicada `202608261503` (commit `8f1e5fc`), sin un solo comentario en la incidencia. Comprobada contra la lista **y contra el DOM** con bloqueo real y Reforzado: `diariodemorelos.com` da **0/7 contenedores visibles en portada y 0/8 en cada una de las dos notas**, donde había 818,793 y 864,391 px². El contador de ocultos lo confirma por la otra punta: **de 7 a 14 en portada y de 8 a 16 en las notas**, exactamente el número de `.c-banner` de cada página. El mantenedor volvió a ampliarla por su cuenta, a **multi-dominio de 9 dominios**. **La trampa aguantó:** `.c-publications` —las portadas del propio periódico— sigue visible, que era el riesgo real del reporte. **Esta revisión pasa a vigilar 10 sitios**, añadido el mismo día de la aceptación. Con #366 dentro, **el proyecto se queda otra vez sin reportes abiertos**: 10 enviados, 10 resueltos | Revisión por evento (cierre de #366) |

| 2026-08-31 | **Revisión mensual de agosto: 10 de 10 aportaciones siguen cubiertas**, verificado contra las listas descargadas ese día (EasyList Spanish `202608311832`). Ninguna de las 10 reglas ha desaparecido ni se ha roto. **Recordatorio del límite que el propio script declara:** comprueba que la regla siga en la lista, no que siga funcionando — eso lo dice la revisión trimestral abriendo los sitios. **Ese mismo día se enviaron DOS reportes nuevos:** [#368](https://github.com/easylist/easylistspanish/issues/368) (`codigoqro.mx`, tres reglas, 1,045,814 px²) y [#369](https://github.com/easylist/easylistspanish/issues/369) (`posta.com.mx`, prefijo `publicidad_`, 548,388 px²), las dos tras segunda carga con **las once filas idénticas al píxel** a seis días. Cuerpos verificados íntegros contra la API. **El proyecto vuelve a tener reportes abiertos: 12 enviados, 10 resueltos, 2 abiertos** | Revisión mensual + envío de #368 y #369 |
| 2026-09-01 | **#368 y #369 ACEPTADAS en un día, y las dos A MEDIAS** (commits `ed20593` y `4ac090f`, lista `202609011522`). Verificado contra la lista publicada **y contra el DOM**: de #368 entraron 2 de 3 reglas y falta `##.soft-news-banner` (**225,000 px² siguen visibles** en portada); de #369 entró `##.publicidad_posta` en vez del prefijo y faltan `.publicidad_ads` y `.publicidad_ads_box1` (**76,266 px²**). Las notas de los dos sitios quedan en **0 px²**. **El revisor pasa de 10 a 12 aportaciones vigiladas**, añadidas el mismo día de la aceptación; corrido contra `202609011532`: **12 de 12 ok**. **Los dos seguimientos se enviaron ese mismo día** y se verificaron contra la API: byte a byte idénticos, y las dos incidencias siguen cerradas | Verificación de aceptación + ampliación del revisor |
| 2026-09-21 | **Revisión mensual de septiembre: 12 de 12 aportaciones siguen cubiertas**, verificado contra EasyList Spanish `202609211542`. Incluye los desenlaces de septiembre: las 3 reglas de `posta.com.mx` (#369, cerrada del todo el 2-sep) y las 4 de `codigoqro.mx` (#368, cerrada del todo el 8-sep con `##.soft-news-banner`). **Recordatorio del límite:** comprueba que la regla siga en la lista, no que siga funcionando. **La revisión trimestral con ojos no se ha hecho nunca**: la primera vence hacia el 31-oct, tres meses después de la revisión inicial | Revisión mensual, automatizada |
| 2026-09-28 | **PRIMERA REVISIÓN TRIMESTRAL CON OJOS, la que la mensual no puede hacer: 12 de 12 sitios siguen cubiertos, 0 reglas se llevan contenido, y aparece 1 REGLA MUERTA.** Contra EasyList Spanish `202609282152`, con bloqueo real y en Reforzado, **17 reglas comprobadas una a una** sobre los 12 sitios aportados: cada selector se mide en el DOM (¿sigue casando?), se comprueba que quede oculto (0 px² visibles) y se le pasa la **prueba de pérdida** (¿se lleva titulares, enlaces, imágenes o campos?). **Las 17 salen LIMPIAS en pérdida y todas las vivas ocultan lo suyo**: `.lapub` 15/15 ocultos, `.banner-medio` 17/17, `.ad-zone` 12/12, `.banner` 8/8 en Chihuahua y 16/16 en Correo, `.ads` 5/5, `.banner--faro` 1/1, `div[class*="template-publicidad-"]` 19/19, `.bannersaas` 31/31, `.c-banner` 7/7, las 4 de `codigoqro.mx` (7+10+1+3) y las 3 de `posta.com.mx` (3+3+1). **EL HALLAZGO: `periodicocorreo.com.mx###floor-ad` CASA 0 ELEMENTOS** — medido en las **tres plantillas** (portada, nota y sección) **y también SIN extensión**, así que no es que el bloqueo lo esconda: no existe en el DOM. Es el caso `elsiglodetorreon` de julio, ahora en una regla que salió de un reporte nuestro (#360). **No se pide su retirada y no hay hueco que recuperar:** es inocua, y el sitio lo cubre hoy `.banner` —7 en nota, 6 en sección, todas ocultas— con 0 huecos reportables. Mismo criterio que con `###stickyunit`: se persigue superficie que falta, no reglas que sobran. **La trampa de `diariodemorelos.com` sigue en pie, que era el riesgo real:** `.c-publications` continúa **fuera de la regla y visible (459,172 px²)**, y la prueba de pérdida confirma lo que costaría ocultarla — 8 enlaces, 8 imágenes y 161 caracteres del propio periódico. Nadie «mejoró» la regla llevándose portadas por delante. **Y las tres PROHIBICIONES PERMANENTES se respetan**, comprobado contra la lista publicada: ni `quadratin.com.mx`, ni `tabascohoy.com`, ni `lineadecontraste.com` aparecen en ninguna regla `##.banner` (lo de tabascohoy son 3 reglas de red sobre imágenes propias y 1 cosmética por medidas; `lineadecontraste` no se menciona ni una vez) | Revisión trimestral con ojos, la primera |
| 2026-10-23 | **Revisión mensual de octubre: 12 de 12 aportaciones siguen cubiertas** contra la lista publicada de ese día. **Primera revisión que incluye YouTube** (extensión 1.1.0): medido sobre el **CRX publicado**, descargado del endpoint de actualización de Chrome, que ofrece la 1.1.0 — **0 de 12 videos con anuncio y 12 de 12 reproduciéndose**, a 16 días de compilados los scriptlets. YouTube no ha roto las reglas | Revisión mensual, automatizada + YouTube |
| 2026-11-09 | **Revisión mensual de noviembre: 12 de 12 aportaciones siguen cubiertas** contra EasyList Spanish `202611091812`, y `mexico.txt` pasa el validador. **YouTube sigue funcionando**, medido sobre el **CRX publicado de la 1.2.0** (descargado del endpoint de actualización, 2,727,355 bytes, el mismo que se comprobó el 26-oct): **0 de 12 videos con anuncio y 12 de 12 reproduciéndose**, a 17 días de compilados los scriptlets. **Con contraprueba el mismo día**: sin extensión, 2 de 12 con anuncio y 10 de 12 búsquedas con anuncios — YouTube sí estaba sirviendo publicidad, así que el cero mide la extensión y no un día sin anuncios | Revisión mensual, automatizada + YouTube |
| 2026-12-15 | **Revisión mensual de diciembre: 12 de 12 aportaciones siguen cubiertas** contra EasyList Spanish `202612152132`, y `mexico.txt` pasa el validador. **YouTube sigue funcionando**, medido sobre el **CRX publicado de la 1.2.3** (descargado del endpoint de actualización, 2,695,713 bytes, el mismo del 2-dic): **0 de 12 videos con anuncio y 12 de 12 reproduciéndose**, a 15 días de compilados los scriptlets. **Con contraprueba el mismo día**: sin extensión, 2 de 12 con anuncio y 10 de 12 búsquedas con anuncios | Revisión mensual, automatizada + YouTube |
Cuando una revisión encuentre algo, se anota aquí — incluso si no se arregla en el momento. **Un registro con huecos es información:** dice que la lista lleva tiempo sin mirarse, y eso es exactamente lo que un usuario merece poder ver antes de confiar en ella.
