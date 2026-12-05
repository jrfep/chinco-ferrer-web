# Carpeta de fotografías (`images/`)

Todas las fotografías del sitio viven en esta única carpeta y son compartidas tanto por la versión en español (`/`) como por la versión en inglés (`/en/`), evitando duplicar archivos.

## Cómo añadir una nueva fotografía

1. Guarde su imagen en esta carpeta (`images/`) usando un nombre corto en minúsculas y sin espacios (por ejemplo: `maracaibo-1998-juegos.jpg`).
   - Formatos recomendados: `.jpg` o `.png` (si viene de iPhone en formato `.HEIC`, conviértala primero a `.jpg` con Vista Previa o `heif-convert`).
   - Tamaño recomendado: máximo `1400 px` en su lado mayor para que la página cargue rápido.
2. Agregue un bloque `.photo-card` en `galeria.qmd` (español) y en `en/gallery.qmd` (inglés), siguiendo los ejemplos ya presentes en ambos archivos.
3. Guarde los cambios, haga `git add`, `git commit` y `git push` — Netlify publicará la actualización automáticamente.
