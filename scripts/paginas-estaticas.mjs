// Después de `ng build`: crea una copia de index.html por cada página de servicio con su
// título y descripción, para que Google y la vista previa de WhatsApp los vean sin JavaScript.
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';

const DIST = 'dist/consultorio-frontend/browser';
const BASE = 'https://dr-jeison-patino.vercel.app';
const paginas = JSON.parse(readFileSync('src/app/core/config/servicios-paginas.json', 'utf8'));
const base = readFileSync(`${DIST}/index.html`, 'utf8');
const esc = (t) => t.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

for (const p of paginas) {
  const url = `${BASE}/servicios/${p.slug}`;
  const html = base
    .replace(/<title>[^<]*<\/title>/, `<title>${esc(p.titulo)}</title>`)
    .replace(/(<meta\s+name="description"\s+content=")[^"]*"/, `$1${esc(p.descripcion)}"`)
    .replace(/(<link rel="canonical" href=")[^"]*"/, `$1${url}"`)
    .replace(/(<meta property="og:title" content=")[^"]*"/, `$1${esc(p.titulo)}"`)
    .replace(/(<meta\s+property="og:description"\s+content=")[^"]*"/, `$1${esc(p.descripcion)}"`)
    .replace(/(<meta property="og:url" content=")[^"]*"/, `$1${url}"`);
  mkdirSync(`${DIST}/servicios/${p.slug}`, { recursive: true });
  writeFileSync(`${DIST}/servicios/${p.slug}/index.html`, html);
}
console.log(`Páginas de servicio: ${paginas.length}`);
