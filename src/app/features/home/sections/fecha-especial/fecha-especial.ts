import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  ElementRef,
  computed,
  inject,
  signal,
} from '@angular/core';
import { SITE } from '../../../../core/config/site.config';
import { nombreDeCarta } from '../../../../core/config/adviento';
import {
  ALARMA,
  fechaEspecialDe,
  textoDia,
  type FechaEspecial,
} from '../../../../core/config/fechas-especiales';
import { hoyTemporada } from '../../../../core/config/temporada';

interface Chispa {
  id: number;
  e: string;
  x: number;
  y: number;
  dx: number;
  dy: number;
  r: number;
}

const TIPO: Record<FechaEspecial['tipo'], string> = {
  celebracion: 'Fecha especial',
  medicina: 'Mundo de la medicina',
  salud: 'Día mundial de la salud',
};

/**
 * Sección del día especial (Día de la Madre, Día del Médico, Día del Corazón…): decoración
 * con sus íconos, mensaje, dato de salud para compartir y, si aplica, tarjeta para regalar.
 * Solo aparece ese día.
 */
@Component({
  selector: 'app-fecha-especial',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @if (f; as f) {
      <section
        id="fecha-especial"
        class="fe"
        aria-labelledby="fe-titulo"
        [style.--c1]="f.colores[0]"
        [style.--c2]="f.colores[1]"
      >
        <div class="decor" aria-hidden="true">
          @for (d of flotantes; track $index) {
            <span
              [style.left.%]="d.x"
              [style.font-size.px]="d.size"
              [style.animation-delay.s]="d.delay"
              [style.animation-duration.s]="d.dur"
              [style.--k]="d.x"
              >{{ d.e }}</span
            >
          }
        </div>
        <div class="wrap cuerpo" [class.solo]="!f.tarjeta">
          <div class="txt">
            <p class="eyebrow">{{ tipo }} · {{ hoy }}</p>
            <h2 id="fe-titulo">{{ f.titulo }}</h2>
            <p class="msg">{{ f.mensaje }}</p>
            @if (f.dato) {
              <div class="dato">
                <b>¿Sabías que…?</b>
                <p>{{ f.dato }}</p>
                @if (f.fuente) {
                  <small>Fuente: {{ f.fuente }}</small>
                }
                <a class="compartir" [href]="compartir" target="_blank" rel="noopener"
                  >Compartir este dato por WhatsApp →</a
                >
              </div>
            }
            @if (f.alarma) {
              <p class="alarma" role="note"><span aria-hidden="true">⚠️</span> {{ alarma }}</p>
            }
            <button type="button" class="btn celebrar" (click)="celebrar($event)">
              <span aria-hidden="true">{{ f.emoji }}</span>
              {{ f.tipo === 'salud' ? 'Me sumo' : '¡Celebrar!' }}
            </button>
          </div>

          @if (f.tarjeta) {
            <div class="regalo">
              <p class="paso">Regala una tarjeta 🎁</p>
              <div class="campos">
                <label>
                  Para
                  <input
                    maxlength="30"
                    autocomplete="off"
                    placeholder="Ej.: Mamá"
                    [value]="para()"
                    (input)="para.set($any($event.target).value)"
                  />
                </label>
                <label>
                  <span>De <small>(opcional)</small></span>
                  <input
                    maxlength="30"
                    autocomplete="off"
                    placeholder="Tu nombre"
                    [value]="de()"
                    (input)="de.set($any($event.target).value)"
                  />
                </label>
              </div>
              <div class="mini" aria-label="Vista previa de la tarjeta">
                <span class="mini__e" aria-hidden="true">{{ f.emoji }}</span>
                <b>{{ f.titulo }}</b>
                @if (paraLimpio()) {
                  <em>Para {{ paraLimpio() }}</em>
                }
                <span class="mini__t">{{ f.tarjeta }}</span>
                @if (deLimpio()) {
                  <small>Con cariño, {{ deLimpio() }}</small>
                }
              </div>
              <button
                type="button"
                class="btn guardar"
                [disabled]="guardando()"
                (click)="guardar()"
              >
                {{ guardando() ? 'Preparando la imagen…' : 'Guardar y compartir 📲' }}
              </button>
              @if (listo()) {
                <p class="nota" role="status">
                  ¡Lista! Mándala por WhatsApp o súbela a tus historias 💛
                </p>
              }
              <p class="priv">
                Los nombres no se guardan ni se envían: la imagen se crea en tu celular.
              </p>
            </div>
          } @else {
            <div class="sello" aria-hidden="true">
              <span class="sello__e">{{ f.emoji }}</span>
            </div>
          }
        </div>
        <div class="chispas" aria-hidden="true">
          @for (c of chispas(); track c.id) {
            <span
              [style.left.px]="c.x"
              [style.top.px]="c.y"
              [style.--dx.px]="c.dx"
              [style.--dy.px]="c.dy"
              [style.--r.deg]="c.r"
              >{{ c.e }}</span
            >
          }
        </div>
      </section>
    }
  `,
  styles: `
    :host {
      display: block;
    }
    .fe {
      position: relative;
      overflow: hidden;
      padding: 88px 0;
      color: #fbf8f3;
      background:
        radial-gradient(60% 60% at 85% 10%, rgba(255, 255, 255, 0.18), transparent 70%),
        linear-gradient(135deg, var(--c1), var(--c2));
      isolation: isolate;
    }
    .fe::before {
      content: '';
      position: absolute;
      inset: 0;
      background: linear-gradient(180deg, rgba(0, 0, 0, 0.12), rgba(0, 0, 0, 0.28));
      z-index: -1;
    }
    .decor {
      position: absolute;
      inset: 0;
      pointer-events: none;
      z-index: -1;
      span {
        position: absolute;
        bottom: -60px;
        opacity: 0;
        animation: subir linear infinite;
      }
    }
    @keyframes subir {
      0% {
        transform: translateY(0) rotate(-8deg);
        opacity: 0;
      }
      12% {
        opacity: 0.45;
      }
      85% {
        opacity: 0.35;
      }
      100% {
        transform: translateY(-115vh) rotate(12deg);
        opacity: 0;
      }
    }
    .cuerpo {
      display: grid;
      grid-template-columns: 1.15fr 1fr;
      gap: 48px;
      align-items: center;
    }
    .txt {
      display: grid;
      gap: 16px;
      justify-items: start;
    }
    .eyebrow {
      color: #ffe9a0;
    }
    h2 {
      color: #fff;
      font-size: clamp(36px, 5.4vw, 64px);
      line-height: 1.05;
    }
    .msg {
      font-size: 19px;
      line-height: 1.55;
      max-width: 56ch;
      color: rgba(255, 255, 255, 0.92);
    }
    .dato {
      display: grid;
      gap: 6px;
      padding: 18px 20px;
      border-radius: 18px;
      background: rgba(255, 255, 255, 0.14);
      border: 1px solid rgba(255, 255, 255, 0.28);
      backdrop-filter: blur(6px);
      max-width: 56ch;
      b {
        color: #ffe9a0;
      }
      p {
        margin: 0;
        font-size: 17px;
      }
      small {
        opacity: 0.8;
      }
    }
    .compartir {
      color: #fff;
      font-weight: 600;
      text-underline-offset: 3px;
    }
    .alarma {
      margin: 0;
      padding: 12px 16px;
      border-radius: 14px;
      background: rgba(0, 0, 0, 0.28);
      font-weight: 600;
    }
    .celebrar,
    .guardar {
      background: #fbf8f3;
      color: #13343b;
      border-color: transparent;
    }
    .regalo {
      display: grid;
      gap: 14px;
      padding: 24px;
      border-radius: 26px;
      background: rgba(255, 255, 255, 0.14);
      border: 1px solid rgba(255, 255, 255, 0.28);
      backdrop-filter: blur(8px);
    }
    .paso {
      margin: 0;
      font-weight: 700;
      font-size: 18px;
    }
    .campos {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 12px;
      label {
        display: grid;
        gap: 6px;
        font-weight: 600;
        font-size: 15px;
      }
      small {
        font-weight: 400;
        opacity: 0.8;
      }
      input {
        font: inherit;
        font-weight: 400;
        padding: 12px 14px;
        border-radius: 12px;
        border: 1px solid rgba(255, 255, 255, 0.45);
        background: rgba(255, 255, 255, 0.92);
        color: #13343b;
        min-width: 0;
      }
    }
    .mini {
      display: grid;
      justify-items: center;
      gap: 6px;
      text-align: center;
      padding: 22px 18px;
      border-radius: 20px;
      background: #fbf8f3;
      color: #13343b;
      box-shadow: 0 20px 40px -20px rgba(0, 0, 0, 0.5);
      b {
        font-size: 20px;
      }
      em {
        font-family: var(--display);
        font-size: 28px;
        color: var(--c1);
      }
      small {
        font-weight: 600;
        color: var(--c1);
      }
    }
    .mini__e {
      font-size: 44px;
      line-height: 1;
    }
    .mini__t {
      font-family: var(--display);
      font-style: italic;
      font-size: 21px;
      line-height: 1.35;
    }
    .nota,
    .priv {
      margin: 0;
      font-size: 14px;
    }
    .priv {
      opacity: 0.8;
    }
    .sello {
      justify-self: center;
      width: min(340px, 70vw);
      aspect-ratio: 1;
      border-radius: 50%;
      display: grid;
      place-items: center;
      background: radial-gradient(circle, rgba(255, 255, 255, 0.28), rgba(255, 255, 255, 0.06) 70%);
      box-shadow:
        0 0 0 14px rgba(255, 255, 255, 0.08),
        0 0 0 30px rgba(255, 255, 255, 0.05);
      animation: latir 3.2s ease-in-out infinite;
    }
    .sello__e {
      font-size: clamp(110px, 16vw, 170px);
      line-height: 1;
    }
    @keyframes latir {
      50% {
        transform: scale(1.05);
      }
    }
    .chispas {
      position: absolute;
      inset: 0;
      pointer-events: none;
      span {
        position: absolute;
        font-size: 30px;
        animation: chispa 1.5s var(--ease-out) forwards;
      }
    }
    @keyframes chispa {
      0% {
        transform: translate(-50%, -50%) scale(0.6);
        opacity: 1;
      }
      100% {
        transform: translate(calc(-50% + var(--dx)), calc(-50% + var(--dy))) rotate(var(--r))
          scale(1.1);
        opacity: 0;
      }
    }
    @media (max-width: 860px) {
      .fe {
        padding: 64px 0;
      }
      .cuerpo {
        grid-template-columns: 1fr;
        gap: 32px;
      }
      .sello {
        display: none;
      }
      .campos {
        grid-template-columns: 1fr;
      }
    }
    @media (prefers-reduced-motion: reduce) {
      .decor span,
      .sello,
      .chispas span {
        animation: none;
      }
      .decor span {
        opacity: 0.4;
        bottom: auto;
        top: calc(var(--k, 0) * 1%);
      }
    }
  `,
})
export class FechaEspecialSec {
  protected readonly f = fechaEspecialDe(hoyTemporada());
  protected readonly tipo = this.f ? TIPO[this.f.tipo] : '';
  protected readonly hoy = textoDia(hoyTemporada());
  protected readonly alarma = ALARMA;
  protected readonly flotantes = this.f
    ? Array.from({ length: 16 }, (_, i) => ({
        e: this.f!.decor[i % this.f!.decor.length],
        x: (i * 61) % 97,
        size: 22 + ((i * 7) % 4) * 8,
        delay: -((i * 1.7) % 14),
        dur: 12 + (i % 5) * 2,
      }))
    : [];
  protected readonly compartir = this.f?.dato
    ? `https://wa.me/?text=${encodeURIComponent(
        `${this.f.titulo}: ${this.f.dato}${this.f.fuente ? ` (Fuente: ${this.f.fuente})` : ''} ${SITE.siteUrl}`,
      )}`
    : '';

  protected readonly para = signal('');
  protected readonly de = signal('');
  protected readonly paraLimpio = computed(() => nombreDeCarta(this.para()));
  protected readonly deLimpio = computed(() => nombreDeCarta(this.de()));
  protected readonly guardando = signal(false);
  protected readonly listo = signal(false);
  protected readonly chispas = signal<Chispa[]>([]);

  private readonly host = inject(ElementRef<HTMLElement>);
  private n = 0;
  private timers: ReturnType<typeof setTimeout>[] = [];

  constructor() {
    inject(DestroyRef).onDestroy(() => this.timers.forEach(clearTimeout));
  }

  protected celebrar(ev: MouseEvent): void {
    if (!this.f) return;
    const sec = (this.host.nativeElement as HTMLElement).querySelector('.fe');
    const btn = ev.currentTarget as HTMLElement;
    if (!sec) return;
    const a = sec.getBoundingClientRect();
    const b = btn.getBoundingClientRect();
    const x = b.left - a.left + b.width / 2;
    const y = b.top - a.top + b.height / 2;
    const nuevas: Chispa[] = Array.from({ length: 18 }, (_, i) => {
      const ang = (i / 18) * Math.PI * 2 + Math.random() * 0.3;
      const dist = 120 + Math.random() * 160;
      return {
        id: ++this.n,
        e: this.f!.decor[i % this.f!.decor.length],
        x,
        y,
        dx: Math.cos(ang) * dist,
        dy: Math.sin(ang) * dist - 60,
        r: (Math.random() - 0.5) * 120,
      };
    });
    this.chispas.update((l) => [...l, ...nuevas]);
    const ids = new Set(nuevas.map((c) => c.id));
    this.timers.push(
      setTimeout(() => this.chispas.update((l) => l.filter((c) => !ids.has(c.id))), 1600),
    );
  }

  protected async guardar(): Promise<void> {
    const f = this.f;
    if (!f?.tarjeta || this.guardando()) return;
    this.guardando.set(true);
    try {
      const { dibujarTarjetaFecha } = await import('./tarjeta-fecha');
      const blob = await dibujarTarjetaFecha({
        titulo: f.titulo,
        emoji: f.emoji,
        texto: f.tarjeta,
        para: this.paraLimpio(),
        de: this.deLimpio(),
        colores: f.colores,
        decor: f.decor,
        web: SITE.siteUrl.replace(/^https?:\/\//, ''),
      });
      if (!blob) return;
      const archivo = new File([blob], `tarjeta-${f.id}.png`, { type: 'image/png' });
      if (navigator.canShare?.({ files: [archivo] })) {
        await navigator.share({ files: [archivo], title: f.titulo }).catch(() => undefined);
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
