# Guía de desvinculación (desvinculacion.appsfas.com)

PWA estática en GitHub Pages: se publica sola al subir a `main` (1-2 minutos).
No es oficial: basada en la Guía de desvinculación del Ministerio de Defensa (V.10.6, 15/07/2026).

## Instrucciones del propietario
- Responde siempre en castellano, con explicaciones sencillas.
- No publiques (push a `main`) sin su confirmación expresa. Antes di repositorio y rama.
- No decidas por tu cuenta: si hay que elegir, pregúntale.
- Cuando pida un análisis profundo, hazlo completo a la primera y entrega todo de una vez.
- No borres ni cambies `CNAME`.

## Archivos
- `index.html`: toda la app. `anexos.json`: los PDF oficiales de los anexos (base64), se carga al generar un anexo.
- `pdf-lib.min.js` (se carga solo al pulsar un botón de PDF, con `cargarPdfLib()`; no lo vuelvas a poner en el `<head>`, pesa 513 KB), `sw.js` (lista `ARCHIVOS` incluye `anexos.json`), `manifest.json`, iconos.

## Estructura (desde la v35, 04/12/2026)
Barra inferior de 6 pestañas: Inicio · Mis pasos (`#camino`) · Dinero · Papeles · Siendo RED (`#red`) · Ayuda.
- Inicio (v83): «Pregúntame» (`#gq`), «Mi compromiso» (`#micomp`: motivo de fin, fecha y festivos; solo se rellena aquí), 4 botones de tema, siguiente paso y avisos, «Lo que no puedes olvidar» (`#must`), «¿Cómo se usa?» (`#howto`) y el botón del índice.
- Dinero abre con «¿Qué me corresponde?» (`#quecorresponde`, textos en `QC` dentro del JS, según el motivo de fin). Perfil: botones «+ Añadir» y «Opciones». Ayuda incluye también «Copia de seguridad» (`#copia`), «Compartir y más apps» (`#compartir`) y «Novedades anteriores» (`#novedades`) (v84).
- Mis pasos: resumen del compromiso + subpestañas «Lista de pasos» (`#pasos`) y «Fechas límite» (`#fechas`: plazos + calendario).
- Dinero: apartados plegables `details.tsec` (#prima, #asignacion, #ayudas con #ay-*, #pensiones).
- Papeles: #anexos (#a-I…#a-VI), #sepe, #certificados. Siendo RED: #acreditacion, #empleo-publico, #activacion, #condicion, #plazas, #formacion, #proteccion.
- Ayuda: #buzon, #asesora, #glosario, #contactos; enlaces a #guia (texto de la guía) y #aviso (aviso y fuentes, #etiquetas).
- El router abre cualquier `#id` de la página en su pestaña (enlaces antiguos #prima, #ayudas, #anexos… siguen valiendo; #importante → #must).

## Glosario emergente (v85)
Script `/* glosario emergente */` al final de `index.html`: lee las siglas del glosario (`#glosario-card`, solo términos en mayúsculas, sin `C2` ni `AGE`), subraya con puntos la primera vez que sale cada una en cada tarjeta (`abbr.sg`) y al tocarla abre el globo `#sgpop`. Un `MutationObserver` vuelve a marcar lo que la app redibuja. No toca enlaces, botones, títulos, el texto de la guía (`#guia`), el glosario ni `#gsearch`. Para que una sigla nueva salga, añádela al glosario con `<div id="gl-xxx"><dt>SIGLA</dt><dd>…</dd></div>`.

## Datos en el JS de index.html
- `CHK`: los 30 pasos (f = motivos a los que aplica). `PLAZOS`, `MUST`, `SC` (resúmenes de las tarjetas de Papeles/Siendo RED), `INTENTS` (situaciones de «Pregúntame»; la del familiar ingresado se quitó a petición del propietario: no volver a ponerla). Glosario en HTML (`.glos`).
- Etiquetas de origen: Guía · Del plan, no de la guía · Documento aportado · Blog no oficial · Consulta (SEPE/SS/BOE) · Cálculo de la app · Guía de ayuda del ET 2026 (solo en «¿Quién me asesora?» y algunas respuestas).
- Cifras de 2026 (IPREM 600, 75 % SMI 915,75, topes del paro, IMV 733,60, sueldo C2 749,58 en 2026 y 783,31 en 2027 (la calculadora elige por la fecha de fin, `SUELDOS_C2`), asignación RED 758,93 brutos/mes, dato del propietario dic. 2026): hay una tarea programada el 18/01/2027 para revisarlas. Desde el 1 de enero de un año posterior a `CIFRAS_ANIO` (script al final de `index.html`, v98), las tarjetas `#asignacion`, `#hacienda` y `#ay-*` con importes, y las respuestas de «Pregúntame» con importes, muestran solas el aviso «Cifras de 2026, pendientes de actualizar» (`.cifras-viejas`). Al actualizar las cifras, sube `CIFRAS_ANIO` y el aviso desaparece.

## Buzón «Pregúntanos»
Formulario de Google común a las apps (cuenta de Gmail aparte del propietario). Envío por fetch no-cors a
`https://docs.google.com/forms/d/e/1FAIpQLSc4XzfWEud9PoLEq25ov28etiHOUCStXFGeSAMMOui0YPuqNQ/formResponse`
con `entry.372053091` = app («Guía de desvinculación»), `entry.2126165734` = pregunta, `entry.192458388` = correo opcional.

## Cola del buzón (v59)
Si no hay conexión o falla el envío, la pregunta se guarda en `localStorage` (`bzajCola`, máximo 20) y se envía sola al volver la conexión (evento `online`, al abrir la app y al volver a ella). Funciones `bzEncolar`, `bzVaciar`, `bzEnviar`.

## Buscador «Pregúntame» (v60)
El buscador general (`gsearch`, índice `GIDX`) puntúa con MiniSearch (`lib/minisearch.min.js`, v7.2.0, MIT, servido desde la propia web y en la caché de `sw.js`). Índice `MSI` creado en `buildIdx()`; cada grupo de sinónimos (`SYN`/`expand`) cuenta una sola vez, con el mejor sinónimo, y la palabra escrita por la persona pesa x3. Al buscar se quitan las terminaciones de verbos (`msQ`). Las respuestas de `INTENTS`, el glosario y los avisos no cambian. Si la librería no carga, se usa la puntuación antigua (`score`). Batería de 79 frases: de 68 a 70 aciertos en primer lugar, de 72 a 73 entre las tres primeras.

## Fuente propia (v61)
La letra Inter (variable, 100-900, subconjunto latino) se sirve desde `fonts/inter-latin-wght-normal.woff2` con `@font-face` al principio del CSS; licencia OFL en `fonts/LICENSE-Inter.txt`. Ya no se pide nada a Google Fonts y la Content-Security-Policy no admite `fonts.googleapis.com` ni `fonts.gstatic.com`: no los vuelvas a añadir. El archivo está en `ARCHIVOS` de `sw.js`.

## En cada versión nueva
1. Subir `APP_VERSION` en index.html y `VERSION` en `sw.js`.
2. Cambiar `NOV.id` y `NOV.items` en el script `/* novedades */` (lenguaje sencillo). Poner la novedad nueva la primera de `NOV.items`. La ventana solo enseña las `NOV.mostrar` primeras (3); todas salen en Ayuda > «Novedades anteriores» (`#novedades`).
3. Probar y pedir confirmación antes de publicar.

## Pruebas
`python3 -m http.server` y Playwright a 320 y 360 px, con y sin «A+ Letra grande»: sin errores de consola, enlaces internos válidos,
nada se sale de la pantalla, botones de 44 px o más, texto oscuro (#1b1330) sobre naranja, anexo y PDF del esquema se descargan,
funciona sin conexión, y una batería de frases en «Pregúntame».

## Contador GoatCounter (v70)
`kasas1978.goatcounter.com`: visitas `/desvinculacion` y evento `instalacion-desvinculacion` (una vez, `localStorage` `gcInstalada`). No cuenta los dispositivos con `noContar`.

## Contadores visibles (v71)
Al pie de la app, el elemento `#vis` muestra «👁 N visitas · 📲 M instalaciones» leyendo `kasas1978.goatcounter.com/counter/<ruta>.json` (visitas = la ruta de la app; instalaciones = el evento `instalacion-<app>`). Necesita activar en GoatCounter > Settings «Allow adding visitor counts on your website». Los últimos números se guardan en `localStorage` (`gcVisitas`, `gcInst`) y no se muestra nada si falla. Leer el contador no suma visitas, así que la exclusión `noContar` no cambia. La Content-Security-Policy necesita `connect-src` con `https://kasas1978.goatcounter.com`: no la quites.

## Guía de ayuda del ET 2026 (v75)
Se añadieron datos de esa guía (Patronato 6 meses, ISFAS 30 días, TFM, número de la SS/TA1, armas, SAPROMIL 2 años) como notas `n` en los pasos, dos plazos con la etiqueta «Guía de ayuda del ET 2026» (`"ET"` en el 7.º campo de `PLAZOS`) y cuatro respuestas de `INTENTS`.

## La ley, punto por punto (v101, 23/12/2026)
- `leyes.json`: texto literal de 20 normas del BOE, copiado el 22/12/2026. Formato: `{id, g (grupo), t (título), s (de qué va), f (id del BOE), v (última actualización), todo (¿entera?), n (nota), a: [[ancla, título, html, capítulo]]}`.
- `normas.js`: visor (`<dialog id="ajn">`). `data-ley="l8/a10"` abre ese artículo; `data-ley=""`, la lista. Sus clases `lart` y `lnor` no se pueden llamar `na` ni `no`: chocan con las de esta app.
- Vista `#ley` (dentro de Ayuda): explicación punto por punto en `details.tsec` (#ley-compromiso, #ley-fin, #ley-alternativas, #ley-volver, #ley-baja, #ley-red, #ley-prima, #ley-paro, #ley-subsidio, #ley-isfas, #ley-empleo, #ley-impuestos, #ley-recursos).
- En `INTENTS`, un enlace `["ley:l8/a10", "Leer el artículo"]` abre el texto. En `PLAZOS`, el 7.º campo `"BOE"` pone esa etiqueta.
- Regla del propietario: no resumir quitando cosas; texto literal aparte y avisar de lo que no se incluya (tarjeta «Lo que no está aquí»). Si el BOE cambia una norma, actualizar `leyes.json` y la explicación.
- Quitado: «hay que presentar cada año la declaración del IRPF» para cobrar el subsidio (obligación suprimida por el Real Decreto-ley 3/2026).
- En la prueba de enlaces internos, no contar los `href="#"` con `data-ley`.
