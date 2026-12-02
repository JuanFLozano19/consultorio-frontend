/** Dibuja la postal navideña (1080×1350) en un canvas y la devuelve como PNG. */
const W = 1080;
const H = 1350;
const ESTRELLA = new Path2D('M12 0l2.6 9.4L24 12l-9.4 2.6L12 24l-2.6-9.4L0 12l9.4-2.6z');
const LOGO_SVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 220"><g fill="none" stroke="#F0B893" stroke-width="8" stroke-linecap="round"><path d="M55 32 C 22 62, 38 108, 100 142"/><path d="M145 32 C 178 62, 162 108, 100 142"/><path d="M100 142 C 100 180, 116 198, 136 192"/><path d="M48 26 L58 32 M152 26 L142 32"/></g><circle cx="152" cy="186" r="17" fill="none" stroke="#F0B893" stroke-width="8"/><circle cx="152" cy="186" r="7" fill="#F0B893"/></svg>`;

export function partirLineas(
  ctx: CanvasRenderingContext2D,
  texto: string,
  ancho: number,
): string[] {
  const palabras = texto.split(' ');
  const lineas: string[] = [];
  let actual = '';
  for (const p of palabras) {
    const prueba = actual ? `${actual} ${p}` : p;
    if (ctx.measureText(prueba).width > ancho && actual) {
      lineas.push(actual);
      actual = p;
    } else actual = prueba;
  }
  if (actual) lineas.push(actual);
  return lineas;
}

export function cargarLogo(): Promise<HTMLImageElement | null> {
  return new Promise((ok) => {
    const img = new Image();
    img.onload = () => ok(img);
    img.onerror = () => ok(null);
    img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(LOGO_SVG);
  });
}

export async function dibujarPostal(
  para: string,
  de: string,
  saludo: { titulo: string; enfasis: string },
): Promise<Blob | null> {
  await Promise.all([
    document.fonts.load('500 40px Jost'),
    document.fonts.load('italic 400 120px "Cormorant Garamond"'),
    document.fonts.load('400 120px "Cormorant Garamond"'),
  ]).catch(() => undefined);
  const c = document.createElement('canvas');
  c.width = W;
  c.height = H;
  const ctx = c.getContext('2d');
  if (!ctx) return null;

  // Fondo con puntos
  ctx.fillStyle = '#1D4E57';
  ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = 'rgba(246,239,228,0.10)';
  for (let y = 15; y < H; y += 30) for (let x = 15; x < W; x += 30) ctx.fillRect(x, y, 4, 4);

  // Guirnalda de luces
  ctx.strokeStyle = '#2f5d3a';
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.moveTo(-20, 90);
  ctx.quadraticCurveTo(W / 2, 220, W + 20, 90);
  ctx.stroke();
  const colores = ['#FFD23F', '#E2774A', '#8FD3C8', '#F0B893', '#FFF6D8'];
  for (let i = 0; i < 13; i++) {
    const t = (i + 0.5) / 13;
    const x = -20 + t * (W + 40);
    const y = (1 - t) * (1 - t) * 90 + 2 * (1 - t) * t * 220 + t * t * 90;
    ctx.save();
    ctx.translate(x, y + 18);
    ctx.shadowColor = colores[i % 5];
    ctx.shadowBlur = 24;
    ctx.fillStyle = colores[i % 5];
    ctx.beginPath();
    ctx.ellipse(0, 0, 13, 18, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  // Estrellitas
  const est = [
    [120, 330, 2],
    [930, 360, 1.6],
    [880, 980, 1.2],
    [150, 1010, 1.4],
    [980, 620, 1],
    [90, 640, 1.1],
  ];
  ctx.fillStyle = '#FFD23F';
  for (const [x, y, s] of est) {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(s * 1.6, s * 1.6);
    ctx.translate(-12, -12);
    ctx.fill(ESTRELLA);
    ctx.restore();
  }

  // Título
  ctx.textAlign = 'center';
  ctx.fillStyle = '#F6EFE4';
  ctx.font = '400 150px "Cormorant Garamond"';
  ctx.fillText(saludo.titulo, W / 2, 440);
  ctx.fillStyle = '#F0B893';
  ctx.font = 'italic 400 170px "Cormorant Garamond"';
  ctx.fillText(saludo.enfasis, W / 2, 600);

  // Mensaje
  ctx.fillStyle = '#F6EFE4';
  ctx.font = '500 44px Jost';
  const lineas = partirLineas(
    ctx,
    'Que tengas tiempo para lo que más importa: tu salud y los tuyos.',
    780,
  );
  lineas.forEach((l, i) => ctx.fillText(l, W / 2, 720 + i * 60));

  // Para / De
  let y = 720 + lineas.length * 60 + 70;
  ctx.fillStyle = '#FFD23F';
  ctx.font = 'italic 400 64px "Cormorant Garamond"';
  if (para.trim()) {
    ctx.fillText(`Para: ${para.trim()}`.slice(0, 40), W / 2, y);
    y += 76;
  }
  if (de.trim()) ctx.fillText(`De: ${de.trim()}`.slice(0, 40), W / 2, y);

  // Pie con la marca
  ctx.fillStyle = '#13343B';
  ctx.fillRect(0, H - 170, W, 170);
  const logo = await cargarLogo();
  ctx.textAlign = 'left';
  const xTexto = logo ? 210 : 80;
  if (logo) ctx.drawImage(logo, 90, H - 145, 100, 110);
  ctx.fillStyle = '#F6EFE4';
  ctx.font = '500 40px Jost';
  ctx.fillText('Dr. Jeison Patiño · Médico general', xTexto, H - 92);
  ctx.fillStyle = 'rgba(246,239,228,0.75)';
  ctx.font = '400 28px Jost';
  ctx.fillText('Con tiempo para escucharte · dr-jeison-patino.vercel.app', xTexto, H - 48);

  return new Promise((ok) => c.toBlob((b) => ok(b), 'image/png'));
}
