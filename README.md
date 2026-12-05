# Sitio Web Conmemorativo — Dr. José Chiquinquirá «Chinco» Ferrer González (1938–2026)

Sitio web estático bilingüe (**español** en `/` e **inglés** en `/en/`) construido con **Quarto**, diseñado para mantenerse con facilidad bajo control de versiones (**Git** en **GitHub** o **Bitbucket**) y publicarse automáticamente en **Netlify**.

## Estructura del proyecto

```text
chinco-ferrer-web/
├── _quarto.yml           # Configuración y menú del sitio en español (-> _site/)
├── index.qmd             # Portada en español
├── biografia.qmd         # Biografía, raíces y crónica familiar
├── trayectoria.qmd       # LUZ, industria petrolera, gremios, deporte y obra
├── testimonios.qmd       # Testimonios familiares, de colegas y discípulos
├── galeria.qmd           # Galería fotográfica con Lightbox (ES)
├── cronologia.qmd        # Cronología, distinciones y fuentes (ES)
├── en/
│   ├── _quarto.yml       # Configuración y menú del sitio en inglés (-> _site/en/)
│   ├── index.qmd         # Home (EN)
│   ├── biography.qmd     # Biography & Roots (EN)
│   ├── career.qmd        # Career & Legacy (EN)
│   ├── testimonials.qmd  # Testimonials (EN)
│   ├── gallery.qmd       # Photo Gallery (EN)
│   └── timeline.qmd      # Timeline, Honors & Sources (EN)
├── images/               # Carpeta única de fotografías compartidas por ES y EN
├── styles/memorial.scss  # Estilo editorial y tipografía
├── scripts/
│   ├── build.sh          # Script de compilación local y en Netlify
│   └── lang-switch.js    # Cambio directo entre páginas equivalentes ES <-> EN
└── netlify.toml          # Configuración declarativa para Netlify
```

---

## Cómo editar textos

- **En español:** edite cualquiera de los archivos `.qmd` de la raíz (`index.qmd`, `biografia.qmd`, `trayectoria.qmd`, `testimonios.qmd`, `galeria.qmd`, `cronologia.qmd`).
- **En inglés:** edite el archivo equivalente dentro de `en/`.

## Cómo agregar una nueva fotografía con contexto

1. Copie la fotografía optimizada (`.jpg` o `.png`, idealmente ≤ 1400 px en su lado mayor) en la carpeta `images/`.
2. En `galeria.qmd` (y en `en/gallery.qmd` usando `../images/...`), agregue un bloque dentro de `::: {.photo-grid}`:

```markdown
::: {.photo-card}
![Título breve de la foto](images/mi-foto.jpg){group="galeria" description="Descripción detallada: fecha, lugar, personas y contexto histórico que aparecerá al hacer clic en la fotografía."}

::: {.photo-meta}
[Año o etapa]{.photo-year}
**Título visible en la tarjeta**
Breve resumen de una o dos líneas bajo la miniatura.
:::
:::
```

---

## Previsualización y compilación local

- **Previsualizar con recarga automática en español:**
  ```bash
  quarto preview
  ```
- **Previsualizar en inglés:**
  ```bash
  quarto preview en
  ```
- **Compilar el sitio completo bilingüe (idéntico a Netlify):**
  ```bash
  bash scripts/build.sh
  ```
  El resultado quedará listo en la carpeta `_site/` (que está ignorada por Git).

---

## Publicación en GitHub o Bitbucket + Netlify

1. Cree un repositorio vacío en **GitHub** o **Bitbucket** y vincúlelo desde esta carpeta:
   ```bash
   git remote add origin <URL-DE-SU-REPOSITORIO>
   git branch -M main
   git push -u origin main
   ```
2. En **Netlify** (*Add new site → Import an existing project*):
   - Seleccione **GitHub** o **Bitbucket** y elija este repositorio.
   - Netlify detectará automáticamente `netlify.toml` (`command = "bash scripts/build.sh"` y `publish = "_site"`).
   - Haga clic en **Deploy site**.
3. A partir de ese momento, cada vez que usted haga `git push`, Netlify instalará Quarto automáticamente en segundos, compilará las versiones en español e inglés y actualizará el sitio web publicado.
