import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { SITE } from '../../../../core/config/site.config';
import { Reveal } from '../../../../shared/directives/reveal';

export const MAX_PREGUNTA = 400;

/** Arma el mensaje de WhatsApp con la pregunta para la serie «Pregúntale al doctor». */
export function mensajePregunta(pregunta: string, nombre: string): string {
  const quien = nombre.trim() ? `Me llamo ${nombre.trim()}. ` : '';
  return (
    `Hola Dr. Patiño, tengo una pregunta para «Pregúntale al doctor». ${quien}` +
    `Mi pregunta es: ${pregunta.trim()}`
  );
}

/** Formulario para enviar preguntas generales de salud que se responden en videos. */
@Component({
  selector: 'app-preguntale',
  imports: [Reveal],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section id="preguntale" class="band" aria-labelledby="preguntale-titulo">
      <div class="wrap caja">
        <div class="izq" appReveal>
          <p class="eyebrow">Pregúntale al doctor</p>
          <h2 id="preguntale-titulo">¿Tienes una duda de <em>salud</em>?</h2>
          <p>
            Envíala y el doctor responde las más comunes en videos cortos, sin mostrar tu nombre.
            Ideal para dudas generales: hábitos, exámenes, ejercicio, mitos…
          </p>
          <ul>
            <li>No es para casos urgentes ni para diagnosticar a distancia.</li>
            <li>Si tu duda es sobre tu caso, lo mejor es una consulta.</li>
          </ul>
        </div>
        <form class="form" [appReveal]="120" (submit)="enviar($event)">
          <label for="pg-pregunta">Tu pregunta</label>
          <textarea
            id="pg-pregunta"
            rows="5"
            [attr.maxlength]="max"
            placeholder="Ej.: ¿Es malo hacer ejercicio con gripa?"
            [value]="pregunta()"
            (input)="pregunta.set($any($event.target).value)"
            required
          ></textarea>
          <span class="cuenta">{{ pregunta().length }}/{{ max }}</span>

          <label for="pg-nombre">Tu nombre <span class="op">(opcional)</span></label>
          <input
            id="pg-nombre"
            type="text"
            autocomplete="given-name"
            maxlength="40"
            [value]="nombre()"
            (input)="nombre.set($any($event.target).value)"
          />

          <label class="acepto">
            <input
              type="checkbox"
              [checked]="acepto()"
              (change)="acepto.set($any($event.target).checked)"
            />
            Entiendo que la respuesta es general y puede publicarse en un video sin mis datos.
          </label>

          <button type="submit" class="btn enviar" [disabled]="!valido()">
            Enviar por WhatsApp
          </button>
          <p class="urg">
            <b>Dolor de pecho, falta de aire, debilidad súbita o confusión:</b> no esperes, ve a
            urgencias.
          </p>
        </form>
      </div>
    </section>
  `,
  styles: `
    .caja {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 56px;
      align-items: start;
    }
    h2 {
      font-family: var(--display);
      font-weight: 400;
      font-size: clamp(40px, 5.5vw, 60px);
      color: var(--slate-ink);
      margin: 14px 0 18px;
      em {
        font-style: italic;
        color: var(--clay);
      }
    }
    .izq p {
      color: var(--muted);
      font-size: 18px;
    }
    ul {
      margin: 22px 0 0;
      padding-left: 20px;
      color: var(--slate-ink);
      display: grid;
      gap: 8px;
    }
    .form {
      display: flex;
      flex-direction: column;
      gap: 8px;
      padding: 28px;
      border-radius: 24px;
      background: var(--card);
      border: 1px solid var(--line);
      box-shadow: 0 24px 50px -36px rgb(20 40 46 / 0.55);
    }
    label {
      font-weight: 600;
      color: var(--slate-ink);
      margin-top: 8px;
    }
    .op {
      font-weight: 400;
      color: var(--muted);
    }
    textarea,
    input[type='text'] {
      padding: 14px 16px;
      border-radius: 14px;
      border: 1.5px solid var(--line);
      background: var(--ground);
      color: var(--slate-ink);
      font: inherit;
      resize: vertical;
      &:focus {
        border-color: var(--slate);
        outline: none;
      }
    }
    .cuenta {
      align-self: flex-end;
      font-size: 13px;
      color: var(--muted);
    }
    .acepto {
      display: flex;
      gap: 10px;
      align-items: flex-start;
      font-weight: 400;
      font-size: 15px;
      input {
        width: 20px;
        height: 20px;
        margin-top: 2px;
        accent-color: var(--slate);
        flex: none;
      }
    }
    .enviar {
      margin-top: 16px;
      justify-content: center;
      background: #137a3d;
      color: #fff;
      &:hover {
        background: #0f6331;
      }
      &:disabled {
        opacity: 0.5;
        cursor: not-allowed;
      }
    }
    .urg {
      margin-top: 10px;
      font-size: 14px;
      color: var(--muted);
    }
    @media (max-width: 860px) {
      .caja {
        grid-template-columns: 1fr;
        gap: 32px;
      }
      .form {
        padding: 22px;
      }
    }
  `,
})
export class Preguntale {
  protected readonly max = MAX_PREGUNTA;
  protected readonly pregunta = signal('');
  protected readonly nombre = signal('');
  protected readonly acepto = signal(false);
  protected readonly valido = computed(() => this.pregunta().trim().length >= 8 && this.acepto());

  protected enviar(e: Event): void {
    e.preventDefault();
    if (!this.valido()) return;
    const url = `https://wa.me/${SITE.contact.whatsapp}?text=${encodeURIComponent(
      mensajePregunta(this.pregunta(), this.nombre()),
    )}`;
    window.open(url, '_blank', 'noopener');
  }
}
