# Suspiros Rehab · web

Sitio estático en español (HTML indexable, sin framework). Se compila con Node a `dist/`.

```bash
npm install
npm run build      # genera dist/
npm run preview    # http://localhost:4173
npm run check      # enlaces, encabezados, alt y ausencia de material interno
```

## Estructura
- `src/pages/*.html`: contenido de cada página (cabecera `title/description/path`, `---`, HTML). `{{img name="…" alt="…"}}` inserta una foto optimizada.
- `src/fotos/`: fotografías originales usadas en la web.
- `src/styles.css`, `src/main.js`: estilos y menú móvil (+ consentimiento si hay Analytics).
- `build.mjs`: compilación, imágenes, sitemap, robots y cabeceras de seguridad.

## Ajustes pendientes (variables de entorno en Netlify)
| Variable | Efecto |
|---|---|
| `SITE_URL` | Dominio oficial (`https://…`, sin barra final). Sin ella la web se publica con `noindex`, sin canónicas ni sitemap. |
| `GA_ID` | Identificador real de Google Analytics 4. Sin él no se carga Analytics ni aparece aviso de cookies. |

## Logo
Al tener el logo original, copiarlo como `src/logo.svg` (o `.png`/`.webp`) y recompilar: aparece a la izquierda del nombre y forma con él el enlace al inicio. También sustituir `src/favicon.svg`.

## Privacidad del repositorio
`privado/`, `referencia/`, `*.pdf` y `*.zip` están en `.gitignore`. No añadir documentación interna a este repositorio.
