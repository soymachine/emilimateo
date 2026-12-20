# Web de Emili Mateo · Carpintería metálica

Maqueta en tres versiones para elegir:

| URL | Versión |
|-----|---------|
| `/v1` (y `/`) | **Taller**: antracita, aluminio y naranja (el diseño original) |
| `/v2` | **Espectacular**: oscura y cinematográfica; la portada es una ventana corredera que se abre al bajar |
| `/v3` | **Sencilla**: clara y minimalista, en una columna |

Hecha con Vite, React, TypeScript, Tailwind CSS y componentes de [shadcn/ui](https://ui.shadcn.com)
(desplegable, campos, casilla, botones, filtros y visor de fotos).

```
index.html, v1/, v2/, v3/   páginas (cada una carga su entrada de src/entries)
src/data.ts                 textos, servicios, trabajos y opiniones (compartidos)
src/components/             formularios, galería, logotipo, aviso de maqueta
src/components/ui/          componentes de shadcn/ui
src/pages/V1–V3.tsx         maquetación de cada versión
src/styles/v1–v3.css        estilos de cada versión
public/img/                 fotos (WebP) y logotipo
```

```bash
npm install
npm run dev       # desarrollo
npm run build     # genera dist/
npm run preview   # sirve dist/ en local
```

## Pendiente antes de publicar

- Teléfono, WhatsApp y correo reales (ahora: `600 000 000`, `info@ejemplo.es`).
- Zona de trabajo (ahora: `[Tu ciudad]`), horario, años de experiencia y NIF.
- Sustituir las fotos de ejemplo por fotos reales de trabajos.
- Opiniones reales de Google (las actuales son de ejemplo).
- Conectar el formulario (Formspree o similar) en `src/components/quote.tsx`.
- Elegir una versión y borrar las otras dos.
- Mapa real de la zona.
- Aviso legal, política de privacidad y política de cookies.
- Quitar la franja naranja de «Maqueta».

## Fotos de ejemplo

Fotos de banco de imágenes de Freepik (licencia gratuita, requiere atribución), salvo
`public/img/toldo.webp` y `public/img/toldo2.webp`, generadas con IA para la maqueta. Todas se
sustituirán por fotos reales de los trabajos.

## Publicación (Firebase Hosting)

Maqueta publicada en https://emiliomateo.web.app (proyecto de Firebase `emiliomateo`).
La cabecera `X-Robots-Tag: noindex` evita que Google la indexe mientras sea una maqueta;
hay que quitarla de `firebase.json` al publicar la versión definitiva.

```bash
npm run build && firebase deploy --only hosting
```
