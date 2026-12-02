import {
  ChangeDetectionStrategy,
  Component,
  computed,
  ElementRef,
  inject,
  input,
  output,
  signal,
  viewChild,
} from '@angular/core';
import { DomSanitizer } from '@angular/platform-browser';
import { SITE } from '../../../../core/config/site.config';

/** Reno galopando (mira a la izquierda). El primero lleva la nariz roja que brilla. */
function reno(x: number, roja: boolean, k: number): string {
  return `<g transform="translate(${x} 0)"><g class="reno" style="--d:${k * 0.11}s">
    <g class="pata pata--a" style="--d:${k * 0.11}s"><path d="M-18 8 L-25 24 L-22 33" /><path d="M-9 9 L-6 33" /></g>
    <g class="pata pata--b" style="--d:${k * 0.11}s"><path d="M20 8 L14 33" /><path d="M29 6 L36 22 L33 32" /></g>
    <path d="M-30 -4 C-30 -16 -10 -18 10 -16 C28 -15 39 -10 39 1 C39 12 26 16 8 15 C-10 15 -30 12 -30 -4Z" fill="url(#pn-pelo)" stroke="none" />
    <ellipse cx="2" cy="9" rx="22" ry="5.5" fill="#dcb88e" opacity=".85" stroke="none" />
    <rect x="-2" y="-18" width="24" height="12" rx="3" fill="#2f6b3e" stroke="#ffd23f" stroke-width="1.6" />
    <ellipse cx="40" cy="-6" rx="5.5" ry="4.5" fill="#f6efe4" stroke="none" />
    <path d="M-28 -6 C-34 -18 -38 -28 -40 -36 L-28 -40 C-26 -30 -20 -18 -13 -10 Z" fill="url(#pn-pelo)" stroke="none" />
    <ellipse cx="-44" cy="-41" rx="12.5" ry="9" fill="#8a5a3b" stroke="none" transform="rotate(-14 -44 -41)" />
    <ellipse cx="-56" cy="-36" rx="8.5" ry="6.2" fill="#76492b" stroke="none" />
    <circle cx="-63.5" cy="-37" r="${roja ? 5 : 3.6}" fill="${roja ? '#ff3b2e' : '#2b1a10'}" stroke="none" ${roja ? 'class="nariz"' : ''} />
    <circle cx="-47" cy="-45" r="2.3" fill="#1b1b1b" stroke="none" /><circle cx="-47.8" cy="-45.8" r=".8" fill="#fff" stroke="none" />
    <path d="M-37 -47 q9 -7 14 -2 q-6 5 -14 2z" fill="#76492b" stroke="none" />
    <path d="M-43 -49 q-2 -12 -10 -19 M-47 -61 q-7 0 -10 -7 M-38 -49 q4 -13 12 -17 M-30 -61 q2 -7 9 -7" stroke="#ead2aa" stroke-width="3.2" fill="none" />
    <path d="M-35 -25 q11 9 22 2" stroke="#c8302c" stroke-width="5.5" fill="none" />
    <g class="campanas"><circle cx="-31" cy="-18" r="3.3" /><circle cx="-23" cy="-15.5" r="3.3" /><circle cx="-15" cy="-18" r="3.3" /></g>
  </g></g>`;
}

const TRINEO = `
<svg viewBox="-80 -145 520 190" width="100%" height="100%" overflow="visible">
  <defs>
    <linearGradient id="pn-pelo" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#a06a43" /><stop offset="1" stop-color="#6e4428" /></linearGradient>
    <linearGradient id="pn-trineo" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e0443a" /><stop offset="1" stop-color="#9e2019" /></linearGradient>
  </defs>
  <g stroke="#7a2a1f" stroke-width="1.8" fill="none">
    <path d="M326 -48 Q220 -36 -24 -20" /><path d="M326 -48 Q230 -30 76 -20" /><path d="M326 -48 Q250 -26 176 -20" />
  </g>
  <g stroke="#4a2f1f" stroke-width="4.5" stroke-linecap="round" fill="none">
    ${reno(0, true, 0)}${reno(100, false, 1)}${reno(200, false, 2)}
  </g>
  <g transform="translate(270 0)">
    <path d="M92 -58 q-8 -36 22 -44 q32 4 26 42z" fill="#2f6b3e" />
    <rect x="98" y="-108" width="22" height="18" rx="3" fill="#e2774a" /><rect x="106" y="-108" width="5" height="18" fill="#ffd23f" />
    <rect x="118" y="-100" width="16" height="13" rx="2" fill="#8fd3c8" /><rect x="124" y="-100" width="4" height="13" fill="#fff" />
    <path d="M100 -112 q4 -8 9 -2 q5 -6 9 2" stroke="#ffd23f" stroke-width="3" fill="none" />
    <circle cx="66" cy="-62" r="27" fill="#c8302c" />
    <path d="M66 -89 v52" stroke="#fff" stroke-width="7" />
    <rect x="40" y="-58" width="52" height="8" fill="#1b1b1b" /><rect x="60" y="-60" width="12" height="12" rx="2" fill="none" stroke="#ffd23f" stroke-width="3" />
    <path d="M86 -72 q-6 20 -28 24" stroke="#c8302c" stroke-width="10" fill="none" stroke-linecap="round" /><circle cx="56" cy="-48" r="6" fill="#1d4e57" />
    <circle cx="66" cy="-101" r="15.5" fill="#f5cba7" />
    <circle cx="55" cy="-99" r="3.6" fill="#f29b8b" opacity=".8" /><circle cx="77" cy="-99" r="3.6" fill="#f29b8b" opacity=".8" />
    <path d="M49 -98 q-3 24 17 31 q20 -7 17 -31 q-7 7 -17 7 q-10 0 -17 -7z" fill="#fff" />
    <path d="M57 -94 q5 4 9 -1 q4 5 9 1" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round" />
    <path d="M57 -106 q3 -3 6 0 M69 -106 q3 -3 6 0" stroke="#2b1b12" stroke-width="2" fill="none" stroke-linecap="round" />
    <g class="gorro">
      <path d="M50 -109 Q58 -138 84 -128 Q98 -120 103 -104 L92 -105 Q85 -115 80 -110 Z" fill="#c8302c" />
      <circle cx="102" cy="-101" r="6.5" fill="#fff" />
    </g>
    <path d="M49 -109 H83" stroke="#fff" stroke-width="7.5" stroke-linecap="round" />
    <g class="brazo"><path d="M44 -76 q-20 -12 -22 -34" stroke="#c8302c" stroke-width="11" fill="none" stroke-linecap="round" /><circle cx="22" cy="-112" r="7" fill="#fff" /><circle cx="22" cy="-119" r="6.5" fill="#1d4e57" /></g>
    <path d="M10 -48 H136 C153 -48 157 -30 151 -14 C145 4 131 8 113 8 H40 C20 8 8 -2 4 -18 C1 -30 -14 -34 -16 -46 C-18 -58 -4 -63 5 -54 Z" fill="url(#pn-trineo)" />
    <path d="M10 -48 H136" stroke="#ffd23f" stroke-width="4" stroke-linecap="round" />
    <path d="M38 -28 q14 -14 28 0 q14 14 28 0 q14 -14 28 0" stroke="#ffd23f" stroke-width="2.6" fill="none" stroke-linecap="round" />
    <circle cx="-6" cy="-52" r="3" fill="#ffd23f" />
    <path d="M36 8 v15 M118 8 v15" stroke="#ffd23f" stroke-width="5" />
    <path d="M-26 24 H142 Q162 24 160 6 M-26 24 q-14 0 -14 -11 q0 -8 8 -8" stroke="#ffd23f" stroke-width="5.5" fill="none" stroke-linecap="round" />
  </g>
</svg>`;

/** Regalo que Papá Noel suelta: al caer se abre y de ahí sale el mensaje. */
const REGALO = `
<svg viewBox="0 0 80 80" width="100%" height="100%" overflow="visible">
  <rect x="10" y="34" width="60" height="42" rx="4" fill="#c8302c" />
  <rect x="35" y="34" width="10" height="42" fill="#ffd23f" />
  <g class="tapa">
    <rect x="5" y="22" width="70" height="14" rx="3" fill="#e0443a" />
    <rect x="35" y="22" width="10" height="14" fill="#ffd23f" />
    <path d="M40 22 C26 4 14 14 28 22 Z M40 22 C54 4 66 14 52 22 Z" fill="#ffd23f" stroke="#d9a400" stroke-width="1.5" />
  </g>
</svg>`;

const CONFETI = ['#ffd23f', '#e2774a', '#8fd3c8', '#f6efe4', '#c8302c', '#2f6b3e'];

/**
 * Papá Noel en su trineo. Con cartel: cae la noche, cruza saludando, suelta un regalo,
 * el regalo se abre y sale el mensaje; luego su silueta pasa frente a la luna.
 * Sin cartel: solo cruza el cielo de pasada.
 */
@Component({
  selector: 'app-papa-noel',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { '(document:keydown.escape)': 'cerrar()' },
  template: `
    <div class="noche" [class.on]="noche()" (click)="cerrar()" aria-hidden="true">
      <div class="luna"></div>
      @for (e of estrellas; track $index) {
        <i [style.left.%]="e.x" [style.top.%]="e.y" [style.--k]="e.k"></i>
      }
    </div>
    @if (cartel()) {
      <div class="cartel" [class.sale]="saliendo()" role="dialog" aria-labelledby="pn-titulo">
        <span class="gorrito" aria-hidden="true">
          <svg viewBox="0 0 60 50">
            <path d="M4 40 Q14 6 40 8 Q54 12 56 30 L46 30 Q42 20 34 22 Z" fill="#c8302c" />
            <path d="M3 40 H40" stroke="#fff" stroke-width="9" stroke-linecap="round" />
            <circle cx="54" cy="33" r="6" fill="#fff" />
          </svg>
        </span>
        <span class="luces" aria-hidden="true">
          @for (c of luces; track $index) {
            <i [style.background]="c" [style.--k]="$index"></i>
          }
        </span>
        <h2 id="pn-titulo" [attr.aria-label]="titulo()">
          @for (p of palabras(); track $index) {
            <span class="palabra" aria-hidden="true">
              @for (l of p; track $index) {
                <span class="letra" [style.--i]="l.i">{{ l.c }}</span>
              }
            </span>
            {{ ' ' }}
          }
        </h2>
        <p class="msg">{{ mensaje() }}</p>
        <div class="acciones">
          <a class="btn agendar" [href]="wa" target="_blank" rel="noopener" data-clic="whatsapp"
            >Agendar mi cita</a
          >
          <button type="button" class="btn seguir" (click)="cerrar()">Seguir viendo</button>
        </div>
        <p class="firma">Con cariño, Dr. Jeison Patiño · Con tiempo para escucharte</p>
      </div>
    }
    <div #cielo class="cielo" aria-hidden="true">
      <div #silueta class="trineo silueta" [innerHTML]="dibujo"></div>
      <div #trineo class="trineo" [innerHTML]="dibujo"></div>
      <div #burbuja class="jojo"><span>¡Jo, jo, jo!</span></div>
      <div #regalo class="regalo" [innerHTML]="dibujoRegalo"></div>
    </div>
  `,
  styles: `
    :host {
      position: fixed;
      inset: 0;
      pointer-events: none;
      z-index: 65;
    }
    .noche {
      position: absolute;
      inset: 0;
      background: radial-gradient(120% 90% at 50% 0%, rgb(13 37 48 / 0.8), rgb(8 22 30 / 0.88));
      opacity: 0;
      transition: opacity 700ms ease;
      i {
        position: absolute;
        width: 3px;
        height: 3px;
        border-radius: 50%;
        background: #fff6d8;
        animation: titila 2.4s ease-in-out infinite;
        animation-delay: calc(var(--k) * -1s);
      }
    }
    .noche.on {
      opacity: 1;
      pointer-events: auto;
    }
    .luna {
      position: absolute;
      right: 9vw;
      top: 96px;
      width: 120px;
      aspect-ratio: 1;
      border-radius: 50%;
      background: radial-gradient(circle at 38% 36%, #fffbea, #f4e6b8 60%, #e8d49a);
      box-shadow:
        0 0 40px 10px rgb(255 240 190 / 0.35),
        0 0 120px 40px rgb(255 240 190 / 0.12);
    }
    @keyframes titila {
      50% {
        opacity: 0.2;
        transform: scale(0.6);
      }
    }
    .cielo {
      position: absolute;
      inset: 0;
      overflow: hidden;
    }
    .trineo {
      position: absolute;
      left: 0;
      top: 0;
      width: min(540px, 82vw);
      aspect-ratio: 520 / 190;
      will-change: transform;
      filter: drop-shadow(0 12px 16px rgb(0 0 0 / 0.28));
      transform: translate(-9999px, 0);
    }
    .trineo.silueta {
      width: 150px;
      filter: brightness(0) opacity(0.85);
    }
    .trineo ::ng-deep .reno {
      animation: trote 0.36s ease-in-out infinite alternate;
      animation-delay: var(--d);
    }
    .trineo ::ng-deep .pata {
      transform-box: fill-box;
      transform-origin: 50% 0;
      animation: galope 0.36s ease-in-out infinite alternate;
      animation-delay: var(--d);
    }
    .trineo ::ng-deep .pata--b {
      animation-direction: alternate-reverse;
    }
    .trineo ::ng-deep .campanas {
      fill: #ffd23f;
      stroke: #b8860b;
      stroke-width: 0.8;
    }
    .trineo ::ng-deep .nariz {
      animation: nariz 0.5s ease-in-out infinite alternate;
    }
    .trineo ::ng-deep .brazo {
      transform-box: fill-box;
      transform-origin: 100% 100%;
      animation: saluda 0.45s ease-in-out infinite alternate;
    }
    .trineo ::ng-deep .gorro {
      transform-box: fill-box;
      transform-origin: 0% 100%;
      animation: gorro 0.72s ease-in-out infinite alternate;
    }
    @keyframes trote {
      to {
        transform: translateY(-5px);
      }
    }
    @keyframes galope {
      from {
        transform: rotate(-26deg);
      }
      to {
        transform: rotate(26deg);
      }
    }
    @keyframes nariz {
      to {
        fill: #ff9a8a;
        filter: drop-shadow(0 0 8px #ff4a3a);
      }
    }
    @keyframes saluda {
      to {
        transform: rotate(-20deg);
      }
    }
    @keyframes gorro {
      to {
        transform: rotate(6deg);
      }
    }
    .jojo {
      position: absolute;
      left: 0;
      top: 0;
      transform: translate(-9999px, 0);
      span {
        display: block;
        padding: 9px 18px;
        border-radius: 20px 20px 20px 4px;
        background: #fff;
        color: #c8302c;
        font: 700 21px var(--body);
        white-space: nowrap;
        box-shadow: 0 10px 24px -8px rgb(0 0 0 / 0.4);
        opacity: 0;
        transform: scale(0.6) translateY(8px);
        transform-origin: 0 100%;
        transition:
          opacity 220ms ease,
          transform 320ms cubic-bezier(0.34, 1.56, 0.64, 1);
      }
      &.ve span {
        opacity: 1;
        transform: none;
      }
    }
    .regalo {
      position: absolute;
      left: 0;
      top: 0;
      width: 72px;
      height: 72px;
      opacity: 0;
      filter: drop-shadow(0 8px 10px rgb(0 0 0 / 0.3));
    }
    .regalo ::ng-deep .tapa {
      transform-box: fill-box;
      transform-origin: 50% 100%;
    }
    .cartel {
      position: absolute;
      left: 50%;
      top: 150px;
      width: min(520px, calc(100vw - 28px));
      transform: translateX(-50%);
      padding: 42px 30px 24px;
      border-radius: 28px;
      background: #13343b;
      background-image:
        radial-gradient(rgb(246 239 228 / 0.1) 2px, transparent 2.5px),
        linear-gradient(160deg, #1d4e57, #13343b);
      background-size:
        18px 18px,
        auto;
      color: #f6efe4;
      text-align: center;
      box-shadow:
        0 0 0 4px #c8302c,
        0 0 0 9px #ffd23f,
        0 0 60px 10px rgb(255 210 63 / 0.25),
        0 40px 80px -20px rgb(0 0 0 / 0.6);
      z-index: 2;
      pointer-events: auto;
      animation: brota 760ms cubic-bezier(0.34, 1.4, 0.64, 1) both;
    }
    .cartel.sale {
      animation: sube 360ms ease-in both;
    }
    @keyframes brota {
      from {
        opacity: 0;
        transform: translate(-50%, 90px) scale(0.2);
      }
      40% {
        opacity: 1;
      }
    }
    @keyframes sube {
      to {
        opacity: 0;
        transform: translate(-50%, -24px) scale(0.96);
      }
    }
    .gorrito {
      position: absolute;
      left: -22px;
      top: -30px;
      width: 78px;
      transform: rotate(-24deg);
      filter: drop-shadow(0 4px 6px rgb(0 0 0 / 0.3));
    }
    .luces {
      position: absolute;
      left: 48px;
      right: 18px;
      top: 14px;
      display: flex;
      justify-content: space-between;
      i {
        width: 10px;
        height: 14px;
        border-radius: 50%;
        animation: prende 1.4s ease-in-out infinite;
        animation-delay: calc(var(--k) * 0.12s);
      }
    }
    @keyframes prende {
      50% {
        opacity: 0.3;
      }
    }
    h2 {
      margin: 10px 0 12px;
      font-family: var(--display);
      font-weight: 400;
      font-style: italic;
      font-size: clamp(36px, 7vw, 50px);
      line-height: 1.05;
      color: #ffd23f;
      text-shadow: 0 0 18px rgb(255 210 63 / 0.35);
    }
    .palabra {
      display: inline-block;
      white-space: nowrap;
    }
    .letra {
      display: inline-block;
      animation: letra 520ms cubic-bezier(0.34, 1.56, 0.64, 1) both;
      animation-delay: calc(300ms + var(--i) * 38ms);
    }
    @keyframes letra {
      from {
        opacity: 0;
        transform: translateY(18px) scale(0.6);
      }
    }
    .msg {
      margin: 0 auto;
      max-width: 430px;
      font-size: 17px;
      line-height: 1.5;
      animation: aparece 500ms ease-out 900ms both;
    }
    .acciones {
      display: flex;
      flex-wrap: wrap;
      justify-content: center;
      gap: 10px;
      margin-top: 22px;
      animation: aparece 500ms ease-out 1100ms both;
    }
    @keyframes aparece {
      from {
        opacity: 0;
        transform: translateY(10px);
      }
    }
    .agendar {
      background: #137a3d;
      color: #fff;
    }
    .seguir {
      background: transparent;
      color: #f6efe4;
      border: 1.5px solid rgb(246 239 228 / 0.5);
    }
    .btn {
      transition: transform 160ms cubic-bezier(0.23, 1, 0.32, 1);
    }
    .btn:active {
      transform: scale(0.97);
    }
    .firma {
      margin: 18px 0 0;
      font-size: 13px;
      opacity: 0.75;
    }
    @media (prefers-reduced-motion: reduce) {
      .cartel,
      .cartel.sale,
      .luces i,
      .letra,
      .msg,
      .acciones,
      .noche i {
        animation: none;
      }
    }
    @media (max-width: 560px) {
      .luna {
        width: 64px;
        top: 34px;
        right: 22px;
      }
      .cartel {
        top: 118px;
        padding: 40px 20px 20px;
      }
      .gorrito {
        left: -12px;
        top: -26px;
        width: 62px;
      }
      .msg {
        font-size: 15px;
      }
      .firma {
        display: none;
      }
    }
  `,
})
export class PapaNoel {
  readonly titulo = input('¡La Navidad ha llegado!');
  readonly mensaje = input('');
  readonly cerrado = output<void>();

  // Dibujos fijos hechos por nosotros (no vienen del usuario): se marcan como seguros para conservar el SVG.
  private readonly san = inject(DomSanitizer);
  protected readonly dibujo = this.san.bypassSecurityTrustHtml(TRINEO);
  protected readonly dibujoRegalo = this.san.bypassSecurityTrustHtml(REGALO);
  protected readonly cartel = signal(false);
  protected readonly saliendo = signal(false);
  protected readonly noche = signal(false);
  protected readonly luces = Array.from(
    { length: 13 },
    (_, i) => ['#ffd23f', '#e2774a', '#8fd3c8', '#f0b893', '#fff6d8'][i % 5],
  );
  protected readonly estrellas = Array.from({ length: 46 }, () => ({
    x: Math.random() * 100,
    y: Math.random() * 70,
    k: Math.random() * 2.4,
  }));
  /** Título partido en letras para que aparezcan una a una sin cortar palabras. */
  protected readonly palabras = computed(() => {
    let i = 0;
    return this.titulo()
      .split(' ')
      .map((p) => [...p].map((c) => ({ c, i: i++ })));
  });
  protected readonly wa = `https://wa.me/${SITE.contact.whatsapp}?text=${encodeURIComponent(
    'Hola Dr. Patiño, quiero agendar una cita antes de las fiestas.',
  )}`;

  private readonly cielo = viewChild.required<ElementRef<HTMLElement>>('cielo');
  private readonly trineo = viewChild.required<ElementRef<HTMLElement>>('trineo');
  private readonly silueta = viewChild.required<ElementRef<HTMLElement>>('silueta');
  private readonly burbuja = viewChild.required<ElementRef<HTMLElement>>('burbuja');
  private readonly caja = viewChild.required<ElementRef<HTMLElement>>('regalo');
  private raf = 0;
  private relojes: ReturnType<typeof setTimeout>[] = [];

  volar(conCartel = true): void {
    this.detener();
    const reducir = matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (conCartel) this.noche.set(true);
    if (reducir) {
      if (conCartel) this.mostrarCartel();
      return;
    }

    const el = this.trineo().nativeElement;
    const jo = this.burbuja().nativeElement;
    const ancho = el.getBoundingClientRect().width;
    const s = ancho / 520; // píxeles por unidad del dibujo
    const W = innerWidth;
    const H = innerHeight;
    const movil = W < 700;
    const dur = movil ? 5600 : 7200;
    const y0 = H * (movil ? 0.1 : 0.12);
    const amp = H * (movil ? 0.2 : 0.26);
    const pos = (k: number) => ({
      x: W + 40 - k * (W + ancho + 160),
      y: y0 + Math.sin(k * Math.PI) * amp + Math.sin(k * Math.PI * 5) * 10,
    });
    const inicio = performance.now() + (conCartel ? 450 : 0);
    let soltado = false;
    let giro = 0;
    const polvo = new Polvo(this.cielo().nativeElement);
    const paso = (ahora: number) => {
      const k = Math.max(0, Math.min(1, (ahora - inicio) / dur));
      const { x, y } = pos(k);
      const sig = pos(Math.min(1, k + 0.004));
      const meta = (-Math.atan2(sig.y - y, x - sig.x) * 180) / Math.PI;
      giro += (Math.max(-14, Math.min(14, meta)) - giro) * 0.12;
      el.style.transform = `translate(${x}px, ${y}px) rotate(${giro}deg)`;
      // La estela sale de los patines del trineo.
      if (k > 0) polvo.soltar(x + (430 + 80) * s, y + (24 + 145) * s);
      jo.classList.toggle('ve', k > 0.1 && k < 0.42);
      jo.style.transform = `translate(${x + (300 + 80) * s}px, ${y - 30}px)`;
      if (conCartel && !soltado && k > 0.3) {
        soltado = true;
        this.soltarRegalo(x + (380 + 80) * s, y + (-60 + 145) * s, movil);
      }
      if (k < 1) this.raf = requestAnimationFrame(paso);
      else {
        el.style.transform = 'translate(-9999px, 0)';
        jo.classList.remove('ve');
        if (conCartel && this.cartel()) this.pasarFrenteALaLuna();
      }
    };
    this.raf = requestAnimationFrame(paso);
  }

  /** El regalo cae girando, rebota, se abre con un destello y de ahí brota el cartel. */
  private soltarRegalo(sx: number, sy: number, movil: boolean): void {
    const caja = this.caja().nativeElement;
    const lx = innerWidth / 2 - 36;
    const ly = (movil ? 118 : 150) + 170;
    const caida = caja.animate(
      [
        { transform: `translate(${sx}px, ${sy}px) rotate(0deg) scale(.6)`, opacity: 0 },
        {
          transform: `translate(${sx - 30}px, ${sy + 10}px) rotate(-20deg) scale(.8)`,
          opacity: 1,
          offset: 0.12,
        },
        {
          transform: `translate(${lx}px, ${ly}px) rotate(-372deg) scale(1)`,
          opacity: 1,
          offset: 0.72,
          easing: 'ease-out',
        },
        {
          transform: `translate(${lx}px, ${ly - 22}px) rotate(-360deg) scale(1.04, .96)`,
          opacity: 1,
          offset: 0.84,
          easing: 'ease-in',
        },
        { transform: `translate(${lx}px, ${ly}px) rotate(-360deg) scale(1.08, .9)`, opacity: 1 },
      ],
      { duration: 1250, easing: 'cubic-bezier(.45,0,.8,.5)', fill: 'forwards' },
    );
    caida.onfinish = () => {
      caja
        .querySelector<SVGGElement>('.tapa')
        ?.animate(
          [{ transform: 'none' }, { transform: 'translate(26px,-60px) rotate(38deg)', opacity: 0 }],
          { duration: 520, easing: 'cubic-bezier(.23,1,.32,1)', fill: 'forwards' },
        );
      destello(this.cielo().nativeElement, lx + 36, ly + 30);
      this.relojes.push(
        setTimeout(() => {
          this.mostrarCartel();
          caja
            .animate(
              [
                { opacity: 1, transform: `translate(${lx}px, ${ly}px)` },
                { opacity: 0, transform: `translate(${lx}px, ${ly}px) scale(.4)` },
              ],
              { duration: 300, fill: 'forwards' },
            )
            .finished.then(() => caja.getAnimations().forEach((a) => a.cancel()));
        }, 220),
      );
    };
  }

  /** Mientras se lee el mensaje, la silueta del trineo cruza frente a la luna. */
  private pasarFrenteALaLuna(): void {
    const el = this.silueta().nativeElement;
    const W = innerWidth;
    const ly = W < 560 ? 40 : 128;
    el.animate(
      [
        { transform: `translate(-180px, ${ly + 50}px) scaleX(-1) rotate(-8deg)` },
        { transform: `translate(${W * 0.6}px, ${ly}px) scaleX(-1) rotate(-2deg)` },
        { transform: `translate(${W + 40}px, ${ly - 40}px) scaleX(-1) rotate(6deg)` },
      ],
      { duration: 5600, easing: 'linear' },
    );
  }

  private mostrarCartel(): void {
    this.saliendo.set(false);
    this.cartel.set(true);
    this.relojes.push(setTimeout(() => this.cerrar(), 18000));
  }

  protected cerrar(): void {
    if (!this.cartel() || this.saliendo()) return;
    this.saliendo.set(true);
    this.noche.set(false);
    this.silueta()
      .nativeElement.getAnimations()
      .forEach((a) => a.cancel());
    setTimeout(() => {
      this.cartel.set(false);
      this.cerrado.emit();
    }, 360);
  }

  detener(): void {
    cancelAnimationFrame(this.raf);
    this.relojes.forEach(clearTimeout);
    this.relojes = [];
  }
}

/** Rayos de luz y confeti que salen del regalo al abrirse. */
function destello(capa: HTMLElement, x: number, y: number): void {
  const luz = document.createElement('span');
  const mascara = 'radial-gradient(circle, #000 20%, transparent 70%)';
  luz.style.cssText = `position:absolute;left:${x - 180}px;top:${y - 180}px;width:360px;height:360px;border-radius:50%;background:repeating-conic-gradient(rgb(255 214 90 / .55) 0 8deg, transparent 8deg 24deg);mask:${mascara};-webkit-mask:${mascara}`;
  capa.appendChild(luz);
  luz.animate(
    [
      { transform: 'scale(.2) rotate(0deg)', opacity: 0 },
      { transform: 'scale(1) rotate(40deg)', opacity: 1, offset: 0.3 },
      { transform: 'scale(1.3) rotate(110deg)', opacity: 0 },
    ],
    { duration: 1400, easing: 'ease-out' },
  ).onfinish = () => luz.remove();
  for (let i = 0; i < 34; i++) {
    const p = document.createElement('span');
    const a = Math.random() * Math.PI * 2;
    const v = 90 + Math.random() * 170;
    const w = 6 + Math.random() * 6;
    p.style.cssText = `position:absolute;left:${x}px;top:${y}px;width:${w}px;height:${w * 0.5}px;border-radius:2px;background:${CONFETI[i % CONFETI.length]}`;
    capa.appendChild(p);
    const dx = Math.cos(a) * v;
    const dy = Math.sin(a) * v - 60;
    p.animate(
      [
        { transform: 'translate(0,0) rotate(0deg)', opacity: 1 },
        {
          transform: `translate(${dx}px,${dy}px) rotate(${360 + Math.random() * 360}deg)`,
          opacity: 1,
          offset: 0.55,
        },
        {
          transform: `translate(${dx * 1.2}px,${dy + 160}px) rotate(${720 + Math.random() * 360}deg)`,
          opacity: 0,
        },
      ],
      { duration: 1500 + Math.random() * 600, easing: 'cubic-bezier(.2,.7,.4,1)' },
    ).onfinish = () => p.remove();
  }
}

/** Estela de polvo dorado y estrellitas detrás del trineo. */
class Polvo {
  private ultimo = 0;
  constructor(private readonly capa: HTMLElement) {}
  soltar(x: number, y: number): void {
    const ahora = performance.now();
    if (ahora - this.ultimo < 34) return;
    this.ultimo = ahora;
    for (let i = 0; i < 2; i++) {
      const p = document.createElement('span');
      const estrella = Math.random() < 0.3;
      const t = estrella ? 10 + Math.random() * 8 : 3 + Math.random() * 5;
      p.textContent = estrella ? '✦' : '';
      p.style.cssText = estrella
        ? `position:absolute;left:0;top:0;font-size:${t}px;line-height:1;color:#ffe48a;text-shadow:0 0 8px #ffd23f`
        : `position:absolute;left:0;top:0;width:${t}px;height:${t}px;border-radius:50%;background:${Math.random() > 0.4 ? '#ffd23f' : '#fff6d8'};box-shadow:0 0 8px #ffd23f`;
      this.capa.appendChild(p);
      const dx = 30 + Math.random() * 50;
      const dy = 10 + Math.random() * 60;
      p.animate(
        [
          { transform: `translate(${x}px,${y}px) scale(1)`, opacity: 1 },
          { transform: `translate(${x + dx}px,${y + dy}px) scale(.2) rotate(90deg)`, opacity: 0 },
        ],
        { duration: 1000 + Math.random() * 700, easing: 'ease-out' },
      ).onfinish = () => p.remove();
    }
  }
}
