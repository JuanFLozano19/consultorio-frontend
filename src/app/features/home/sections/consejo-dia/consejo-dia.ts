import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { SITE } from '../../../../core/config/site.config';
import { CONSEJOS, indiceDelDia } from '../../../../core/config/consejos';
import { textoDia } from '../../../../core/config/fechas-especiales';
import { hoyTemporada } from '../../../../core/config/temporada';

/** Consejo de salud del día: cambia solo cada día; se puede ver otro y compartirlo. */
@Component({
  selector: 'app-consejo-dia',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section id="consejo" class="cd" aria-labelledby="cd-titulo">
      <div class="wrap">
        <div class="caja">
          <span class="ico" aria-hidden="true">{{ c().emoji }}</span>
          <div class="txt" aria-live="polite">
            <p class="eyebrow" id="cd-titulo">
              {{ otro() ? 'Otro consejo' : 'Consejo del día · ' + hoy }}
            </p>
            <p class="consejo">{{ c().texto }}</p>
            @if (c().fuente) {
              <small>Fuente: {{ c().fuente }}</small>
            }
          </div>
          <div class="acc">
            <button type="button" class="btn btn--ghost" (click)="siguiente()">
              Otro consejo ↻
            </button>
            <a class="btn" [href]="compartir()" target="_blank" rel="noopener">Compartir</a>
          </div>
        </div>
      </div>
    </section>
  `,
  styles: `
    :host {
      display: block;
    }
    .cd {
      padding: 40px 0;
      background: var(--ground);
    }
    .caja {
      display: grid;
      grid-template-columns: auto 1fr auto;
      gap: 24px;
      align-items: center;
      padding: 24px 28px;
      border-radius: 26px;
      background: var(--card);
      border: 1px solid var(--line);
      box-shadow: 0 24px 50px -36px rgba(19, 52, 59, 0.45);
    }
    .ico {
      width: 72px;
      height: 72px;
      border-radius: 22px;
      display: grid;
      place-items: center;
      font-size: 38px;
      background: linear-gradient(135deg, #ffd23f, #e2774a);
    }
    .txt {
      display: grid;
      gap: 6px;
    }
    .consejo {
      margin: 0;
      font-family: var(--display);
      font-size: clamp(22px, 2.6vw, 28px);
      line-height: 1.3;
      color: var(--slate-ink, var(--slate));
    }
    small {
      color: var(--muted);
    }
    .acc {
      display: flex;
      gap: 10px;
      flex-wrap: wrap;
      justify-content: flex-end;
    }
    @media (max-width: 760px) {
      .caja {
        grid-template-columns: auto 1fr;
        padding: 20px;
        gap: 16px;
      }
      .ico {
        width: 56px;
        height: 56px;
        font-size: 30px;
        border-radius: 18px;
      }
      .acc {
        grid-column: 1 / -1;
        justify-content: stretch;
        .btn {
          flex: 1;
          white-space: nowrap;
          padding-inline: 14px;
        }
      }
    }
  `,
})
export class ConsejoDia {
  protected readonly hoy = textoDia(hoyTemporada());
  private readonly i = signal(indiceDelDia(hoyTemporada()));
  protected readonly otro = signal(false);
  protected readonly c = computed(() => CONSEJOS[this.i()]);
  protected readonly compartir = computed(() => {
    const c = this.c();
    const t = `${c.emoji} Consejo de salud: ${c.texto}${c.fuente ? ` (Fuente: ${c.fuente})` : ''} ${SITE.siteUrl}`;
    return `https://wa.me/?text=${encodeURIComponent(t)}`;
  });

  protected siguiente(): void {
    this.otro.set(true);
    this.i.update((n) => (n + 1) % CONSEJOS.length);
  }
}
