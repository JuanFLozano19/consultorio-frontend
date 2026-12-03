import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { SITE } from '../../../../core/config/site.config';
import { hoyTemporada } from '../../../../core/config/temporada';
import { PLAN_RITMO, TOTAL_PASOS, clavePaso, semanaRitmo } from '../../../../core/config/ritmo';
import { Reveal } from '../../../../shared/directives/reveal';

const LLAVE = 'ritmo-hechos';

/** «Vuelve a tu ritmo en 4 semanas»: lista por semanas que se guarda en el navegador de cada persona. */
@Component({
  selector: 'app-ritmo',
  imports: [Reveal],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section id="ritmo" class="band band--sand" aria-labelledby="ritmo-titulo">
      <div class="wrap">
        <div class="cabeza" appReveal>
          <div class="section-head">
            <p class="eyebrow">Enero {{ anio }} · Propósitos que sí se cumplen</p>
            <h2 id="ritmo-titulo">Vuelve a tu ritmo en <em>4 semanas</em></h2>
            <p>
              Después de diciembre no hace falta empezar de cero ni hacer dietas extremas. Una
              semana a la vez: marca lo que vas logrando y aquí queda guardado.
            </p>
          </div>
          <div class="avance" role="group" aria-label="Tu avance">
            <div class="cifra">
              <b>{{ hechos().size }}</b
              ><span>de {{ total }} pasos</span>
            </div>
            <div
              class="barra"
              role="progressbar"
              aria-label="Pasos completados"
              [attr.aria-valuenow]="hechos().size"
              aria-valuemin="0"
              [attr.aria-valuemax]="total"
            >
              <i [style.width.%]="porcentaje()"></i>
            </div>
            <p class="animo">{{ animo() }}</p>
          </div>
        </div>

        <ol class="semanas" [appReveal]="100">
          @for (s of plan; track s.numero) {
            @let actual = s.numero === semana;
            @let listos = hechosDe(s.numero);
            <li class="semana" [class.actual]="actual" [class.completa]="listos === s.pasos.length">
              <div class="top">
                <span class="num">{{ s.numero }}</span>
                <div>
                  <p class="cual">
                    Semana {{ s.numero }}
                    @if (actual) {
                      <span class="esta">Esta semana</span>
                    }
                  </p>
                  <h3>{{ s.titulo }}</h3>
                </div>
                <span class="mini" aria-hidden="true">{{ listos }}/{{ s.pasos.length }}</span>
              </div>
              <p class="enfoque">{{ s.enfoque }}</p>
              <ul class="pasos">
                @for (p of s.pasos; track $index; let i = $index) {
                  @let k = clave(s.numero, i);
                  <li>
                    <label [class.hecho]="hechos().has(k)">
                      <input type="checkbox" [checked]="hechos().has(k)" (change)="alternar(k)" />
                      <span class="caja" aria-hidden="true">
                        <svg viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>
                      </span>
                      <span>{{ p }}</span>
                    </label>
                  </li>
                }
              </ul>
              @if (s.numero === 4) {
                <div class="acciones">
                  <a
                    class="btn btn--wa"
                    [href]="wa"
                    target="_blank"
                    rel="noopener"
                    data-clic="whatsapp"
                    >Agendar mi chequeo</a
                  >
                  <a
                    class="enlace"
                    href="descargas/prepara-tu-consulta.pdf"
                    target="_blank"
                    rel="noopener"
                    >Descarga «Prepara tu consulta» (PDF)</a
                  >
                </div>
              }
            </li>
          }
        </ol>

        <p class="nota">
          Consejos generales basados en las recomendaciones de la OMS (actividad física y
          alimentación saludable). No reemplazan la consulta: si tienes una enfermedad o tomas
          medicamentos, ajustemos el plan juntos.
        </p>
      </div>
    </section>
  `,
  styles: `
    .cabeza {
      display: grid;
      grid-template-columns: 1fr 340px;
      gap: 40px;
      align-items: end;
      margin-bottom: 44px;
      .section-head {
        margin-bottom: 0;
      }
    }
    .avance {
      padding: 22px 24px;
      border-radius: 22px;
      background: var(--card);
      border: 1px solid var(--line);
    }
    .cifra {
      display: flex;
      align-items: baseline;
      gap: 10px;
      b {
        font: 600 54px/1 var(--display);
        color: var(--clay);
      }
      span {
        color: var(--muted);
      }
    }
    .barra {
      height: 12px;
      margin-top: 12px;
      border-radius: 99px;
      background: color-mix(in srgb, var(--slate) 15%, transparent);
      overflow: hidden;
      i {
        display: block;
        height: 100%;
        border-radius: 99px;
        background: linear-gradient(90deg, #2f6b3e, #7fbf6a);
        transition: width 400ms cubic-bezier(0.23, 1, 0.32, 1);
      }
    }
    .animo {
      margin: 10px 0 0;
      font-size: 15px;
      color: var(--muted);
    }
    .semanas {
      list-style: none;
      margin: 0;
      padding: 0;
      display: grid;
      grid-template-columns: repeat(2, 1fr);
      gap: 20px;
    }
    .semana {
      position: relative;
      padding: 26px 26px 22px;
      border-radius: 26px;
      background: var(--card);
      border: 1px solid var(--line);
      transition:
        box-shadow 0.25s,
        transform 0.25s;
    }
    .semana.actual {
      border: 2px solid var(--clay);
      box-shadow: 0 24px 50px -28px color-mix(in srgb, var(--clay) 70%, transparent);
    }
    .semana.completa .num {
      background: #2f6b3e;
    }
    .top {
      display: grid;
      grid-template-columns: auto 1fr auto;
      gap: 16px;
      align-items: center;
    }
    .num {
      width: 54px;
      height: 54px;
      border-radius: 50%;
      display: grid;
      place-items: center;
      background: var(--slate);
      color: #fff;
      font: 700 22px var(--body);
      transition: background 0.3s;
    }
    .cual {
      margin: 0;
      font-size: 13px;
      font-weight: 600;
      letter-spacing: 0.12em;
      text-transform: uppercase;
      color: var(--muted);
      display: flex;
      align-items: center;
      gap: 10px;
      flex-wrap: wrap;
    }
    .esta {
      padding: 3px 10px;
      border-radius: 99px;
      background: var(--clay);
      color: #fff;
      letter-spacing: 0.06em;
      font-size: 11px;
    }
    h3 {
      margin: 2px 0 0;
      font-size: 24px;
    }
    .mini {
      font-weight: 600;
      color: var(--muted);
      font-variant-numeric: tabular-nums;
    }
    .enfoque {
      margin: 14px 0 12px;
      color: var(--muted);
      font-size: 15.5px;
    }
    .pasos {
      list-style: none;
      margin: 0;
      padding: 0;
      display: grid;
      gap: 4px;
    }
    label {
      display: flex;
      align-items: center;
      gap: 12px;
      padding: 9px 10px;
      margin: 0 -10px;
      border-radius: 12px;
      cursor: pointer;
      transition: background 0.2s;
      &:hover {
        background: color-mix(in srgb, var(--sand) 60%, transparent);
      }
      input {
        position: absolute;
        opacity: 0;
        width: 1px;
        height: 1px;
      }
      &:has(input:focus-visible) {
        outline: 2px solid var(--clay);
        outline-offset: 1px;
      }
    }
    .caja {
      flex: none;
      width: 26px;
      height: 26px;
      border-radius: 8px;
      border: 2px solid color-mix(in srgb, var(--slate) 45%, transparent);
      display: grid;
      place-items: center;
      transition:
        background 0.2s,
        border-color 0.2s,
        transform 0.16s cubic-bezier(0.23, 1, 0.32, 1);
      svg {
        width: 18px;
        height: 18px;
        fill: none;
        stroke: #fff;
        stroke-width: 3;
        stroke-linecap: round;
        stroke-linejoin: round;
        stroke-dasharray: 24;
        stroke-dashoffset: 24;
        transition: stroke-dashoffset 0.3s cubic-bezier(0.23, 1, 0.32, 1);
      }
    }
    label:active .caja {
      transform: scale(0.9);
    }
    .hecho {
      .caja {
        background: #2f6b3e;
        border-color: #2f6b3e;
        svg {
          stroke-dashoffset: 0;
        }
      }
      > span:last-child {
        color: var(--muted);
        text-decoration: line-through;
        text-decoration-color: color-mix(in srgb, var(--muted) 60%, transparent);
      }
    }
    .acciones {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 12px 18px;
      margin-top: 16px;
    }
    .btn--wa {
      background: #137a3d;
      color: #fff;
    }
    .enlace {
      color: var(--clay);
      font-weight: 600;
      font-size: 15px;
    }
    .nota {
      margin: 28px 0 0;
      max-width: 760px;
      font-size: 14px;
      color: var(--muted);
    }
    @media (max-width: 900px) {
      .cabeza {
        grid-template-columns: 1fr;
        gap: 24px;
      }
      .semanas {
        grid-template-columns: 1fr;
      }
    }
    @media (max-width: 560px) {
      .semana {
        padding: 22px 18px 18px;
      }
      h3 {
        font-size: 21px;
      }
    }
    @media (prefers-reduced-motion: reduce) {
      .barra i,
      .caja,
      .caja svg {
        transition: none;
      }
    }
  `,
})
export class Ritmo {
  private readonly hoy = hoyTemporada();
  protected readonly anio = this.hoy.getFullYear();
  protected readonly plan = PLAN_RITMO;
  protected readonly total = TOTAL_PASOS;
  /** Semana actual del plan (1 a 4). */
  protected readonly semana = Math.max(1, semanaRitmo(this.hoy));
  protected readonly hechos = signal<Set<string>>(leer());
  protected readonly porcentaje = computed(() =>
    Math.round((this.hechos().size / this.total) * 100),
  );
  protected readonly animo = computed(() => {
    const n = this.hechos().size;
    if (n === 0) return 'Empieza por el primer paso de esta semana.';
    if (n === this.total) return '¡Lo lograste! Ahora a mantenerlo 🎉';
    if (n >= this.total * 0.75) return 'Ya casi: solo falta tu chequeo 💪';
    if (n >= this.total / 2) return 'Vas por la mitad del camino 👏';
    return 'Buen comienzo: un paso a la vez.';
  });
  protected readonly wa = `https://wa.me/${SITE.contact.whatsapp}?text=${encodeURIComponent(
    'Hola Dr. Patiño, quiero agendar mi chequeo del año.',
  )}`;
  protected readonly clave = clavePaso;

  protected hechosDe(semana: number): number {
    let n = 0;
    for (const k of this.hechos()) if (k.startsWith(`s${semana}-`)) n++;
    return n;
  }

  protected alternar(k: string): void {
    const s = new Set(this.hechos());
    if (s.has(k)) s.delete(k);
    else s.add(k);
    this.hechos.set(s);
    try {
      localStorage.setItem(LLAVE, JSON.stringify([...s]));
    } catch {
      /* sin almacenamiento: se queda solo en esta visita */
    }
  }
}

function leer(): Set<string> {
  try {
    const v = JSON.parse(localStorage.getItem(LLAVE) ?? '[]');
    return new Set(Array.isArray(v) ? v.filter((x) => typeof x === 'string') : []);
  } catch {
    return new Set();
  }
}
