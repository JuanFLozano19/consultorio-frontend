import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Reveal } from '../../../../shared/directives/reveal';

/** Hojas en PDF para imprimir o llenar en casa, más el enlace al glosario. */
@Component({
  selector: 'app-descargables',
  imports: [Reveal, RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section id="descargables" class="band band--sand" aria-labelledby="descargables-titulo">
      <div class="wrap">
        <div class="section-head" appReveal>
          <p class="eyebrow">Gratis para ti</p>
          <h2 id="descargables-titulo">Descarga, imprime y <em>lleva a consulta</em></h2>
          <p>Hojas sencillas para cuidarte en casa y aprovechar mejor tu cita.</p>
        </div>
        <div class="grilla">
          @for (d of hojas; track d.archivo; let i = $index) {
            <a
              class="hoja"
              [href]="'descargas/' + d.archivo + '.pdf'"
              [attr.download]="d.archivo + '.pdf'"
              [appReveal]="i * 90"
            >
              <img
                [src]="'descargas/' + d.archivo + '.webp'"
                alt=""
                width="440"
                height="569"
                loading="lazy"
              />
              <span class="t">{{ d.titulo }}</span>
              <span class="d">{{ d.desc }}</span>
              <span class="b">Descargar PDF ↓</span>
            </a>
          }
          <a class="hoja hoja--glosario" routerLink="/glosario" [appReveal]="270">
            <span class="g" aria-hidden="true">Aa</span>
            <span class="t">Glosario «Traduce al médico»</span>
            <span class="d">
              ¿Qué es cefalea, disnea o glicemia? Más de 40 palabras médicas explicadas fácil.
            </span>
            <span class="b">Abrir el glosario →</span>
          </a>
        </div>
      </div>
    </section>
  `,
  styles: `
    h2 em {
      font-style: italic;
      color: var(--clay);
    }
    .grilla {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 18px;
    }
    .hoja {
      display: flex;
      flex-direction: column;
      gap: 8px;
      padding: 16px 16px 20px;
      border-radius: 22px;
      background: var(--card);
      border: 1px solid var(--line);
      color: var(--slate-ink);
      text-decoration: none;
      transition:
        transform 200ms var(--ease-out),
        box-shadow 200ms var(--ease-out);
      img {
        width: 100%;
        height: auto;
        border-radius: 12px;
        border: 1px solid var(--line);
        margin-bottom: 6px;
      }
      &:active {
        transform: scale(0.98);
      }
    }
    @media (hover: hover) and (pointer: fine) {
      .hoja:hover {
        transform: translateY(-4px);
        box-shadow: 0 22px 40px -28px rgb(20 40 46 / 0.6);
      }
    }
    .t {
      font-weight: 600;
      font-size: 18px;
    }
    .d {
      color: var(--muted);
      font-size: 15px;
      flex: 1;
    }
    .b {
      color: var(--clay);
      font-weight: 600;
    }
    .hoja--glosario {
      background: var(--slate-ink);
      border-color: var(--slate-ink);
      color: var(--on-slate);
      .d {
        color: color-mix(in srgb, var(--on-slate) 78%, transparent);
      }
      .b {
        color: #f0b893;
      }
    }
    .g {
      display: grid;
      place-items: center;
      aspect-ratio: 440 / 569;
      border-radius: 12px;
      margin-bottom: 6px;
      background: color-mix(in srgb, var(--on-slate) 10%, transparent);
      font-family: var(--display);
      font-style: italic;
      font-size: 96px;
      color: #f0b893;
    }
    @media (max-width: 1020px) {
      .grilla {
        grid-template-columns: repeat(2, 1fr);
      }
    }
    @media (max-width: 520px) {
      .grilla {
        grid-template-columns: 1fr 1fr;
        gap: 12px;
      }
      .t {
        font-size: 16px;
      }
      .d {
        font-size: 14px;
      }
    }
  `,
})
export class Descargables {
  protected readonly hojas = [
    {
      archivo: 'prepara-tu-consulta',
      titulo: 'Prepara tu consulta',
      desc: 'Anota tus síntomas, medicamentos y preguntas antes de tu cita.',
    },
    {
      archivo: 'registro-presion-arterial',
      titulo: 'Registro de presión arterial',
      desc: 'Cómo medirla bien en casa y una tabla para anotar tus valores.',
    },
    {
      archivo: 'mi-plan-de-movimiento',
      titulo: 'Mi plan de movimiento',
      desc: 'La hoja con la que armamos tu plan de ejercicio en consulta.',
    },
  ];
}
