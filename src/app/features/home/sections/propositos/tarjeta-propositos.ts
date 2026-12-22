/**
 * Dibuja la tarjeta «Mis propósitos de salud» para historias (1080×1920, PNG).
 * Se carga solo cuando alguien toca «Guardar para historias».
 */
import { cargarLogo, partirLineas } from '../adviento/postal';

const W = 1080;
const H = 1920;

export interface DatosTarjeta {
  nombre: string;
  anio: number;
  propositos: { emoji: string; texto: string }[];
  web: string;
}

function semilla(n: number): () => number {
  return () => {
    n = (n * 16807) % 2147483647;
    return (n - 1) / 2147483646;
  };
}

export async function dibujarTarjetaPropositos(d: DatosTarjeta): Promise<Blob | null> {
  await Promise.all([
    document.fonts.load('500 40px Jost'),
    document.fonts.load('700 40px Jost'),
    document.fonts.load('900 40px Jost'),
    document.fonts.load('italic 500 120px "Cormorant Garamond"'),
  ]).catch(() => undefined);
  const logo = await cargarLogo();
  const c = document.createElement('canvas');
  c.width = W;
  c.height = H;
  const ctx = c.getContext('2d');
  if (!ctx) return null;
  const azar = semilla(11 + d.nombre.length * 7 + d.propositos.length);

  // Fondo de noche con brillo dorado y confeti.
  const fondo = ctx.createLinearGradient(0, 0, 0, H);
  fondo.addColorStop(0, '#1d4e57');
  fondo.addColorStop(0.6, '#13343b');
  fondo.addColorStop(1, '#0d262b');
  ctx.fillStyle = fondo;
  ctx.fillRect(0, 0, W, H);
  const brillo = ctx.createRadialGradient(W / 2, 560, 20, W / 2, 560, 560);
  brillo.addColorStop(0, 'rgba(255,210,63,.32)');
  brillo.addColorStop(1, 'rgba(255,210,63,0)');
  ctx.fillStyle = brillo;
  ctx.fillRect(0, 0, W, 1100);
  const cols = ['#ffd23f', '#e2774a', '#8fd3c8', '#fbf8f3', '#f0b893'];
  for (let i = 0; i < 110; i++) {
    const x = azar() * W;
    const y = azar() * 880 + 60;
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(azar() * Math.PI);
    ctx.globalAlpha = 0.5 + azar() * 0.5;
    ctx.fillStyle = cols[i % cols.length];
    const w = 8 + azar() * 12;
    ctx.fillRect(-w / 2, -w / 4, w, w / 2);
    ctx.restore();
  }
  ctx.globalAlpha = 1;

  // Encabezado.
  if (logo) ctx.drawImage(logo, 80, 90, 56, 62);
  ctx.textAlign = 'left';
  ctx.fillStyle = '#f6efe4';
  ctx.font = 'italic 500 46px "Cormorant Garamond"';
  ctx.fillText('Dr. Jeison Patiño', 152, 128);
  ctx.font = '500 20px Jost';
  ctx.fillStyle = '#c9d6d3';
  ctx.fillText('MÉDICO GENERAL', 154, 160);

  // Título.
  ctx.textAlign = 'center';
  ctx.fillStyle = '#fbf8f3';
  ctx.font = '700 46px Jost';
  ctx.fillText('MIS PROPÓSITOS DE SALUD', W / 2, 390);
  ctx.save();
  ctx.shadowColor = 'rgba(255,210,63,.5)';
  ctx.shadowBlur = 50;
  ctx.fillStyle = '#ffd23f';
  ctx.font = '900 250px Jost';
  ctx.fillText(String(d.anio), W / 2, 640);
  ctx.restore();
  ctx.fillStyle = '#f0b893';
  ctx.font = 'italic 500 66px "Cormorant Garamond"';
  ctx.fillText(d.nombre ? `de ${d.nombre}` : 'Este año me cuido', W / 2, 755);

  // Tarjetas de propósitos.
  let y = 860;
  const x0 = 90;
  const ancho = W - 180;
  d.propositos.forEach((p, i) => {
    ctx.font = '600 42px Jost';
    const lineas = partirLineas(ctx, p.texto, ancho - 250).slice(0, 2);
    const alto = Math.max(170, 80 + lineas.length * 54);
    ctx.save();
    ctx.shadowColor = 'rgba(0,0,0,.35)';
    ctx.shadowBlur = 40;
    ctx.shadowOffsetY = 16;
    ctx.beginPath();
    ctx.roundRect(x0, y, ancho, alto, 34);
    ctx.fillStyle = '#fbf8f3';
    ctx.fill();
    ctx.restore();
    // número
    ctx.fillStyle = '#ffd23f';
    ctx.beginPath();
    ctx.arc(x0 + 80, y + alto / 2, 46, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#13343b';
    ctx.font = '900 50px Jost';
    ctx.fillText(String(i + 1), x0 + 80, y + alto / 2 + 18);
    // emoji y texto
    ctx.font = '64px sans-serif';
    ctx.fillText(p.emoji, x0 + 190, y + alto / 2 + 22);
    ctx.textAlign = 'left';
    ctx.fillStyle = '#13343b';
    ctx.font = '600 42px Jost';
    const ty = y + alto / 2 - ((lineas.length - 1) * 54) / 2 + 15;
    lineas.forEach((l, k) => ctx.fillText(l, x0 + 250, ty + k * 54));
    ctx.textAlign = 'center';
    y += alto + 34;
  });

  // Cierre.
  y = Math.max(y + 50, 1520);
  ctx.fillStyle = '#e8efec';
  ctx.font = '500 36px Jost';
  ctx.fillText('Me lo propongo y lo voy a cumplir 💛', W / 2, y);
  ctx.fillStyle = '#b9c9c6';
  ctx.font = '500 26px Jost';
  ctx.fillText(`Haz los tuyos en ${d.web}`, W / 2, y + 58);
  ctx.fillStyle = '#ffd23f';
  ctx.font = '700 24px Jost';
  ctx.fillText('CON TIEMPO PARA ESCUCHARTE', W / 2, y + 112);

  return new Promise((r) => c.toBlob((b) => r(b), 'image/png'));
}
