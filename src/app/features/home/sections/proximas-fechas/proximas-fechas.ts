import { ChangeDetectionStrategy, Component } from '@angular/core';
import {
  proximasFechas,
  textoDia,
  textoFaltan,
  type FechaEspecial,
} from '../../../../core/config/fechas-especiales';
import { hoyTemporada } from '../../../../core/config/temporada';

const TIPO: Record<FechaEspecial['tipo'], string> = {
  celebracion: 'Celebración',
  medicina: 'Mundo de la medicina',
  salud: 'Día mundial de la salud',
};

/** Las próximas fechas especiales del año, con cuántos días faltan. */
@Component({
  selector: 'app-proximas-fechas',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section id="fechas" class="pf" aria-labelledby="pf-titulo">
      <div class="wrap">
        <div class="cab">
          <p class="eyebrow">Calendario de la salud</p>
          <h2 id="pf-titulo">Fechas que <em>celebramos</em></h2>
          <p>
            Días para agradecer, celebrar y cuidarnos. Ese día la página se viste de fiesta, con
            tarjetas para regalar y datos para compartir.
          </p>
        </div>
        <ol class="lista">
          @for (p of proximas; track p.fecha.id) {
            <li class="item" [style.--c1]="p.fecha.colores[0]" [style.--c2]="p.fecha.colores[1]">
              <span class="ico" aria-hidden="true">{{ p.fecha.emoji }}</span>
              <span class="tipo">{{ tipo[p.fecha.tipo] }}</span>
              <b class="nombre">{{ p.fecha.nombre }}</b>
              <span class="dia">{{ textoDia(p.dia) }}</span>
              <span class="faltan" [class.hoy]="p.faltan === 0">{{ textoFaltan(p.faltan) }}</span>
            </li>
          }
        </ol>
      </div>
    </section>
  `,
  styles: `
    :host {
      display: block;
    }
    .pf {
      padding: 88px 0;
      background: var(--ground);
    }
    .cab {
      max-width: 660px;
      margin: 0 auto 40px;
      text-align: center;
      display: grid;
      gap: 12px;
    }
    .cab h2 {
      font-size: clamp(34px, 5vw, 54px);
    }
    .cab p:last-child {
      color: var(--muted);
      font-size: 18px;
    }
    .lista {
      list-style: none;
      margin: 0;
      padding: 0;
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 18px;
    }
    .item {
      position: relative;
      display: grid;
      gap: 6px;
      align-content: start;
      padding: 22px 20px 20px;
      border-radius: 22px;
      background: var(--card);
      border: 1px solid var(--line);
      overflow: hidden;
      transition: transform 200ms var(--ease-out);
    }
    .item::before {
      content: '';
      position: absolute;
      inset: 0 0 auto 0;
      height: 6px;
      background: linear-gradient(90deg, var(--c1), var(--c2));
    }
    .item:hover {
      transform: translateY(-4px);
    }
    .ico {
      width: 58px;
      height: 58px;
      border-radius: 18px;
      display: grid;
      place-items: center;
      font-size: 30px;
      background: linear-gradient(135deg, var(--c1), var(--c2));
      margin-bottom: 6px;
    }
    .tipo {
      font-size: 12px;
      letter-spacing: 0.12em;
      text-transform: uppercase;
      color: var(--muted);
      font-weight: 600;
    }
    .nombre {
      font-size: 18px;
      line-height: 1.25;
    }
    .dia {
      color: var(--muted);
    }
    .faltan {
      justify-self: start;
      margin-top: 6px;
      padding: 4px 12px;
      border-radius: 999px;
      font-size: 14px;
      font-weight: 600;
      background: color-mix(in srgb, var(--c1) 16%, transparent);
      color: var(--slate-ink, var(--slate));
    }
    .faltan.hoy {
      background: #ffd23f;
      color: #13343b;
    }
    @media (max-width: 980px) {
      .lista {
        grid-template-columns: repeat(2, 1fr);
      }
    }
    @media (max-width: 520px) {
      .lista {
        grid-template-columns: 1fr;
      }
      .item {
        grid-template-columns: auto 1fr;
        column-gap: 14px;
      }
      .ico {
        grid-row: span 4;
        margin: 0;
      }
      .faltan {
        grid-column: 2;
      }
    }
    @media (prefers-reduced-motion: reduce) {
      .item {
        transition: none;
      }
    }
  `,
})
export class ProximasFechas {
  protected readonly proximas = proximasFechas(hoyTemporada(), 4);
  protected readonly tipo = TIPO;
  protected readonly textoDia = textoDia;
  protected readonly textoFaltan = textoFaltan;
}
