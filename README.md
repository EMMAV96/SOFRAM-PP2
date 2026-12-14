# SOFRAM PRO Institucional V2 · Defensa PP2

SOFRAM es un sistema de gestión integral para residencias de adultos mayores. Esta presentación de Práctica Profesionalizante II de Analista en Sistemas explica el dominio, el MVP y seis demostraciones del producto en 13 diapositivas. Usa HTML, CSS y JavaScript nativo.

[Abrir la presentación](https://emmav96.github.io/SOFRAM-PP2/) · [Repositorio en GitHub](https://github.com/EMMAV96/SOFRAM-PP2)

## Ejecución local

Abrí **index.html** con Chrome o Edge. Para trasladar la presentación copiá toda la carpeta, incluida assets/videos. No requiere servidor, conexión, instalación ni acceso a CapCut.

## Durante la defensa

- Avanzá y retrocedé con ← y → o los botones inferiores. El selector permite saltar a cualquiera de las 13 diapositivas. Inicio o el botón SOFRAM vuelven a portada. Con el foco en un video, selector o volumen, hacé clic en el título para recuperar los atajos.
- Usá Pantalla completa o F11. Claro es el tema inicial. El botón de sol o luna recuerda la elección cuando el navegador permite guardar preferencias.
- Guion abre las notas en la misma pantalla que ve el público. Cerralo con Esc o Cerrar. Si el video está en marcha, pausalo antes de consultar las notas.
- Cada video abre pausado y silenciado. Usá los controles nativos para reproducir, pausar, arrastrar el progreso, ajustar volumen o ver a pantalla completa. El menú de velocidad y Reiniciar están junto al título. Ampliar oculta el panel y Restaurar lo recupera. Al salir se pausa el video y al volver comienza desde cero.
- Seleccionar video reemplaza la grabación solo durante la sesión. Recargar recupera los originales.
- Cargar música permite elegir un audio local o un MP4 con una pista de audio compatible con el navegador. Del MP4 se reproduce solo el sonido. Pulsá Música para iniciar o pausar. El volumen inicial es del 10 %. Silenciar afecta solo a la música, que se repite entre diapositivas. No se incluye una pista musical.

## Archivos y distribución

Se actualizaron index.html y LEEME.txt. Se separaron los estilos en style.css, el contenido y guion en slides.js y los controles en app.js. Este README documenta el uso y la publicación. Las seis copias de CapCut están en assets/videos.

| Diapositiva | Archivo |
|---|---|
| 06 Seguridad y autenticación | Seguridad y Autenticacion.mp4 |
| 07 Gestión administrativa | SuperAdmin.mp4 |
| 08 Roles y admisión | Admision.mp4 |
| 09 Gestión médica | Medico.mp4 |
| 10 Gestión de planificación de actividades | terapista.mp4 |
| 11 Consultas, listados y reportes estadísticos | Reportes.mp4 |

Las tres categorías de la diapositiva 11 destacan distintos puntos de la misma grabación. Podés cambiar el foco sin interrumpirla. Solo se crea un reproductor para la demostración activa, con precarga de metadatos.

## Publicación en GitHub Pages

En Settings → Pages, elegí Deploy from a branch, rama main, carpeta raíz / y guardá. El archivo .nojekyll permite servir el sitio directamente. Las rutas relativas admiten el subdirectorio del repositorio. No se necesita compilación, backend ni variables de entorno.

Para actualizar el sitio, verificá que las grabaciones solo contengan datos ficticios y publicá los cambios en main. Esperá a que termine el despliegue y comprobá la reproducción y los saltos de tiempo en cada módulo. Conservá una copia local para la defensa.
