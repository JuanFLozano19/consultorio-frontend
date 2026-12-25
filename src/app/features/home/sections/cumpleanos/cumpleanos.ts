import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { SITE } from '../../../../core/config/site.config';
import { nombreDeCarta } from '../../../../core/config/adviento';

const TEXTO =
  'Que este nuevo año de vida venga lleno de salud, alegría y momentos bonitos con los que quieres. ¡Disfruta tu día!';
const COLORES: [string, string] = ['#e2774a', '#7b4fa8'];
const DECOR = ['🎂', '🎈', '🎉', '✨', '🎁'];

/** Tarjeta de cumpleaños para regalar: nombre, de parte de quién y listo. Nada se guarda. */
@Component({
  selector: 'app-cumpleanos',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section id="cumpleanos" class="cu" aria-labelledby="cu-titulo">
      <div class="wrap cuerpo">
        <div class="txt">
          <p class="eyebrow">Tarjetas para regalar</p>
          <h2 id="cu-titulo">¿Alguien está de <em>cumpleaños</em>? 🎂</h2>
          <p>
            Escribe su nombre y te armamos una tarjeta bonita para mandarle por WhatsApp o subir a
            tus historias. Un detalle sencillo que alegra el día.
          </p>
          <div class="campos">
            <label>
              <span>¿Quién cumple años?</span>
              <input
                maxlength="30"
                autocomplete="off"
                placeholder="Ej.: Andrea"
                [value]="para()"
                (input)="para.set($any($event.target).value)"
              />
            </label>
            <label>
              <span>De parte de <small>(opcional)</small></span>
              <input
                maxlength="30"
                autocomplete="off"
                placeholder="Tu nombre"
                [value]="de()"
                (input)="de.set($any($event.target).value)"
              />
            </label>
          </div>
          <button
            type="button"
            class="btn"
            [disabled]="!paraLimpio() || guardando()"
            (click)="guardar()"
          >
            {{ guardando() ? 'Preparando la imagen…' : 'Guardar y compartir 📲' }}
          </button>
          @if (listo()) {
            <p class="nota" role="status">¡Lista la tarjeta! Ahora mándala con cariño 💛</p>
          }
          <p class="priv">
            Los nombres no se guardan ni se envían: la imagen se crea en tu celular.
          </p>
        </div>
        <div class="mini" aria-label="Vista previa de la tarjeta">
          <span class="globos" aria-hidden="true">🎈🎉🎈</span>
          <span class="e" aria-hidden="true">🎂</span>
          <b>¡Feliz cumpleaños!</b>
          <em>{{ paraLimpio() ? 'Para ' + paraLimpio() : 'Para…' }}</em>
          <span class="t">{{ texto }}</span>
          @if (deLimpio()) {
            <small>Con cariño, {{ deLimpio() }}</small>
          }
        </div>
      </div>
    </section>
  `,
  styles: `
    :host {
      display: block;
    }
    .cu {
      padding: 88px 0;
      background:
        radial-gradient(50% 60% at 90% 20%, rgba(226, 119, 74, 0.16), transparent 70%),
        radial-gradient(40% 50% at 10% 90%, rgba(123, 79, 168, 0.12), transparent 70%),
        var(--ground);
    }
    .cuerpo {
      display: grid;
      grid-template-columns: 1.2fr 1fr;
      gap: 56px;
      align-items: center;
    }
    .txt {
      display: grid;
      gap: 16px;
      justify-items: start;
    }
    h2 {
      font-size: clamp(34px, 5vw, 54px);
    }
    .txt > p:not(.eyebrow) {
      color: var(--muted);
      font-size: 18px;
      margin: 0;
    }
    .campos {
      width: 100%;
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 14px;
      label {
        display: grid;
        gap: 6px;
        font-weight: 600;
        font-size: 15px;
      }
      small {
        font-weight: 400;
        color: var(--muted);
      }
      input {
        font: inherit;
        font-weight: 400;
        padding: 12px 14px;
        border-radius: 12px;
        border: 1px solid var(--line);
        background: var(--card);
        color: inherit;
        min-width: 0;
      }
    }
    .nota,
    .priv {
      margin: 0;
      font-size: 14px;
    }
    .priv {
      color: var(--muted);
    }
    .mini {
      display: grid;
      justify-items: center;
      gap: 8px;
      text-align: center;
      padding: 34px 26px;
      border-radius: 28px;
      color: #fff;
      background: linear-gradient(150deg, #e2774a, #7b4fa8);
      box-shadow: 0 30px 60px -30px rgba(123, 79, 168, 0.7);
      transform: rotate(2deg);
      b {
        font-size: 26px;
      }
      em {
        font-family: var(--display);
        font-size: 34px;
        color: #ffe9a0;
      }
      small {
        font-weight: 600;
      }
    }
    .globos {
      font-size: 26px;
      letter-spacing: 0.4em;
    }
    .e {
      font-size: 64px;
      line-height: 1;
    }
    .t {
      font-family: var(--display);
      font-style: italic;
      font-size: 21px;
      line-height: 1.35;
      padding: 14px 16px;
      border-radius: 16px;
      background: rgba(255, 255, 255, 0.92);
      color: #13343b;
    }
    @media (max-width: 860px) {
      .cu {
        padding: 64px 0;
      }
      .cuerpo {
        grid-template-columns: 1fr;
        gap: 36px;
      }
      .campos {
        grid-template-columns: 1fr;
      }
      .mini {
        transform: none;
      }
    }
  `,
})
export class Cumpleanos {
  protected readonly texto = TEXTO;
  protected readonly para = signal('');
  protected readonly de = signal('');
  protected readonly paraLimpio = computed(() => nombreDeCarta(this.para()));
  protected readonly deLimpio = computed(() => nombreDeCarta(this.de()));
  protected readonly guardando = signal(false);
  protected readonly listo = signal(false);

  protected async guardar(): Promise<void> {
    if (!this.paraLimpio() || this.guardando()) return;
    this.guardando.set(true);
    try {
      const { dibujarTarjetaFecha } = await import('../fecha-especial/tarjeta-fecha');
      const blob = await dibujarTarjetaFecha({
        titulo: '¡Feliz cumpleaños!',
        emoji: '🎂',
        texto: TEXTO,
        para: this.paraLimpio(),
        de: this.deLimpio(),
        colores: COLORES,
        decor: DECOR,
        web: SITE.siteUrl.replace(/^https?:\/\//, ''),
      });
      if (!blob) return;
      const archivo = new File([blob], 'tarjeta-cumpleanos.png', { type: 'image/png' });
      if (navigator.canShare?.({ files: [archivo] })) {
        await navigator
          .share({ files: [archivo], title: '¡Feliz cumpleaños!' })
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
