import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { NOTICIAS } from '../../../../core/config/fiestas-fin';
import { SITE } from '../../../../core/config/site.config';

/** 28 de diciembre: «Noticiero de salud» con titulares de inocentada que se revelan al tocarlos. */
@Component({
  selector: 'app-inocentes',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section id="inocentes" class="ino" aria-labelledby="ino-titulo">
      <div class="wrap">
        <div class="cab">
          <p class="eyebrow">28 de diciembre · Día de los Inocentes</p>
          <h2 id="ino-titulo">Noticiero de salud <em>del doctor</em> 📰</h2>
          <p>
            Tres noticias de última hora. Toca cada una para ver si es verdad… o una inocentada.
          </p>
        </div>
        <div class="noticias">
          @for (n of noticias; track $index) {
            <article class="nota" [class.abierta]="abiertas()[$index]">
              <div class="cara frente">
                <span class="banda">ÚLTIMA HORA</span>
                <h3>{{ n.titular }}</h3>
                <p class="medio">Noticiero de salud · 28 de diciembre</p>
                <button type="button" class="btn" (click)="abrir($index)">
                  ¿Verdad o inocentada?
                </button>
              </div>
              <div class="cara reves" [attr.aria-hidden]="!abiertas()[$index]">
                <span class="sello">¡INOCENTE! 🤡</span>
                <p class="si">Lo que sí es verdad ✅</p>
                <p class="verdad">{{ n.verdad }}</p>
                @if (n.fuente) {
                  <p class="fuente">Fuente: {{ n.fuente }}</p>
                }
              </div>
            </article>
          }
        </div>
        <p class="final" aria-live="polite">
          @if (todas()) {
            ¡Feliz Día de los Inocentes! Y esto sí va en serio: si quieres empezar 2027 con tu
            chequeo,
            <a [href]="wa" target="_blank" rel="noopener">escríbele al doctor</a> 💛
          } @else {
            {{ cuantas() }} de 3 noticias reveladas
          }
        </p>
      </div>
    </section>
  `,
  styles: `
    :host {
      display: block;
    }
    .ino {
      padding: 90px 0;
      background:
        radial-gradient(60% 50% at 100% 0%, rgba(226, 119, 74, 0.16), transparent 70%),
        var(--ground);
    }
    .cab {
      max-width: 680px;
      margin: 0 auto 40px;
      text-align: center;
      display: grid;
      gap: 14px;
    }
    .cab h2 {
      font-size: clamp(34px, 5vw, 54px);
    }
    .cab p:last-child {
      color: var(--muted);
      font-size: 18px;
    }
    .noticias {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 26px;
      perspective: 1400px;
    }
    .nota {
      position: relative;
      min-height: 300px;
      transform-style: preserve-3d;
      transition: transform 0.7s cubic-bezier(0.23, 1, 0.32, 1);
    }
    .nota.abierta {
      transform: rotateY(180deg);
    }
    .cara {
      position: absolute;
      inset: 0;
      padding: 40px 26px 26px;
      border-radius: 22px;
      backface-visibility: hidden;
      display: flex;
      flex-direction: column;
      gap: 12px;
      box-shadow: 0 20px 40px -26px rgba(19, 52, 59, 0.7);
    }
    .frente {
      background: #fff;
      color: #13343b;
      border: 1px solid #e6dccb;
    }
    .banda {
      position: absolute;
      left: -8px;
      top: -14px;
      padding: 8px 18px;
      border-radius: 6px;
      background: #c8302c;
      color: #fff;
      font-weight: 800;
      letter-spacing: 0.08em;
      font-size: 14px;
      transform: rotate(-2deg);
    }
    h3 {
      font: 800 24px/1.2 var(--body);
      color: #13343b;
    }
    .medio {
      font-size: 13px;
      color: #6b7b7e;
      margin-top: auto;
    }
    .frente .btn {
      align-self: flex-start;
    }
    .reves {
      transform: rotateY(180deg);
      background: #13343b;
      color: #f6efe4;
      justify-content: center;
    }
    .sello {
      align-self: flex-start;
      padding: 6px 16px;
      border: 4px solid #ff8a5b;
      border-radius: 12px;
      color: #ff8a5b;
      font-weight: 900;
      font-size: 24px;
      transform: rotate(-6deg);
    }
    .si {
      color: #4fd48a;
      font-weight: 700;
      margin-top: 8px;
    }
    .verdad {
      font-size: 18px;
      line-height: 1.45;
    }
    .fuente {
      font-size: 13px;
      color: #b9c9c6;
    }
    .final {
      margin-top: 30px;
      text-align: center;
      font-weight: 500;
      color: var(--muted);
    }
    .final a {
      color: var(--clay);
      font-weight: 600;
    }
    @media (max-width: 860px) {
      .noticias {
        grid-template-columns: 1fr;
        gap: 34px;
      }
      .nota {
        min-height: 260px;
      }
    }
    @media (prefers-reduced-motion: reduce) {
      .nota {
        transition: none;
      }
    }
  `,
})
export class Inocentes {
  protected readonly noticias = NOTICIAS;
  protected readonly wa = `https://wa.me/${SITE.contact.whatsapp}?text=${encodeURIComponent(
    'Hola, doctor. Quiero empezar 2027 con mi chequeo. ¿Me ayuda a agendar?',
  )}`;
  protected readonly abiertas = signal(NOTICIAS.map(() => false));
  protected readonly cuantas = computed(() => this.abiertas().filter(Boolean).length);
  protected readonly todas = computed(() => this.cuantas() === NOTICIAS.length);

  protected abrir(i: number): void {
    this.abiertas.update((a) => a.map((v, k) => v || k === i));
  }
}
