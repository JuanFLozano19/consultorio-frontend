/**
 * Tarjeta para regalar en una fecha especial (1080×1920, PNG, para historias o WhatsApp).
 * Se carga solo cuando alguien toca «Guardar tarjeta». Nada sale del navegador.
 */
import { cargarLogo, partirLineas } from '../adviento/postal';

const W = 1080;
const H = 1920;

export interface DatosTarjetaFecha {
  titulo: string;
  emoji: string;
  texto: string;
  para: string;
  de: string;
  colores: [string, string];
  decor: string[];
  web: string;
}

function semilla(n: number): () => number {
  return () => {
    n = (n * 16807) % 2147483647;
    return (n - 1) / 2147483646;
  };
}

export async function dibujarTarjetaFecha(d: DatosTarjetaFecha): Promise<Blob | null> {
  await Promise.all([
    document.fonts.load('500 40px Jost'),
    document.fonts.load('800 40px Jost'),
    document.fonts.load('italic 500 120px "Cormorant Garamond"'),
    document.fonts.load('italic 600 120px "Cormorant Garamond"'),
  ]).catch(() => undefined);
  const logo = await cargarLogo();
  const c = document.createElement('canvas');
  c.width = W;
  c.height = H;
  const ctx = c.getContext('2d');
  if (!ctx) return null;
  const azar = semilla(7 + d.titulo.length * 13);

  // Fondo con los colores de la fecha.
  const fondo = ctx.createLinearGradient(0, 0, W, H);
  fondo.addColorStop(0, d.colores[0]);
  fondo.addColorStop(1, d.colores[1]);
  ctx.fillStyle = fondo;
  ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = 'rgba(0,0,0,.22)';
  ctx.fillRect(0, 0, W, H);
  const brillo = ctx.createRadialGradient(W / 2, 560, 20, W / 2, 560, 620);
  brillo.addColorStop(0, 'rgba(255,255,255,.28)');
  brillo.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = brillo;
  ctx.fillRect(0, 0, W, 1200);

  // Íconos de la fecha alrededor.
  ctx.textAlign = 'center';
  for (let i = 0; i < 26; i++) {
    const arriba = i % 2 === 0;
    const x = azar() * W;
    const y = arriba ? 200 + azar() * 260 : 1480 + azar() * 260;
    ctx.save();
    ctx.globalAlpha = 0.35 + azar() * 0.4;
    ctx.translate(x, y);
    ctx.rotate((azar() - 0.5) * 0.8);
    ctx.font = `${40 + azar() * 46}px sans-serif`;
    ctx.fillText(d.decor[i % d.decor.length], 0, 0);
    ctx.restore();
  }

  // Encabezado.
  if (logo) ctx.drawImage(logo, 80, 90, 56, 62);
  ctx.textAlign = 'left';
  ctx.fillStyle = '#fbf8f3';
  ctx.font = 'italic 500 46px "Cormorant Garamond"';
  ctx.fillText('Dr. Jeison Patiño', 152, 128);
  ctx.font = '500 20px Jost';
  ctx.fillStyle = 'rgba(251,248,243,.8)';
  ctx.fillText('MÉDICO GENERAL', 154, 160);

  // Emoji grande y título.
  ctx.textAlign = 'center';
  ctx.font = '190px sans-serif';
  ctx.fillText(d.emoji, W / 2, 640);
  ctx.fillStyle = '#ffffff';
  ctx.font = '800 68px Jost';
  const tit = partirLineas(ctx, d.titulo, W - 160).slice(0, 2);
  tit.forEach((l, i) => ctx.fillText(l, W / 2, 790 + i * 80));
  let y = 790 + tit.length * 80 + 40;

  if (d.para) {
    ctx.fillStyle = '#ffe9a0';
    ctx.font = 'italic 600 78px "Cormorant Garamond"';
    ctx.fillText(`Para ${d.para}`, W / 2, y + 40);
    y += 110;
  }

  // Tarjeta con el mensaje.
  ctx.font = 'italic 500 58px "Cormorant Garamond"';
  const lineas = partirLineas(ctx, d.texto, W - 300).slice(0, 6);
  const alto = 120 + lineas.length * 72 + (d.de ? 90 : 0);
  ctx.save();
  ctx.shadowColor = 'rgba(0,0,0,.35)';
  ctx.shadowBlur = 50;
  ctx.shadowOffsetY = 20;
  ctx.beginPath();
  ctx.roundRect(100, y, W - 200, alto, 40);
  ctx.fillStyle = '#fbf8f3';
  ctx.fill();
  ctx.restore();
  ctx.fillStyle = '#13343b';
  lineas.forEach((l, i) => ctx.fillText(l, W / 2, y + 100 + i * 72));
  if (d.de) {
    ctx.fillStyle = d.colores[0];
    ctx.font = '600 38px Jost';
    ctx.fillText(`Con cariño, ${d.de}`, W / 2, y + 100 + lineas.length * 72 + 40);
  }

  // Cierre.
  ctx.fillStyle = 'rgba(251,248,243,.85)';
  ctx.font = '500 26px Jost';
  ctx.fillText(`Haz la tuya en ${d.web}`, W / 2, 1800);
  ctx.fillStyle = '#ffd23f';
  ctx.font = '700 24px Jost';
  ctx.fillText('CON TIEMPO PARA ESCUCHARTE', W / 2, 1848);

  return new Promise((r) => c.toBlob((b) => r(b), 'image/png'));
}
