// Después de `ng build`: crea una copia de index.html por cada página de servicio con su
// título y descripción, para que Google y la vista previa de WhatsApp los vean sin JavaScript.
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';

const DIST = 'dist/consultorio-frontend/browser';
const BASE = 'https://dr-jeison-patino.vercel.app';
const paginas = JSON.parse(readFileSync('src/app/core/config/servicios-paginas.json', 'utf8')).map(
  (p) => ({ ...p, ruta: `servicios/${p.slug}` }),
);
paginas.push({
  ruta: 'glosario',
  titulo: 'Glosario médico en palabras sencillas · Dr. Jeison Patiño',
  descripcion:
    'Glosario médico en palabras sencillas: qué significa cefalea, disnea, glicemia, hipertensión y más. Por el Dr. Jeison Patiño, médico general en Bogotá.',
});
paginas.push({
  ruta: 'blog',
  titulo: 'Blog de salud en palabras sencillas · Dr. Jeison Patiño',
  descripcion:
    'Artículos cortos de salud en palabras sencillas: presión alta, actividad física, sal, antibióticos, diabetes y más. Por el Dr. Jeison Patiño, médico general en Bogotá.',
});
for (const a of JSON.parse(readFileSync('src/app/core/config/blog.json', 'utf8'))) {
  paginas.push({
    ruta: `blog/${a.slug}`,
    titulo: `${a.titulo} · Dr. Jeison Patiño`,
    descripcion: a.descripcion,
  });
}
const base = readFileSync(`${DIST}/index.html`, 'utf8');
const esc = (t) => t.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

for (const p of paginas) {
  const url = `${BASE}/${p.ruta}`;
  const html = base
    .replace(/<title>[^<]*<\/title>/, `<title>${esc(p.titulo)}</title>`)
    .replace(/(<meta\s+name="description"\s+content=")[^"]*"/, `$1${esc(p.descripcion)}"`)
    .replace(/(<link rel="canonical" href=")[^"]*"/, `$1${url}"`)
    .replace(/(<meta property="og:title" content=")[^"]*"/, `$1${esc(p.titulo)}"`)
    .replace(/(<meta\s+property="og:description"\s+content=")[^"]*"/, `$1${esc(p.descripcion)}"`)
    .replace(/(<meta property="og:url" content=")[^"]*"/, `$1${url}"`);
  mkdirSync(`${DIST}/${p.ruta}`, { recursive: true });
  writeFileSync(`${DIST}/${p.ruta}/index.html`, html);
}
console.log(`Páginas estáticas: ${paginas.length}`);
