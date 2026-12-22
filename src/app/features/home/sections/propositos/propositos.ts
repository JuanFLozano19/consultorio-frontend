import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { SITE } from '../../../../core/config/site.config';
import { nombreDeCarta } from '../../../../core/config/adviento';
import {
  MAX_PROPOSITOS,
  PROPOSITOS,
  anioPropositos,
  propositoLibre,
  type Proposito,
} from '../../../../core/config/propositos';
import { hoyTemporada } from '../../../../core/config/temporada';

const LIBRE = 'libre';

/**
 * «Mis 3 propósitos de salud»: la persona elige hasta tres, pone su nombre y guarda
 * una tarjeta para sus historias. Nada sale del navegador.
 */
@Component({
  selector: 'app-propositos',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section id="propositos" class="prop" aria-labelledby="prop-titulo">
      <div class="wrap">
        <div class="cab">
          <p class="eyebrow">Año nuevo, vida sana</p>
          <h2 id="prop-titulo">
            Mis 3 propósitos de salud <em>{{ anio }}</em>
          </h2>
          <p>
            Escoge tres, pon tu nombre y guarda tu tarjeta para compartirla en tus historias.
            Contarlo ayuda a cumplirlo 💪
          </p>
        </div>

        <div class="cuerpo">
          <div class="elegir">
            <p class="paso">
              <b>1</b> Escoge hasta tres
              <span class="cuantos" aria-live="polite">{{ elegidos().length }}/3</span>
            </p>
            <div class="chips">
              @for (p of opciones; track p.id) {
                <button
                  type="button"
                  class="chip"
                  [class.on]="esta(p.id)"
                  [attr.aria-pressed]="esta(p.id)"
                  [disabled]="lleno() && !esta(p.id)"
                  (click)="alternar(p.id)"
                >
                  <span aria-hidden="true">{{ p.emoji }}</span> {{ p.texto }}
                </button>
              }
            </div>
            <form class="libre" (submit)="$event.preventDefault(); agregarLibre()">
              <label for="prop-libre">¿Otro? Escríbelo</label>
              <div class="fila">
                <input
                  id="prop-libre"
                  maxlength="40"
                  autocomplete="off"
                  placeholder="Ej.: Aprender a nadar"
                  [value]="libre()"
                  (input)="libre.set($any($event.target).value)"
                  [disabled]="lleno() && !esta('libre')"
                />
                <button type="submit" [disabled]="!libreLimpio() || (lleno() && !esta('libre'))">
                  {{ esta('libre') ? 'Cambiar' : 'Agregar' }}
                </button>
              </div>
            </form>
            @if (lleno()) {
              <p class="nota">¡Listo, ya tienes 3! Toca uno para quitarlo si quieres cambiarlo.</p>
            }
            <label class="paso" for="prop-nombre"
              ><b>2</b> Tu nombre <small>(opcional)</small></label
            >
            <input
              id="prop-nombre"
              class="nombre"
              maxlength="30"
              autocomplete="off"
              placeholder="Así sale en tu tarjeta"
              [value]="nombre()"
              (input)="nombre.set($any($event.target).value)"
            />
          </div>

          <div class="vista">
            <p class="paso"><b>3</b> Guárdala y compártela</p>
            <div class="tarjeta" aria-label="Vista previa de tu tarjeta">
              <span class="t-sup">MIS PROPÓSITOS DE SALUD</span>
              <span class="t-anio">{{ anio }}</span>
              <span class="t-de">{{
                nombreLimpio() ? 'de ' + nombreLimpio() : 'Este año me cuido'
              }}</span>
              <ol>
                @for (p of elegidos(); track p.id; let i = $index) {
                  <li>
                    <b>{{ i + 1 }}</b
                    ><span aria-hidden="true">{{ p.emoji }}</span
                    >{{ p.texto }}
                  </li>
                } @empty {
                  <li class="vacio">Escoge tus propósitos ✨</li>
                }
              </ol>
            </div>
            <div class="acciones">
              <button
                type="button"
                class="btn"
                [disabled]="!elegidos().length || guardando()"
                (click)="guardar()"
              >
                {{ guardando() ? 'Preparando la imagen…' : 'Guardar para historias 📸' }}
              </button>
              @if (esta('chequeo')) {
                <a class="btn btn--wa" [href]="wa" target="_blank" rel="noopener"
                  >Agendar mi chequeo</a
                >
              }
            </div>
            @if (listo()) {
              <p class="nota" role="status">
                ¡Tu tarjeta está lista! Súbela y etiqueta a &#64;dr.jeisonpatino 💛
              </p>
            }
            <p class="priv">
              Tu nombre y tus propósitos no se guardan ni se envían: la imagen se crea en tu
              celular.
            </p>
          </div>
        </div>
      </div>
    </section>
  `,
  styles: `
    :host {
      display: block;
    }
    .prop {
      padding: 96px 0;
      background:
        radial-gradient(60% 50% at 85% 0%, rgba(255, 210, 63, 0.18), transparent 70%),
        radial-gradient(50% 40% at 0% 100%, rgba(226, 119, 74, 0.12), transparent 70%),
        var(--ground);
    }
    .cab {
      max-width: 680px;
      margin: 0 auto 44px;
      text-align: center;
      display: grid;
      gap: 14px;
    }
    .cab h2 {
      font-size: clamp(34px, 5vw, 56px);
    }
    .cab p:last-child {
      color: var(--muted);
      font-size: 18px;
    }
    .cuerpo {
      display: grid;
      grid-template-columns: 1.25fr 1fr;
      gap: 48px;
      align-items: start;
    }
    .paso {
      display: flex;
      align-items: center;
      gap: 12px;
      font-weight: 600;
      margin: 0 0 14px;
      color: var(--slate-ink, var(--slate));
    }
    .paso b {
      width: 32px;
      height: 32px;
      border-radius: 50%;
      display: grid;
      place-items: center;
      background: #ffd23f;
      color: #13343b;
      font-size: 16px;
    }
    .paso small {
      font-weight: 400;
      color: var(--muted);
    }
    .cuantos {
      margin-left: auto;
      font-variant-numeric: tabular-nums;
      color: var(--muted);
      font-weight: 500;
    }
    .chips {
      display: flex;
      flex-wrap: wrap;
      gap: 10px;
    }
    .chip {
      padding: 10px 16px;
      border-radius: 999px;
      border: 1.5px solid var(--line);
      background: var(--card);
      color: inherit;
      font: inherit;
      font-size: 15px;
      cursor: pointer;
      transition:
        transform 0.16s cubic-bezier(0.23, 1, 0.32, 1),
        background 0.2s,
        border-color 0.2s,
        opacity 0.2s;
    }
    .chip:hover:not(:disabled) {
      border-color: var(--slate);
    }
    .chip:active:not(:disabled) {
      transform: scale(0.96);
    }
    .chip.on {
      background: #13343b;
      border-color: #13343b;
      color: #fbf8f3;
    }
    .chip:disabled {
      opacity: 0.45;
      cursor: not-allowed;
    }
    .chip:focus-visible,
    .libre input:focus-visible,
    .nombre:focus-visible,
    .libre button:focus-visible {
      outline: 3px solid #ffd23f;
      outline-offset: 2px;
    }
    .libre {
      margin: 22px 0 8px;
      display: grid;
      gap: 8px;
    }
    .libre label {
      font-size: 14px;
      color: var(--muted);
    }
    .fila {
      display: flex;
      gap: 10px;
    }
    .libre input,
    .nombre {
      flex: 1;
      min-width: 0;
      padding: 12px 16px;
      border-radius: 14px;
      border: 1.5px solid var(--line);
      background: var(--card);
      color: inherit;
      font: inherit;
    }
    .nombre {
      width: 100%;
      margin-bottom: 4px;
    }
    .libre button {
      padding: 12px 18px;
      border-radius: 14px;
      border: 0;
      background: var(--slate);
      color: #fff;
      font: inherit;
      font-weight: 600;
      cursor: pointer;
    }
    .libre button:disabled {
      opacity: 0.45;
      cursor: not-allowed;
    }
    .elegir > .paso:not(:first-child) {
      margin-top: 26px;
    }
    .nota {
      margin: 10px 0 0;
      color: var(--clay);
      font-weight: 500;
    }
    .vista {
      position: sticky;
      top: 100px;
    }
    .tarjeta {
      position: relative;
      aspect-ratio: 9 / 13;
      max-width: 360px;
      margin: 0 auto;
      padding: 30px 22px;
      border-radius: 28px;
      overflow: hidden;
      color: #fbf8f3;
      text-align: center;
      display: flex;
      flex-direction: column;
      align-items: center;
      background:
        radial-gradient(80% 40% at 50% 25%, rgba(255, 210, 63, 0.3), transparent 70%),
        linear-gradient(#1d4e57, #13343b 60%, #0d262b);
      box-shadow: 0 30px 60px -30px rgba(19, 52, 59, 0.8);
    }
    .t-sup {
      font-weight: 700;
      font-size: 13px;
      letter-spacing: 0.08em;
      margin-top: 8px;
    }
    .t-anio {
      font:
        900 84px/1 Jost,
        var(--body);
      color: #ffd23f;
      text-shadow: 0 0 30px rgba(255, 210, 63, 0.5);
      margin-top: 4px;
    }
    .t-de {
      font-family: var(--display);
      font-style: italic;
      font-size: 26px;
      color: #f0b893;
      margin: 6px 0 16px;
    }
    ol {
      list-style: none;
      margin: 0;
      padding: 0;
      width: 100%;
      display: grid;
      gap: 10px;
    }
    li {
      display: flex;
      align-items: center;
      gap: 10px;
      text-align: left;
      padding: 10px 12px;
      border-radius: 14px;
      background: #fbf8f3;
      color: #13343b;
      font-weight: 600;
      font-size: 14px;
      line-height: 1.25;
      animation: entra 0.35s cubic-bezier(0.23, 1, 0.32, 1);
    }
    li b {
      flex: none;
      width: 26px;
      height: 26px;
      border-radius: 50%;
      background: #ffd23f;
      display: grid;
      place-items: center;
      font-size: 13px;
    }
    li.vacio {
      justify-content: center;
      background: rgba(251, 248, 243, 0.1);
      color: #cfdcda;
      font-weight: 500;
    }
    .acciones {
      display: flex;
      flex-wrap: wrap;
      gap: 12px;
      justify-content: center;
      margin-top: 22px;
    }
    .btn:disabled {
      opacity: 0.5;
      cursor: not-allowed;
    }
    .btn--wa {
      background: #25d366;
      color: #08311a;
    }
    .priv {
      margin-top: 14px;
      text-align: center;
      font-size: 13px;
      color: var(--muted);
    }
    @keyframes entra {
      from {
        opacity: 0;
        transform: translateY(8px) scale(0.97);
      }
    }
    @media (prefers-reduced-motion: reduce) {
      li {
        animation: none;
      }
    }
    @media (max-width: 860px) {
      .cuerpo {
        grid-template-columns: 1fr;
        gap: 40px;
      }
      .vista {
        position: static;
      }
    }
  `,
})
export class Propositos {
  protected readonly anio = anioPropositos(hoyTemporada());
  protected readonly opciones = PROPOSITOS;
  private readonly ids = signal<string[]>([]);
  protected readonly libre = signal('');
  protected readonly libreLimpio = computed(() => propositoLibre(this.libre()));
  private readonly libreFijo = signal('');
  protected readonly nombre = signal('');
  protected readonly nombreLimpio = computed(() => nombreDeCarta(this.nombre()));
  protected readonly guardando = signal(false);
  protected readonly listo = signal(false);
  protected readonly wa = `https://wa.me/${SITE.contact.whatsapp}?text=${encodeURIComponent(
    'Hola, doctor. Uno de mis propósitos de este año es hacerme el chequeo médico. ¿Me ayuda a agendarlo?',
  )}`;

  protected readonly elegidos = computed<Proposito[]>(() =>
    this.ids().map((id) =>
      id === LIBRE
        ? { id: LIBRE, emoji: '✨', texto: this.libreFijo() }
        : PROPOSITOS.find((p) => p.id === id)!,
    ),
  );
  protected readonly lleno = computed(() => this.ids().length >= MAX_PROPOSITOS);

  protected esta(id: string): boolean {
    return this.ids().includes(id);
  }

  protected alternar(id: string): void {
    this.listo.set(false);
    this.ids.update((l) =>
      l.includes(id) ? l.filter((x) => x !== id) : l.length < MAX_PROPOSITOS ? [...l, id] : l,
    );
  }

  protected agregarLibre(): void {
    const t = this.libreLimpio();
    if (!t) return;
    this.libreFijo.set(t);
    this.listo.set(false);
    if (!this.esta(LIBRE) && !this.lleno()) this.ids.update((l) => [...l, LIBRE]);
  }

  protected async guardar(): Promise<void> {
    if (this.guardando() || !this.elegidos().length) return;
    this.guardando.set(true);
    try {
      const { dibujarTarjetaPropositos } = await import('./tarjeta-propositos');
      const blob = await dibujarTarjetaPropositos({
        nombre: this.nombreLimpio(),
        anio: this.anio,
        propositos: this.elegidos().map(({ emoji, texto }) => ({ emoji, texto })),
        web: SITE.siteUrl.replace(/^https?:\/\//, ''),
      });
      if (!blob) return;
      const archivo = new File([blob], `mis-propositos-${this.anio}.png`, { type: 'image/png' });
      if (navigator.canShare?.({ files: [archivo] })) {
        await navigator
          .share({ files: [archivo], title: `Mis propósitos de salud ${this.anio}` })
          .catch(() => undefined);
      } else {
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = archivo.name;
        a.click();
        setTimeout(() => URL.revokeObjectURL(url), 4000);
      }
      this.listo.set(true);
    } finally {
      this.guardando.set(false);
    }
  }
}
