import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  afterNextRender,
  computed,
  inject,
  signal,
} from '@angular/core';
import { ahoraMs, cuentaRegresiva } from '../../../../core/config/temporada';

const dos = (n: number) => String(n).padStart(2, '0');

/**
 * Cuenta regresiva de diciembre en el inicio: hasta la Navidad y, desde el 25 a la
 * medianoche, hasta el año nuevo. Se actualiza cada segundo solo con la pestaña visible.
 */
@Component({
  selector: 'app-cuenta-regresiva',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @if (cuenta(); as c) {
      <div
        class="cr"
        [class.cr--ano]="c.meta === 'anonuevo'"
        role="timer"
        [attr.aria-label]="etiqueta()"
      >
        <div class="cr__arte" aria-hidden="true">
          @if (c.meta === 'navidad') {
            <svg viewBox="0 0 80 96">
              <path
                class="cr__brillo"
                d="M40 2l3.2 7.8 8.4.7-6.4 5.5 2 8.2L40 19.8l-7.2 4.4 2-8.2-6.4-5.5 8.4-.7z"
              />
              <path d="M40 18 L60 46 H20 Z" fill="#2f6b3e" />
              <path d="M40 32 L66 66 H14 Z" fill="#3b7d4a" />
              <path d="M40 48 L72 86 H8 Z" fill="#2f6b3e" />
              <rect x="34" y="86" width="12" height="9" rx="2" fill="#8a4b2e" />
              <path
                d="M24 60 Q40 68 58 56 M18 78 Q40 88 64 74"
                stroke="#ffd23f"
                stroke-width="1.6"
                fill="none"
                opacity=".7"
              />
              @for (l of luces; track $index) {
                <circle
                  class="cr__luz"
                  [attr.cx]="l.x"
                  [attr.cy]="l.y"
                  r="3.2"
                  [attr.fill]="l.c"
                  [style.--ret.s]="l.r"
                />
              }
            </svg>
          } @else {
            <svg viewBox="0 0 80 96">
              @for (l of luces; track $index) {
                <circle
                  class="cr__luz"
                  [attr.cx]="l.x"
                  [attr.cy]="l.y - 6"
                  r="2.6"
                  [attr.fill]="l.c"
                  [style.--ret.s]="l.r"
                />
              }
              <circle cx="40" cy="56" r="28" fill="#fbf8f3" stroke="#ffd23f" stroke-width="5" />
              @for (m of marcas; track $index) {
                <line
                  x1="40"
                  y1="31"
                  x2="40"
                  y2="35"
                  stroke="#1d4e57"
                  stroke-width="2.4"
                  stroke-linecap="round"
                  [attr.transform]="'rotate(' + m + ' 40 56)'"
                />
              }
              <line
                x1="40"
                y1="56"
                x2="38"
                y2="40"
                stroke="#13343b"
                stroke-width="4"
                stroke-linecap="round"
              />
              <line
                class="cr__aguja"
                x1="40"
                y1="56"
                x2="40"
                y2="34"
                stroke="#e2774a"
                stroke-width="2.6"
                stroke-linecap="round"
              />
              <circle cx="40" cy="56" r="3.4" fill="#13343b" />
            </svg>
          }
        </div>
        <div class="cr__cuerpo">
          <p class="cr__titulo">
            @if (c.meta === 'navidad') {
              Faltan para la <em>Navidad</em>
            } @else {
              Faltan para el <em>{{ c.anio }}</em>
            }
          </p>
          <div class="cr__digitos" aria-hidden="true">
            @for (u of unidades(); track u.k) {
              <div class="cr__caja">
                <span class="cr__num">
                  @for (v of [u.v]; track v) {
                    <span class="cr__v">{{ v }}</span>
                  }
                </span>
                <small>{{ u.k }}</small>
              </div>
            }
          </div>
        </div>
      </div>
    }
  `,
  styles: `
    :host {
      display: block;
    }
    .cr {
      display: flex;
      align-items: center;
      gap: 16px;
      max-width: 440px;
      padding: 14px 18px 14px 12px;
      border-radius: 22px;
      background: linear-gradient(135deg, #13343b, #1d4e57);
      color: #f6efe4;
      box-shadow: 0 18px 40px -22px rgba(19, 52, 59, 0.9);
      position: relative;
      overflow: hidden;
    }
    .cr::before {
      /* nieve sobre la tarjeta */
      content: '';
      position: absolute;
      left: 0;
      right: 0;
      top: -1px;
      height: 10px;
      background: radial-gradient(circle at 10px -2px, #fff 9px, transparent 9.5px) 0 0 / 22px 10px
        repeat-x;
      opacity: 0.9;
    }
    .cr__arte {
      flex: none;
      width: 64px;
    }
    .cr__arte svg {
      display: block;
      width: 100%;
      overflow: visible;
    }
    .cr__brillo {
      fill: #ffd23f;
      transform-origin: 40px 13px;
    }
    .cr__titulo {
      margin: 0 0 8px;
      font-weight: 600;
      font-size: 0.95rem;
      letter-spacing: 0.02em;
      color: #e8efec;
    }
    .cr__titulo em {
      font-family: var(--display, 'Cormorant Garamond', serif);
      font-style: italic;
      font-size: 1.35em;
      color: #f0b893;
    }
    .cr__digitos {
      display: flex;
      gap: 8px;
    }
    .cr__caja {
      display: grid;
      justify-items: center;
      min-width: 58px;
      padding: 6px 6px 5px;
      border-radius: 12px;
      background: rgba(251, 248, 243, 0.08);
      border: 1px solid rgba(255, 210, 63, 0.22);
    }
    .cr__num {
      display: block;
      height: 1.15em;
      overflow: hidden;
      font:
        800 1.75rem/1.15 Jost,
        var(--body, sans-serif);
      font-variant-numeric: tabular-nums;
      color: #ffd23f;
    }
    .cr__v {
      display: block;
    }
    .cr__caja small {
      font-size: 0.66rem;
      letter-spacing: 0.14em;
      text-transform: uppercase;
      color: #b9c9c6;
    }
    @media (max-width: 420px) {
      .cr {
        gap: 10px;
        padding: 12px 12px 12px 8px;
      }
      .cr__arte {
        width: 50px;
      }
      .cr__caja {
        min-width: 50px;
      }
      .cr__num {
        font-size: 1.45rem;
      }
    }
    @media (prefers-reduced-motion: no-preference) {
      .cr__v {
        animation: cr-entra 0.45s cubic-bezier(0.23, 1, 0.32, 1);
      }
      .cr__luz {
        animation: cr-titila 1.6s ease-in-out infinite;
        animation-delay: var(--ret);
      }
      .cr__brillo {
        animation: cr-late 2.4s ease-in-out infinite;
      }
      .cr__aguja {
        transform-origin: 40px 56px;
        animation: cr-gira 60s steps(60) infinite;
      }
    }
    @keyframes cr-entra {
      from {
        transform: translateY(-55%);
        opacity: 0;
      }
    }
    @keyframes cr-titila {
      50% {
        opacity: 0.25;
      }
    }
    @keyframes cr-late {
      50% {
        transform: scale(1.18);
        filter: drop-shadow(0 0 6px #ffd23f);
      }
    }
    @keyframes cr-gira {
      to {
        transform: rotate(360deg);
      }
    }
  `,
})
export class CuentaRegresivaFiestas {
  private readonly ms = signal(ahoraMs());
  protected readonly cuenta = computed(() => cuentaRegresiva(this.ms()));
  protected readonly unidades = computed(() => {
    const c = this.cuenta();
    if (!c) return [];
    return [
      { k: c.dias === 1 ? 'día' : 'días', v: String(c.dias) },
      { k: 'horas', v: dos(c.horas) },
      { k: 'min', v: dos(c.minutos) },
      { k: 'seg', v: dos(c.segundos) },
    ];
  });
  /** Para lectores de pantalla: sin segundos, para que no cambie a cada rato. */
  protected readonly etiqueta = computed(() => {
    const c = this.cuenta();
    if (!c) return '';
    const meta = c.meta === 'navidad' ? 'la Navidad' : `el año ${c.anio}`;
    return `Faltan ${c.dias} días, ${c.horas} horas y ${c.minutos} minutos para ${meta}`;
  });
  protected readonly luces = [
    { x: 30, y: 42, c: '#ffd23f', r: 0 },
    { x: 50, y: 40, c: '#e2774a', r: -0.4 },
    { x: 24, y: 62, c: '#8fd3c8', r: -0.8 },
    { x: 44, y: 58, c: '#ffd23f', r: -1.2 },
    { x: 58, y: 64, c: '#f0b893', r: -0.2 },
    { x: 18, y: 80, c: '#e2774a', r: -0.6 },
    { x: 36, y: 78, c: '#fff6d8', r: -1 },
    { x: 54, y: 82, c: '#8fd3c8', r: -1.4 },
    { x: 66, y: 80, c: '#ffd23f', r: -0.3 },
  ];
  protected readonly marcas = [0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330];

  constructor() {
    const destroy = inject(DestroyRef);
    afterNextRender(() => {
      const tic = () => {
        if (document.visibilityState === 'visible') this.ms.set(ahoraMs());
      };
      const id = setInterval(tic, 1000);
      document.addEventListener('visibilitychange', tic);
      destroy.onDestroy(() => {
        clearInterval(id);
        document.removeEventListener('visibilitychange', tic);
      });
    });
  }
}
