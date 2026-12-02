import { ChangeDetectionStrategy, Component } from '@angular/core';

/** Franja con el pesebre y la estrella de Belén, justo antes del pie de página (temporada). */
@Component({
  selector: 'app-pesebre',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="pesebre" aria-label="Mensaje de Navidad">
      <svg
        class="escena"
        viewBox="0 0 1400 300"
        preserveAspectRatio="xMidYMax slice"
        aria-hidden="true"
      >
        <defs>
          <radialGradient id="pb-luz" cx="50%" cy="60%" r="50%">
            <stop offset="0" stop-color="#ffd98a" stop-opacity=".95" />
            <stop offset="1" stop-color="#ffd98a" stop-opacity="0" />
          </radialGradient>
          <radialGradient id="pb-estrella" cx="50%" cy="50%" r="50%">
            <stop offset="0" stop-color="#fff6d8" />
            <stop offset="1" stop-color="#ffd23f" stop-opacity="0" />
          </radialGradient>
        </defs>
        @for (e of estrellas; track $index) {
          <circle
            class="tw"
            [attr.cx]="e.x"
            [attr.cy]="e.y"
            [attr.r]="e.r"
            fill="#f6efe4"
            [style.--d]="e.d + 's'"
          />
        }
        <g class="belen" transform="translate(880 52)">
          <circle r="46" fill="url(#pb-estrella)" />
          <path d="M0 -40 L5 -6 L40 0 L5 6 L0 60 L-5 6 L-40 0 L-5 -6 Z" fill="#ffd23f" />
          <path d="M0 6 L2 170" stroke="#ffd23f" stroke-opacity=".25" stroke-width="10" />
        </g>
        <path d="M0 230 Q220 170 420 215 T860 205 T1400 200 V300 H0Z" fill="#0f2a30" />
        <path d="M0 262 Q300 228 620 255 T1400 248 V300 H0Z" fill="#0b2126" />
        <g transform="translate(880 268)">
          <ellipse cx="0" cy="-40" rx="170" ry="70" fill="url(#pb-luz)" />
          <path
            d="M-120 -88 L0 -150 L120 -88"
            fill="none"
            stroke="#08191d"
            stroke-width="16"
            stroke-linejoin="round"
          />
          <path d="M-104 -90 V0 M104 -90 V0" stroke="#08191d" stroke-width="12" />
          <path d="M-62 0 q-6 -40 6 -62 q10 -10 18 0 q10 22 4 62z" fill="#08191d" />
          <circle cx="-48" cy="-72" r="11" fill="#08191d" />
          <path d="M70 0 q-4 -54 6 -78 q10 -10 18 0 q8 30 2 78z" fill="#08191d" />
          <circle cx="84" cy="-90" r="11" fill="#08191d" />
          <path d="M102 -110 V0" stroke="#08191d" stroke-width="5" />
          <path d="M-24 0 l8 -20 h34 l8 20z" fill="#08191d" />
          <ellipse cx="0" cy="-22" rx="14" ry="6" fill="#ffe6a8" />
          <path d="M-150 0 q-4 -24 18 -30 q20 -2 26 10 l6 20z" fill="#08191d" />
          <path d="M-122 -30 l-6 -10 m14 8 l4 -12" stroke="#08191d" stroke-width="4" />
          <path d="M130 0 q4 -26 -14 -32 q-18 -2 -24 12 l-4 20z" fill="#08191d" />
          <path d="M108 -34 l-2 -14 m10 12 l6 -12" stroke="#08191d" stroke-width="4" />
        </g>
        <g fill="#08191d" class="reyes">
          <g transform="translate(1110 228)">
            <path d="M-30 0 q0 -30 22 -34 q10 -24 22 -16 q-4 10 -12 14 q14 10 14 36z" />
            <path d="M-24 0 v18 M8 0 v18" stroke="#08191d" stroke-width="5" />
            <path d="M-10 -44 l4 -12 l4 12z" />
          </g>
          <g transform="translate(1190 220)">
            <path d="M-30 0 q0 -30 22 -34 q10 -24 22 -16 q-4 10 -12 14 q14 10 14 36z" />
            <path d="M-24 0 v18 M8 0 v18" stroke="#08191d" stroke-width="5" />
            <path d="M-10 -44 l4 -12 l4 12z" />
          </g>
          <g transform="translate(1265 214)">
            <path d="M-30 0 q0 -30 22 -34 q10 -24 22 -16 q-4 10 -12 14 q14 10 14 36z" />
            <path d="M-24 0 v18 M8 0 v18" stroke="#08191d" stroke-width="5" />
            <path d="M-10 -44 l4 -12 l4 12z" />
          </g>
        </g>
        <g fill="#08191d">
          <path d="M120 250 l30 -70 l30 70z" />
          <path d="M170 255 l22 -50 l22 50z" />
          <path d="M1330 246 l26 -60 l26 60z" />
        </g>
      </svg>
      <div class="texto wrap">
        <p class="t">Que la luz de esta <em>Navidad</em> llegue a tu hogar</p>
        <p class="s">Paz, salud y tiempo para los tuyos. — Dr. Jeison Patiño</p>
      </div>
    </section>
  `,
  styles: `
    .pesebre {
      position: relative;
      background: linear-gradient(#13343b, #0f2a30 70%);
      color: #f6efe4;
      overflow: hidden;
      padding-top: 40px;
    }
    .escena {
      display: block;
      width: 100%;
      height: 300px;
    }
    .texto {
      position: absolute;
      left: 0;
      right: 0;
      top: 54px;
      pointer-events: none;
      .t,
      .s {
        max-width: 520px;
      }
    }
    .t {
      margin: 0;
      font-family: var(--display);
      font-size: clamp(26px, 3.6vw, 44px);
      em {
        font-style: italic;
        color: #ffd23f;
      }
    }
    .s {
      margin: 6px 0 0;
      font-size: 15px;
      opacity: 0.8;
    }
    @media (prefers-reduced-motion: no-preference) {
      .tw {
        animation: tw 2.6s ease-in-out infinite;
        animation-delay: var(--d);
      }
      .belen {
        animation: belen 3s ease-in-out infinite;
        transform-box: fill-box;
      }
    }
    @keyframes tw {
      50% {
        opacity: 0.2;
      }
    }
    @keyframes belen {
      50% {
        filter: drop-shadow(0 0 18px #ffd23f);
      }
    }
    @media (max-width: 700px) {
      .texto {
        top: 26px;
        padding-inline: 20px;
        text-align: center;
        .t,
        .s {
          max-width: none;
        }
      }
      .escena {
        height: 240px;
      }
      .belen {
        display: none;
      }
    }
  `,
})
export class Pesebre {
  protected readonly estrellas = Array.from({ length: 46 }, (_, i) => ({
    x: (i * 211) % 1400,
    y: 8 + ((i * 97) % 160),
    r: 0.8 + (i % 3) * 0.6,
    d: (i % 7) * 0.4,
  }));
}
