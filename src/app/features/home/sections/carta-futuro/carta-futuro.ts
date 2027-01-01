import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import {
  CLAVE_CARTA,
  CartaGuardada,
  anioDeApertura,
  cartaLista,
  fechaDeApertura,
  leerCarta,
} from '../../../../core/config/anio-nuevo';
import { hoyTemporada } from '../../../../core/config/temporada';
import { Reveal } from '../../../../shared/directives/reveal';

const MAX = 600;

/**
 * «Carta para mi yo de diciembre»: se escribe a comienzo de año y se abre el 1 de diciembre.
 * Se guarda solo en este navegador (nadie más la ve); se puede mandar a uno mismo por WhatsApp.
 */
@Component({
  selector: 'app-carta-futuro',
  imports: [Reveal],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section id="carta-futuro" class="carta-sec" aria-labelledby="carta-titulo">
      <div class="wrap">
        <div class="grid">
          <div class="cab" appReveal>
            <p class="eyebrow">Para leer en diciembre</p>
            <h2 id="carta-titulo">Una carta para tu <em>yo de diciembre</em></h2>
            <p>
              Escribe cómo quieres cuidarte este año, qué quieres dejar atrás y qué quieres vivir.
              Se abrirá sola el 1 de diciembre de {{ anioAbre }}.
            </p>
            <p class="priv">
              🔒 Se guarda solo en este celular o computador; nadie más puede leerla. Si borras los
              datos del navegador, se pierde: mándatela también por WhatsApp.
            </p>
          </div>
          <div class="sobre" [appReveal]="120">
            @if (carta(); as c) {
              @if (lista()) {
                <p class="sello">✉️ Carta del {{ fechaBonita(c.creada) }}</p>
                @if (abierta()) {
                  <blockquote>{{ c.texto }}</blockquote>
                  <p class="tip">¿Cumpliste lo que te propusiste? Escribe la del próximo año.</p>
                  <button type="button" class="btn btn--ghost" (click)="borrar()">
                    Escribir una nueva
                  </button>
                } @else {
                  <p class="grande">Llegó el día: tu carta te está esperando.</p>
                  <button type="button" class="btn" (click)="abierta.set(true)">
                    Abrir mi carta
                  </button>
                }
              } @else {
                <p class="sello">✉️ Carta guardada</p>
                <p class="grande">Se abre el 1 de diciembre de {{ anioAbre }}.</p>
                <p class="tip">Vuelve a esta página ese día, desde este mismo navegador.</p>
                <div class="acciones">
                  <a class="btn" [href]="paraMi()" target="_blank" rel="noopener"
                    >Mandármela por WhatsApp</a
                  >
                  <button type="button" class="link" (click)="borrar()">Borrar y reescribir</button>
                </div>
              }
            } @else if (puedeEscribir) {
              <label for="carta-texto" class="etq">Querido yo de diciembre:</label>
              <textarea
                id="carta-texto"
                rows="7"
                [maxLength]="max"
                placeholder="Este año quiero caminar más, dormir mejor y pasar más tiempo con…"
                [value]="borrador()"
                (input)="borrador.set($any($event.target).value)"
              ></textarea>
              <div class="fila">
                <span class="cuenta">{{ borrador().length }}/{{ max }}</span>
                <button
                  type="button"
                  class="btn"
                  [disabled]="borrador().trim().length < 3"
                  (click)="guardar()"
                >
                  Guardar hasta diciembre
                </button>
              </div>
              @if (error()) {
                <p class="tip" role="alert">
                  Tu navegador no deja guardar datos. Mándatela por WhatsApp para no perderla.
                </p>
              }
            }
          </div>
        </div>
      </div>
    </section>
  `,
  styles: `
    :host {
      display: block;
    }
    .carta-sec {
      padding: 96px 0;
      background: radial-gradient(110% 80% at 80% 0%, #25526b, #13343b 70%);
      color: #f6efe4;
    }
    .grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 44px;
      align-items: center;
    }
    .cab {
      display: grid;
      gap: 16px;
      .eyebrow {
        color: #ffd23f;
      }
      h2 {
        font-size: clamp(38px, 5vw, 58px);
        color: #fbf8f3;
        em {
          font-style: italic;
          color: #f0b893;
        }
      }
      p {
        color: #d4e0de;
        font-size: 18px;
        line-height: 1.55;
      }
      .priv {
        font-size: 15px;
        color: #b9cbc9;
      }
    }
    .sobre {
      position: relative;
      padding: 34px 30px 30px;
      border-radius: 20px;
      background: #fbf8f3;
      color: #2f3e44;
      box-shadow: 0 30px 60px -30px rgb(0 0 0 / 0.6);
      display: grid;
      gap: 14px;
      justify-items: start;
    }
    .sobre::before {
      content: '';
      position: absolute;
      inset: 10px;
      border: 1.5px dashed #d9c3a3;
      border-radius: 14px;
      pointer-events: none;
    }
    .etq {
      font: italic 600 30px/1.1 var(--display);
      color: #1d4e57;
    }
    textarea {
      width: 100%;
      resize: vertical;
      padding: 14px 16px;
      border: 1.5px solid #d9c3a3;
      border-radius: 12px;
      background: #fffdf9;
      color: #2f3e44;
      font: 17px/1.6 var(--body);
      position: relative;
    }
    textarea:focus-visible {
      outline: 2.5px solid #8a4b2e;
      outline-offset: 2px;
    }
    .fila {
      width: 100%;
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 12px;
      flex-wrap: wrap;
      position: relative;
    }
    .cuenta {
      font-size: 14px;
      color: #6b6258;
    }
    .sobre .btn {
      background: #1d4e57;
      color: #fbf8f3;
      position: relative;
    }
    .sobre .btn--ghost {
      background: transparent;
      color: #1d4e57;
      border-color: #1d4e57;
    }
    .btn:disabled {
      opacity: 0.5;
      cursor: not-allowed;
    }
    .sello {
      font-weight: 600;
      letter-spacing: 0.08em;
      color: #8a4b2e;
    }
    .grande {
      font: 600 30px/1.15 var(--display);
      color: #1d4e57;
    }
    .tip {
      color: #55666b;
      line-height: 1.5;
    }
    blockquote {
      margin: 0;
      font: italic 500 24px/1.45 var(--display);
      color: #1d4e57;
      white-space: pre-wrap;
    }
    .acciones {
      display: flex;
      gap: 16px;
      align-items: center;
      flex-wrap: wrap;
      position: relative;
    }
    .link {
      min-height: 44px;
      border: 0;
      background: none;
      color: #8a4b2e;
      font: 500 15px var(--body);
      text-decoration: underline;
      cursor: pointer;
    }
    @media (max-width: 860px) {
      .grid {
        grid-template-columns: 1fr;
        gap: 30px;
      }
    }
  `,
})
export class CartaFuturo {
  private readonly hoy = hoyTemporada();
  protected readonly max = MAX;
  protected readonly anioAbre = anioDeApertura(this.hoy);
  protected readonly carta = signal<CartaGuardada | null>(
    typeof window === 'undefined' ? null : leerCarta(),
  );
  protected readonly puedeEscribir = true;
  protected readonly borrador = signal('');
  protected readonly error = signal(false);
  protected readonly abierta = signal(false);
  protected readonly lista = computed(() => {
    const c = this.carta();
    return !!c && cartaLista(c.abre, this.hoy);
  });
  protected readonly paraMi = computed(() => {
    const t = this.carta()?.texto ?? this.borrador();
    return `https://wa.me/?text=${encodeURIComponent(
      `Carta para mi yo de diciembre (abrir el 1 de diciembre de ${this.anioAbre}):\n\n${t}`,
    )}`;
  });

  protected guardar(): void {
    const texto = this.borrador().trim().slice(0, MAX);
    if (texto.length < 3) return;
    const c: CartaGuardada = {
      texto,
      creada: this.iso(this.hoy),
      abre: fechaDeApertura(this.hoy),
    };
    try {
      localStorage.setItem(CLAVE_CARTA, JSON.stringify(c));
      this.carta.set(c);
    } catch {
      this.error.set(true);
    }
  }

  protected borrar(): void {
    try {
      localStorage.removeItem(CLAVE_CARTA);
    } catch {
      /* ignorar */
    }
    this.carta.set(null);
    this.abierta.set(false);
    this.borrador.set('');
  }

  protected fechaBonita(iso: string): string {
    const [a, m, d] = iso.split('-').map(Number);
    const meses = [
      'enero',
      'febrero',
      'marzo',
      'abril',
      'mayo',
      'junio',
      'julio',
      'agosto',
      'septiembre',
      'octubre',
      'noviembre',
      'diciembre',
    ];
    return `${d} de ${meses[m - 1]} de ${a}`;
  }

  private iso(d: Date): string {
    const p = (n: number) => String(n).padStart(2, '0');
    return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`;
  }
}
