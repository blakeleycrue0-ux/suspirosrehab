// Comprobaciones sobre dist/: enlaces internos, encabezados, alt, metadatos y ausencia de material interno.
import { promises as fs } from 'node:fs';
import path from 'node:path';
const DIST = path.join(path.dirname(new URL(import.meta.url).pathname), 'dist');
const walk = async (d) => (await Promise.all((await fs.readdir(d, { withFileTypes: true })).map((e) => (e.isDirectory() ? walk(path.join(d, e.name)) : [path.join(d, e.name)])))).flat();
const files = await walk(DIST);
const errores = [];
const htmls = files.filter((f) => f.endsWith('.html'));
const titulos = new Set();
const prohibidos = [/\.pdf/i, /\.zip/i, /privado/i, /lorem/i, /pr[oó]ximamente/i, /@gmail|@hotmail|@yahoo/i, /detox/i, /desintoxicaci[oó]n m[eé]dica/i, /ayuntamiento/i, /dep[oó]sito/i, /BMI/, /reservar plaza/i, /\bTODO\b/, /\[NEED/i];
for (const f of htmls) {
  const rel = path.relative(DIST, f);
  const h = await fs.readFile(f, 'utf8');
  if ((h.match(/<h1[ >]/g) || []).length !== 1) errores.push(`${rel}: debe haber un único h1`);
  const t = h.match(/<title>(.*?)<\/title>/)?.[1];
  if (!t) errores.push(`${rel}: sin title`); else if (titulos.has(t)) errores.push(`${rel}: title repetido`); else titulos.add(t);
  if (!/<meta name="description" content="[^"]{50,}/.test(h)) errores.push(`${rel}: description ausente o corta`);
  for (const m of h.matchAll(/<img\b[^>]*>/g)) if (!/ alt="[^"]{15,}"/.test(m[0])) errores.push(`${rel}: img sin alt descriptivo`);
  for (const m of h.matchAll(/(?:href|src)="(\/[^"#]*)(#[^"]*)?"/g)) {
    let p = m[1]; if (p.endsWith('/')) p += 'index.html';
    try { await fs.access(path.join(DIST, p)); } catch { errores.push(`${rel}: enlace roto ${m[1]}`); }
  }
  for (const m of h.matchAll(/href="(\/[^"#]*)#([^"]+)"/g)) {
    let p = m[1]; if (p.endsWith('/')) p += 'index.html';
    const dest = await fs.readFile(path.join(DIST, p), 'utf8').catch(() => '');
    if (!dest.includes(`id="${m[2]}"`)) errores.push(`${rel}: ancla inexistente ${m[1]}#${m[2]}`);
  }
  const tags = [...h.matchAll(/<h([1-6])[ >]/g)].map((x) => +x[1]);
  tags.forEach((n, i) => { if (i && n - tags[i - 1] > 1) errores.push(`${rel}: salto de encabezado h${tags[i - 1]} a h${n}`); });
  for (const re of prohibidos) if (re.test(h)) errores.push(`${rel}: contiene ${re}`);
  if (/style="/.test(h)) errores.push(`${rel}: estilos en línea (bloqueados por la CSP)`);
}
for (const f of files) {
  const rel = path.relative(DIST, f);
  if (/\.(pdf|zip|docx?|png)$/i.test(f) || /privado|referencia/i.test(rel)) errores.push(`archivo no permitido en dist: ${rel}`);
  if (/\.jpe?g$/i.test(f) && !/compartir\.jpg$/.test(f)) errores.push(`jpg inesperado: ${rel}`);
}
console.log(`${htmls.length} páginas, ${files.length} archivos revisados`);
if (errores.length) { console.error(errores.join('\n')); process.exit(1); }
console.log('Todo correcto');
