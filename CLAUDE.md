# Guía de desvinculación (desvinculacion.appsfas.com)

PWA estática en GitHub Pages: se publica sola al subir a `main` (1-2 minutos).
No es oficial: basada en la Guía de desvinculación del Ministerio de Defensa (V.10.6, 15/07/2026).

## Reglas comunes (iguales en todos los repositorios; 25/12/2026)

### Cómo trabajar
- Responde en español, directo y sin tecnicismos. Sin preámbulos, sin contar los pasos y sin resumen final: solo el resultado y las dudas.
- Lee antes de escribir y no releas lo que no ha cambiado.
- Edita solo lo que cambia; no reescribas archivos enteros ni repitas código sin cambios.
- No decidas por tu cuenta: pregunta antes y da todas las opciones de una vez, con pros y contras.
- Si ves un error, un riesgo o una idea excesiva, dilo claramente.
- Prueba antes de dar algo por terminado. Si no puedes probarlo, dilo.

### Publicar
- `main` es lo publicado: GitHub Pages lo sube solo. No borres ni cambies `CNAME`.
- No subas ni fusiones nada en `main` sin confirmación expresa del propietario. Antes di repositorio y rama.
- En cada cambio de la app sube la versión y la caché (abajo se dice dónde); si no, no sale el aviso «Actualizar».
- Nunca guardes contraseñas ni tokens en el repositorio.
- El repositorio es público: en `CLAUDE.md`, `NOTAS.md` y los commits, ni datos personales ni nada de documentos internos.

### Botón atrás
- Desde cualquier menú, ventana o subpantalla vuelve a la pantalla anterior; nunca cierra la app.
- Solo se sale desde la pantalla de inicio y con un aviso. En web: `history.pushState` + `popstate`.

### Contenido
- No inventes nada. No resumas quitando cosas: explicación punto por punto, texto literal aparte y avisar de lo que no se incluya.
- Si cambia una norma, actualiza el texto literal y la explicación.
- Cuando pida un análisis profundo, hazlo completo a la primera y entrega todo de una vez.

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

## Datos en el JS de index.html
- `CHK`: los 30 pasos (f = motivos a los que aplica). `PLAZOS`, `MUST`, `SC` (resúmenes de las tarjetas de Papeles/Siendo RED), `INTENTS` (situaciones de «Pregúntame»; la del familiar ingresado se quitó a petición del propietario: no volver a ponerla). Glosario en HTML (`.glos`).
- Etiquetas de origen: Guía · Del plan, no de la guía · Documento aportado · Blog no oficial · Consulta (SEPE/SS/BOE) · Cálculo de la app · Guía de ayuda del ET 2026 (solo en «¿Quién me asesora?» y algunas respuestas).
- Cifras de 2026 (IPREM 600, 75 % SMI 915,75, topes del paro, IMV 733,60, sueldo C2 749,58 en 2026 y 783,31 en 2027 (la calculadora elige por la fecha de fin, `SUELDOS_C2`), asignación RED 758,93 brutos/mes, dato del propietario dic. 2026): hay una tarea programada el 18/01/2027 para revisarlas. Desde el 1 de enero de un año posterior a `CIFRAS_ANIO` (script al final de `index.html`, v98), las tarjetas `#asignacion`, `#hacienda` y `#ay-*` con importes, y las respuestas de «Pregúntame» con importes, muestran solas el aviso «Cifras de 2026, pendientes de actualizar» (`.cifras-viejas`). Al actualizar las cifras, sube `CIFRAS_ANIO` y el aviso desaparece.

## En cada versión nueva
1. Subir `APP_VERSION` en index.html y `VERSION` en `sw.js`.
2. Cambiar `NOV.id` y `NOV.items` en el script `/* novedades */` (lenguaje sencillo). Poner la novedad nueva la primera de `NOV.items`. La ventana solo enseña las `NOV.mostrar` primeras (3); todas salen en Ayuda > «Novedades anteriores» (`#novedades`).
3. Probar y pedir confirmación antes de publicar.

## Pruebas
`python3 -m http.server` y Playwright a 320 y 360 px, con y sin «A+ Letra grande»: sin errores de consola, enlaces internos válidos,
nada se sale de la pantalla, botones de 44 px o más, texto oscuro (#1b1330) sobre naranja, anexo y PDF del esquema se descargan,
funciona sin conexión, y una batería de frases en «Pregúntame».

## No romper
- La Content-Security-Policy necesita `connect-src` con `https://kasas1978.goatcounter.com`. No vuelvas a añadir Google Fonts: la letra se sirve desde `fonts/`.
- `normas.js`: sus clases `lart` y `lnor` no se pueden llamar `na` ni `no`; chocan con las de esta app.
- No vuelvas a poner que hay que presentar cada año el IRPF para cobrar el subsidio (suprimido por el Real Decreto-ley 3/2026).

## Detalle
`NOTAS.md`: glosario emergente, buzón y su cola, buscador, fuente, contadores, guía del ET y texto de las normas. Lee solo el apartado que vayas a tocar y apunta ahí los cambios de cada versión, no aquí.
