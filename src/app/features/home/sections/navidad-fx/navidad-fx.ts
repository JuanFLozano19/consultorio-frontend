import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  ElementRef,
  afterNextRender,
  inject,
  signal,
  viewChild,
} from '@angular/core';
import { PapaNoel } from './papa-noel';
import { hoyTemporada, temporadaActiva } from '../../../../core/config/temporada';
import {
  consejoDelDia,
  esFinDeAnio,
  nombreDeCarta,
  saludoTemporada,
} from '../../../../core/config/adviento';

/** Chispitas: colores con contraste sobre fondo claro y oscuro. */
const CHISPAS = ['#f2b705', '#e2774a', '#2a8c82', '#c8553d', '#ffd23f'];

/**
 * Efectos de temporada: saludo de bienvenida (una vez por visita) y chispitas al tocar.
 * Solo en temporada; sin animaciones si la persona pidió reducir movimiento.
 */
@Component({
  selector: 'app-navidad-fx',
  imports: [PapaNoel],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <canvas #nieve class="nieve" aria-hidden="true"></canvas>
    <app-papa-noel
      #noel
      [titulo]="titulo"
      [mensaje]="mensaje"
      [para]="para"
      [consejo]="consejo"
      [fuegos]="fuegos"
    />
    <button
      type="button"
      class="otra-vez"
      [class.oculto]="noel.enEscena() || lejos()"
      (click)="noel.volar(true, true)"
      aria-label="Ver otra vez a Papá Noel con su carta"
    >
      <svg viewBox="0 0 60 50" aria-hidden="true">
        <path d="M4 40 Q14 6 40 8 Q54 12 56 30 L46 30 Q42 20 34 22 Z" fill="#c8302c" />
        <path d="M3 40 H40" stroke="#fff" stroke-width="9" stroke-linecap="round" />
        <circle cx="54" cy="33" r="6" fill="#fff" />
      </svg>
      <span>Ver a Papá Noel</span>
    </button>
    @if (sorpresa()) {
      <div class="sorpresa" role="status">🎁 ¡Encontraste la sorpresa! Feliz Navidad</div>
    }
  `,
  styles: `
    :host {
      position: fixed;
      inset: 0;
      pointer-events: none;
      z-index: 60;
    }
    .nieve {
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
    }
    .otra-vez {
      position: absolute;
      left: 18px;
      bottom: 22px;
      width: 56px;
      height: 56px;
      display: grid;
      place-items: center;
      border: 0;
      border-radius: 50%;
      background: radial-gradient(circle at 35% 30%, #2a6773, #13343b);
      box-shadow:
        0 0 0 2.5px #ffd23f,
        0 0 0 5px #c8302c,
        0 12px 26px -8px rgb(0 0 0 / 0.5);
      pointer-events: auto;
      cursor: pointer;
      transition:
        transform 160ms cubic-bezier(0.23, 1, 0.32, 1),
        opacity 300ms ease;
      animation: asoma 600ms cubic-bezier(0.34, 1.56, 0.64, 1) 2s both;
      svg {
        width: 32px;
        margin: 0 0 0 3px;
        overflow: visible;
        transform: rotate(-14deg);
        transition: transform 300ms cubic-bezier(0.34, 1.56, 0.64, 1);
      }
      span {
        position: absolute;
        left: calc(100% + 12px);
        padding: 7px 12px;
        border-radius: 10px;
        background: #13343b;
        color: #fbf8f3;
        font: 600 13px var(--body);
        white-space: nowrap;
        opacity: 0;
        transform: translateX(-6px);
        transition:
          opacity 180ms ease,
          transform 180ms cubic-bezier(0.23, 1, 0.32, 1);
        pointer-events: none;
      }
    }
    .otra-vez::after {
      content: '';
      position: absolute;
      inset: -5px;
      border-radius: 50%;
      border: 2px solid #ffd23f;
      animation: aro 2.6s ease-out infinite 3s;
    }
    @keyframes aro {
      0% {
        opacity: 0.9;
        transform: scale(1);
      }
      70%,
      100% {
        opacity: 0;
        transform: scale(1.35);
      }
    }
    .otra-vez:hover svg,
    .otra-vez:focus-visible svg {
      transform: rotate(8deg) scale(1.1);
    }
    .otra-vez:hover span,
    .otra-vez:focus-visible span {
      opacity: 1;
      transform: none;
    }
    .otra-vez:active {
      transform: scale(0.94);
    }
    .otra-vez.oculto {
      opacity: 0;
      pointer-events: none;
    }
    @keyframes asoma {
      from {
        opacity: 0;
        transform: translateY(20px) scale(0.8);
      }
    }
    @media (max-width: 560px) {
      .otra-vez {
        left: 14px;
        bottom: 20px;
        width: 50px;
        height: 50px;
      }
    }
    @media (prefers-reduced-motion: reduce) {
      .otra-vez,
      .otra-vez::after {
        animation: none;
      }
    }
    .sorpresa {
      position: absolute;
      left: 50%;
      bottom: 110px;
      transform: translateX(-50%);
      padding: 14px 22px;
      border-radius: 999px;
      background: #c8553d;
      color: #fff;
      font-weight: 600;
      white-space: nowrap;
      box-shadow: 0 16px 36px -12px rgb(0 0 0 / 0.5);
      animation: entra 500ms cubic-bezier(0.23, 1, 0.32, 1) both;
      z-index: 2;
    }
    @keyframes entra {
      from {
        opacity: 0;
        transform: translate(-50%, 20px) scale(0.94);
      }
    }
  `,
})
export class NavidadFx {
  private readonly hoy = hoyTemporada();
  private readonly saludo = saludoTemporada(this.hoy);
  private readonly anioNuevo = this.saludo.enfasis.startsWith('Año');
  /** 1–6 de enero: confeti dorado en vez de nieve. */
  private readonly enero = this.hoy.getMonth() === 0;
  private readonly reyes = this.enero && this.hoy.getDate() === 6;
  protected readonly titulo = this.reyes
    ? '¡Feliz Día de Reyes!'
    : this.anioNuevo
      ? '¡Feliz Año Nuevo!'
      : '¡La Navidad ha llegado!';
  protected readonly mensaje = this.reyes
    ? 'Hoy me despido hasta diciembre: gracias por celebrar la Navidad con nosotros. Que este año esté lleno de salud, calma y tiempo para los tuyos. En el consultorio del Dr. Jeison Patiño te esperamos con tiempo para escucharte.'
    : this.anioNuevo
      ? `Empieza ${this.hoy.getFullYear() + (this.enero ? 0 : 1)} cuidándote: agenda tu chequeo y arranca el año sabiendo cómo estás. En el consultorio del Dr. Jeison Patiño te esperamos con tiempo para escucharte.`
      : 'Papá Noel pasó a recordarte que el mejor regalo es tu salud: disfruta las fiestas comiendo con medida, moviéndote, descansando y celebrando sin pólvora. En el consultorio del Dr. Jeison Patiño te esperamos con tiempo para escucharte.';
  protected readonly consejo = consejoDelDia(this.hoy);
  protected readonly fuegos = esFinDeAnio(this.hoy);
  /** Quien abre un enlace compartido (#para=Ana, o el antiguo ?para=Ana) ve la carta con su nombre. */
  protected readonly para =
    typeof location === 'undefined'
      ? ''
      : nombreDeCarta(
          (window as { __paraCarta?: string }).__paraCarta ??
            new URLSearchParams(location.search).get('para'),
        );
  protected readonly sorpresa = signal(false);
  /** En celular el botón de Papá Noel solo aparece arriba, para no tapar contenido. */
  protected readonly lejos = signal(false);
  private readonly noel = viewChild.required<PapaNoel>('noel');
  private readonly lienzo = viewChild.required<ElementRef<HTMLCanvasElement>>('nieve');

  constructor() {
    const destroy = inject(DestroyRef);
    afterNextRender(() => {
      if (!temporadaActiva(this.hoy)) return;
      const clave = `papa-noel-${this.hoy.getFullYear()}-${this.reyes ? 'reyes' : this.anioNuevo ? 'an' : 'nav'}`;
      let primera = false;
      try {
        primera = !sessionStorage.getItem(clave);
        if (primera) sessionStorage.setItem(clave, '1');
      } catch {
        /* sin almacenamiento */
      }
      if (this.para) {
        // Quitar el nombre de la dirección para que no quede al recargar o al compartir de nuevo.
        const u = new URL(location.href);
        u.searchParams.delete('para');
        history.replaceState(history.state, '', u.pathname + u.search + u.hash);
      }
      // El show arranca cuando la página ya cargó y está desocupada, para no frenar la carga.
      let vuelo: ReturnType<typeof setTimeout> | undefined;
      let quitarNieve = () => {};
      const cancelarEspera = cuandoEsteLibre(() => {
        const lienzo = this.lienzo().nativeElement;
        quitarNieve = this.enero ? iniciarConfeti(lienzo) : iniciarNieve(lienzo);
        if (primera || this.para) vuelo = setTimeout(() => this.noel().volar(true), 400);
      });
      // Cada tanto vuelve a pasar a lo lejos, sin cartel, mientras la persona esté arriba.
      const repaso = setInterval(() => {
        if (document.visibilityState === 'visible' && scrollY < innerHeight * 0.8) {
          this.noel().volar(false);
        }
      }, 75000);
      const alDesplazar = () => this.lejos.set(innerWidth < 700 && scrollY > innerHeight * 0.5);
      addEventListener('scroll', alDesplazar, { passive: true });
      const raiz = document.documentElement;
      raiz.classList.add('temporada');
      const quitar = iniciarChispitas();
      const quitarSorpresa = iniciarSorpresaDelLogo(() => {
        this.sorpresa.set(true);
        setTimeout(() => this.sorpresa.set(false), 3200);
        this.noel().volar(true, true);
      });
      destroy.onDestroy(() => {
        cancelarEspera();
        clearTimeout(vuelo);
        clearInterval(repaso);
        removeEventListener('scroll', alDesplazar);
        this.noel().detener();
        raiz.classList.remove('temporada');
        quitarSorpresa();
        quitarNieve();
        quitar();
      });
    });
  }
}

/**
 * Ejecuta `hacer` cuando la página terminó de cargar y el navegador está desocupado
 * (como mínimo 1,5 s después de la carga). Devuelve cómo cancelarlo.
 */
function cuandoEsteLibre(hacer: () => void): () => void {
  let cancelado = false;
  let reloj: ReturnType<typeof setTimeout> | undefined;
  let idle = 0;
  const luego = () => {
    reloj = setTimeout(() => {
      const ric = window.requestIdleCallback;
      if (ric) idle = ric(() => !cancelado && hacer(), { timeout: 2500 });
      else if (!cancelado) hacer();
    }, 1500);
  };
  if (document.readyState === 'complete') luego();
  else addEventListener('load', luego, { once: true });
  return () => {
    cancelado = true;
    removeEventListener('load', luego);
    clearTimeout(reloj);
    if (idle) window.cancelIdleCallback?.(idle);
  };
}

/** Copitos suaves que caen; pocos, livianos y en pausa cuando la pestaña no se ve. */
function iniciarNieve(c: HTMLCanvasElement): () => void {
  if (
    matchMedia('(prefers-reduced-motion: reduce)').matches ||
    document.documentElement.classList.contains('sin-movimiento')
  )
    return () => {};
  const ctx = c.getContext('2d');
  if (!ctx) return () => {};
  const dpr = Math.min(2, devicePixelRatio || 1);
  let W = 0;
  let H = 0;
  const ajustar = () => {
    W = innerWidth;
    H = innerHeight;
    c.width = W * dpr;
    c.height = H * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  };
  ajustar();
  const n = Math.round(Math.min(46, Math.max(14, W / 32)));
  const copos = Array.from({ length: n }, () => ({
    x: Math.random() * W,
    y: Math.random() * H,
    r: 1.6 + Math.random() * 3.2,
    v: 0.25 + Math.random() * 0.6,
    f: Math.random() * Math.PI * 2,
    tipo: Math.random() > 0.65,
  }));
  let raf = 0;
  let ultimo = 0;
  const dibujar = (t: number) => {
    raf = requestAnimationFrame(dibujar);
    // 30 cuadros por segundo bastan para nieve que cae despacio y gastan la mitad.
    if (t - ultimo < 32) return;
    const k = ultimo ? Math.min(3, (t - ultimo) / 16.7) : 1;
    ultimo = t;
    ctx.clearRect(0, 0, W, H);
    for (const p of copos) {
      p.y += p.v * k;
      p.x += Math.sin(t / 1600 + p.f) * 0.35 * k;
      if (p.y > H + 8) {
        p.y = -8;
        p.x = Math.random() * W;
      }
      if (p.tipo) {
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(t / 3000 + p.f);
        ctx.strokeStyle = 'rgba(120,168,180,.55)';
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        for (let k = 0; k < 3; k++) {
          const a = (k * Math.PI) / 3;
          ctx.moveTo(Math.cos(a) * p.r * 1.9, Math.sin(a) * p.r * 1.9);
          ctx.lineTo(-Math.cos(a) * p.r * 1.9, -Math.sin(a) * p.r * 1.9);
        }
        ctx.stroke();
        ctx.restore();
      } else {
        ctx.fillStyle = 'rgba(160,196,206,.5)';
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r * 0.8, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  };
  const visibilidad = () => {
    cancelAnimationFrame(raf);
    if (document.visibilityState === 'visible') raf = requestAnimationFrame(dibujar);
  };
  raf = requestAnimationFrame(dibujar);
  addEventListener('resize', ajustar);
  document.addEventListener('visibilitychange', visibilidad);
  return () => {
    cancelAnimationFrame(raf);
    removeEventListener('resize', ajustar);
    document.removeEventListener('visibilitychange', visibilidad);
  };
}

/** Confeti dorado que cae despacio (1 al 6 de enero), con las mismas pausas que la nieve. */
function iniciarConfeti(c: HTMLCanvasElement): () => void {
  if (
    matchMedia('(prefers-reduced-motion: reduce)').matches ||
    document.documentElement.classList.contains('sin-movimiento')
  )
    return () => {};
  const ctx = c.getContext('2d');
  if (!ctx) return () => {};
  const dpr = Math.min(2, devicePixelRatio || 1);
  let W = 0;
  let H = 0;
  const ajustar = () => {
    W = innerWidth;
    H = innerHeight;
    c.width = W * dpr;
    c.height = H * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  };
  ajustar();
  const colores = ['#f2b705', '#e9c46a', '#e2774a', '#2a8c82', '#c8963f', '#f0b893'];
  const n = Math.round(Math.min(40, Math.max(12, W / 36)));
  const piezas = Array.from({ length: n }, (_, i) => ({
    x: Math.random() * W,
    y: Math.random() * H,
    w: 5 + Math.random() * 5,
    h: 2.5 + Math.random() * 3,
    v: 0.35 + Math.random() * 0.6,
    f: Math.random() * Math.PI * 2,
    giro: (Math.random() - 0.5) * 0.08,
    a: Math.random() * Math.PI,
    color: colores[i % colores.length],
    circulo: Math.random() > 0.75,
  }));
  let raf = 0;
  let ultimo = 0;
  const dibujar = (t: number) => {
    raf = requestAnimationFrame(dibujar);
    if (t - ultimo < 32) return;
    const k = ultimo ? Math.min(3, (t - ultimo) / 16.7) : 1;
    ultimo = t;
    ctx.clearRect(0, 0, W, H);
    for (const p of piezas) {
      p.y += p.v * k;
      p.x += Math.sin(t / 1400 + p.f) * 0.4 * k;
      p.a += p.giro * k;
      if (p.y > H + 10) {
        p.y = -10;
        p.x = Math.random() * W;
      }
      ctx.globalAlpha = 0.75;
      ctx.fillStyle = p.color;
      if (p.circulo) {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.h * 0.8, 0, Math.PI * 2);
        ctx.fill();
      } else {
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.a);
        // El ancho cambia con el giro para que parezca que da vueltas en el aire.
        ctx.fillRect(-p.w / 2, -p.h / 2, p.w * Math.abs(Math.cos(t / 700 + p.f)) + 1, p.h);
        ctx.restore();
      }
    }
    ctx.globalAlpha = 1;
  };
  const visibilidad = () => {
    cancelAnimationFrame(raf);
    if (document.visibilityState === 'visible') raf = requestAnimationFrame(dibujar);
  };
  raf = requestAnimationFrame(dibujar);
  addEventListener('resize', ajustar);
  document.addEventListener('visibilitychange', visibilidad);
  return () => {
    cancelAnimationFrame(raf);
    removeEventListener('resize', ajustar);
    document.removeEventListener('visibilitychange', visibilidad);
  };
}

/** Estrellitas que saltan donde la persona hace clic o toca. Devuelve cómo apagarlas. */
function iniciarChispitas(): () => void {
  if (
    matchMedia('(prefers-reduced-motion: reduce)').matches ||
    document.documentElement.classList.contains('sin-movimiento')
  )
    return () => {};
  const capa = document.createElement('div');
  capa.setAttribute('aria-hidden', 'true');
  capa.style.cssText = 'position:fixed;inset:0;pointer-events:none;z-index:70;overflow:hidden';
  document.body.appendChild(capa);
  let ultimo = 0;
  const alClic = (e: PointerEvent) => {
    const ahora = performance.now();
    if (ahora - ultimo < 120) return;
    ultimo = ahora;
    for (let i = 0; i < 10; i++) {
      const s = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
      s.setAttribute('viewBox', '0 0 24 24');
      s.innerHTML =
        '<path d="M12 0l2.6 9.4L24 12l-9.4 2.6L12 24l-2.6-9.4L0 12l9.4-2.6z" fill="currentColor"/>';
      const tam = 14 + Math.random() * 10;
      s.style.cssText = `position:absolute;left:${e.clientX - tam / 2}px;top:${e.clientY - tam / 2}px;width:${tam}px;height:${tam}px;color:${CHISPAS[i % CHISPAS.length]};filter:drop-shadow(0 1px 2px rgb(0 0 0 / .25))`;
      capa.appendChild(s);
      const ang = (Math.PI * 2 * i) / 10 + Math.random() * 0.5;
      const dist = 36 + Math.random() * 40;
      s.animate(
        [
          { transform: 'translate(0,0) scale(.6) rotate(0deg)', opacity: 1 },
          { opacity: 1, offset: 0.55 },
          {
            transform: `translate(${Math.cos(ang) * dist}px, ${Math.sin(ang) * dist + 14}px) scale(1) rotate(120deg)`,
            opacity: 0,
          },
        ],
        { duration: 650 + Math.random() * 200, easing: 'cubic-bezier(.23,1,.32,1)' },
      ).onfinish = () => s.remove();
    }
  };
  document.addEventListener('pointerdown', alClic, { passive: true });
  return () => {
    document.removeEventListener('pointerdown', alClic);
    capa.remove();
  };
}

const REGALOS = ['#e2774a', '#1d4e57', '#c8553d', '#4a6670', '#8a4b2e', '#2a8c82'];
const LAZOS = ['#ffd23f', '#f6efe4', '#f0b893'];

/** Si tocan el logo 5 veces seguidas, cae una lluvia de regalos. Devuelve cómo apagarla. */
function iniciarSorpresaDelLogo(avisar: () => void): () => void {
  let toques: number[] = [];
  const alClic = (e: Event) => {
    if (!(e.target as Element | null)?.closest?.('.brand__logo')) return;
    const ahora = performance.now();
    toques = [...toques.filter((t) => ahora - t < 2500), ahora];
    if (toques.length < 5) return;
    toques = [];
    avisar();
    if (!(
      matchMedia('(prefers-reduced-motion: reduce)').matches ||
      document.documentElement.classList.contains('sin-movimiento')
    ))
      lluviaDeRegalos();
  };
  document.addEventListener('click', alClic, true);
  return () => document.removeEventListener('click', alClic, true);
}

function lluviaDeRegalos(): void {
  const capa = document.createElement('div');
  capa.setAttribute('aria-hidden', 'true');
  capa.style.cssText = 'position:fixed;inset:0;pointer-events:none;z-index:80;overflow:hidden';
  document.body.appendChild(capa);
  const alto = innerHeight;
  for (let i = 0; i < 28; i++) {
    const tam = 26 + Math.random() * 26;
    const caja = REGALOS[i % REGALOS.length];
    const lazo = LAZOS[i % LAZOS.length];
    const d = document.createElement('div');
    d.style.cssText = `position:absolute;top:-70px;left:${Math.random() * 96}%;width:${tam}px;height:${tam}px`;
    d.innerHTML = `<svg viewBox="0 0 24 24" width="100%" height="100%"><rect x="3" y="9" width="18" height="13" rx="2" fill="${caja}"/><rect x="2" y="6" width="20" height="5" rx="1.5" fill="${caja}" opacity=".85"/><rect x="11" y="6" width="2.4" height="16" fill="${lazo}"/><path d="M12 6c-2.4-4.6-6-3.4-4.8-1.2S12 6 12 6zm0 0c2.4-4.6 6-3.4 4.8-1.2S12 6 12 6z" fill="${lazo}"/></svg>`;
    capa.appendChild(d);
    const giro = (Math.random() - 0.5) * 540;
    d.animate(
      [
        { transform: 'translateY(0) rotate(0deg)' },
        { transform: `translateY(${alto + 140}px) rotate(${giro}deg)` },
      ],
      {
        duration: 1800 + Math.random() * 1400,
        delay: Math.random() * 900,
        easing: 'cubic-bezier(.45,.05,.55,.95)',
        fill: 'both',
      },
    );
  }
  setTimeout(() => capa.remove(), 4300);
}
