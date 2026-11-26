import { DOCUMENT } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  computed,
  inject,
  signal,
} from '@angular/core';
import { Meta } from '@angular/platform-browser';
import { RouterLink } from '@angular/router';
import { SITE } from '../../core/config/site.config';
import { CATEGORIAS_GLOSARIO, GLOSARIO, buscarTerminos } from '../../core/config/glosario';
import { Logo } from '../../shared/components/logo/logo';

const URL = 'https://dr-jeison-patino.vercel.app/glosario';
const DESCRIPCION =
  'Glosario médico en palabras sencillas: qué significa cefalea, disnea, glicemia, hipertensión y más. Por el Dr. Jeison Patiño, médico general en Bogotá.';

/** Glosario «Traduce al médico» con buscador, filtros y enlaces a los videos de la serie. */
@Component({
  selector: 'app-glosario',
  imports: [RouterLink, Logo],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="barra">
      <div class="wrap">
        <a class="marca" routerLink="/"
          ><app-logo [size]="40" /><span>{{ doctor.name }}</span></a
        >
        <a class="volver" routerLink="/">← Volver al inicio</a>
      </div>
    </div>
    <main class="wrap doc">
      <p class="eyebrow">Traduce al médico</p>
      <h1>Glosario en <em>palabras sencillas</em></h1>
      <p class="lead">
        Esas palabras que escuchas en consulta o lees en un examen, explicadas en español de todos
        los días. Busca la que necesites.
      </p>

      <div class="buscar">
        <label for="q" class="sr">Buscar una palabra</label>
        <input
          id="q"
          type="search"
          placeholder="Busca: cefalea, presión, azúcar…"
          autocomplete="off"
          [value]="q()"
          (input)="q.set($any($event.target).value)"
        />
        <span class="cuenta" aria-live="polite">{{ lista().length }} palabras</span>
      </div>
      <div class="chips" role="group" aria-label="Filtrar por tipo">
        <button type="button" [attr.aria-pressed]="!cat()" (click)="cat.set(null)">Todas</button>
        @for (c of categorias; track c.id) {
          <button type="button" [attr.aria-pressed]="cat() === c.id" (click)="cat.set(c.id)">
            {{ c.nombre }}
          </button>
        }
      </div>

      @if (lista().length) {
        <dl class="terminos">
          @for (x of lista(); track x.t) {
            <div class="term">
              <dt>{{ x.t }}</dt>
              <dd>
                <p>{{ x.d }}</p>
                @if (x.alarma) {
                  <p class="alarma">Si aparece de repente o es intensa, ve a urgencias.</p>
                }
                @if (x.v) {
                  @if (abierto() === x.t) {
                    <video
                      [src]="'videos/' + x.v + '.mp4'"
                      [poster]="'videos/' + x.v + '.webp'"
                      controls
                      autoplay
                      playsinline
                      width="540"
                      height="960"
                    ></video>
                  } @else {
                    <button type="button" class="ver" (click)="abierto.set(x.t)">
                      ▶ Verlo en video
                    </button>
                  }
                }
              </dd>
            </div>
          }
        </dl>
      } @else {
        <p class="vacio">
          No encontramos esa palabra. ¿Quieres que la expliquemos en un video?
          <a [href]="wa(q())" target="_blank" rel="noopener">Pregúntale al doctor</a>.
        </p>
      }

      <p class="nota">
        Información general; no reemplaza la valoración médica.
        <b>Dolor de pecho, falta de aire, debilidad súbita o confusión: ve a urgencias.</b>
      </p>
    </main>
  `,
  styleUrl: '../legal/marco-legal.scss',
  styles: `
    .doc {
      padding-block: 56px 96px;
    }
    h1 {
      font-family: var(--display);
      font-weight: 400;
      font-size: clamp(38px, 5.4vw, 64px);
      color: var(--slate-ink);
      margin: 14px 0 18px;
      em {
        font-style: italic;
        color: var(--clay);
      }
    }
    .lead {
      font-size: 19px;
      color: var(--muted);
      max-width: 640px;
    }
    .sr {
      position: absolute;
      width: 1px;
      height: 1px;
      overflow: hidden;
      clip: rect(0 0 0 0);
    }
    .buscar {
      display: flex;
      align-items: center;
      gap: 16px;
      margin-top: 36px;
      input {
        flex: 1;
        max-width: 560px;
        padding: 16px 22px;
        border-radius: 999px;
        border: 1.5px solid var(--line);
        background: var(--card);
        color: var(--slate-ink);
        font: inherit;
        font-size: 17px;
        &:focus {
          border-color: var(--slate);
          outline: none;
        }
      }
    }
    .cuenta {
      color: var(--muted);
      font-size: 14px;
      white-space: nowrap;
    }
    .chips {
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
      margin: 18px 0 32px;
      button {
        padding: 9px 16px;
        border-radius: 999px;
        border: 1.5px solid var(--line);
        background: transparent;
        color: var(--slate-ink);
        font: inherit;
        font-weight: 500;
        cursor: pointer;
        transition:
          background 0.2s,
          transform 160ms var(--ease-out);
        &:active {
          transform: scale(0.97);
        }
        &[aria-pressed='true'] {
          background: var(--slate-ink);
          border-color: var(--slate-ink);
          color: var(--on-slate);
        }
      }
    }
    .terminos {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
      gap: 14px;
      align-items: start;
      margin: 0;
    }
    .term {
      padding: 20px 22px;
      border-radius: 18px;
      background: var(--card);
      border: 1px solid var(--line);
      dt {
        font-family: var(--display);
        font-style: italic;
        font-size: 30px;
        color: var(--clay);
      }
      dd {
        margin: 6px 0 0;
        color: var(--slate-ink);
      }
      video {
        display: block;
        width: 100%;
        max-width: 220px;
        height: auto;
        aspect-ratio: 9 / 16;
        margin-top: 12px;
        border-radius: 16px;
        background: var(--slate-ink);
      }
    }
    .alarma {
      margin-top: 8px;
      font-size: 14px;
      font-weight: 600;
      color: #b4432b;
    }
    .ver {
      margin-top: 12px;
      padding: 8px 14px;
      border-radius: 999px;
      border: 1.5px solid var(--slate);
      background: transparent;
      color: var(--slate-ink);
      font: inherit;
      font-size: 14px;
      font-weight: 500;
      cursor: pointer;
      &:active {
        transform: scale(0.97);
      }
    }
    .vacio {
      padding: 32px;
      border-radius: 18px;
      background: var(--sand);
      color: var(--slate-ink);
    }
    .nota {
      margin-top: 40px;
      font-size: 14px;
      color: var(--muted);
    }
    @media (max-width: 560px) {
      .buscar {
        flex-direction: column;
        align-items: stretch;
      }
    }
  `,
})
export class GlosarioPage {
  private readonly doc = inject(DOCUMENT);
  private readonly meta = inject(Meta);

  protected readonly doctor = SITE.doctor;
  protected readonly categorias = CATEGORIAS_GLOSARIO;
  protected readonly q = signal('');
  protected readonly cat = signal<string | null>(null);
  protected readonly abierto = signal<string | null>(null);
  protected readonly lista = computed(() => buscarTerminos(this.q(), this.cat()));

  protected wa(palabra: string): string {
    const t = palabra.trim()
      ? `Hola Dr. Patiño, ¿me puede explicar qué significa «${palabra.trim()}»?`
      : 'Hola Dr. Patiño, tengo una pregunta para «Pregúntale al doctor».';
    return `https://wa.me/${SITE.contact.whatsapp}?text=${encodeURIComponent(t)}`;
  }

  constructor() {
    const descOriginal = this.doc
      .querySelector('meta[name="description"]')
      ?.getAttribute('content');
    this.meta.updateTag({ name: 'description', content: DESCRIPCION });
    this.doc.querySelector('link[rel="canonical"]')?.setAttribute('href', URL);
    const s = this.doc.createElement('script');
    s.type = 'application/ld+json';
    s.id = 'ld-glosario';
    s.textContent = JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'DefinedTermSet',
      name: 'Glosario «Traduce al médico»',
      url: URL,
      hasDefinedTerm: GLOSARIO.map((x) => ({
        '@type': 'DefinedTerm',
        name: x.t,
        description: x.d,
      })),
    });
    this.doc.head.appendChild(s);
    inject(DestroyRef).onDestroy(() => {
      s.remove();
      if (descOriginal) this.meta.updateTag({ name: 'description', content: descOriginal });
      this.doc
        .querySelector('link[rel="canonical"]')
        ?.setAttribute('href', 'https://dr-jeison-patino.vercel.app/');
    });
  }
}
