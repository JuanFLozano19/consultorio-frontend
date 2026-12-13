import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  computed,
  signal,
  viewChild,
} from '@angular/core';
import { SITE } from '../../../../core/config/site.config';

/** Deseos que aparecen al colgar cada esfera en el árbol. */
const DESEOS = [
  { t: 'Salud', d: 'para ti y para los tuyos', c: '#e2774a' },
  { t: 'Tiempo en familia', d: 'sin afanes y sin celular', c: '#ffd23f' },
  { t: 'Descanso', d: 'para recargar energía', c: '#8fd3c8' },
  { t: 'Movimiento', d: 'una caminata después de la cena', c: '#f0b893' },
  { t: 'Alegría', d: 'que la casa se llene de risas', c: '#c8302c' },
  { t: 'Paz', d: 'en el corazón y en la mesa', c: '#fff6d8' },
  { t: 'Abrazos', d: 'muchos, y bien apretados', c: '#e2b04a' },
];
/** Posición de cada esfera sobre el árbol (% del dibujo). */
const SITIOS = [
  { x: 50, y: 27 },
  { x: 38, y: 44 },
  { x: 62, y: 42 },
  { x: 30, y: 63 },
  { x: 52, y: 60 },
  { x: 72, y: 64 },
  { x: 45, y: 80 },
];
/** Consejos del muñeco de nieve, uno por toque. */
const CONSEJOS = [
  '¡Hola! Si sales de noche, abrígate bien 🧣',
  'Aunque haga frío, toma agua 💧',
  'Lávate las manos antes de comer 🧼',
  'Celebra con luces y música, sin pólvora ✨',
  'Una caminata después de cenar te cae muy bien 🚶',
  'Si tomas, no manejes 🚗',
  '¿Chequeo antes de fin de año? Escríbele al doctor 💬',
];

/**
 * Rincón navideño (solo en temporada): un árbol que la persona decora tocando los
 * círculos (cada esfera es un deseo) y un muñeco de nieve que saluda y da consejos.
 */
@Component({
  selector: 'app-rincon-navideno',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { '(pointermove)': 'mirar($event)' },
  template: `
    <section id="rincon-navideno" class="rincon" aria-labelledby="rincon-titulo">
      <div class="cielo" aria-hidden="true">
        @for (e of estrellas; track $index) {
          <i [style.left.%]="e.x" [style.top.%]="e.y" [style.--d.s]="e.d"></i>
        }
      </div>
      <div class="wrap">
        <div class="cab">
          <p class="eyebrow">Rincón navideño</p>
          <h2 id="rincon-titulo">Decora el árbol y <em>saluda al muñeco</em></h2>
          <p>
            Toca los círculos para colgar una esfera: cada una trae un deseo. Y si tocas al muñeco
            de nieve, te da un consejo.
          </p>
        </div>

        <div class="juego">
          <!-- Árbol para decorar -->
          <div class="arbol-caja">
            <div class="arbol" [class.listo]="completo()">
              <svg viewBox="0 0 300 360" aria-hidden="true">
                <defs>
                  <radialGradient id="rn-halo" cx=".5" cy=".5" r=".5">
                    <stop offset="0" stop-color="#fff6d8" />
                    <stop offset="1" stop-color="#ffd23f" stop-opacity="0" />
                  </radialGradient>
                </defs>
                <circle class="halo" cx="150" cy="34" r="46" fill="url(#rn-halo)" />
                <path d="M150 40 L214 140 H86 Z" fill="#2f6b3e" />
                <path d="M150 90 L238 216 H62 Z" fill="#3b7d4a" />
                <path d="M150 150 L262 300 H38 Z" fill="#2f6b3e" />
                <path
                  d="M100 132 Q150 150 205 124 M78 205 Q150 230 228 196 M56 286 Q150 312 250 278"
                  stroke="#ffd23f"
                  stroke-width="3"
                  fill="none"
                  opacity=".55"
                  stroke-dasharray="2 8"
                  stroke-linecap="round"
                />
                <rect x="132" y="300" width="36" height="34" rx="5" fill="#8a4b2e" />
                <rect x="96" y="318" width="34" height="28" rx="4" fill="#e2774a" />
                <rect x="110" y="318" width="6" height="28" fill="#ffd23f" />
                <rect x="172" y="324" width="30" height="22" rx="4" fill="#8fd3c8" />
                <rect x="184" y="324" width="6" height="22" fill="#fbf8f3" />
                <path
                  class="estrella"
                  d="M150 8l7.6 18.4 19.8 1.6-15.1 12.9 4.7 19.4L150 49.8l-17 10.5 4.7-19.4-15.1-12.9 19.8-1.6z"
                />
              </svg>
              @for (s of sitios; track $index) {
                @if (colgadas()[$index]) {
                  <span
                    class="esfera"
                    aria-hidden="true"
                    [style.left.%]="s.x"
                    [style.top.%]="s.y"
                    [style.--c]="deseos[$index].c"
                  ></span>
                } @else {
                  <button
                    type="button"
                    class="sitio"
                    [style.left.%]="s.x"
                    [style.top.%]="s.y"
                    [attr.aria-label]="'Colgar la esfera ' + ($index + 1) + ' de 7'"
                    (click)="colgar($index)"
                  ></button>
                }
              }
              @if (completo()) {
                <div class="fiesta" aria-hidden="true">
                  @for (c of chispas; track $index) {
                    <i [style.--a.deg]="c.a" [style.--r.px]="c.r" [style.background]="c.c"></i>
                  }
                </div>
              }
            </div>
            <div class="arbol-texto" aria-live="polite">
              @if (completo()) {
                <p class="listo-t">¡Tu árbol quedó lleno de buenos deseos! 🎄</p>
                <p>
                  Que en tu casa haya salud y tiempo para los tuyos. Con cariño, Dr. Jeison Patiño.
                </p>
                <div class="acciones">
                  <a class="btn" [href]="wa" target="_blank" rel="noopener">Regálate un chequeo</a>
                  <button type="button" class="btn btn--claro" (click)="reiniciar()">
                    Decorar otra vez
                  </button>
                </div>
              } @else if (ultimo(); as u) {
                <p class="deseo">
                  <b [style.color]="u.c">{{ u.t }}</b> {{ u.d }}
                </p>
                <p class="cuenta">{{ cuantas() }} de 7 esferas</p>
              } @else {
                <p class="cuenta">Toca un círculo para empezar ✨</p>
              }
            </div>
          </div>

          <!-- Muñeco de nieve -->
          <div class="muneco-caja">
            <p class="globo" aria-live="polite" [class.ver]="consejo() !== null">
              {{ consejo() ?? '' }}
            </p>
            <button
              #muneco
              type="button"
              class="muneco"
              [class.saluda]="saluda()"
              aria-label="Muñeco de nieve: tócalo para recibir un consejo"
              (click)="tocarMuneco()"
            >
              <svg viewBox="0 0 260 340" aria-hidden="true">
                <ellipse cx="130" cy="326" rx="96" ry="12" fill="#0b2328" opacity=".35" />
                <circle cx="130" cy="262" r="70" fill="#fbf8f3" />
                <circle cx="130" cy="168" r="52" fill="#fbf8f3" />
                <path
                  d="M84 274 a70 70 0 0 0 100 40"
                  stroke="#cfe3e2"
                  stroke-width="10"
                  fill="none"
                  opacity=".7"
                />
                <g class="brazo-izq">
                  <path
                    d="M84 162 L30 128 M46 138 L34 116 M46 138 L22 140"
                    stroke="#6b4428"
                    stroke-width="6"
                    stroke-linecap="round"
                    fill="none"
                  />
                </g>
                <g class="brazo-der">
                  <path
                    d="M176 162 L230 128 M214 138 L226 116 M214 138 L238 140"
                    stroke="#6b4428"
                    stroke-width="6"
                    stroke-linecap="round"
                    fill="none"
                  />
                </g>
                <circle cx="130" cy="150" r="6" fill="#1d2a2e" />
                <circle cx="130" cy="176" r="6" fill="#1d2a2e" />
                <circle cx="130" cy="244" r="7" fill="#1d2a2e" />
                <circle cx="130" cy="272" r="7" fill="#1d2a2e" />
                <g class="cabeza">
                  <circle cx="130" cy="86" r="42" fill="#fbf8f3" />
                  <path d="M92 116 Q130 136 168 116 L170 128 Q130 148 90 128 Z" fill="#e2774a" />
                  <path d="M150 124 L162 168 L148 170 L140 128 Z" fill="#c8302c" />
                  <circle cx="112" cy="92" r="7" fill="#f6b8a8" opacity=".6" />
                  <circle cx="148" cy="92" r="7" fill="#f6b8a8" opacity=".6" />
                  <g class="ojos">
                    <circle cx="116" cy="76" r="5.5" fill="#1d2a2e" />
                    <circle cx="144" cy="76" r="5.5" fill="#1d2a2e" />
                  </g>
                  <path d="M130 86 L162 94 L130 94 Z" fill="#e2774a" />
                  <path
                    d="M114 104 Q130 114 146 104"
                    stroke="#1d2a2e"
                    stroke-width="3.5"
                    fill="none"
                    stroke-linecap="round"
                  />
                  <g class="gorro">
                    <rect x="92" y="44" width="76" height="10" rx="5" fill="#1d2a2e" />
                    <rect x="104" y="6" width="52" height="42" rx="6" fill="#1d2a2e" />
                    <rect x="104" y="34" width="52" height="9" fill="#c8302c" />
                    <circle cx="146" cy="38" r="5" fill="#2f6b3e" />
                  </g>
                </g>
              </svg>
            </button>
            <p class="pista">Tócalo 👆</p>
          </div>
        </div>
      </div>
      <svg class="suelo" viewBox="0 0 1400 80" preserveAspectRatio="none" aria-hidden="true">
        <path d="M0 34 Q 180 4 380 28 T 800 24 T 1400 20 V80 H0Z" fill="#eef4f3" />
        <path d="M0 66 Q 350 50 700 62 T 1400 58 V80 H0Z" fill="currentColor" />
      </svg>
    </section>
  `,
  styles: `
    :host {
      display: block;
    }
    .rincon {
      position: relative;
      overflow: hidden;
      padding: 96px 0 120px;
      background: radial-gradient(120% 80% at 50% 0%, #1d4e57, #13343b 70%);
      color: #f6efe4;
    }
    .cielo i {
      position: absolute;
      width: 3px;
      height: 3px;
      border-radius: 50%;
      background: #f6efe4;
      opacity: 0.6;
    }
    .cab {
      max-width: 640px;
      margin: 0 auto 40px;
      text-align: center;
      display: grid;
      gap: 14px;
    }
    .cab .eyebrow {
      color: #ffd23f;
    }
    .cab h2 {
      font-size: clamp(36px, 5vw, 58px);
      color: #fbf8f3;
    }
    .cab h2 em {
      color: #f0b893;
    }
    .cab p:last-child {
      color: #cfdcda;
      font-size: 18px;
    }
    .juego {
      display: grid;
      grid-template-columns: 1.15fr 1fr;
      gap: 40px;
      align-items: end;
      position: relative;
      z-index: 1;
    }
    .arbol {
      position: relative;
      width: min(100%, 360px);
      margin: 0 auto;
    }
    .arbol svg {
      display: block;
      width: 100%;
      overflow: visible;
    }
    .halo {
      opacity: 0;
      transition: opacity 0.6s ease;
    }
    .estrella {
      fill: #6b7b5a;
      transition: fill 0.5s ease;
    }
    .listo .halo {
      opacity: 1;
    }
    .listo .estrella {
      fill: #ffd23f;
    }
    .sitio,
    .esfera {
      position: absolute;
      width: 13%;
      aspect-ratio: 1;
      translate: -50% -50%;
      border-radius: 50%;
    }
    .sitio {
      border: 2.5px dashed rgba(255, 246, 216, 0.85);
      background: rgba(255, 246, 216, 0.12);
      cursor: pointer;
      padding: 0;
      transition:
        transform 0.16s cubic-bezier(0.23, 1, 0.32, 1),
        background 0.2s;
    }
    .sitio:hover {
      background: rgba(255, 246, 216, 0.3);
    }
    .sitio:active {
      transform: scale(0.94);
    }
    .sitio:focus-visible {
      outline: 3px solid #ffd23f;
      outline-offset: 3px;
    }
    .esfera {
      background: radial-gradient(
        circle at 34% 30%,
        #fff 0 9%,
        var(--c) 30%,
        color-mix(in srgb, var(--c) 70%, #000) 100%
      );
      box-shadow: 0 0 14px color-mix(in srgb, var(--c) 70%, transparent);
      transform-origin: 50% -40%;
    }
    .esfera::before {
      content: '';
      position: absolute;
      left: 50%;
      top: -22%;
      width: 26%;
      height: 22%;
      translate: -50% 0;
      border-radius: 3px 3px 0 0;
      background: #c9a14a;
    }
    .fiesta {
      position: absolute;
      left: 50%;
      top: 9%;
      pointer-events: none;
    }
    .fiesta i {
      position: absolute;
      width: 8px;
      height: 8px;
      border-radius: 2px;
      opacity: 0;
    }
    .arbol-texto {
      min-height: 150px;
      margin-top: 18px;
      text-align: center;
    }
    .deseo {
      font-size: 22px;
    }
    .deseo b {
      font-family: var(--display);
      font-style: italic;
      font-size: 1.5em;
      font-weight: 600;
      margin-right: 6px;
    }
    .cuenta {
      margin-top: 6px;
      color: #b9c9c6;
      letter-spacing: 0.04em;
    }
    .listo-t {
      font-size: 22px;
      font-weight: 600;
      color: #ffd23f;
    }
    .listo-t + p {
      color: #e8efec;
      margin-top: 6px;
    }
    .acciones {
      display: flex;
      flex-wrap: wrap;
      gap: 12px;
      justify-content: center;
      margin-top: 16px;
    }
    .acciones .btn {
      background: #25d366;
      color: #08311a;
      font-weight: 600;
    }
    .acciones .btn--claro {
      background: transparent;
      color: #f6efe4;
      border: 1.5px solid rgba(246, 239, 228, 0.6);
      font-weight: 500;
    }
    .muneco-caja {
      position: relative;
      display: grid;
      justify-items: center;
      padding-top: 90px;
    }
    .globo {
      position: absolute;
      top: 0;
      left: 50%;
      width: min(92%, 320px);
      translate: -50% 0;
      padding: 14px 18px;
      border-radius: 20px;
      background: #fbf8f3;
      color: #13343b;
      font-weight: 500;
      font-size: 17px;
      text-align: center;
      box-shadow: 0 14px 30px -14px rgba(0, 0, 0, 0.6);
      opacity: 0;
      transform: translateY(8px) scale(0.96);
      transition:
        opacity 0.25s ease,
        transform 0.3s cubic-bezier(0.23, 1, 0.32, 1);
    }
    .globo::after {
      content: '';
      position: absolute;
      left: 50%;
      bottom: -9px;
      width: 18px;
      height: 18px;
      translate: -50% 0;
      rotate: 45deg;
      background: #fbf8f3;
    }
    .globo.ver {
      opacity: 1;
      transform: none;
    }
    .muneco {
      width: min(100%, 250px);
      padding: 0;
      border: 0;
      background: none;
      cursor: pointer;
      transition: transform 0.16s cubic-bezier(0.23, 1, 0.32, 1);
      -webkit-tap-highlight-color: transparent;
    }
    .muneco:active {
      transform: scale(0.97);
    }
    .muneco:focus-visible {
      outline: 3px solid #ffd23f;
      outline-offset: 6px;
      border-radius: 30px;
    }
    .muneco svg {
      display: block;
      width: 100%;
      overflow: visible;
    }
    .ojos {
      transform: translate(var(--ox, 0px), var(--oy, 0px));
      transition: transform 0.15s ease-out;
    }
    .brazo-der {
      transform-origin: 176px 162px;
    }
    .brazo-izq {
      transform-origin: 84px 162px;
    }
    .gorro {
      transform-origin: 130px 50px;
    }
    .pista {
      margin-top: 8px;
      color: #b9c9c6;
      font-size: 15px;
    }
    .suelo {
      color: var(--slate);
      position: absolute;
      left: 0;
      bottom: -1px;
      width: 100%;
      height: 70px;
    }
    @media (max-width: 820px) {
      .juego {
        grid-template-columns: 1fr;
        gap: 56px;
      }
      .muneco {
        width: 210px;
      }
    }
    @media (prefers-reduced-motion: no-preference) {
      .cielo i {
        animation: rn-tw 3s ease-in-out infinite;
        animation-delay: var(--d);
      }
      .sitio {
        animation: rn-late 2s ease-in-out infinite;
      }
      .esfera {
        animation: rn-cuelga 0.9s cubic-bezier(0.23, 1, 0.32, 1);
      }
      .listo .esfera {
        animation: rn-brilla 1.6s ease-in-out infinite;
      }
      .listo .estrella {
        transform-origin: 150px 34px;
        animation: rn-estrella 0.6s cubic-bezier(0.23, 1, 0.32, 1);
      }
      .fiesta i {
        animation: rn-chispa 1.2s cubic-bezier(0.23, 1, 0.32, 1) forwards;
      }
      .muneco svg {
        transform-origin: 50% 100%;
        animation: rn-respira 4s ease-in-out infinite;
      }
      .saluda .brazo-der {
        animation: rn-saluda 0.9s ease-in-out;
      }
      .saluda .gorro {
        animation: rn-gorro 0.7s cubic-bezier(0.23, 1, 0.32, 1);
      }
      .saluda svg {
        animation: rn-salta 0.6s cubic-bezier(0.23, 1, 0.32, 1);
      }
      .pista {
        animation: rn-flota 2s ease-in-out infinite;
      }
    }
    @keyframes rn-tw {
      50% {
        opacity: 0.15;
      }
    }
    @keyframes rn-late {
      50% {
        transform: scale(1.08);
      }
    }
    @keyframes rn-cuelga {
      0% {
        transform: translateY(-40px) rotate(-25deg);
        opacity: 0;
      }
      40% {
        opacity: 1;
      }
      70% {
        transform: rotate(10deg);
      }
      100% {
        transform: rotate(0);
      }
    }
    @keyframes rn-brilla {
      50% {
        filter: brightness(1.25);
      }
    }
    @keyframes rn-estrella {
      from {
        transform: scale(0.6) rotate(-30deg);
      }
    }
    @keyframes rn-chispa {
      0% {
        opacity: 1;
        transform: rotate(var(--a)) translateX(0);
      }
      100% {
        opacity: 0;
        transform: rotate(var(--a)) translateX(var(--r)) rotate(180deg);
      }
    }
    @keyframes rn-respira {
      50% {
        transform: scale(1.012, 0.99);
      }
    }
    @keyframes rn-saluda {
      0%,
      100% {
        transform: rotate(0);
      }
      25%,
      75% {
        transform: rotate(-22deg);
      }
      50% {
        transform: rotate(8deg);
      }
    }
    @keyframes rn-gorro {
      40% {
        transform: translateY(-18px) rotate(-8deg);
      }
    }
    @keyframes rn-salta {
      40% {
        transform: translateY(-14px);
      }
    }
    @keyframes rn-flota {
      50% {
        transform: translateY(-4px);
      }
    }
  `,
})
export class RinconNavideno {
  protected readonly sitios = SITIOS;
  protected readonly deseos = DESEOS;
  protected readonly wa = `https://wa.me/${SITE.contact.whatsapp}?text=${encodeURIComponent(
    'Hola, doctor. Quiero agendar un chequeo antes de fin de año.',
  )}`;
  protected readonly colgadas = signal<boolean[]>(SITIOS.map(() => false));
  private readonly orden = signal<number[]>([]);
  protected readonly cuantas = computed(() => this.colgadas().filter(Boolean).length);
  protected readonly completo = computed(() => this.cuantas() === SITIOS.length);
  protected readonly ultimo = computed(() => {
    const o = this.orden();
    return o.length ? DESEOS[o[o.length - 1]] : null;
  });
  protected readonly consejo = signal<string | null>(null);
  protected readonly saluda = signal(false);
  private nConsejo = 0;
  private tSaludo?: ReturnType<typeof setTimeout>;
  private audio?: AudioContext;
  private readonly muneco = viewChild.required<ElementRef<HTMLElement>>('muneco');

  protected readonly estrellas = [...Array(28)].map((_, i) => ({
    x: (i * 37) % 100,
    y: (i * 53) % 60,
    d: -((i * 0.7) % 3),
  }));
  protected readonly chispas = [...Array(18)].map((_, i) => ({
    a: i * 20,
    r: 70 + ((i * 29) % 60),
    c: ['#ffd23f', '#e2774a', '#8fd3c8', '#fbf8f3'][i % 4],
  }));

  protected colgar(i: number): void {
    this.colgadas.update((c) => c.map((v, k) => (k === i ? true : v)));
    this.orden.update((o) => [...o, i]);
    this.sonar(this.completo() ? [784, 988, 1175, 1568] : [523 + this.cuantas() * 70]);
  }

  protected reiniciar(): void {
    this.colgadas.set(SITIOS.map(() => false));
    this.orden.set([]);
  }

  protected tocarMuneco(): void {
    this.consejo.set(CONSEJOS[this.nConsejo++ % CONSEJOS.length]);
    this.saluda.set(false);
    clearTimeout(this.tSaludo);
    // Reinicia la animación aunque lo toquen seguido.
    requestAnimationFrame(() => {
      this.saluda.set(true);
      this.tSaludo = setTimeout(() => this.saluda.set(false), 950);
    });
    this.sonar([659, 880]);
  }

  /** Los ojos del muñeco siguen el puntero (solo unos píxeles). */
  protected mirar(e: PointerEvent): void {
    if (e.pointerType !== 'mouse') return;
    const el = this.muneco().nativeElement;
    const r = el.getBoundingClientRect();
    const cx = r.left + r.width / 2;
    const cy = r.top + r.height * 0.24;
    const dx = e.clientX - cx;
    const dy = e.clientY - cy;
    const d = Math.hypot(dx, dy) || 1;
    const k = Math.min(1, d / 300) * 4;
    el.style.setProperty('--ox', `${((dx / d) * k).toFixed(1)}px`);
    el.style.setProperty('--oy', `${((dy / d) * k).toFixed(1)}px`);
  }

  /** Campanita suave (solo tras un toque de la persona). */
  private sonar(notas: number[]): void {
    try {
      const AC =
        window.AudioContext ??
        (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (!AC) return;
      this.audio ??= new AC();
      const ac = this.audio;
      notas.forEach((f, k) => {
        const t = ac.currentTime + k * 0.12;
        const o = ac.createOscillator();
        const g = ac.createGain();
        o.type = 'sine';
        o.frequency.value = f;
        g.gain.setValueAtTime(0.0001, t);
        g.gain.exponentialRampToValueAtTime(0.12, t + 0.01);
        g.gain.exponentialRampToValueAtTime(0.0001, t + 0.9);
        o.connect(g).connect(ac.destination);
        o.start(t);
        o.stop(t + 1);
      });
    } catch {
      /* sin sonido */
    }
  }
}
