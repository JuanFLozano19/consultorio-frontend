import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import {
  Cuando,
  OPCIONES_CUANDO,
  PREGUNTAS_CHEQUEO,
  pendientesChequeo,
  resumenChequeo,
} from '../../../../core/config/anio-nuevo';
import { SITE } from '../../../../core/config/site.config';
import { hoyTemporada } from '../../../../core/config/temporada';
import { Reveal } from '../../../../shared/directives/reveal';

const MOVIMIENTO = [
  { valor: 1, texto: '0 a 1 días' },
  { valor: 3, texto: '2 a 4 días' },
  { valor: 5, texto: '5 días o más' },
];

/** Enero: test rápido «¿Cuándo fue tu último…?» y qué conviene revisar en el chequeo del año. */
@Component({
  selector: 'app-chequeo-inicio',
  imports: [Reveal],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section id="chequeo-inicio" class="band band--sand" aria-labelledby="chq-titulo">
      <div class="wrap">
        <div class="section-head" appReveal>
          <p class="eyebrow">Chequeo de inicio de año</p>
          <h2 id="chq-titulo">¿Cuándo fue tu <em>último</em>…?</h2>
          <p>
            Responde 5 preguntas y mira qué te conviene revisar en tu chequeo de {{ anio }}. No se
            guarda ni se envía nada.
          </p>
        </div>
        <div class="caja">
          <div class="preguntas" appReveal>
            @for (q of preguntas; track q.id; let i = $index) {
              <fieldset>
                <legend>
                  <span class="n">{{ i + 1 }}</span
                  >{{ q.texto }}
                </legend>
                <div class="ops">
                  @for (o of opciones; track o.valor) {
                    <label class="op" [class.on]="resp()[q.id] === o.valor">
                      <input
                        type="radio"
                        [name]="'chq-' + q.id"
                        [checked]="resp()[q.id] === o.valor"
                        (change)="responder(q.id, o.valor)"
                      />
                      {{ o.texto }}
                    </label>
                  }
                </div>
              </fieldset>
            }
            <fieldset>
              <legend>
                <span class="n">5</span>¿Cuántos días a la semana te mueves al menos 30 minutos?
              </legend>
              <div class="ops">
                @for (o of movimiento; track o.valor) {
                  <label class="op" [class.on]="dias() === o.valor">
                    <input
                      type="radio"
                      name="chq-mov"
                      [checked]="dias() === o.valor"
                      (change)="dias.set(o.valor)"
                    />
                    {{ o.texto }}
                  </label>
                }
              </div>
            </fieldset>
          </div>
          <aside class="resultado" [appReveal]="120" aria-live="polite">
            @if (respondidas() < 5) {
              <p class="cont">{{ respondidas() }} de 5 respuestas</p>
              <div class="barra"><i [style.width.%]="respondidas() * 20"></i></div>
              <p class="tip">
                Un chequeo al año ayuda a encontrar a tiempo cosas que no dan síntomas, como la
                presión alta.
              </p>
            } @else if (pendientes().length) {
              <p class="cont">Para tu chequeo de {{ anio }}</p>
              <ul>
                @for (p of pendientes(); track p) {
                  <li>{{ p }}</li>
                }
              </ul>
            } @else {
              <p class="cont">¡Vas muy bien! 🎉</p>
              <p class="tip">
                Estás al día. Sigue así y agenda tu control cuando se cumpla el año.
              </p>
            }
            <a class="btn" [href]="enlace()" target="_blank" rel="noopener"
              >Agendar mi chequeo por WhatsApp</a
            >
            <a class="otro" href="#preparar">Ver qué llevar a la consulta →</a>
            <p class="nota">Es una guía general; en la consulta revisamos tu caso.</p>
          </aside>
        </div>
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
    .caja {
      display: grid;
      grid-template-columns: 1.5fr 1fr;
      gap: 24px;
      align-items: start;
    }
    .preguntas {
      display: grid;
      gap: 14px;
    }
    fieldset {
      margin: 0;
      padding: 18px 20px;
      border: 1px solid var(--line);
      border-radius: 18px;
      background: var(--card);
    }
    legend {
      float: left;
      width: 100%;
      padding: 0;
      margin-bottom: 12px;
      font-weight: 500;
      font-size: 17px;
      display: flex;
      gap: 10px;
      align-items: baseline;
    }
    .n {
      font: italic 600 22px/1 var(--display);
      color: var(--clay);
    }
    .ops {
      clear: both;
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
    }
    .op {
      position: relative;
      min-height: 44px;
      display: inline-flex;
      align-items: center;
      padding: 8px 16px;
      border-radius: 999px;
      border: 1.5px solid var(--line);
      cursor: pointer;
      font-size: 15px;
      transition:
        background-color 180ms ease,
        border-color 180ms ease,
        transform 160ms var(--ease-out);
      input {
        position: absolute;
        opacity: 0;
        pointer-events: none;
      }
      &:has(input:focus-visible) {
        outline: 2.5px solid var(--clay);
        outline-offset: 2px;
      }
      &:active {
        transform: scale(0.97);
      }
    }
    .op.on {
      background: var(--slate);
      border-color: var(--slate);
      color: var(--on-slate);
    }
    .resultado {
      position: sticky;
      top: 96px;
      padding: 26px 24px;
      border-radius: 22px;
      background: var(--card);
      border: 1px solid var(--line);
      display: grid;
      gap: 14px;
      justify-items: start;
    }
    .cont {
      font: 600 26px/1.1 var(--display);
      color: var(--slate-ink);
    }
    .barra {
      width: 100%;
      height: 8px;
      border-radius: 99px;
      background: var(--sand);
      overflow: hidden;
      i {
        display: block;
        height: 100%;
        background: var(--clay);
        transition: width 300ms var(--ease-out);
      }
    }
    .tip,
    .nota {
      color: var(--muted);
      line-height: 1.5;
    }
    .nota {
      font-size: 13px;
    }
    ul {
      margin: 0;
      padding-left: 20px;
      display: grid;
      gap: 8px;
      line-height: 1.45;
    }
    .otro {
      color: var(--clay);
      font-weight: 500;
      text-decoration: none;
      min-height: 44px;
      display: inline-flex;
      align-items: center;
    }
    @media (max-width: 860px) {
      .caja {
        grid-template-columns: 1fr;
      }
      .resultado {
        position: static;
      }
    }
  `,
})
export class ChequeoInicio {
  protected readonly preguntas = PREGUNTAS_CHEQUEO;
  protected readonly opciones = OPCIONES_CUANDO;
  protected readonly movimiento = MOVIMIENTO;
  protected readonly anio = hoyTemporada().getFullYear();
  protected readonly resp = signal<Record<string, Cuando>>({});
  protected readonly dias = signal<number | null>(null);
  protected readonly respondidas = computed(
    () => Object.keys(this.resp()).length + (this.dias() === null ? 0 : 1),
  );
  protected readonly pendientes = computed(() => pendientesChequeo(this.resp(), this.dias()));
  protected readonly enlace = computed(() => {
    const p = resumenChequeo(this.resp(), this.dias());
    const lista = p.length ? `\nQuiero revisar:\n${p.map((x) => `• ${x}`).join('\n')}` : '';
    const txt = `Hola, quiero agendar mi chequeo de inicio de año con el Dr. Patiño.${lista}`;
    return `https://wa.me/${SITE.contact.whatsapp}?text=${encodeURIComponent(txt)}`;
  });

  protected responder(id: string, v: Cuando): void {
    this.resp.update((r) => ({ ...r, [id]: v }));
  }
}
