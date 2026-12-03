// Compilación del sitio de Suspiros Rehab.
//
// Variables de entorno (todas opcionales):
//   SITE_URL  Dominio oficial con https, sin barra final (p. ej. https://ejemplo.es).
//             Sin él, el sitio se compila con noindex y sin sitemap ni URL canónicas.
//   GA_ID     Identificador real de medición de Google Analytics 4 (G-XXXXXXXXXX).
//             Sin él no se carga nada de Analytics ni aparece el aviso de cookies.
import { promises as fs } from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const ROOT = path.dirname(new URL(import.meta.url).pathname);
const SRC = path.join(ROOT, 'src');
const DIST = path.join(ROOT, 'dist');

const SITE_URL = (process.env.SITE_URL || '').replace(/\/+$/, '');
const GA_ID = (process.env.GA_ID || '').trim();
if (SITE_URL && !/^https:\/\/[a-z0-9.-]+\.[a-z]{2,}$/i.test(SITE_URL)) throw new Error('SITE_URL debe ser https://dominio.tld');
if (GA_ID && !/^G-[A-Z0-9]{6,}$/.test(GA_ID)) throw new Error('GA_ID debe tener el formato G-XXXXXXXXXX');

const NAV = [
  ['tratamos', '/que-tratamos/', 'Qué tratamos'],
  ['programa', '/el-programa/', 'El programa'],
  ['familias', '/para-familias/', 'Para familias'],
  ['casa', '/la-casa/', 'La casa'],
];

const WIDTHS = [480, 800, 1200, 1600];
const imgInfo = {};

const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
const exists = (p) => fs.access(p).then(() => true, () => false);

async function buildImages() {
  await fs.mkdir(path.join(DIST, 'img'), { recursive: true });
  for (const f of await fs.readdir(path.join(SRC, 'fotos'))) {
    const name = path.parse(f).name;
    const input = path.join(SRC, 'fotos', f);
    const meta = await sharp(input).metadata();
    imgInfo[name] = { w: meta.width, h: meta.height };
    for (const w of WIDTHS) {
      if (w > meta.width) continue;
      // sharp elimina por defecto EXIF y demás metadatos
      await sharp(input).rotate().resize({ width: w }).webp({ quality: 72 }).toFile(path.join(DIST, 'img', `${name}-${w}.webp`));
    }
  }
  // Imagen para compartir en redes (1200x630)
  await sharp(path.join(SRC, 'fotos', 'patio.jpg')).resize(1200, 630, { fit: 'cover', position: 'centre' }).jpeg({ quality: 80, mozjpeg: true }).toFile(path.join(DIST, 'img', 'compartir.jpg'));
}

function renderImg(attrs) {
  const a = {};
  for (const m of attrs.matchAll(/(\w+)="([^"]*)"/g)) a[m[1]] = m[2];
  const eager = /\beager\b/.test(attrs.replace(/"[^"]*"/g, ''));
  const info = imgInfo[a.name];
  if (!info) throw new Error('Foto desconocida: ' + a.name);
  if (!a.alt) throw new Error('Falta alt en foto ' + a.name);
  const ws = WIDTHS.filter((w) => w <= info.w);
  const srcset = ws.map((w) => `/img/${a.name}-${w}.webp ${w}w`).join(', ');
  const mid = ws.includes(800) ? 800 : ws[ws.length - 1];
  return `<img src="/img/${a.name}-${mid}.webp" srcset="${srcset}" sizes="${a.sizes || '100vw'}" width="${info.w}" height="${info.h}" alt="${esc(a.alt)}"${a.class ? ` class="${a.class}"` : ''} ${eager ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async">`;
}

function parsePage(raw) {
  const [head, ...rest] = raw.split(/\n---\n/);
  const meta = {};
  for (const line of head.split('\n')) {
    const i = line.indexOf(':');
    if (i > 0) meta[line.slice(0, i).trim()] = line.slice(i + 1).trim();
  }
  return { meta, body: rest.join('\n---\n') };
}

function layout({ meta, body, logo }) {
  const url = SITE_URL ? SITE_URL + meta.path : '';
  const noindex = !SITE_URL || meta.noindex === 'true';
  const title = meta.title;
  const ogImage = (SITE_URL || '') + '/img/compartir.jpg';
  const nav = NAV.map(([id, href, label]) => `<li><a href="${href}"${meta.nav === id ? ' aria-current="page"' : ''}>${label}</a></li>`).join('');
  const brand = `<a class="marca" href="/" aria-label="Suspiros Rehab, ir al inicio">${logo ? `<img class="marca-logo" src="${logo}" alt="Logotipo de Suspiros Rehab" width="72" height="72">` : '<span class="marca-nombre">Suspiros Rehab</span>'}</a>`;
  const footNav = NAV.map(([, href, label]) => `<li><a href="${href}">${label}</a></li>`).join('');
  const ga = GA_ID ? ` data-ga="${GA_ID}"` : '';
  return `<!doctype html>
<html lang="es">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(meta.description)}">
${noindex ? '<meta name="robots" content="noindex, nofollow">' : ''}
${url ? `<link rel="canonical" href="${url}">` : ''}
<meta name="theme-color" content="#FFFFFF">
<meta property="og:type" content="website">
<meta property="og:locale" content="es_ES">
<meta property="og:site_name" content="Suspiros Rehab">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(meta.description)}">
${url ? `<meta property="og:url" content="${url}">` : ''}
<meta property="og:image" content="${ogImage}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="Patio con árboles y fachada de la casa de Suspiros Rehab en Mallorca">
<meta name="twitter:card" content="summary_large_image">
${logo ? `<link rel="icon" href="${logo}" type="image/webp">` : '<link rel="icon" href="/favicon.svg" type="image/svg+xml">'}
<link rel="preload" href="/fonts/dm-sans.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="/fonts/cormorant.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/styles.css">
<script src="/js-flag.js"></script>
</head>
<body>
<a class="saltar" href="#contenido">Saltar al contenido</a>
<header class="cabecera">
<div class="cabecera-in">
${brand}
<nav class="nav-principal" id="nav-principal" aria-label="Principal"><ul>${nav}</ul><div class="nav-extra"><a class="boton" href="/contacto/">Contacto</a><p class="nav-fecha">Apertura prevista para verano de 2027</p></div></nav>
<a class="cabecera-contacto" href="/contacto/">Contacto</a>
<button class="menu-boton" type="button" aria-expanded="false" aria-controls="nav-principal"><span class="menu-texto">Menú</span><span class="menu-icono" aria-hidden="true"></span></button>
</div>
</header>
<main id="contenido">
${body}
</main>
<footer class="pie">
<div class="pie-in">
<div class="pie-marca">
${logo ? `<img class="pie-logo" src="${logo}" alt="Logotipo de Suspiros Rehab" width="120" height="120" loading="lazy" decoding="async">` : '<p class="pie-nombre">Suspiros Rehab</p>'}
<p>Centro residencial de recuperación de adicciones en Mallorca.</p>
<p class="fecha">Apertura prevista para verano de 2027</p>
</div>
<nav aria-label="Secciones"><p class="pie-titulo">Secciones</p><ul>${footNav}</ul></nav>
<div><p class="pie-titulo">Información</p><ul class="pie-legal"><li><a href="/contacto/">Contacto</a></li><li><a href="/privacidad/">Privacidad y cookies</a></li>${GA_ID ? '<li><button type="button" class="enlace-boton" data-cookies>Cambiar preferencia de cookies</button></li>' : ''}</ul></div>
</div>
</footer>
<script src="/main.js" defer${ga}></script>
</body>
</html>
`;
}

async function main() {
  await fs.rm(DIST, { recursive: true, force: true });
  await fs.mkdir(path.join(DIST, 'fonts'), { recursive: true });
  await buildImages();

  // Tipografías autoalojadas (sin peticiones a Google Fonts)
  const nm = path.join(ROOT, 'node_modules/@fontsource-variable');
  await fs.copyFile(path.join(nm, 'figtree/files/figtree-latin-wght-normal.woff2'), path.join(DIST, 'fonts/figtree.woff2'));
  await fs.copyFile(path.join(nm, 'dm-sans/files/dm-sans-latin-wght-normal.woff2'), path.join(DIST, 'fonts/dm-sans.woff2'));
  await fs.copyFile(path.join(nm, 'cormorant-garamond/files/cormorant-garamond-latin-wght-normal.woff2'), path.join(DIST, 'fonts/cormorant.woff2'));
  await fs.copyFile(path.join(nm, 'cormorant-garamond/files/cormorant-garamond-latin-wght-italic.woff2'), path.join(DIST, 'fonts/cormorant-italic.woff2'));
  for (const f of ['styles.css', 'main.js', 'js-flag.js', 'favicon.svg']) await fs.copyFile(path.join(SRC, f), path.join(DIST, f));

  // Logo oficial: si existe src/logo.(svg|png|webp) se muestra junto al nombre.
  let logo = '';
  for (const ext of ['svg', 'png', 'webp']) {
    if (await exists(path.join(SRC, `logo.${ext}`))) {
      await fs.copyFile(path.join(SRC, `logo.${ext}`), path.join(DIST, `img/logo.${ext}`));
      logo = `/img/logo.${ext}`;
      break;
    }
  }

  const pages = [];
  for (const f of (await fs.readdir(path.join(SRC, 'pages'))).filter((x) => x.endsWith('.html'))) {
    const { meta, body } = parsePage(await fs.readFile(path.join(SRC, 'pages', f), 'utf8'));
    let html = body.replace(/\{\{img ([^}]+)\}\}/g, (_, a) => renderImg(a));
    html = html.replace(/\{\{#ga\}\}([\s\S]*?)\{\{\/ga\}\}/g, GA_ID ? '$1' : '').replace(/\{\{#noga\}\}([\s\S]*?)\{\{\/noga\}\}/g, GA_ID ? '' : '$1');
    const out = layout({ meta, body: html, logo });
    const file = meta.file || path.join(meta.path, 'index.html');
    await fs.mkdir(path.dirname(path.join(DIST, file)), { recursive: true });
    await fs.writeFile(path.join(DIST, file), out);
    if (meta.noindex !== 'true') pages.push(meta.path);
  }

  // robots y sitemap
  if (SITE_URL) {
    await fs.writeFile(path.join(DIST, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${SITE_URL}/sitemap.xml\n`);
    const urls = pages.sort().map((p) => `  <url><loc>${SITE_URL}${p}</loc></url>`).join('\n');
    await fs.writeFile(path.join(DIST, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`);
  } else {
    await fs.writeFile(path.join(DIST, 'robots.txt'), 'User-agent: *\nDisallow: /\n');
  }

  // Cabeceras de seguridad y caché para Netlify
  const gaSrc = GA_ID ? ' https://www.googletagmanager.com' : '';
  const gaConnect = GA_ID ? ' https://www.google-analytics.com https://*.google-analytics.com https://*.analytics.google.com https://www.googletagmanager.com' : '';
  const csp = `default-src 'self'; img-src 'self' data:${GA_ID ? ' https://www.google-analytics.com https://*.google-analytics.com' : ''}; style-src 'self'; script-src 'self'${gaSrc}; connect-src 'self'${gaConnect}; font-src 'self'; object-src 'none'; base-uri 'self'; form-action 'none'; frame-ancestors 'none'`;
  await fs.writeFile(path.join(DIST, '_headers'), `/*
  Content-Security-Policy: ${csp}
  X-Content-Type-Options: nosniff
  Referrer-Policy: strict-origin-when-cross-origin
  X-Frame-Options: DENY
  Permissions-Policy: camera=(), microphone=(), geolocation=(), interest-cohort=()
/fonts/*
  Cache-Control: public, max-age=31536000, immutable
/img/*
  Cache-Control: public, max-age=604800
/styles.css
  Cache-Control: public, max-age=3600
/main.js
  Cache-Control: public, max-age=3600
`);

  console.log(`OK · ${pages.length} páginas indexables · SITE_URL=${SITE_URL || '(pendiente, noindex)'} · GA=${GA_ID ? 'activado tras consentimiento' : 'no incluido'}`);
}

main().catch((e) => { console.error(e); process.exit(1); });
