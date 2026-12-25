# Guía de desvinculación: notas

Detalle e historial de versiones. No hace falta leerlo entero: busca el apartado de lo que vayas a tocar.

## Glosario emergente (v85)
Script `/* glosario emergente */` al final de `index.html`: lee las siglas del glosario (`#glosario-card`, solo términos en mayúsculas, sin `C2` ni `AGE`), subraya con puntos la primera vez que sale cada una en cada tarjeta (`abbr.sg`) y al tocarla abre el globo `#sgpop`. Un `MutationObserver` vuelve a marcar lo que la app redibuja. No toca enlaces, botones, títulos, el texto de la guía (`#guia`), el glosario ni `#gsearch`. Para que una sigla nueva salga, añádela al glosario con `<div id="gl-xxx"><dt>SIGLA</dt><dd>…</dd></div>`.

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
