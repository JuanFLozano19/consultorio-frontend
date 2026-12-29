import {
  ChangeDetectionStrategy,
  Component,
  computed,
  effect,
  ElementRef,
  inject,
  input,
  output,
  signal,
  viewChild,
} from '@angular/core';
import { DomSanitizer } from '@angular/platform-browser';
import { SITE } from '../../../../core/config/site.config';
import { ConsejoDelDia, nombreDeCarta } from '../../../../core/config/adviento';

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
      <canvas #fuegos class="fuegos"></canvas>
      <div class="luna"></div>
      @for (e of estrellas; track $index) {
        <i [style.left.%]="e.x" [style.top.%]="e.y" [style.--k]="e.k"></i>
      }
    </div>
    @if (cartel()) {
      <div
        class="carta"
        [class.sale]="saliendo()"
        [style.--dy.px]="desde()"
        role="dialog"
        aria-modal="true"
        aria-labelledby="pn-titulo"
        tabindex="-1"
        #carta
      >
        <span class="guirnalda" aria-hidden="true">
          @for (c of luces; track $index) {
            <i [style.background]="c" [style.color]="c" [style.--k]="$index"></i>
          }
        </span>
        <div class="papel">
          <svg class="acebo" viewBox="0 0 90 60" aria-hidden="true">
            <path
              d="M44 34 C30 14 12 22 4 10 C10 26 2 30 8 40 C20 34 30 44 44 34Z"
              fill="#2f6b3e"
            />
            <path d="M44 34 C34 26 20 24 8 18" stroke="#1f4d2b" stroke-width="1.4" fill="none" />
            <path
              d="M46 34 C62 18 78 28 88 18 C80 32 88 38 80 46 C68 38 58 46 46 34Z"
              fill="#3d8450"
            />
            <path d="M46 34 C58 28 70 28 82 24" stroke="#1f4d2b" stroke-width="1.4" fill="none" />
            <circle cx="40" cy="38" r="6" fill="#c8302c" />
            <circle cx="50" cy="40" r="6" fill="#d9382f" />
            <circle cx="45" cy="30" r="6" fill="#b3261e" />
            <circle cx="38" cy="36" r="1.6" fill="#fff" opacity=".7" />
            <circle cx="43" cy="28" r="1.6" fill="#fff" opacity=".7" />
          </svg>
          <div class="estampilla" aria-hidden="true">
            <div>
              <svg viewBox="0 0 40 46">
                <path d="M20 6 L34 36 H6 Z" fill="#3d8450" />
                <path d="M20 14 L30 34 H10 Z" fill="#2f6b3e" />
                <rect x="17" y="36" width="6" height="5" fill="#8a4b2e" />
                <path
                  d="M20 1 l1.6 3.4 3.6.4 -2.7 2.4 .8 3.6 -3.3 -1.9 -3.3 1.9 .8 -3.6 -2.7 -2.4 3.6 -.4z"
                  fill="#ffd23f"
                />
                <circle cx="15" cy="24" r="1.8" fill="#e2774a" />
                <circle cx="24" cy="29" r="1.8" fill="#ffd23f" />
                <circle cx="22" cy="19" r="1.6" fill="#8fd3c8" />
              </svg>
              <b>{{ anio }}</b>
            </div>
          </div>
          <svg class="matasellos" viewBox="0 0 130 64" aria-hidden="true">
            <path
              d="M0 22 q8 -6 16 0 t16 0 t16 0 M0 32 q8 -6 16 0 t16 0 t16 0 M0 42 q8 -6 16 0 t16 0 t16 0"
            />
            <circle cx="92" cy="32" r="27" />
            <circle cx="92" cy="32" r="21" />
            <text x="92" y="29" text-anchor="middle">BOGOTÁ</text>
            <text x="92" y="41" text-anchor="middle">DIC · {{ anio }}</text>
          </svg>
          <p class="para">Para {{ nombre() || 'ti' }} · de parte de Papá Noel</p>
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
          @if (consejo(); as c) {
            <div class="nota">
              <span class="etiqueta">🎁 {{ c.etiqueta }}</span>
              <strong>{{ c.titulo }}</strong>
              <span>{{ c.texto }}</span>
            </div>
          }
          <p class="adorno" aria-hidden="true"><span></span>✦<span></span></p>
          <div class="firma">
            <span>Con cariño,</span>
            <strong>Dr. Jeison Patiño</strong>
            <small>Médico general · Con tiempo para escucharte</small>
          </div>
          <div class="acciones">
            <a class="btn agendar" [href]="wa" target="_blank" rel="noopener" data-clic="whatsapp"
              >Agendar mi cita</a
            >
            <button type="button" class="btn seguir" (click)="cerrar()">Seguir viendo</button>
          </div>
          @if (!enviando()) {
            <div class="extras">
              <button type="button" class="abrir-envio" (click)="abrirEnvio()">
                Envíasela a alguien 🎄
              </button>
              <button
                type="button"
                class="abrir-envio"
                [disabled]="guardando()"
                (click)="guardarHistoria()"
              >
                {{ guardando() ? 'Preparando la imagen…' : 'Guardar para historias 📸' }}
              </button>
            </div>
          } @else {
            <form class="enviar" (submit)="$event.preventDefault(); compartir()">
              <label for="pn-nombre">¿Para quién es? Le llegará con su nombre</label>
              <div class="fila">
                <input
                  #campoNombre
                  id="pn-nombre"
                  autocomplete="off"
                  maxlength="30"
                  placeholder="Su nombre (opcional)"
                  [value]="nombreEnvio()"
                  (input)="escribirNombre($event)"
                />
                <button type="submit">Enviar</button>
              </div>
              @if (compartida()) {
                <small role="status">¡Listo! Gracias por compartir 💚</small>
              }
            </form>
          }
        </div>
        <span class="lacre" aria-hidden="true">JP</span>
      </div>
    }
    <div #cielo class="cielo" aria-hidden="true">
      <canvas #chispas class="chispas"></canvas>
      <div #silueta class="trineo silueta" [innerHTML]="dibujo"></div>
      <div #trineo class="trineo" [innerHTML]="dibujo"></div>
      <div #burbuja class="jojo"><span>¡Jo, jo, jo!</span></div>
      <div #sombra class="sombra"></div>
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
    .chispas {
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
    }
    .trineo {
      position: absolute;
      left: 0;
      top: 0;
      width: min(540px, 82vw);
      aspect-ratio: 520 / 190;
      will-change: transform;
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
    .sombra {
      position: absolute;
      left: 0;
      top: 0;
      width: 90px;
      height: 18px;
      border-radius: 50%;
      background: radial-gradient(closest-side, rgb(0 0 0 / 0.55), transparent);
      opacity: 0;
    }
    .carta {
      position: absolute;
      left: 50%;
      top: 140px;
      width: min(540px, calc(100vw - 28px));
      z-index: 2;
      padding: 9px;
      border-radius: 22px;
      background: repeating-linear-gradient(
        -45deg,
        #c8302c 0 13px,
        #fbf8f3 13px 20px,
        #2f6b3e 20px 33px,
        #fbf8f3 33px 40px
      );
      box-shadow:
        0 0 50px 6px rgb(255 210 63 / 0.22),
        0 40px 80px -20px rgb(0 0 0 / 0.65);
      transform: translateX(-50%);
      pointer-events: auto;
      animation: sale-del-regalo 1100ms cubic-bezier(0.22, 1, 0.36, 1) both;
    }
    .carta.sale {
      animation: sube 360ms ease-in both;
    }
    @keyframes sale-del-regalo {
      0% {
        opacity: 0;
        transform: translate(-50%, var(--dy, 120px)) scale(0.08) rotate(-6deg);
      }
      18% {
        opacity: 1;
      }
      45% {
        transform: translate(-50%, calc(var(--dy, 120px) - 130px)) scale(0.34) rotate(4deg);
      }
      100% {
        transform: translate(-50%, 0) scale(1) rotate(0deg);
      }
    }
    @keyframes sube {
      to {
        opacity: 0;
        transform: translate(-50%, -24px) scale(0.96);
      }
    }
    .papel {
      position: relative;
      max-height: calc(100dvh - 190px);
      overflow: auto;
      padding: 30px 34px 26px;
      border-radius: 14px;
      background:
        radial-gradient(120% 80% at 50% 0%, #fffdf8, transparent 70%),
        repeating-linear-gradient(transparent 0 33px, rgb(74 102 112 / 0.07) 33px 34px), #f8f1e6;
      color: #2b3a40;
      text-align: center;
      scrollbar-width: thin;
    }
    .guirnalda {
      position: absolute;
      left: 40px;
      right: 40px;
      top: -9px;
      z-index: 3;
      display: flex;
      justify-content: space-between;
      border-top: 2px solid #1f4d2b;
      border-radius: 50%;
      i {
        width: 10px;
        height: 15px;
        margin-top: 1px;
        border-radius: 45% 45% 50% 50%;
        box-shadow: 0 0 10px currentColor;
        animation: prende 1.4s ease-in-out infinite;
        animation-delay: calc(var(--k) * 0.12s);
      }
    }
    @keyframes prende {
      50% {
        opacity: 0.35;
      }
    }
    .acebo {
      position: absolute;
      left: 8px;
      top: 6px;
      width: 74px;
      transform: rotate(-12deg);
    }
    .estampilla {
      position: absolute;
      right: 16px;
      top: 14px;
      width: 62px;
      height: 74px;
      padding: 5px;
      transform: rotate(5deg);
      background: radial-gradient(circle, transparent 2.6px, #fff 3px) -5px -5px / 9px 9px;
      filter: drop-shadow(0 2px 3px rgb(0 0 0 / 0.18));
      div {
        height: 100%;
        display: grid;
        place-items: center;
        align-content: center;
        gap: 1px;
        background: linear-gradient(#fdf3dc, #f3dfb6);
        border: 1.5px solid #c8302c;
      }
      svg {
        width: 34px;
      }
      b {
        font: 700 10px var(--body);
        letter-spacing: 0.08em;
        color: #c8302c;
      }
    }
    .matasellos {
      position: absolute;
      right: 44px;
      top: 40px;
      width: 104px;
      fill: none;
      stroke: rgb(29 78 87 / 0.42);
      stroke-width: 1.6;
      transform: rotate(-10deg);
      pointer-events: none;
      text {
        fill: rgb(29 78 87 / 0.5);
        stroke: none;
        font: 700 8.5px var(--body);
        letter-spacing: 0.08em;
      }
    }
    .para {
      margin: 50px 0 2px;
      font: 600 12px var(--body);
      letter-spacing: 0.22em;
      text-transform: uppercase;
      color: #8a4b2e;
    }
    h2 {
      margin: 4px 0 12px;
      font-family: var(--display);
      font-weight: 500;
      font-style: italic;
      font-size: clamp(36px, 7vw, 52px);
      line-height: 1.04;
      color: #b3261e;
    }
    .palabra {
      display: inline-block;
      white-space: nowrap;
    }
    .letra {
      display: inline-block;
      animation: letra 520ms cubic-bezier(0.34, 1.56, 0.64, 1) both;
      animation-delay: calc(650ms + var(--i) * 38ms);
    }
    @keyframes letra {
      from {
        opacity: 0;
        transform: translateY(18px) scale(0.6);
      }
    }
    .msg {
      margin: 0 auto;
      max-width: 440px;
      font-size: 16.5px;
      line-height: 1.6;
      animation: aparece 500ms ease-out 1200ms both;
    }
    .adorno {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 10px;
      margin: 12px 0 4px;
      color: #c9a227;
      font-size: 14px;
      span {
        width: 54px;
        height: 1px;
        background: linear-gradient(90deg, transparent, #c9a227, transparent);
      }
    }
    .firma {
      display: grid;
      gap: 0;
      animation: aparece 500ms ease-out 1400ms both;
      span {
        font-size: 14px;
        color: #5b6b70;
      }
      strong {
        font-family: var(--display);
        font-style: italic;
        font-weight: 500;
        font-size: 30px;
        line-height: 1.1;
        color: #1d4e57;
      }
      small {
        font-size: 12.5px;
        color: #6b7a7f;
      }
    }
    .acciones {
      display: flex;
      flex-wrap: wrap;
      justify-content: center;
      gap: 10px;
      margin-top: 14px;
      animation: aparece 500ms ease-out 1550ms both;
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
      color: #1d4e57;
      border: 1.5px solid rgb(29 78 87 / 0.45);
    }
    .btn {
      transition: transform 160ms cubic-bezier(0.23, 1, 0.32, 1);
    }
    .btn:active {
      transform: scale(0.97);
    }
    .nota {
      position: relative;
      display: grid;
      gap: 2px;
      max-width: 420px;
      margin: 14px auto 0;
      padding: 10px 16px;
      border: 1.5px dashed #e2c46a;
      border-radius: 10px;
      background: #fff6d8;
      transform: rotate(-1deg);
      text-align: left;
      animation: aparece 500ms ease-out 1300ms both;
      .etiqueta {
        font: 700 11px var(--body);
        letter-spacing: 0.14em;
        text-transform: uppercase;
        color: #8a4b2e;
      }
      strong {
        font-size: 15.5px;
        color: #1d4e57;
      }
      span:last-child {
        font-size: 14.5px;
        line-height: 1.45;
      }
    }
    .extras {
      display: flex;
      flex-wrap: wrap;
      justify-content: center;
      gap: 2px 14px;
      margin-top: 10px;
    }
    .abrir-envio[disabled] {
      opacity: 0.6;
      cursor: progress;
    }
    .abrir-envio {
      margin-top: 2px;
      padding: 6px 10px;
      border: 0;
      background: none;
      color: #8a4b2e;
      font: 600 14px var(--body);
      text-decoration: underline;
      text-underline-offset: 4px;
      cursor: pointer;
      animation: aparece 500ms ease-out 1650ms both;
    }
    .abrir-envio:hover {
      color: #b3261e;
    }
    .enviar {
      display: grid;
      gap: 8px;
      max-width: 380px;
      margin: 14px auto 0;
      padding-top: 12px;
      border-top: 1px dashed rgb(138 75 46 / 0.35);
      animation: aparece 360ms ease-out both;
      label {
        font: 600 14px var(--body);
        color: #8a4b2e;
      }
      .fila {
        display: flex;
        gap: 8px;
      }
      input {
        flex: 1;
        min-width: 0;
        padding: 10px 14px;
        border: 1.5px solid rgb(29 78 87 / 0.3);
        border-radius: 999px;
        background: #fffdf8;
        color: #2b3a40;
        font: 15px var(--body);
      }
      input:focus-visible {
        outline: 2px solid #c8302c;
        outline-offset: 1px;
      }
      button {
        padding: 10px 18px;
        border: 0;
        border-radius: 999px;
        background: #c8302c;
        color: #fff;
        font: 600 15px var(--body);
        cursor: pointer;
        transition: transform 160ms cubic-bezier(0.23, 1, 0.32, 1);
      }
      button:active {
        transform: scale(0.96);
      }
      small {
        color: #137a3d;
        font-weight: 600;
      }
    }
    .fuegos {
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
    }
    .carta:focus {
      outline: none;
    }
    .lacre {
      position: absolute;
      left: 50%;
      bottom: -26px;
      width: 56px;
      height: 56px;
      margin-left: -28px;
      display: grid;
      place-items: center;
      border-radius: 46% 54% 50% 50% / 52% 48% 52% 48%;
      background: radial-gradient(circle at 35% 30%, #e0594f, #a3211a 62%, #7d1712);
      box-shadow:
        inset 0 0 0 5px rgb(0 0 0 / 0.12),
        0 6px 12px -4px rgb(0 0 0 / 0.5);
      color: rgb(255 230 220 / 0.85);
      font: italic 600 20px var(--display);
      text-shadow: 0 -1px 0 rgb(0 0 0 / 0.35);
      animation: lacre 420ms cubic-bezier(0.34, 1.56, 0.64, 1) 1700ms both;
    }
    @keyframes lacre {
      from {
        opacity: 0;
        transform: scale(1.8) rotate(-30deg);
      }
    }
    @media (prefers-reduced-motion: reduce) {
      .carta,
      .carta.sale,
      .guirnalda i,
      .letra,
      .msg,
      .firma,
      .acciones,
      .nota,
      .enviar,
      .abrir-envio,
      .lacre,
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
      .carta {
        top: 96px;
        padding: 7px;
      }
      .papel {
        max-height: calc(100dvh - 128px);
        padding: 20px 16px 30px;
      }
      .adorno,
      .firma small {
        display: none;
      }
      .firma {
        margin-top: 10px;
      }
      .acciones {
        flex-wrap: nowrap;
        gap: 8px;
        .btn {
          padding: 12px 16px;
          font-size: 14.5px;
          white-space: nowrap;
        }
      }
      .nota {
        margin-top: 10px;
        strong {
          font-size: 14.5px;
        }
        span:last-child {
          font-size: 13.5px;
        }
      }
      .acebo {
        width: 58px;
      }
      .estampilla {
        width: 50px;
        height: 60px;
        right: 12px;
        svg {
          width: 26px;
        }
      }
      .matasellos {
        width: 84px;
        right: 34px;
        top: 34px;
      }
      .para {
        margin-top: 54px;
        font-size: 10.5px;
        letter-spacing: 0.12em;
      }
      .msg {
        font-size: 15px;
        line-height: 1.5;
      }
      .firma strong {
        font-size: 25px;
      }
      .compartir {
        margin-top: 14px;
        padding: 6px 10px;
        border: 0;
        background: none;
        color: #8a4b2e;
        font: 600 14px var(--body);
        text-decoration: underline;
        text-underline-offset: 4px;
        cursor: pointer;
        animation: aparece 500ms ease-out 1650ms both;
      }
      .compartir:hover {
        color: #b3261e;
      }
      .carta:focus {
        outline: none;
      }
      .lacre {
        width: 46px;
        height: 46px;
        margin-left: -23px;
        bottom: -20px;
        font-size: 17px;
      }
    }
  `,
})
export class PapaNoel {
  readonly titulo = input('¡La Navidad ha llegado!');
  readonly mensaje = input('');
  /** Nombre que llega en el enlace de quien compartió la carta. */
  readonly para = input('');
  readonly consejo = input<ConsejoDelDia | null>(null);
  /** 31 de diciembre y 1 de enero: fuegos artificiales sin ruido detrás de la carta. */
  readonly fuegos = input(false);
  readonly cerrado = output<void>();

  // Dibujos fijos hechos por nosotros (no vienen del usuario): se marcan como seguros para conservar el SVG.
  private readonly san = inject(DomSanitizer);
  protected readonly dibujo = this.san.bypassSecurityTrustHtml(TRINEO);
  protected readonly dibujoRegalo = this.san.bypassSecurityTrustHtml(REGALO);
  protected readonly cartel = signal(false);
  protected readonly saliendo = signal(false);
  protected readonly noche = signal(false);
  /** Distancia vertical desde el regalo hasta la carta, para que salga de la caja. */
  protected readonly desde = signal(120);
  protected readonly anio = new Date().getFullYear();
  protected readonly compartida = signal(false);
  /** Nombre de quien recibe esta carta (llega en el enlace). */
  protected readonly nombre = computed(() => nombreDeCarta(this.para()));
  /** Nombre que escribe la persona para enviarla a alguien más. */
  protected readonly nombreEnvio = signal('');
  protected readonly enviando = signal(false);
  protected readonly guardando = signal(false);
  /** Mientras dura el vuelo o la carta está abierta. */
  readonly enEscena = signal(false);
  protected readonly luces = Array.from(
    { length: 13 },
    (_, i) => ['#ffd23f', '#e2774a', '#8fd3c8', '#f0b893', '#fff6d8'][i % 5],
  );
  protected readonly estrellas = Array.from({ length: 30 }, () => ({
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
  private readonly sombra = viewChild.required<ElementRef<HTMLElement>>('sombra');
  private readonly lienzoChispas = viewChild.required<ElementRef<HTMLCanvasElement>>('chispas');
  private chispas?: Particulas;
  /** Una sola capa de dibujo para estela, confeti y nieve: mucho más liviano que cientos de elementos. */
  private get particulas(): Particulas {
    return (this.chispas ??= new Particulas(this.lienzoChispas().nativeElement));
  }
  private readonly cartaEl = viewChild<ElementRef<HTMLElement>>('carta');
  private readonly campoNombre = viewChild<ElementRef<HTMLInputElement>>('campoNombre');
  private readonly lienzoFuegos = viewChild.required<ElementRef<HTMLCanvasElement>>('fuegos');

  constructor() {
    effect((alLimpiar) => {
      if (!this.noche() || !this.fuegos()) return;
      alLimpiar(iniciarFuegos(this.lienzoFuegos().nativeElement));
    });
  }
  private focoPrevio: HTMLElement | null = null;
  private raf = 0;
  private relojes: ReturnType<typeof setTimeout>[] = [];

  /** @param sonido cascabeles; solo cuando la persona lo pidió con un toque (los navegadores lo exigen). */
  volar(conCartel = true, sonido = false): void {
    this.detener();
    if (conCartel) this.enEscena.set(true);
    if (sonido) cascabeles();
    const reducir =
      matchMedia('(prefers-reduced-motion: reduce)').matches ||
      document.documentElement.classList.contains('sin-movimiento');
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
    // Con carta vuela más alto, para que el regalo caiga a la vista y no quede tapado por el trineo.
    const y0 = H * (movil ? 0.1 : conCartel ? 0.06 : 0.12);
    const amp = H * (movil ? 0.2 : conCartel ? 0.1 : 0.26);
    const pos = (k: number) => ({
      x: W + 40 - k * (W + ancho + 160),
      y: y0 + Math.sin(k * Math.PI) * amp + Math.sin(k * Math.PI * 5) * 10,
    });
    const inicio = performance.now() + (conCartel ? 450 : 0);
    let soltado = false;
    let giro = 0;
    const polvo = new Polvo(this.particulas);
    let anchoJo = 0;
    const paso = (ahora: number) => {
      const k = Math.max(0, Math.min(1, (ahora - inicio) / dur));
      const { x, y } = pos(k);
      const sig = pos(Math.min(1, k + 0.004));
      const meta = (-Math.atan2(sig.y - y, x - sig.x) * 180) / Math.PI;
      giro += (Math.max(-14, Math.min(14, meta)) - giro) * 0.12;
      el.style.transform = `translate(${x}px, ${y}px) rotate(${giro}deg)`;
      // La estela sale de los patines del trineo.
      if (k > 0) polvo.soltar(x + (430 + 80) * s, y + (24 + 145) * s);
      const texto = soltado ? '¡Un regalo para ti! 🎁' : '¡Jo, jo, jo!';
      if (jo.firstElementChild!.textContent !== texto) {
        jo.firstElementChild!.textContent = texto;
        anchoJo = 0;
      }
      // Se mide una sola vez por texto (medir en cada cuadro obliga a recalcular la página).
      if (!anchoJo) anchoJo = jo.offsetWidth;
      jo.classList.toggle('ve', k > 0.1 && k < (conCartel ? 0.5 : 0.42));
      const jx = Math.min(x + (300 + 80) * s, W - anchoJo - 10);
      jo.style.transform = `translate(${jx}px, ${y - 30}px)`;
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

  /**
   * Papá Noel lanza el regalo hacia arriba; cae girando con estela, su sombra crece en el piso,
   * rebota, tiembla, se le salta la tapa con un destello y de la caja sale la carta.
   */
  private soltarRegalo(sx: number, sy: number, movil: boolean): void {
    const caja = this.caja().nativeElement;
    const sombra = this.sombra().nativeElement;
    const capa = this.cielo().nativeElement;
    const arriba = movil ? 112 : 140;
    const lx = innerWidth / 2 - 36;
    const ly = arriba + (movil ? 250 : 270);
    this.desde.set(ly + 36 - (arriba + (movil ? 300 : 290)));
    const en = (x: number, y: number, extra = '') => `translate(${x}px, ${y}px) ${extra}`;
    const caida = caja.animate(
      [
        { transform: en(sx, sy, 'rotate(0deg) scale(.5)'), opacity: 0 },
        {
          transform: en(sx + 20, sy - 70, 'rotate(40deg) scale(.85)'),
          opacity: 1,
          offset: 0.22,
          easing: 'ease-in',
        },
        {
          transform: en((sx + lx) / 2, (sy + ly) / 2 - 20, 'rotate(220deg) scale(.95)'),
          opacity: 1,
          offset: 0.5,
          easing: 'ease-in',
        },
        {
          transform: en(lx, ly + 4, 'rotate(360deg) scale(1.16, .8)'),
          opacity: 1,
          offset: 0.74,
          easing: 'ease-out',
        },
        {
          transform: en(lx, ly - 34, 'rotate(360deg) scale(.95, 1.06)'),
          opacity: 1,
          offset: 0.87,
          easing: 'ease-in',
        },
        { transform: en(lx, ly, 'rotate(360deg) scale(1.08, .92)'), opacity: 1, offset: 0.95 },
        { transform: en(lx, ly, 'rotate(360deg) scale(1)'), opacity: 1 },
      ],
      { duration: 1500, fill: 'forwards' },
    );
    sombra.animate(
      [
        { transform: en(lx - 9, ly + 66, 'scale(.2)'), opacity: 0 },
        { transform: en(lx - 9, ly + 66, 'scale(1.1)'), opacity: 0.9, offset: 0.74 },
        { transform: en(lx - 9, ly + 66, 'scale(.7)'), opacity: 0.5, offset: 0.87 },
        { transform: en(lx - 9, ly + 66, 'scale(1)'), opacity: 0.8 },
      ],
      { duration: 1500, fill: 'forwards' },
    );
    // Estela dorada que sigue al regalo mientras cae.
    const estela = new Polvo(this.particulas);
    let sigue = true;
    const seguir = () => {
      if (!sigue) return;
      const r = caja.getBoundingClientRect();
      estela.soltar(r.left + r.width / 2 - 6, r.top + r.height / 2);
      requestAnimationFrame(seguir);
    };
    requestAnimationFrame(seguir);
    this.relojes.push(setTimeout(() => polvillo(this.particulas, lx + 36, ly + 70), 1110));
    caida.onfinish = () => {
      sigue = false;
      // Tiembla un par de veces, como si algo quisiera salir.
      const tiembla = caja.animate(
        [0, -9, 9, -7, 7, -3, 0].map((g) => ({ transform: en(lx, ly, `rotate(${g}deg)`) })),
        { duration: 460, easing: 'ease-in-out', fill: 'forwards' },
      );
      tiembla.onfinish = () => {
        caja
          .querySelector<SVGGElement>('.tapa')
          ?.animate(
            [
              { transform: 'none' },
              { transform: 'translate(10px,-70px) rotate(25deg)', offset: 0.6 },
              { transform: 'translate(46px,-30px) rotate(80deg)', opacity: 0 },
            ],
            { duration: 700, easing: 'cubic-bezier(.23,1,.32,1)', fill: 'forwards' },
          );
        destello(capa, this.particulas, lx + 36, ly + 30);
        this.mostrarCartel();
        this.relojes.push(
          setTimeout(() => {
            const fin = { duration: 400, fill: 'forwards' as const };
            sombra.animate([{ opacity: 0.8 }, { opacity: 0 }], fin);
            caja
              .animate(
                [
                  { opacity: 1, transform: en(lx, ly) },
                  { opacity: 0, transform: en(lx, ly + 10, 'scale(.6)') },
                ],
                fin,
              )
              .finished.then(() => {
                caja.getAnimations().forEach((a) => a.cancel());
                sombra.getAnimations().forEach((a) => a.cancel());
                caja
                  .querySelector('.tapa')
                  ?.getAnimations()
                  .forEach((a) => a.cancel());
              });
          }, 650),
        );
      };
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
    this.compartida.set(false);
    this.enviando.set(false);
    this.nombreEnvio.set('');
    this.focoPrevio = document.activeElement as HTMLElement | null;
    this.cartel.set(true);
    // Llevar el foco a la carta para quien navega con teclado o lector de pantalla.
    setTimeout(() => this.cartaEl()?.nativeElement.focus({ preventScroll: true }), 60);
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
      this.enEscena.set(false);
      this.focoPrevio?.focus?.({ preventScroll: true });
      this.cerrado.emit();
    }, 360);
  }

  /** Genera la carta como imagen 1080×1920 y la comparte (celular) o la descarga (computador). */
  protected async guardarHistoria(): Promise<void> {
    if (this.guardando()) return;
    this.guardando.set(true);
    try {
      const { dibujarCartaHistoria } = await import('./carta-historia');
      const blob = await dibujarCartaHistoria({
        para: this.nombre(),
        titulo: this.titulo(),
        mensaje: this.mensaje(),
        consejo: this.consejo(),
        anio: this.anio,
        web: location.host,
        whatsapp: '312 688 5199',
      });
      if (!blob) return;
      const archivo = new File([blob], 'carta-de-papa-noel.png', { type: 'image/png' });
      if (navigator.canShare?.({ files: [archivo] })) {
        await navigator.share({ files: [archivo], title: this.titulo() }).catch(() => undefined);
      } else {
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = archivo.name;
        a.click();
        setTimeout(() => URL.revokeObjectURL(url), 4000);
      }
    } finally {
      this.guardando.set(false);
    }
  }

  protected abrirEnvio(): void {
    this.enviando.set(true);
    setTimeout(() => this.campoNombre()?.nativeElement.focus(), 30);
  }

  protected escribirNombre(e: Event): void {
    this.compartida.set(false);
    this.nombreEnvio.set((e.target as HTMLInputElement).value.slice(0, 30));
  }

  /** Comparte el enlace; si lleva nombre, quien lo abre ve su carta con su nombre. */
  protected async compartir(): Promise<void> {
    const nombre = nombreDeCarta(this.nombreEnvio());
    // El nombre va después del # para que no llegue a ningún servidor ni a la analítica.
    const url = location.origin + '/' + (nombre ? `#para=${encodeURIComponent(nombre)}` : '');
    const texto =
      `🎅 ${nombre ? nombre + ', ' : ''}Papá Noel te dejó una carta de Navidad ` +
      'en la página del Dr. Jeison Patiño, médico general. Ábrela aquí: ';
    try {
      if (navigator.share) {
        await navigator.share({ title: this.titulo(), text: texto, url });
      } else {
        open(`https://wa.me/?text=${encodeURIComponent(texto + url)}`, '_blank', 'noopener');
      }
      this.compartida.set(true);
    } catch {
      /* la persona canceló */
    }
  }

  detener(): void {
    cancelAnimationFrame(this.raf);
    this.relojes.forEach(clearTimeout);
    this.relojes = [];
  }
}

/**
 * Cascabeles sintetizados: el inicio de «Jingle Bells» (1857, dominio público) con campanitas,
 * a volumen bajo. Solo suena tras un toque de la persona.
 */
function cascabeles(): void {
  const AC =
    window.AudioContext ??
    (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!AC) return;
  const ctx = new AC();
  const maestro = ctx.createGain();
  maestro.gain.value = 0.16;
  maestro.connect(ctx.destination);
  const E = 659.25,
    G = 783.99,
    C = 523.25,
    D = 587.33;
  const notas: [number, number][] = [
    [E, 1],
    [E, 1],
    [E, 2],
    [E, 1],
    [E, 1],
    [E, 2],
    [E, 1],
    [G, 1],
    [C, 1.5],
    [D, 0.5],
    [E, 4],
  ];
  const negra = 0.24;
  let t = ctx.currentTime + 0.05;
  for (const [f, d] of notas) {
    for (const [mult, vol] of [
      [1, 0.5],
      [2.01, 0.18],
      [3.02, 0.08],
    ] as const) {
      const o = ctx.createOscillator();
      const g = ctx.createGain();
      o.type = 'sine';
      o.frequency.value = f * mult;
      g.gain.setValueAtTime(0, t);
      g.gain.linearRampToValueAtTime(vol, t + 0.01);
      g.gain.exponentialRampToValueAtTime(0.0001, t + Math.max(0.35, d * negra * 1.6));
      o.connect(g).connect(maestro);
      o.start(t);
      o.stop(t + Math.max(0.4, d * negra * 1.7));
    }
    t += d * negra;
  }
  // Sonajero de cascabeles: ráfagas cortas de ruido agudo en cada tiempo.
  const ruido = ctx.createBuffer(1, ctx.sampleRate * 0.12, ctx.sampleRate);
  const datos = ruido.getChannelData(0);
  for (let i = 0; i < datos.length; i++)
    datos[i] = (Math.random() * 2 - 1) * (1 - i / datos.length) ** 3;
  for (let b = 0; b < 16; b++) {
    const fuente = ctx.createBufferSource();
    fuente.buffer = ruido;
    const filtro = ctx.createBiquadFilter();
    filtro.type = 'highpass';
    filtro.frequency.value = 6000;
    const g = ctx.createGain();
    g.gain.value = b % 2 ? 0.12 : 0.2;
    fuente.connect(filtro).connect(g).connect(maestro);
    fuente.start(ctx.currentTime + 0.05 + b * negra);
  }
  setTimeout(() => ctx.close(), 6000);
}

/** Fuegos artificiales de luz (sin ruido) en el cielo de la noche. Devuelve cómo detenerlos. */
function iniciarFuegos(c: HTMLCanvasElement): () => void {
  if (
    matchMedia('(prefers-reduced-motion: reduce)').matches ||
    document.documentElement.classList.contains('sin-movimiento')
  )
    return () => {};
  const ctx = c.getContext('2d');
  if (!ctx) return () => {};
  const dpr = Math.min(2, devicePixelRatio || 1);
  const W = innerWidth;
  const H = innerHeight;
  c.width = W * dpr;
  c.height = H * dpr;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  const colores = ['#ffd23f', '#e2774a', '#8fd3c8', '#ff6b5e', '#fff6d8', '#7fd18b', '#f0b893'];
  type Chispa = {
    x: number;
    y: number;
    vx: number;
    vy: number;
    vida: number;
    color: string;
    cohete?: boolean;
    meta?: number;
  };
  let chispas: Chispa[] = [];
  let proximo = 0;
  let raf = 0;
  const lanzar = () => {
    const x = W * (0.1 + Math.random() * 0.8);
    const meta = H * (0.1 + Math.random() * 0.32);
    chispas.push({
      x,
      y: H + 10,
      vx: (Math.random() - 0.5) * 1.2,
      vy: -(9 + Math.random() * 3),
      vida: 1,
      color: '#fff6d8',
      cohete: true,
      meta,
    });
  };
  const estallar = (x: number, y: number) => {
    const color = colores[Math.floor(Math.random() * colores.length)];
    const otro = colores[Math.floor(Math.random() * colores.length)];
    const n = 60 + Math.floor(Math.random() * 30);
    for (let i = 0; i < n; i++) {
      const a = (i / n) * Math.PI * 2;
      const v = 1.6 + Math.random() * 3.2;
      chispas.push({
        x,
        y,
        vx: Math.cos(a) * v,
        vy: Math.sin(a) * v,
        vida: 1,
        color: i % 3 ? color : otro,
      });
    }
  };
  const paso = (t: number) => {
    raf = requestAnimationFrame(paso);
    if (document.hidden) return;
    if (t > proximo) {
      lanzar();
      if (Math.random() < 0.35) lanzar();
      proximo = t + 650 + Math.random() * 900;
    }
    ctx.globalCompositeOperation = 'destination-out';
    ctx.fillStyle = 'rgba(0,0,0,0.22)';
    ctx.fillRect(0, 0, W, H);
    ctx.globalCompositeOperation = 'lighter';
    const siguen: Chispa[] = [];
    for (const p of chispas) {
      if (p.cohete) {
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.12;
        if (p.y <= p.meta! || p.vy >= -1) {
          estallar(p.x, p.y);
          continue;
        }
      } else {
        p.vx *= 0.975;
        p.vy = p.vy * 0.975 + 0.045;
        p.x += p.vx;
        p.y += p.vy;
        p.vida -= 0.012;
        if (p.vida <= 0) continue;
      }
      ctx.globalAlpha = Math.max(0, p.vida);
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.cohete ? 2.2 : 1.9, 0, Math.PI * 2);
      ctx.fill();
      siguen.push(p);
    }
    ctx.globalAlpha = 1;
    chispas = siguen;
  };
  raf = requestAnimationFrame(paso);
  return () => {
    cancelAnimationFrame(raf);
    ctx.clearRect(0, 0, W, H);
  };
}

/** Partícula dibujada en el lienzo. Velocidades en píxeles por cuadro (a 60 fps). */
interface Particula {
  x: number;
  y: number;
  vx: number;
  vy: number;
  g: number;
  friccion: number;
  vida: number;
  /** Cuánta vida pierde por cuadro. */
  baja: number;
  tam: number;
  color: string;
  forma: 'punto' | 'estrella' | 'confeti';
  rot: number;
  vr: number;
  encoge: boolean;
}

/** Motor mínimo de partículas en canvas: solo anima mientras haya algo que dibujar. */
class Particulas {
  private readonly ctx: CanvasRenderingContext2D | null;
  private lista: Particula[] = [];
  private raf = 0;
  private antes = 0;
  private W = 0;
  private H = 0;

  constructor(private readonly lienzo: HTMLCanvasElement) {
    this.ctx = lienzo.getContext('2d');
  }

  agregar(p: Partial<Particula> & Pick<Particula, 'x' | 'y'>): void {
    if (!this.ctx) return;
    this.lista.push({
      vx: 0,
      vy: 0,
      g: 0,
      friccion: 1,
      vida: 1,
      baja: 0.016,
      tam: 4,
      color: '#ffd23f',
      forma: 'punto',
      rot: 0,
      vr: 0,
      encoge: true,
      ...p,
    });
    if (!this.raf) {
      this.ajustar();
      this.antes = performance.now();
      this.raf = requestAnimationFrame((t) => this.paso(t));
    }
  }

  private ajustar(): void {
    const dpr = Math.min(2, devicePixelRatio || 1);
    if (this.W === innerWidth && this.H === innerHeight) return;
    this.W = innerWidth;
    this.H = innerHeight;
    this.lienzo.width = this.W * dpr;
    this.lienzo.height = this.H * dpr;
    this.ctx!.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  private paso(t: number): void {
    const ctx = this.ctx!;
    const k = Math.min(3, (t - this.antes) / 16.7);
    this.antes = t;
    ctx.clearRect(0, 0, this.W, this.H);
    const siguen: Particula[] = [];
    for (const p of this.lista) {
      p.vx *= p.friccion ** k;
      p.vy = p.vy * p.friccion ** k + p.g * k;
      p.x += p.vx * k;
      p.y += p.vy * k;
      p.rot += p.vr * k;
      p.vida -= p.baja * k;
      if (p.vida <= 0 || p.y > this.H + 40) continue;
      siguen.push(p);
      const tam = p.encoge ? p.tam * (0.25 + 0.75 * p.vida) : p.tam;
      ctx.globalAlpha = Math.min(1, p.vida * 1.4);
      ctx.fillStyle = p.color;
      if (p.forma === 'punto') {
        ctx.globalAlpha *= 0.28;
        ctx.beginPath();
        ctx.arc(p.x, p.y, tam * 1.9, 0, Math.PI * 2);
        ctx.fill();
        ctx.globalAlpha = Math.min(1, p.vida * 1.4);
        ctx.beginPath();
        ctx.arc(p.x, p.y, tam, 0, Math.PI * 2);
        ctx.fill();
      } else {
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        if (p.forma === 'confeti') {
          ctx.fillRect(-tam / 2, -tam / 4, tam, tam / 2);
        } else {
          ctx.beginPath();
          for (let i = 0; i < 8; i++) {
            const r = i % 2 ? tam * 0.22 : tam;
            const a = (i * Math.PI) / 4;
            ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r);
          }
          ctx.fill();
        }
        ctx.restore();
      }
    }
    ctx.globalAlpha = 1;
    this.lista = siguen;
    this.raf = siguen.length ? requestAnimationFrame((n) => this.paso(n)) : 0;
    if (!this.raf) ctx.clearRect(0, 0, this.W, this.H);
  }
}

/** Nubecita de nieve que levanta el regalo al caer. */
function polvillo(capa: Particulas, x: number, y: number): void {
  for (let i = 0; i < 14; i++) {
    const lado = i % 2 ? 1 : -1;
    capa.agregar({
      x,
      y,
      vx: lado * (1.2 + Math.random() * 2.4),
      vy: -0.6 - Math.random() * 1.4,
      friccion: 0.93,
      baja: 0.022 + Math.random() * 0.012,
      tam: 2.5 + Math.random() * 3.5,
      color: '#ffffff',
    });
  }
}

/** Rayos de luz y confeti que salen del regalo al abrirse. */
function destello(capa: HTMLElement, chispas: Particulas, x: number, y: number): void {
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
  for (let i = 0; i < 40; i++) {
    const a = Math.random() * Math.PI * 2;
    const v = 3 + Math.random() * 5;
    chispas.agregar({
      x,
      y,
      vx: Math.cos(a) * v,
      vy: Math.sin(a) * v - 3,
      g: 0.14,
      friccion: 0.965,
      baja: 0.008 + Math.random() * 0.004,
      tam: 7 + Math.random() * 6,
      color: CONFETI[i % CONFETI.length],
      forma: 'confeti',
      rot: Math.random() * 6,
      vr: (Math.random() - 0.5) * 0.4,
      encoge: false,
    });
  }
}

/** Estela de polvo dorado y estrellitas detrás del trineo. */
class Polvo {
  private ultimo = 0;
  constructor(private readonly capa: Particulas) {}
  soltar(x: number, y: number): void {
    const ahora = performance.now();
    if (ahora - this.ultimo < 30) return;
    this.ultimo = ahora;
    for (let i = 0; i < 2; i++) {
      const estrella = Math.random() < 0.3;
      this.capa.agregar({
        x: x + (Math.random() - 0.5) * 8,
        y: y + (Math.random() - 0.5) * 8,
        vx: 0.5 + Math.random() * 0.9,
        vy: 0.2 + Math.random() * 0.9,
        baja: 0.0105 + Math.random() * 0.006,
        tam: estrella ? 5 + Math.random() * 4 : 1.6 + Math.random() * 2.4,
        color: estrella ? '#ffe48a' : Math.random() > 0.4 ? '#ffd23f' : '#fff6d8',
        forma: estrella ? 'estrella' : 'punto',
        vr: estrella ? 0.05 : 0,
      });
    }
  }
}
