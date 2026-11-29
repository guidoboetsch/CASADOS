# Verificación de CASADOS

## Portada para clientes · publicación de noviembre de 2026

La entrega a producción comprende la portada, sus 30 diseños y la demostración estática que se abre desde cada muestra. El editor en producción se conserva; los borradores de salón, contadores, automatización y registro real quedan fuera de esta entrega.

Antes de publicar pasaron `node tests/browser/portada-comercial.cjs chrome` y `node tests/browser/portada-comercial.cjs webkit` desde la entrada bajo `/CASADOS/`: cinco anchos, 30 muestras, consulta de los dos paquetes y paso a la demostración sin envío. Tras el despliegue, repetir con `--public` para revisar la URL oficial. Se comprueba el destino del enlace al casamiento sin visitarlo y no se envían consultas ni confirmaciones. Queda aparte la prueba en un teléfono físico.

## Fondo negro e invitación de Guido y María

El 27/11/2026 se publicó `7c45e06cee18684f0ab92aad46099efd6a5d12aa` en [CASADOS](https://guidoboetsch.github.io/CASADOS/) ([ejecución de Pages](https://github.com/guidoboetsch/CASADOS/actions/runs/46062340385)).

Verificado desde el enlace público en Chrome a 390 y 1440 px con preferencia de sistema clara: fondo negro, navegación a la sección de Guido y María, fecha del 21 de noviembre de 2026 y destino del botón de invitación. La preparación y copia de la consulta funcionaron sin errores de página ni desborde horizontal. HTML, CSS y JavaScript coincidieron con la versión revisada. La vista móvil fue emulada; no se enviaron respuestas al sitio del casamiento.

## Publicación inicial

Edición comercial con datos ficticios. El paquete web es `dist/`; la planilla y los datos del casamiento real no forman parte del repositorio.

Prueba local del 27/11/2026: JavaScript válido y Chrome a 1440 y 390 px sin desborde ni errores de página. Se verificaron los recursos bajo `/CASADOS/`, el botón rojo, asistencia ficticia, mesa, regalos y la preparación y copia de una consulta.

Publicación verificada el 27/11/2026: [sitio público](https://guidoboetsch.github.io/CASADOS/), [ejecución exitosa de Pages](https://github.com/guidoboetsch/CASADOS/actions/runs/46058688636), versión `f604f89dff1775314dcc2af184e1296bb13fcf49`.

La portada, la hoja de estilos y el JavaScript públicos coincidieron con los archivos locales (normalizando saltos de línea). Se repitieron las mismas pruebas en la URL pública en Chrome a 1440 y 390 px; ambas pasaron. La vista móvil fue emulada, no probada en un dispositivo físico. No se probaron pagos ni persistencia: la demo no los habilita.
