/**
 * Dibuja la carta de Papá Noel como imagen para historias (1080×1920) y la devuelve en PNG.
 * Se carga solo cuando alguien toca «Guardar para historias», así no pesa en la página.
 */
import { cargarLogo, partirLineas } from '../adviento/postal';

const W = 1080;
const H = 1920;
const ROJO = '#b3261e';
const ARCILLA = '#8a4b2e';
const PETROLEO = '#1d4e57';
const TINTA = '#2b3a40';

export interface DatosCarta {
  para: string;
  titulo: string;
  mensaje: string;
  consejo: { etiqueta: string; titulo: string; texto: string } | null;
  anio: number;
  web: string;
  whatsapp: string;
}

/** Números aleatorios repetibles: la misma carta siempre sale igual. */
function semilla(n: number): () => number {
  return () => {
    n = (n * 16807) % 2147483647;
    return (n - 1) / 2147483646;
  };
}

function redondeado(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number,
) {
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, r);
}

const CENTRO = W / 2;
const ANCHO_TEXTO = W - 140 - 32 - 140;

/** Escribe el contenido de la carta desde `top`; con `pintar` en falso solo mide. Devuelve dónde termina. */
function escribir(
  ctx: CanvasRenderingContext2D,
  d: DatosCarta,
  top: number,
  pintar: boolean,
): number {
  const centro = CENTRO;
  const ancho = ANCHO_TEXTO;
  ctx.textAlign = 'center';
  let y = top + 220;
  ctx.fillStyle = ARCILLA;
  ctx.font = '600 26px Jost';
  const para = `PARA ${(d.para || 'ti').toUpperCase()} · DE PARTE DE PAPÁ NOEL`;
  for (const l of partirLineas(ctx, para, ancho)) {
    pintar && ctx.fillText(l, centro, y);
    y += 36;
  }
  y += 66;
  ctx.fillStyle = ROJO;
  ctx.font = 'italic 500 90px "Cormorant Garamond"';
  for (const l of partirLineas(ctx, d.titulo, ancho)) {
    pintar && ctx.fillText(l, centro, y);
    y += 90;
  }
  y += 10;
  ctx.fillStyle = TINTA;
  ctx.font = '400 34px Jost';
  for (const l of partirLineas(ctx, d.mensaje, ancho)) {
    pintar && ctx.fillText(l, centro, y);
    y += 50;
  }

  if (d.consejo) {
    y += 30;
    ctx.font = '400 30px Jost';
    const lineas = partirLineas(ctx, d.consejo.texto, ancho - 80);
    const alto = 128 + lineas.length * 42;
    ctx.save();
    ctx.translate(centro, y + alto / 2);
    ctx.rotate(-0.012);
    if (pintar) {
      redondeado(ctx, -ancho / 2, -alto / 2, ancho, alto, 18);
      ctx.fillStyle = '#fff6d8';
      ctx.fill();
      ctx.setLineDash([10, 8]);
      ctx.strokeStyle = '#e2c46a';
      ctx.lineWidth = 2.5;
      ctx.stroke();
    }
    ctx.setLineDash([]);
    ctx.textAlign = 'left';
    const x0 = -ancho / 2 + 40;
    let yy = -alto / 2 + 50;
    ctx.fillStyle = ARCILLA;
    ctx.font = '700 22px Jost';
    pintar && ctx.fillText(d.consejo.etiqueta.toUpperCase(), x0, yy);
    yy += 44;
    ctx.fillStyle = PETROLEO;
    ctx.font = '600 32px Jost';
    pintar && ctx.fillText(d.consejo.titulo, x0, yy);
    yy += 46;
    ctx.fillStyle = TINTA;
    ctx.font = '400 30px Jost';
    for (const l of lineas) {
      pintar && ctx.fillText(l, x0, yy);
      yy += 42;
    }
    ctx.restore();
    ctx.textAlign = 'center';
    y += alto;
  }

  // Firma.
  y += 66;
  ctx.fillStyle = '#5b6b70';
  ctx.font = '400 28px Jost';
  pintar && ctx.fillText('Con cariño,', centro, y);
  y += 62;
  ctx.fillStyle = PETROLEO;
  ctx.font = 'italic 500 62px "Cormorant Garamond"';
  pintar && ctx.fillText('Dr. Jeison Patiño', centro, y);
  y += 42;
  ctx.fillStyle = '#6b7a7f';
  ctx.font = '400 24px Jost';
  pintar && ctx.fillText('Médico general · Con tiempo para escucharte', centro, y);

  return y;
}

export async function dibujarCartaHistoria(d: DatosCarta): Promise<Blob | null> {
  await Promise.all([
    document.fonts.load('500 40px Jost'),
    document.fonts.load('600 40px Jost'),
    document.fonts.load('italic 500 120px "Cormorant Garamond"'),
  ]).catch(() => undefined);
  const logo = await cargarLogo();
  const c = document.createElement('canvas');
  c.width = W;
  c.height = H;
  const ctx = c.getContext('2d');
  if (!ctx) return null;
  const azar = semilla(7 + d.para.length);

  // Cielo de noche con luna, estrellas y nieve.
  const cielo = ctx.createLinearGradient(0, 0, 0, H);
  cielo.addColorStop(0, '#16404a');
  cielo.addColorStop(0.55, '#0d2a33');
  cielo.addColorStop(1, '#081a21');
  ctx.fillStyle = cielo;
  ctx.fillRect(0, 0, W, H);
  const halo = ctx.createRadialGradient(880, 190, 40, 880, 190, 260);
  halo.addColorStop(0, 'rgba(255,240,190,.35)');
  halo.addColorStop(1, 'rgba(255,240,190,0)');
  ctx.fillStyle = halo;
  ctx.fillRect(560, 0, 520, 480);
  const luna = ctx.createRadialGradient(860, 172, 10, 880, 190, 82);
  luna.addColorStop(0, '#fffbea');
  luna.addColorStop(0.7, '#f4e6b8');
  luna.addColorStop(1, '#e8d49a');
  ctx.fillStyle = luna;
  ctx.beginPath();
  ctx.arc(880, 190, 82, 0, Math.PI * 2);
  ctx.fill();
  for (let i = 0; i < 90; i++) {
    ctx.globalAlpha = 0.35 + azar() * 0.6;
    ctx.fillStyle = i % 3 ? '#fff6d8' : '#ffffff';
    ctx.beginPath();
    ctx.arc(azar() * W, azar() * H, 1 + azar() * 2.6, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.globalAlpha = 1;

  // Encabezado con el logo.
  if (logo) ctx.drawImage(logo, 90, 120, 60, 66);
  ctx.fillStyle = '#f6efe4';
  ctx.font = 'italic 500 50px "Cormorant Garamond"';
  ctx.fillText('Dr. Jeison Patiño', 168, 160);
  ctx.font = '500 22px Jost';
  ctx.fillStyle = '#c9d6d3';
  ctx.fillText('MÉDICO GENERAL', 170, 194);

  // Marco de correo aéreo.
  const cx = 70;
  const cw = W - 140;
  // El papel se ajusta al texto y la carta queda centrada entre el encabezado y el llamado a la acción.
  const ch = Math.min(1380, escribir(ctx, d, 0, false) + 16 + 110);
  const cy = 250 + Math.max(0, (1390 - ch) / 2);
  ctx.save();
  ctx.shadowColor = 'rgba(0,0,0,.45)';
  ctx.shadowBlur = 60;
  ctx.shadowOffsetY = 26;
  redondeado(ctx, cx, cy, cw, ch, 34);
  ctx.fillStyle = '#fbf8f3';
  ctx.fill();
  ctx.restore();
  ctx.save();
  redondeado(ctx, cx, cy, cw, ch, 34);
  ctx.clip();
  const colores = [ROJO, '#fbf8f3', '#2f6b3e', '#fbf8f3'];
  const anchos = [26, 12, 26, 12];
  ctx.translate(cx + cw / 2, cy + ch / 2);
  ctx.rotate(-Math.PI / 4);
  for (let x = -1600, i = 0; x < 1600; i++) {
    ctx.fillStyle = colores[i % 4];
    ctx.fillRect(x, -1600, anchos[i % 4], 3200);
    x += anchos[i % 4];
  }
  ctx.restore();

  // Papel con renglones.
  const px = cx + 16;
  const py = cy + 16;
  const pw = cw - 32;
  const ph = ch - 32;
  redondeado(ctx, px, py, pw, ph, 22);
  ctx.fillStyle = '#f8f1e6';
  ctx.fill();
  ctx.save();
  redondeado(ctx, px, py, pw, ph, 22);
  ctx.clip();
  ctx.fillStyle = 'rgba(74,102,112,.08)';
  for (let y = py + 60; y < py + ph; y += 54) ctx.fillRect(px, y, pw, 2);
  ctx.restore();

  // Acebo arriba a la izquierda.
  ctx.save();
  ctx.translate(px + 70, py + 70);
  ctx.rotate(-0.2);
  ctx.fillStyle = '#2f6b3e';
  ctx.beginPath();
  ctx.ellipse(-30, 0, 46, 18, -0.3, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#3d8450';
  ctx.beginPath();
  ctx.ellipse(32, -4, 46, 18, 0.25, 0, Math.PI * 2);
  ctx.fill();
  for (const [bx, by, col] of [
    [-6, 12, '#c8302c'],
    [12, 14, '#d9382f'],
    [3, -2, ROJO],
  ] as const) {
    ctx.fillStyle = col;
    ctx.beginPath();
    ctx.arc(bx, by, 11, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();

  // Estampilla con arbolito y matasellos.
  ctx.save();
  ctx.translate(px + pw - 120, py + 40);
  ctx.rotate(0.08);
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(0, 0, 96, 116);
  ctx.fillStyle = '#f8f1e6';
  for (let i = 0; i <= 8; i++) {
    for (const [x, y] of [
      [i * 12, 0],
      [i * 12, 116],
      [0, i * 14.5],
      [96, i * 14.5],
    ]) {
      ctx.beginPath();
      ctx.arc(x, y, 4, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  ctx.fillStyle = '#fdf3dc';
  ctx.fillRect(9, 9, 78, 98);
  ctx.strokeStyle = '#c8302c';
  ctx.lineWidth = 2.5;
  ctx.strokeRect(9, 9, 78, 98);
  ctx.fillStyle = '#2f6b3e';
  ctx.beginPath();
  ctx.moveTo(48, 20);
  ctx.lineTo(72, 74);
  ctx.lineTo(24, 74);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#8a4b2e';
  ctx.fillRect(44, 74, 8, 8);
  ctx.fillStyle = '#ffd23f';
  ctx.beginPath();
  ctx.arc(48, 20, 6, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#c8302c';
  ctx.font = '700 17px Jost';
  ctx.textAlign = 'center';
  ctx.fillText(String(d.anio), 48, 100);
  ctx.restore();
  ctx.save();
  ctx.translate(px + pw - 150, py + 130);
  ctx.rotate(-0.16);
  ctx.strokeStyle = 'rgba(29,78,87,.42)';
  ctx.lineWidth = 2.4;
  ctx.beginPath();
  ctx.arc(0, 0, 44, 0, Math.PI * 2);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(0, 0, 35, 0, Math.PI * 2);
  ctx.stroke();
  ctx.fillStyle = 'rgba(29,78,87,.55)';
  ctx.font = '700 13px Jost';
  ctx.textAlign = 'center';
  ctx.fillText('BOGOTÁ', 0, -3);
  ctx.fillText(`DIC · ${d.anio}`, 0, 15);
  ctx.beginPath();
  for (const y of [-14, 0, 14]) {
    ctx.moveTo(-150, y);
    for (let x = -150; x < -54; x += 16) ctx.quadraticCurveTo(x + 8, y - 8, x + 16, y);
  }
  ctx.stroke();
  ctx.restore();

  escribir(ctx, d, py, true);
  const centro = CENTRO;

  // Sello de lacre.
  const sy = cy + ch;
  const lacre = ctx.createRadialGradient(centro - 14, sy - 16, 6, centro, sy, 52);
  lacre.addColorStop(0, '#e0594f');
  lacre.addColorStop(0.62, '#a3211a');
  lacre.addColorStop(1, '#7d1712');
  ctx.save();
  ctx.shadowColor = 'rgba(0,0,0,.5)';
  ctx.shadowBlur = 18;
  ctx.shadowOffsetY = 8;
  ctx.fillStyle = lacre;
  ctx.beginPath();
  ctx.arc(centro, sy, 52, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
  ctx.fillStyle = 'rgba(255,230,220,.88)';
  ctx.font = 'italic 600 40px "Cormorant Garamond"';
  ctx.fillText('JP', centro, sy + 13);

  // Llamado a la acción (deja libre la franja de abajo para la interfaz de las historias).
  const y = 1700;
  ctx.fillStyle = '#ffd23f';
  ctx.font = '600 34px Jost';
  ctx.fillText('Agenda tu cita por WhatsApp', centro, y);
  ctx.fillStyle = '#f6efe4';
  ctx.font = '600 50px Jost';
  ctx.fillText(d.whatsapp, centro, y + 62);
  ctx.fillStyle = '#c9d6d3';
  ctx.font = '400 28px Jost';
  ctx.fillText(`Ábrela en ${d.web}`, centro, y + 108);

  return new Promise((ok) => c.toBlob((b) => ok(b), 'image/png'));
}
