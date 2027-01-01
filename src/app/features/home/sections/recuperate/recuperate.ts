import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RECUPERAR } from '../../../../core/config/anio-nuevo';
import { SITE } from '../../../../core/config/site.config';
import { Reveal } from '../../../../shared/directives/reveal';

/** 1–20 ene: «Recupérate de las fiestas», cinco pasos sencillos para volver a la normalidad. */
@Component({
  selector: 'app-recuperate',
  imports: [Reveal],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section id="recuperate" class="band" aria-labelledby="recu-titulo">
      <div class="wrap">
        <div class="section-head" appReveal>
          <p class="eyebrow">Después de las fiestas</p>
          <h2 id="recu-titulo">Recupérate <em>sin afán</em></h2>
          <p>
            Diciembre fue de natilla, trasnocho y brindis. Tu cuerpo vuelve al ritmo con cinco pasos
            sencillos.
          </p>
        </div>
        <ol class="pasos">
          @for (c of consejos; track c.titulo; let i = $index) {
            <li class="paso" [appReveal]="60 * i">
              <span class="ic" aria-hidden="true">
                <svg viewBox="0 0 48 48">
                  @switch (c.icono) {
                    @case ('agua') {
                      <path d="M24 6c8 10 13 17 13 23a13 13 0 0 1-26 0c0-6 5-13 13-23z" />
                      <path d="M18 30a6 6 0 0 0 6 6" />
                    }
                    @case ('sueno') {
                      <path d="M34 30A14 14 0 0 1 20 10a14 14 0 1 0 14 20z" />
                      <path d="M32 8h7l-7 7h7" />
                    }
                    @case ('plato') {
                      <circle cx="24" cy="26" r="14" />
                      <path d="M24 12v28M24 26h14" />
                      <path d="M8 8v10a3 3 0 0 0 6 0V8M11 18v24" />
                    }
                    @case ('copa') {
                      <path d="M15 6h18l-2 12a7 7 0 0 1-14 0z" />
                      <path d="M24 25v13M17 42h14" />
                      <path d="M8 40 40 8" />
                    }
                    @case ('caminar') {
                      <circle cx="28" cy="8" r="4" />
                      <path d="M20 44l5-12-5-5 3-10 8 5 7 2M26 17l-8 3-3 8M25 32l8 5v8" />
                    }
                  }
                </svg>
              </span>
              <span class="num">{{ i + 1 }}</span>
              <h3>{{ c.titulo }}</h3>
              <p>{{ c.texto }}</p>
            </li>
          }
        </ol>
        <div class="pie" appReveal>
          <p class="alarma" role="note">
            <b>Dolor de pecho, falta de aire, debilidad súbita o confusión: ve a urgencias.</b>
            Consulta pronto si tienes vómito o diarrea que no paran, fiebre alta, sangre en las
            heces o un dolor de estómago fuerte.
          </p>
          <div class="cta">
            <p>¿Quedaste maluco después de las fiestas? Te escuchamos con calma.</p>
            <a class="btn" [href]="wa" target="_blank" rel="noopener">Escríbenos por WhatsApp</a>
          </div>
        </div>
        <p class="fuente">
          Orientación general basada en recomendaciones de la OMS; no reemplaza la consulta.
        </p>
      </div>
    </section>
  `,
  styles: `
    :host {
      display: block;
    }
    h2 em {
      font-style: italic;
      color: var(--clay);
    }
    .pasos {
      list-style: none;
      margin: 0;
      padding: 0;
      display: grid;
      grid-template-columns: repeat(5, 1fr);
      gap: 18px;
    }
    .paso {
      position: relative;
      padding: 26px 22px 24px;
      border-radius: 22px;
      background: var(--card);
      border: 1px solid var(--line);
      display: grid;
      gap: 10px;
      align-content: start;
    }
    .ic {
      width: 58px;
      height: 58px;
      border-radius: 50%;
      display: grid;
      place-items: center;
      background: var(--sand);
      svg {
        width: 32px;
        height: 32px;
        fill: none;
        stroke: var(--slate-ink);
        stroke-width: 2.6;
        stroke-linecap: round;
        stroke-linejoin: round;
      }
    }
    .num {
      position: absolute;
      top: 16px;
      right: 20px;
      font: italic 600 34px/1 var(--display);
      color: var(--clay);
      opacity: 0.55;
    }
    h3 {
      font-size: 22px;
      margin-top: 6px;
    }
    .paso p {
      color: var(--muted);
      font-size: 16px;
      line-height: 1.5;
    }
    .pie {
      margin-top: 28px;
      display: grid;
      grid-template-columns: 1.2fr 1fr;
      gap: 18px;
    }
    .alarma {
      padding: 20px 22px;
      border-radius: 18px;
      border-left: 5px solid var(--danger);
      background: color-mix(in srgb, var(--danger) 8%, var(--card));
      line-height: 1.5;
      b {
        display: block;
        color: var(--danger);
        margin-bottom: 4px;
      }
    }
    .cta {
      padding: 20px 22px;
      border-radius: 18px;
      background: var(--sand);
      display: grid;
      gap: 14px;
      align-content: center;
      justify-items: start;
    }
    .fuente {
      margin-top: 16px;
      font-size: 13px;
      color: var(--muted);
    }
    @media (max-width: 1020px) {
      .pasos {
        grid-template-columns: repeat(2, 1fr);
      }
      .paso:last-child {
        grid-column: 1 / -1;
      }
      .pie {
        grid-template-columns: 1fr;
      }
    }
    @media (max-width: 520px) {
      .pasos {
        grid-template-columns: 1fr;
      }
    }
  `,
})
export class Recuperate {
  protected readonly consejos = RECUPERAR;
  protected readonly wa = `https://wa.me/${SITE.contact.whatsapp}?text=${encodeURIComponent(
    'Hola, después de las fiestas quiero una consulta con el Dr. Patiño.',
  )}`;
}
