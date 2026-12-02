import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import {
  ADVIENTO,
  diaAdviento,
  mensajePostal,
  saludoTemporada,
} from '../../../../core/config/adviento';
import { hoyTemporada } from '../../../../core/config/temporada';
import { Reveal } from '../../../../shared/directives/reveal';
import { dibujarPostal } from './postal';

const LLAVE = 'adviento-abiertos';
const URL_WEB = 'https://dr-jeison-patino.vercel.app';

/** Calendario de adviento de la salud (1–24 dic) y postal navideña para compartir. */
@Component({
  selector: 'app-adviento',
  imports: [Reveal],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section id="adviento" class="band" aria-labelledby="adviento-titulo">
      <div class="wrap">
        <div class="section-head cabeza" appReveal>
          <svg class="arbol" viewBox="0 0 200 300" aria-hidden="true">
            <rect x="88" y="244" width="24" height="30" rx="4" fill="#8a4b2e" />
            <path
              d="M100 26 L150 110 H126 L168 180 H138 L184 248 H16 L62 180 H32 L74 110 H50 Z"
              fill="#2f6b3e"
            />
            <path
              d="M60 128 Q100 150 142 118 M48 198 Q100 226 156 186"
              stroke="#ffd23f"
              stroke-width="3"
              fill="none"
              opacity=".8"
            />
            <circle class="lz" cx="88" cy="70" r="5" fill="#ffd23f" style="--d:0s" />
            <circle class="lz" cx="112" cy="96" r="5" fill="#e2774a" style="--d:0.3s" />
            <circle class="lz" cx="76" cy="118" r="5" fill="#8fd3c8" style="--d:0.6s" />
            <circle class="lz" cx="130" cy="140" r="5" fill="#ffd23f" style="--d:0.9s" />
            <circle class="lz" cx="64" cy="160" r="5" fill="#f0b893" style="--d:0.2s" />
            <circle class="lz" cx="100" cy="170" r="5" fill="#e2774a" style="--d:0.5s" />
            <circle class="lz" cx="142" cy="190" r="5" fill="#8fd3c8" style="--d:0.8s" />
            <circle class="lz" cx="52" cy="200" r="5" fill="#ffd23f" style="--d:1.1s" />
            <circle class="lz" cx="90" cy="214" r="5" fill="#f0b893" style="--d:0.4s" />
            <circle class="lz" cx="126" cy="226" r="5" fill="#e2774a" style="--d:0.7s" />
            <g class="punta">
              <path
                d="M100 4 l7 15 16 2 -12 11 3 16 -14 -8 -14 8 3 -16 -12 -11 16 -2z"
                fill="#ffd23f"
              />
            </g>
            <rect x="22" y="252" width="40" height="32" rx="4" fill="#e2774a" />
            <rect x="39" y="252" width="6" height="32" fill="#ffd23f" />
            <rect x="132" y="258" width="46" height="26" rx="4" fill="#4a6670" />
            <rect x="152" y="258" width="6" height="26" fill="#f0b893" />
            <rect x="66" y="266" width="26" height="18" rx="3" fill="#c8553d" />
          </svg>
          <p class="eyebrow">Diciembre saludable</p>
          <h2 id="adviento-titulo">Calendario de adviento <em>de la salud</em></h2>
          <p>
            Cada día de diciembre se destapa un consejo. Abre el de hoy y vuelve mañana por el
            siguiente.
          </p>
        </div>

        <ol class="cal" [appReveal]="100">
          @for (c of consejos; track $index; let i = $index) {
            @let dia = i + 1;
            @let abierto = abiertos().has(dia);
            @let disponible = dia <= hoy;
            <li
              [class.hoy]="dia === hoy && !abierto"
              [class.abierto]="abierto"
              [class.bloq]="!disponible"
            >
              @if (abierto) {
                <div class="dentro">
                  <span class="n">{{ dia }}</span>
                  <b>{{ c.titulo }}</b>
                  <span>{{ c.texto }}</span>
                </div>
              } @else {
                <button
                  type="button"
                  class="puerta"
                  [disabled]="!disponible"
                  (click)="abrir(dia)"
                  [attr.aria-label]="
                    disponible
                      ? 'Abrir el consejo del ' + dia + ' de diciembre'
                      : 'Día ' + dia + ': aún no se puede abrir'
                  "
                >
                  <span class="moño" aria-hidden="true"></span>
                  <span class="n">{{ dia }}</span>
                  @if (dia === hoy) {
                    <span class="tag">¡Hoy!</span>
                  } @else if (!disponible) {
                    <span class="tag tag--bloq" aria-hidden="true">🔒</span>
                  }
                </button>
              }
            </li>
          }
        </ol>
        <p class="nota">
          Consejos generales; no reemplazan la consulta.
          <b>Dolor de pecho, falta de aire, debilidad súbita o confusión: ve a urgencias.</b>
        </p>

        <div class="postal" [appReveal]="120">
          <div class="postal__txt">
            <p class="eyebrow">Postal para compartir</p>
            <h3>Envía una postal <em>navideña</em></h3>
            <p>
              Escribe a quién se la mandas y desde quién. Te la armamos al instante para que la
              compartas por WhatsApp.
            </p>
            <label for="po-para">Para</label>
            <input
              id="po-para"
              type="text"
              maxlength="28"
              placeholder="Mi mamá, Andrés, la familia…"
              [value]="para()"
              (input)="para.set($any($event.target).value)"
            />
            <label for="po-de">De <span class="op">(opcional)</span></label>
            <input
              id="po-de"
              type="text"
              maxlength="28"
              placeholder="Tu nombre"
              [value]="de()"
              (input)="de.set($any($event.target).value)"
            />
            <div class="botones">
              <button
                type="button"
                class="btn compartir"
                (click)="compartir()"
                [disabled]="armando()"
              >
                {{ armando() ? 'Armando tu postal…' : 'Compartir postal' }}
              </button>
              <button type="button" class="btn descargar" (click)="descargar()">
                Descargar imagen
              </button>
            </div>
            @if (aviso()) {
              <p class="aviso" role="status">{{ aviso() }}</p>
            }
          </div>
          <div class="postal__vista" aria-hidden="true">
            <div class="mini">
              <span class="mini__luces">
                @for (c of [0, 1, 2, 3, 4, 5, 6]; track c) {
                  <i [style.--k]="c"></i>
                }
              </span>
              <p class="mini__t">
                {{ saludo.titulo }} <em>{{ saludo.enfasis }}</em>
              </p>
              <p class="mini__m">
                Que tengas tiempo para lo que más importa: tu salud y los tuyos.
              </p>
              @if (para().trim()) {
                <p class="mini__para">Para: {{ para().trim() }}</p>
              }
              @if (de().trim()) {
                <p class="mini__de">De: {{ de().trim() }}</p>
              }
              <p class="mini__pie">Dr. Jeison Patiño · Médico general</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  `,
  styles: `
    .cabeza {
      position: relative;
      max-width: none;
      padding-right: 220px;
    }
    .arbol {
      position: absolute;
      right: 0;
      bottom: -10px;
      width: 190px;
      height: auto;
      filter: drop-shadow(0 18px 24px rgb(20 40 46 / 0.25));
    }
    @media (prefers-reduced-motion: no-preference) {
      .arbol .lz {
        animation: lz 1.6s ease-in-out infinite;
        animation-delay: var(--d);
      }
      .arbol .punta {
        transform-box: fill-box;
        transform-origin: center;
        animation: punta 2.4s ease-in-out infinite;
      }
    }
    @keyframes lz {
      50% {
        opacity: 0.25;
      }
    }
    @keyframes punta {
      50% {
        transform: scale(1.15) rotate(8deg);
        filter: drop-shadow(0 0 10px #ffd23f);
      }
    }
    @media (max-width: 760px) {
      .cabeza {
        padding-right: 0;
        padding-top: 150px;
      }
      .arbol {
        top: 0;
        bottom: auto;
        left: 50%;
        right: auto;
        width: 110px;
        transform: translateX(-50%);
      }
    }
    h2 em,
    h3 em {
      font-style: italic;
      color: var(--clay);
    }
    .cal {
      list-style: none;
      padding: 0;
      margin: 0;
      display: grid;
      grid-template-columns: repeat(6, 1fr);
      gap: 12px;
    }
    li {
      position: relative;
      min-height: 132px;
      border-radius: 18px;
      perspective: 700px;
    }
    .puerta {
      position: absolute;
      inset: 0;
      border: 0;
      border-radius: 18px;
      background: var(--slate-ink);
      color: var(--on-slate);
      cursor: pointer;
      font: inherit;
      overflow: hidden;
      transition: transform 160ms var(--ease-out);
      background-image: radial-gradient(rgb(246 239 228 / 0.1) 2px, transparent 2.5px);
      background-size: 16px 16px;
      &:active:not(:disabled) {
        transform: scale(0.97);
      }
      &:disabled {
        cursor: not-allowed;
        opacity: 0.55;
      }
    }
    li:nth-child(3n + 2) .puerta {
      background-color: #8a4b2e;
    }
    li:nth-child(4n + 3) .puerta {
      background-color: #4a6670;
    }
    .moño {
      position: absolute;
      inset: 0;
      &::before,
      &::after {
        content: '';
        position: absolute;
        background: #ffd23f;
        opacity: 0.85;
      }
      &::before {
        left: calc(50% - 4px);
        top: 0;
        bottom: 0;
        width: 8px;
      }
      &::after {
        top: calc(50% - 4px);
        left: 0;
        right: 0;
        height: 8px;
      }
    }
    .puerta .n {
      position: relative;
      display: inline-grid;
      place-items: center;
      width: 52px;
      height: 52px;
      border-radius: 50%;
      background: #f6efe4;
      color: #13343b;
      font-family: var(--display);
      font-size: 30px;
      box-shadow: 0 6px 16px -6px rgb(0 0 0 / 0.5);
    }
    .tag {
      position: absolute;
      left: 50%;
      bottom: 10px;
      transform: translateX(-50%);
      padding: 3px 10px;
      border-radius: 999px;
      background: #e2774a;
      color: #fff;
      font-size: 13px;
      font-weight: 600;
      white-space: nowrap;
    }
    .tag--bloq {
      background: transparent;
      font-size: 14px;
    }
    li.hoy .puerta {
      outline: 3px solid #ffd23f;
      outline-offset: 3px;
    }
    @media (prefers-reduced-motion: no-preference) {
      li.hoy .puerta .n {
        animation: late 1.6s ease-in-out infinite;
      }
      .dentro {
        animation: abre 520ms cubic-bezier(0.23, 1, 0.32, 1);
      }
    }
    @keyframes late {
      50% {
        transform: scale(1.1);
      }
    }
    @keyframes abre {
      from {
        transform: rotateY(-80deg);
        opacity: 0;
      }
    }
    .dentro {
      height: 100%;
      display: flex;
      flex-direction: column;
      gap: 4px;
      padding: 14px;
      border-radius: 18px;
      background: var(--card);
      border: 1.5px solid var(--line);
      color: var(--slate-ink);
      font-size: 14px;
      line-height: 1.35;
      b {
        font-size: 15px;
      }
      span:last-child {
        color: var(--muted);
      }
      .n {
        font-family: var(--display);
        font-style: italic;
        font-size: 22px;
        color: var(--clay);
        line-height: 1;
      }
    }
    .nota {
      margin-top: 18px;
      font-size: 14px;
      color: var(--muted);
    }
    .postal {
      display: grid;
      grid-template-columns: 1.1fr 0.9fr;
      gap: 40px;
      align-items: center;
      margin-top: 56px;
      padding: 36px;
      border-radius: 28px;
      background: var(--sand);
    }
    h3 {
      font-family: var(--display);
      font-weight: 400;
      font-size: clamp(32px, 4vw, 44px);
      color: var(--slate-ink);
      margin: 10px 0 12px;
    }
    .postal__txt > p {
      color: var(--muted);
      margin-bottom: 8px;
    }
    label {
      display: block;
      margin-top: 12px;
      font-weight: 600;
      color: var(--slate-ink);
    }
    .op {
      font-weight: 400;
      color: var(--muted);
    }
    input {
      width: 100%;
      margin-top: 6px;
      padding: 13px 16px;
      border-radius: 14px;
      border: 1.5px solid var(--line);
      background: var(--card);
      color: var(--slate-ink);
      font: inherit;
      &:focus {
        border-color: var(--slate);
        outline: none;
      }
    }
    .botones {
      display: flex;
      flex-wrap: wrap;
      gap: 12px;
      margin-top: 20px;
    }
    .compartir {
      background: #137a3d;
      color: #fff;
      &:hover {
        background: #0f6331;
      }
      &:disabled {
        opacity: 0.6;
      }
    }
    .descargar {
      background: transparent;
      border: 1.5px solid var(--slate);
      color: var(--slate-ink);
    }
    .aviso {
      margin-top: 12px;
      font-size: 14px;
      color: var(--slate-ink);
    }
    .postal__vista {
      display: grid;
      place-items: center;
    }
    .mini {
      position: relative;
      width: min(100%, 320px);
      aspect-ratio: 4 / 5;
      padding: 54px 26px 24px;
      border-radius: 22px;
      background: #1d4e57;
      background-image: radial-gradient(rgb(246 239 228 / 0.12) 2px, transparent 2.5px);
      background-size: 18px 18px;
      color: #f6efe4;
      text-align: center;
      display: flex;
      flex-direction: column;
      box-shadow: 0 30px 60px -30px rgb(0 0 0 / 0.6);
      transform: rotate(-2deg);
    }
    .mini__luces {
      position: absolute;
      left: 16px;
      right: 16px;
      top: 18px;
      display: flex;
      justify-content: space-between;
      i {
        width: 10px;
        height: 13px;
        border-radius: 50%;
        background: #ffd23f;
      }
      i:nth-child(3n + 2) {
        background: #e2774a;
      }
      i:nth-child(3n) {
        background: #8fd3c8;
      }
    }
    @media (prefers-reduced-motion: no-preference) {
      .mini__luces i {
        animation: titila 1.4s ease-in-out infinite;
        animation-delay: calc(var(--k) * 0.18s);
      }
    }
    @keyframes titila {
      50% {
        opacity: 0.35;
      }
    }
    .mini__t {
      font-family: var(--display);
      font-size: 44px;
      line-height: 1;
      margin: 10px 0 14px;
      em {
        font-style: italic;
        color: #f0b893;
      }
    }
    .mini__m {
      font-size: 15px;
      opacity: 0.9;
    }
    .mini__para,
    .mini__de {
      font-family: var(--display);
      font-style: italic;
      font-size: 22px;
      color: #ffd23f;
      margin-top: 10px;
      overflow-wrap: anywhere;
    }
    .mini__de {
      margin-top: 2px;
    }
    .mini__pie {
      margin-top: auto;
      font-size: 13px;
      letter-spacing: 0.08em;
      opacity: 0.8;
    }
    @media (max-width: 900px) {
      .cal {
        grid-template-columns: repeat(4, 1fr);
      }
      .postal {
        grid-template-columns: 1fr;
        padding: 24px;
      }
    }
    @media (max-width: 520px) {
      .cal {
        grid-template-columns: repeat(3, 1fr);
        gap: 10px;
      }
      li {
        min-height: 112px;
      }
      .dentro {
        padding: 10px;
        font-size: 12.5px;
        b {
          font-size: 13px;
        }
      }
    }
  `,
})
export class Adviento {
  protected readonly consejos = ADVIENTO;
  private readonly fecha = hoyTemporada();
  protected readonly hoy = diaAdviento(this.fecha);
  protected readonly saludo = saludoTemporada(this.fecha);
  protected readonly abiertos = signal<Set<number>>(leerAbiertos(this.fecha.getFullYear()));
  protected readonly para = signal('');
  protected readonly de = signal('');
  protected readonly armando = signal(false);
  protected readonly aviso = signal('');
  private readonly clave = computed(() => `${LLAVE}-${this.fecha.getFullYear()}`);

  protected abrir(dia: number): void {
    if (dia > this.hoy) return;
    const s = new Set(this.abiertos());
    s.add(dia);
    this.abiertos.set(s);
    try {
      localStorage.setItem(this.clave(), JSON.stringify([...s]));
    } catch {
      /* sin almacenamiento */
    }
  }

  private async imagen(): Promise<Blob | null> {
    this.armando.set(true);
    try {
      return await dibujarPostal(this.para(), this.de(), this.saludo);
    } finally {
      this.armando.set(false);
    }
  }

  protected async compartir(): Promise<void> {
    const texto = mensajePostal(this.para(), this.de(), URL_WEB);
    const blob = await this.imagen();
    const archivo = blob ? new File([blob], 'postal-navidad.png', { type: 'image/png' }) : null;
    const nav = navigator as Navigator & { canShare?: (d: ShareData) => boolean };
    if (archivo && nav.canShare?.({ files: [archivo] })) {
      try {
        await nav.share({ files: [archivo], text: texto });
        return;
      } catch {
        /* cancelado: no hacer nada */
        return;
      }
    }
    // Computador: se descarga la imagen y se abre WhatsApp con el mensaje.
    if (blob) guardar(blob);
    window.open(`https://wa.me/?text=${encodeURIComponent(texto)}`, '_blank', 'noopener');
    this.aviso.set('Descargamos tu postal: adjúntala en el chat de WhatsApp que se abrió. 🎄');
  }

  protected async descargar(): Promise<void> {
    const blob = await this.imagen();
    if (blob) {
      guardar(blob);
      this.aviso.set('¡Listo! Tu postal quedó en descargas. 🎁');
    }
  }
}

function leerAbiertos(anio: number): Set<number> {
  try {
    return new Set(JSON.parse(localStorage.getItem(`${LLAVE}-${anio}`) ?? '[]'));
  } catch {
    return new Set();
  }
}

function guardar(blob: Blob): void {
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = 'postal-navidad-dr-jeison.png';
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 4000);
}
