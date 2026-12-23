import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { UVAS, uvasActivo } from '../../../../core/config/fiestas-fin';
import { anioPropositos } from '../../../../core/config/propositos';
import { hoyTemporada } from '../../../../core/config/temporada';

/** Posición de cada uva en el racimo (% del dibujo). */
const POS = [
  [26, 22],
  [42, 20],
  [58, 20],
  [74, 22],
  [34, 38],
  [50, 36],
  [66, 38],
  [42, 54],
  [58, 54],
  [34, 69],
  [50, 70],
  [50, 85],
] as const;

/** 30 dic – 1 ene: «Cómete las 12 uvas de la salud». Cada uva tocada revela un propósito. */
@Component({
  selector: 'app-uvas',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section id="uvas" class="uvas" aria-labelledby="uvas-titulo">
      <div class="wrap">
        <div class="cab">
          <p class="eyebrow">Fin de año</p>
          <h2 id="uvas-titulo">Cómete las 12 uvas <em>de la salud</em> 🍇</h2>
          <p>Toca cada uva: trae un propósito para {{ anio }}. ¡A ver si llegas a las 12!</p>
        </div>
        <div class="juego">
          <div class="racimo" [class.lleno]="completo()">
            <svg viewBox="0 0 100 100" aria-hidden="true">
              <path
                d="M50 2 C 50 8 49 10 50 14"
                stroke="#6b8e3a"
                stroke-width="2.2"
                fill="none"
                stroke-linecap="round"
              />
              <path d="M50 7 C 57 1 66 3 69 8 C 62 11 55 10 50 7Z" fill="#5f9a46" />
            </svg>
            @for (p of pos; track $index) {
              <button
                type="button"
                class="uva"
                [class.comida]="comidas()[$index]"
                [style.left.%]="p[0]"
                [style.top.%]="p[1]"
                [disabled]="comidas()[$index]"
                [attr.aria-label]="
                  'Uva ' + ($index + 1) + (comidas()[$index] ? ': ' + uvas[$index] : '')
                "
                (click)="comer($index)"
              >
                <span>{{ $index + 1 }}</span>
              </button>
            }
          </div>
          <div class="lado" aria-live="polite">
            <p class="cont">{{ cuantas() }} de 12</p>
            <div class="barra"><i [style.width.%]="(cuantas() / 12) * 100"></i></div>
            @if (completo()) {
              <p class="ultimo">¡Feliz {{ anio }}! 🎉</p>
              <p class="txt">
                Te comiste las 12. Ahora escoge tus 3 favoritos y hazlos tarjeta para tus historias.
              </p>
              <a class="btn" href="#propositos">Hacer mi tarjeta</a>
              <button type="button" class="otra" (click)="reiniciar()">Comer otra vez</button>
            } @else if (ultima() !== null) {
              <p class="ultimo">{{ uvas[ultima()!] }}</p>
              <p class="txt">Sigue con la siguiente uva 🍇</p>
            } @else {
              <p class="txt">Toca la primera uva para empezar.</p>
            }
            <ul class="lista">
              @for (u of uvas; track $index) {
                <li [class.si]="comidas()[$index]">{{ comidas()[$index] ? '✔ ' + u : '· · ·' }}</li>
              }
            </ul>
          </div>
        </div>
      </div>
    </section>
  `,
  styles: `
    :host {
      display: block;
    }
    .uvas {
      padding: 90px 0;
      background: radial-gradient(110% 70% at 50% 0%, #1d4e57, #13343b 70%);
      color: #f6efe4;
    }
    .cab {
      max-width: 680px;
      margin: 0 auto 36px;
      text-align: center;
      display: grid;
      gap: 14px;
    }
    .cab .eyebrow {
      color: #ffd23f;
    }
    .cab h2 {
      font-size: clamp(34px, 5vw, 54px);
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
      grid-template-columns: 1fr 1fr;
      gap: 40px;
      align-items: center;
    }
    .racimo {
      position: relative;
      width: min(100%, 380px);
      aspect-ratio: 1;
      margin: 0 auto;
    }
    .racimo svg {
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
    }
    .uva {
      position: absolute;
      width: 17%;
      aspect-ratio: 1;
      translate: -50% -50%;
      border-radius: 50%;
      border: 0;
      padding: 0;
      cursor: pointer;
      background: radial-gradient(circle at 32% 30%, #b98ad0 0 12%, #6d3a7d 45%, #4b2457 100%);
      color: transparent;
      font:
        800 16px Jost,
        var(--body);
      transition:
        transform 0.16s cubic-bezier(0.23, 1, 0.32, 1),
        background 0.3s;
    }
    .uva:hover:not(:disabled) {
      transform: scale(1.06);
    }
    .uva:active:not(:disabled) {
      transform: scale(0.92);
    }
    .uva:focus-visible {
      outline: 3px solid #ffd23f;
      outline-offset: 2px;
    }
    .uva.comida {
      background: radial-gradient(circle at 32% 30%, #d9f0b4 0 12%, #7fb24a 45%, #57852c 100%);
      color: #fbf8f3;
      cursor: default;
      box-shadow: 0 0 16px rgba(255, 210, 63, 0.45);
    }
    .lado {
      display: grid;
      gap: 10px;
      justify-items: start;
    }
    .cont {
      font-weight: 700;
      letter-spacing: 0.2em;
      color: #ffd23f;
      text-transform: uppercase;
      font-size: 14px;
    }
    .barra {
      position: relative;
      width: 100%;
      max-width: 360px;
      height: 10px;
      border-radius: 5px;
      background: rgba(251, 248, 243, 0.15);
      overflow: hidden;
    }
    .barra i {
      position: absolute;
      inset: 0 auto 0 0;
      background: #7fb24a;
      border-radius: 5px;
      transition: width 0.4s cubic-bezier(0.23, 1, 0.32, 1);
    }
    .ultimo {
      font-family: var(--display);
      font-style: italic;
      font-size: 38px;
      color: #fbf8f3;
      margin-top: 8px;
    }
    .txt {
      color: #cfdcda;
    }
    .btn {
      background: #ffd23f;
      color: #13343b;
    }
    .otra {
      background: none;
      border: 0;
      color: #cfdcda;
      text-decoration: underline;
      cursor: pointer;
      font: inherit;
    }
    .lista {
      list-style: none;
      padding: 0;
      margin: 10px 0 0;
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 4px 18px;
      font-size: 14px;
      color: rgba(246, 239, 228, 0.45);
    }
    .lista .si {
      color: #d9f0b4;
    }
    @media (max-width: 860px) {
      .juego {
        grid-template-columns: 1fr;
      }
      .lado {
        justify-items: center;
        text-align: center;
      }
    }
    @media (prefers-reduced-motion: no-preference) {
      .uva.comida {
        animation: mordida 0.5s cubic-bezier(0.23, 1, 0.32, 1);
      }
      .lleno .uva {
        animation: brilla 1.6s ease-in-out infinite;
      }
    }
    @keyframes mordida {
      0% {
        transform: scale(1);
      }
      35% {
        transform: scale(0.8);
      }
      100% {
        transform: scale(1);
      }
    }
    @keyframes brilla {
      50% {
        filter: brightness(1.2);
      }
    }
  `,
})
export class Uvas {
  protected readonly anio = anioPropositos(hoyTemporada());
  protected readonly uvas = UVAS;
  protected readonly pos = POS;
  protected readonly comidas = signal(UVAS.map(() => false));
  protected readonly ultima = signal<number | null>(null);
  protected readonly cuantas = computed(() => this.comidas().filter(Boolean).length);
  protected readonly completo = computed(() => this.cuantas() === UVAS.length);

  protected comer(i: number): void {
    this.comidas.update((c) => c.map((v, k) => v || k === i));
    this.ultima.set(i);
  }

  protected reiniciar(): void {
    this.comidas.set(UVAS.map(() => false));
    this.ultima.set(null);
  }
}
