// Después del build: comprueba que cada <script> en línea de index.html esté permitido por su
// huella (sha256) en la Content-Security-Policy de vercel.json. Si alguien cambia uno de esos
// scripts sin actualizar la huella, el build se detiene aquí en vez de publicar una página rota.
import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';

const html = readFileSync('dist/consultorio-frontend/browser/index.html', 'utf8');
const vercel = JSON.parse(readFileSync('vercel.json', 'utf8'));
const csp = vercel.headers
  .flatMap((h) => h.headers)
  .find((h) => h.key === 'Content-Security-Policy').value;

const faltan = [];
for (const [, codigo] of html.matchAll(/<script>([\s\S]*?)<\/script>/g)) {
  const huella = `'sha256-${createHash('sha256').update(codigo).digest('base64')}'`;
  if (!csp.includes(huella)) faltan.push(huella);
}
if (faltan.length) {
  console.error(
    `\n✘ CSP: hay scripts en línea sin permiso en vercel.json (script-src). Agrega estas huellas\n` +
      `  y quita las que ya no se usen:\n  ${faltan.join('\n  ')}\n`,
  );
  process.exit(1);
}
console.log('CSP: scripts en línea verificados');
