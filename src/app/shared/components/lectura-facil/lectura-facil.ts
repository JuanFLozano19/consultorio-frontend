import { NgTemplateOutlet } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  HostListener,
  inject,
  input,
  signal,
} from '@angular/core';

type Opcion = 'letra' | 'contraste' | 'movimiento';

const CLASE: Record<Opcion, string> = {
  letra: 'letra-grande',
  contraste: 'contraste',
  movimiento: 'sin-movimiento',
};
const GUARDA: Record<Opcion, [string, string]> = {
  letra: ['grande', 'normal'],
  contraste: ['alto', 'normal'],
  movimiento: ['quieto', 'normal'],
};

/**
 * «Lectura fácil»: letra más grande, alto contraste y sin animaciones.
 * Cada opción se recuerda en este navegador (index.html la aplica antes de pintar la página).
 */
@Component({
  selector: 'app-lectura-facil',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @if (enLinea()) {
      <div class="linea" role="group" aria-label="Lectura fácil">
        <p class="titulo">Lectura fácil</p>
        <ng-container *ngTemplateOutlet="opciones" />
      </div>
    } @else {
      <button
        type="button"
        class="boton"
        [attr.aria-expanded]="abierto()"
        aria-controls="panel-lectura"
        aria-label="Lectura fácil"
        title="Lectura fácil"
        (click)="abierto.set(!abierto())"
      >
        <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
          <circle cx="12" cy="4.2" r="2.2" fill="currentColor" />
          <path
            d="M4 8.2c2.6.8 5.3 1.2 8 1.2s5.4-.4 8-1.2M12 9.6v4.6m0 0-3.4 6.6M12 14.2l3.4 6.6"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
          />
        </svg>
      </button>
      @if (abierto()) {
        <div class="panel" id="panel-lectura" role="group" aria-label="Lectura fácil">
          <p class="titulo">Lectura fácil</p>
          <ng-container *ngTemplateOutlet="opciones" />
        </div>
      }
    }
    <ng-template #opciones>
      @for (o of lista; track o.id) {
        <button
          type="button"
          class="opcion"
          role="switch"
          [attr.aria-checked]="estado[o.id]()"
          (click)="alternar(o.id)"
        >
          <span class="ico" aria-hidden="true">
            @switch (o.id) {
              @case ('letra') {
                <svg viewBox="0 0 24 24" width="20" height="20">
                  <path
                    d="M3 18 7.5 6h1L13 18M4.6 14h6.8M14 18l3.2-8.5h.6L21 18m-5.8-2.8h4.6"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="1.8"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  />
                </svg>
              }
              @case ('contraste') {
                <svg viewBox="0 0 24 24" width="20" height="20">
                  <circle
                    cx="12"
                    cy="12"
                    r="8.5"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="1.8"
                  />
                  <path d="M12 3.5a8.5 8.5 0 0 1 0 17z" fill="currentColor" />
                </svg>
              }
              @default {
                <svg viewBox="0 0 24 24" width="20" height="20">
                  <rect x="7" y="5" width="3.4" height="14" rx="1.2" fill="currentColor" />
                  <rect x="13.6" y="5" width="3.4" height="14" rx="1.2" fill="currentColor" />
                </svg>
              }
            }
          </span>
          <span class="txt">{{ o.texto }}</span>
          <span class="sw" aria-hidden="true"><span></span></span>
        </button>
      }
    </ng-template>
  `,
  imports: [NgTemplateOutlet],
  styles: `
    :host {
      position: relative;
      display: inline-flex;
    }
    .boton {
      width: 44px;
      height: 44px;
      border-radius: 50%;
      border: 1px solid var(--line);
      background: transparent;
      color: inherit;
      display: grid;
      place-items: center;
      cursor: pointer;
      transition: transform 160ms var(--ease-out, ease-out);
    }
    .boton:active {
      transform: scale(0.95);
    }
    .boton[aria-expanded='true'] {
      background: var(--slate);
      color: var(--on-slate);
      border-color: var(--slate);
    }
    .panel {
      position: absolute;
      right: 0;
      top: calc(100% + 10px);
      z-index: 60;
      width: 270px;
      padding: 14px;
      border-radius: 18px;
      background: var(--card);
      color: var(--text);
      border: 1px solid var(--line);
      box-shadow: 0 24px 50px -20px rgba(0, 0, 0, 0.35);
      display: grid;
      gap: 6px;
      transform-origin: top right;
      animation: entra 180ms var(--ease-out, ease-out);
    }
    @keyframes entra {
      from {
        opacity: 0;
        transform: scale(0.96) translateY(-4px);
      }
    }
    .linea {
      display: grid;
      gap: 6px;
      width: 100%;
    }
    .titulo {
      margin: 0 0 4px;
      font-size: 13px;
      letter-spacing: 0.14em;
      text-transform: uppercase;
      font-weight: 700;
      color: var(--muted);
    }
    .opcion {
      display: grid;
      grid-template-columns: 28px 1fr auto;
      align-items: center;
      gap: 10px;
      min-height: 46px;
      padding: 6px 8px;
      border-radius: 12px;
      border: 0;
      background: transparent;
      color: inherit;
      font: inherit;
      font-size: 16px;
      text-align: left;
      cursor: pointer;
    }
    .opcion:hover {
      background: color-mix(in srgb, var(--slate) 10%, transparent);
    }
    .ico {
      display: grid;
      place-items: center;
      color: var(--slate);
    }
    .sw {
      width: 42px;
      height: 24px;
      border-radius: 20px;
      background: var(--line);
      position: relative;
      transition: background 160ms ease;
      span {
        position: absolute;
        left: 3px;
        top: 3px;
        width: 18px;
        height: 18px;
        border-radius: 50%;
        background: #fff;
        box-shadow: 0 1px 3px rgba(0, 0, 0, 0.3);
        transition: transform 160ms var(--ease-out, ease-out);
      }
    }
    .opcion[aria-checked='true'] .sw {
      background: var(--slate);
      span {
        transform: translateX(18px);
      }
    }
  `,
})
export class LecturaFacil {
  /** En el menú del celular se muestra abierto, sin botón. */
  readonly enLinea = input(false);
  protected readonly abierto = signal(false);
  protected readonly lista: { id: Opcion; texto: string }[] = [
    { id: 'letra', texto: 'Letra más grande' },
    { id: 'contraste', texto: 'Más contraste' },
    { id: 'movimiento', texto: 'Sin animaciones' },
  ];
  protected readonly estado: Record<Opcion, ReturnType<typeof signal<boolean>>> = {
    letra: signal(this.activa('letra')),
    contraste: signal(this.activa('contraste')),
    movimiento: signal(this.activa('movimiento')),
  };
  private readonly host = inject(ElementRef<HTMLElement>);

  private activa(o: Opcion): boolean {
    return typeof document !== 'undefined' && document.documentElement.classList.contains(CLASE[o]);
  }

  protected alternar(o: Opcion): void {
    const v = !this.estado[o]();
    this.estado[o].set(v);
    document.documentElement.classList.toggle(CLASE[o], v);
    try {
      localStorage.setItem(o, GUARDA[o][v ? 0 : 1]);
    } catch {
      /* sin almacenamiento: dura hasta recargar */
    }
  }

  @HostListener('document:click', ['$event'])
  protected fuera(ev: MouseEvent): void {
    if (this.abierto() && !(this.host.nativeElement as HTMLElement).contains(ev.target as Node)) {
      this.abierto.set(false);
    }
  }

  @HostListener('document:keydown.escape')
  protected escape(): void {
    this.abierto.set(false);
  }
}
