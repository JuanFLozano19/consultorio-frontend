import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  inject,
  input,
  output,
  signal,
  viewChild,
} from '@angular/core';
import { DomSanitizer } from '@angular/platform-browser';
import { SITE } from '../../../../core/config/site.config';

/** Dibujo de un reno (mira a la izquierda). El primero lleva la nariz roja. */
function reno(x: number, nariz: string, k: number): string {
  return `<g transform="translate(${x} 0)">
    <g class="pata" style="--d:${k * 0.12}s"><path d="M-20 8 L-26 30" /><path d="M-12 8 L-8 30" /></g>
    <g class="pata pata--b" style="--d:${k * 0.12}s"><path d="M16 8 L10 30" /><path d="M24 6 L30 28" /></g>
    <ellipse cx="0" cy="0" rx="32" ry="15" fill="#8a5a3b" />
    <ellipse cx="-4" cy="6" rx="20" ry="7" fill="#c9a27a" />
    <path d="M-22 -6 L-38 -28 L-30 -33 L-14 -10 Z" fill="#8a5a3b" />
    <ellipse cx="-42" cy="-32" rx="13" ry="8.5" fill="#8a5a3b" />
    <circle cx="-55" cy="-32" r="4.6" fill="${nariz}" ${nariz === '#e23b2e' ? 'class="nariz"' : ''} />
    <circle cx="-44" cy="-35" r="1.8" fill="#1b1b1b" />
    <path d="M-34 -38 l3 -9" stroke="#8a5a3b" stroke-width="4" stroke-linecap="round" />
    <path d="M-40 -39 l-3 -15 m1.5 7 l-8 -4 M-36 -39 l5 -14 m-2.5 7 l8 -3" stroke="#d8b98f" stroke-width="3.2" fill="none" stroke-linecap="round" />
    <path d="M-30 -24 q8 6 16 4" stroke="#c8302c" stroke-width="5" fill="none" stroke-linecap="round" />
    <circle cx="-22" cy="-19" r="3.4" fill="#ffd23f" />
    <circle cx="31" cy="-6" r="5" fill="#f6efe4" />
  </g>`;
}

const TRINEO = `
<svg viewBox="-70 -130 560 180" width="100%" height="100%" overflow="visible">
  <g class="riendas" stroke="#7a2a1f" stroke-width="2" fill="none">
    <path d="M300 -58 Q200 -40 -20 -22" /><path d="M300 -58 Q220 -30 76 -22" /><path d="M300 -58 Q240 -26 172 -22" />
  </g>
  <g fill="none" stroke="#5a3a26" stroke-width="5" stroke-linecap="round">
    ${reno(0, '#e23b2e', 0)}${reno(96, '#3b2416', 1)}${reno(192, '#3b2416', 2)}
  </g>
  <g transform="translate(262 0)">
    <path d="M78 -70 q22 -30 50 -10 q12 22 -6 34 q-26 8 -44 -24z" fill="#2f6b3e" />
    <rect x="96" y="-92" width="22" height="18" rx="3" fill="#e2774a" />
    <rect x="104" y="-92" width="5" height="18" fill="#ffd23f" />
    <circle cx="58" cy="-62" r="27" fill="#c8302c" />
    <rect x="34" y="-60" width="48" height="8" fill="#1b1b1b" />
    <rect x="53" y="-61" width="10" height="10" rx="2" fill="#ffd23f" />
    <circle cx="58" cy="-100" r="15" fill="#f2c8a5" />
    <path d="M43 -98 q15 30 30 0 q-4 18 -15 20 q-11 -2 -15 -20z" fill="#fff" />
    <path d="M44 -104 q14 -26 32 -4 z" fill="#c8302c" />
    <path d="M44 -106 h32" stroke="#fff" stroke-width="7" stroke-linecap="round" />
    <path d="M72 -112 q14 -2 18 10" stroke="#c8302c" stroke-width="8" fill="none" stroke-linecap="round" />
    <circle cx="91" cy="-100" r="6" fill="#fff" />
    <circle cx="53" cy="-103" r="1.8" fill="#1b1b1b" /><circle cx="63" cy="-103" r="1.8" fill="#1b1b1b" />
    <g class="brazo"><path d="M36 -70 q-22 -14 -26 -36" stroke="#c8302c" stroke-width="11" fill="none" stroke-linecap="round" /><circle cx="10" cy="-108" r="7" fill="#fff" /></g>
    <path d="M0 -44 H128 Q150 -44 150 -22 Q150 8 122 8 H34 Q8 8 2 -18 Z" fill="#c8302c" />
    <path d="M6 -30 H146" stroke="#ffd23f" stroke-width="4" />
    <path d="M-8 -50 q-6 -22 14 -22" stroke="#ffd23f" stroke-width="6" fill="none" stroke-linecap="round" />
    <path d="M30 8 v14 M118 8 v14" stroke="#ffd23f" stroke-width="5" />
    <path d="M-14 24 H140 Q164 24 164 6" stroke="#ffd23f" stroke-width="6" fill="none" stroke-linecap="round" />
  </g>
</svg>`;

/** Papá Noel cruza la pantalla en su trineo y deja un mensaje de temporada. */
@Component({
  selector: 'app-papa-noel',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="cielo" aria-hidden="true">
      <div #trineo class="trineo" [innerHTML]="dibujo"></div>
      <div #burbuja class="jojo">¡Jo, jo, jo!</div>
    </div>
    @if (cartel()) {
      <div class="cartel" [class.sale]="saliendo()" role="dialog" aria-labelledby="pn-titulo">
        <span class="luces" aria-hidden="true">
          @for (c of luces; track $index) {
            <i [style.background]="c" [style.--k]="$index"></i>
          }
        </span>
        <p class="sello" aria-hidden="true">🎄</p>
        <h2 id="pn-titulo">{{ titulo() }}</h2>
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
  `,
  styles: `
    :host {
      position: fixed;
      inset: 0;
      pointer-events: none;
      z-index: 65;
    }
    .cielo {
      position: absolute;
      inset: 0;
      overflow: hidden;
      z-index: 2;
    }
    .trineo {
      position: absolute;
      left: 0;
      top: 0;
      width: min(560px, 80vw);
      aspect-ratio: 560 / 180;
      will-change: transform;
      filter: drop-shadow(0 10px 14px rgb(0 0 0 / 0.25));
      transform: translate(-9999px, 0);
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
    .trineo ::ng-deep .nariz {
      animation: nariz 0.6s ease-in-out infinite alternate;
    }
    .trineo ::ng-deep .brazo {
      transform-box: fill-box;
      transform-origin: 100% 100%;
      animation: saluda 0.5s ease-in-out infinite alternate;
    }
    @keyframes galope {
      from {
        transform: rotate(-22deg);
      }
      to {
        transform: rotate(22deg);
      }
    }
    @keyframes nariz {
      to {
        fill: #ff8a7a;
        filter: drop-shadow(0 0 6px #ff4a3a);
      }
    }
    @keyframes saluda {
      to {
        transform: rotate(-18deg);
      }
    }
    .jojo {
      position: absolute;
      left: 0;
      top: 0;
      padding: 8px 16px;
      border-radius: 18px;
      background: #fff;
      color: #c8302c;
      font: 700 20px var(--body);
      box-shadow: 0 8px 20px -8px rgb(0 0 0 / 0.35);
      opacity: 0;
      white-space: nowrap;
    }
    .cartel {
      position: absolute;
      left: 50%;
      top: 150px;
      width: min(520px, calc(100vw - 28px));
      transform: translateX(-50%);
      transform-origin: 50% 0;
      padding: 40px 30px 24px;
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
        0 40px 80px -20px rgb(0 0 0 / 0.6);
      pointer-events: auto;
      animation: baja 700ms cubic-bezier(0.23, 1, 0.32, 1) both;
    }
    .cartel.sale {
      animation: sube 360ms ease-in both;
    }
    @keyframes baja {
      from {
        opacity: 0;
        transform: translate(-50%, -40px) scaleY(0.6);
      }
    }
    @keyframes sube {
      to {
        opacity: 0;
        transform: translate(-50%, -24px) scale(0.96);
      }
    }
    .luces {
      position: absolute;
      left: 18px;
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
    .sello {
      margin: 6px 0 0;
      font-size: 36px;
    }
    h2 {
      margin: 6px 0 12px;
      font-family: var(--display);
      font-weight: 400;
      font-style: italic;
      font-size: clamp(36px, 7vw, 50px);
      line-height: 1.02;
      color: #ffd23f;
    }
    .msg {
      margin: 0 auto;
      max-width: 430px;
      font-size: 17px;
      line-height: 1.5;
    }
    .acciones {
      display: flex;
      flex-wrap: wrap;
      justify-content: center;
      gap: 10px;
      margin-top: 22px;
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
    .firma {
      margin: 18px 0 0;
      font-size: 13px;
      opacity: 0.75;
    }
    @media (prefers-reduced-motion: reduce) {
      .cartel,
      .cartel.sale,
      .luces i {
        animation: none;
      }
    }
    @media (max-width: 560px) {
      .cartel {
        top: 118px;
        padding: 36px 20px 20px;
      }
      .msg {
        font-size: 15px;
      }
      .firma,
      .sello {
        display: none;
      }
    }
  `,
})
export class PapaNoel {
  readonly titulo = input('¡La Navidad ha llegado!');
  readonly mensaje = input('');
  readonly cerrado = output<void>();

  // Dibujo fijo hecho por nosotros (no viene del usuario): se marca como seguro para conservar el SVG.
  protected readonly dibujo = inject(DomSanitizer).bypassSecurityTrustHtml(TRINEO);
  protected readonly cartel = signal(false);
  protected readonly saliendo = signal(false);
  protected readonly luces = Array.from(
    { length: 14 },
    (_, i) => ['#ffd23f', '#e2774a', '#8fd3c8', '#f0b893', '#fff6d8'][i % 5],
  );
  protected readonly wa = `https://wa.me/${SITE.contact.whatsapp}?text=${encodeURIComponent(
    'Hola Dr. Patiño, quiero agendar una cita antes de las fiestas.',
  )}`;

  private readonly trineo = viewChild.required<ElementRef<HTMLElement>>('trineo');
  private readonly burbuja = viewChild.required<ElementRef<HTMLElement>>('burbuja');
  private raf = 0;
  private temporizador?: ReturnType<typeof setTimeout>;

  /** Vuelo de derecha a izquierda; a mitad de camino baja el cartel con el mensaje. */
  volar(conCartel = true): void {
    cancelAnimationFrame(this.raf);
    const reducir = matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducir) {
      if (conCartel) this.mostrarCartel();
      return;
    }
    const el = this.trineo().nativeElement;
    const jo = this.burbuja().nativeElement;
    const ancho = el.getBoundingClientRect().width;
    const W = innerWidth;
    const H = innerHeight;
    const dur = W < 700 ? 5200 : 6800;
    const inicio = performance.now();
    let cartelMostrado = false;
    const polvo = new Polvo(el.parentElement!);
    const paso = (ahora: number) => {
      const k = Math.min(1, (ahora - inicio) / dur);
      const x = W + 40 - k * (W + ancho + 120);
      const y = H * (W < 700 ? 0.6 : 0.62) + Math.sin(k * Math.PI * 2.2) * H * 0.05 - k * H * 0.1;
      const giro = Math.cos(k * Math.PI * 2.2) * 4;
      el.style.transform = `translate(${x}px, ${y}px) rotate(${giro}deg)`;
      polvo.soltar(x + ancho * 0.78, y + ancho * 0.3);
      const jk = k > 0.18 && k < 0.5 ? 1 : 0;
      jo.style.opacity = String(jk);
      jo.style.transform = `translate(${x + ancho * 0.72}px, ${y - 26}px)`;
      if (conCartel && !cartelMostrado && k > 0.38) {
        cartelMostrado = true;
        this.mostrarCartel();
      }
      if (k < 1) this.raf = requestAnimationFrame(paso);
      else {
        el.style.transform = 'translate(-9999px, 0)';
        polvo.terminar();
      }
    };
    this.raf = requestAnimationFrame(paso);
  }

  private mostrarCartel(): void {
    this.saliendo.set(false);
    this.cartel.set(true);
    clearTimeout(this.temporizador);
    this.temporizador = setTimeout(() => this.cerrar(), 16000);
  }

  protected cerrar(): void {
    if (!this.cartel() || this.saliendo()) return;
    clearTimeout(this.temporizador);
    this.saliendo.set(true);
    setTimeout(() => {
      this.cartel.set(false);
      this.cerrado.emit();
    }, 360);
  }

  detener(): void {
    cancelAnimationFrame(this.raf);
    clearTimeout(this.temporizador);
  }
}

/** Estela de polvo dorado detrás del trineo. */
class Polvo {
  private ultimo = 0;
  constructor(private readonly capa: HTMLElement) {}
  soltar(x: number, y: number): void {
    const ahora = performance.now();
    if (ahora - this.ultimo < 40) return;
    this.ultimo = ahora;
    for (let i = 0; i < 2; i++) {
      const p = document.createElement('span');
      const t = 3 + Math.random() * 5;
      p.style.cssText = `position:absolute;left:0;top:0;width:${t}px;height:${t}px;border-radius:50%;background:${Math.random() > 0.4 ? '#ffd23f' : '#fff6d8'};box-shadow:0 0 8px #ffd23f;transform:translate(${x}px,${y}px)`;
      this.capa.appendChild(p);
      p.animate(
        [
          { transform: `translate(${x}px,${y}px)`, opacity: 1 },
          {
            transform: `translate(${x + 30 + Math.random() * 40}px,${y + 20 + Math.random() * 50}px) scale(.2)`,
            opacity: 0,
          },
        ],
        { duration: 900 + Math.random() * 500, easing: 'ease-out' },
      ).onfinish = () => p.remove();
    }
  }
  terminar(): void {
    /* las partículas se borran solas */
  }
}
