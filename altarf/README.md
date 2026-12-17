# ALTARF GAMES — sitio oficial

Sitio estático en HTML, CSS y JavaScript estándar. Sin frameworks ni paso de compilación.

## Estructura
```
index.html
css/styles.css
js/main.js
assets/img/    logo-altarf.png (logo oficial, con el fondo blanco quitado), poster.jpg, cap-*.jpg (capturas del video)
assets/video/  altarf-gameplay.mp4 (versión 1280 px del video original)
```

## Ejecutar
Abre `index.html` en el navegador, o sirve la carpeta: `python3 -m http.server`.

## Contenido
- Secciones: Inicio, Estudio, Juegos, Dentro del juego, Desarrollador (SachaDos Dev, Instagram @mrn.2k6 y GitHub Sachados2) y pie de página.
- Juego destacado: "Cold day", v0.15.0 en desarrollo, hecho con Godot Engine. Los datos salen del propio video.
- Dos espacios "Próximo lanzamiento" quedan listos para futuros juegos.

## Cómo agregar un lanzamiento
En `index.html`, dentro de `.slots`, reemplaza un `<div class="slot">` por un `<article>` con su imagen y texto.

## Cómo cambiar capturas o video
Reemplaza los archivos en `assets/` o edita las rutas en `index.html`. Para extraer capturas:
`ffmpeg -ss 15 -i video.mp4 -frames:v 1 -vf scale=960:-2 assets/img/cap-15.jpg`

## Accesibilidad
Enlace para saltar al contenido, foco visible, textos alternativos, menú con `aria-expanded`, ampliación de capturas con `<dialog>` y `prefers-reduced-motion` respetado.

## Fuentes
Bricolage Grotesque y Silkscreen (Google Fonts), con tipografías del sistema como respaldo.
