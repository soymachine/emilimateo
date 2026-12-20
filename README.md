# Web de Emilio Mateo · Carpintería metálica

Maqueta de una sola página (HTML, CSS y JavaScript, sin dependencias ni compilación).

```
index.html      página
css/styles.css  estilos
js/main.js      galería, visor y formularios
img/            fotos (WebP) y logotipo (logo.svg)
favicon.svg     icono de la pestaña (monograma EM)
```

Para verla en local:

```bash
python3 -m http.server 8000
```

## Pendiente antes de publicar

- Confirmar el nombre: el logotipo dice «Emili Mateo» y los textos dicen «Emilio Mateo».
- Teléfono, WhatsApp y correo reales (ahora: `600 000 000`, `info@ejemplo.es`).
- Zona de trabajo (ahora: `[Tu ciudad]`), horario, años de experiencia y NIF.
- Sustituir las fotos de ejemplo por fotos reales de trabajos.
- Opiniones reales de Google (las actuales son de ejemplo).
- Conectar el formulario (Formspree o Netlify Forms): poner la URL en el `action` del formulario.
- Mapa real de la zona.
- Aviso legal, política de privacidad y política de cookies.
- Quitar la franja naranja de «Maqueta».

## Fotos de ejemplo

Fotos de banco de imágenes de Freepik (licencia gratuita, requiere atribución), salvo
`img/toldo.webp` e `img/toldo2.webp`, generadas con IA para la maqueta. Todas se
sustituirán por fotos reales de los trabajos.

## Publicación (Firebase Hosting)

Maqueta publicada en https://emiliomateo.web.app (proyecto de Firebase `emiliomateo`).
La cabecera `X-Robots-Tag: noindex` evita que Google la indexe mientras sea una maqueta;
hay que quitarla de `firebase.json` al publicar la versión definitiva.

```bash
firebase deploy --only hosting
```
