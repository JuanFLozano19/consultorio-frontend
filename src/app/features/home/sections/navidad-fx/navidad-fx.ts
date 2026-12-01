import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  afterNextRender,
  inject,
  signal,
} from '@angular/core';
import { hoyTemporada, temporadaActiva } from '../../../../core/config/temporada';
import { saludoTemporada } from '../../../../core/config/adviento';

const COLORES = ['#ffd23f', '#f0b893', '#e2774a', '#fff6d8', '#8fd3c8'];
/** Chispitas: colores con contraste sobre fondo claro y oscuro. */
const CHISPAS = ['#f2b705', '#e2774a', '#2a8c82', '#c8553d', '#ffd23f'];

/**
 * Efectos de temporada: saludo de bienvenida (una vez por visita) y chispitas al tocar.
 * Solo en temporada; sin animaciones si la persona pidió reducir movimiento.
 */
@Component({
  selector: 'app-navidad-fx',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @if (visible()) {
      <div class="saludo" [class.sale]="saliendo()" role="status" (click)="cerrar()">
        <span class="luces" aria-hidden="true">
          @for (c of luces; track $index) {
            <i [style.background]="c" [style.--k]="$index"></i>
          }
        </span>
        <p class="t">
          {{ saludo.titulo }} <em>{{ saludo.enfasis }}</em>
        </p>
        <p class="s">Te desea el Dr. Jeison Patiño · Con tiempo para escucharte</p>
        <button type="button" class="x" aria-label="Cerrar saludo" (click)="cerrar()">×</button>
        <span class="brillos" aria-hidden="true">
          @for (b of brillos; track $index) {
            <svg viewBox="0 0 24 24" [style.left.%]="b.x" [style.top.%]="b.y" [style.--r]="b.r">
              <path d="M12 0l2.6 9.4L24 12l-9.4 2.6L12 24l-2.6-9.4L0 12l9.4-2.6z" fill="#ffd23f" />
            </svg>
          }
        </span>
      </div>
    }
  `,
  styles: `
    :host {
      position: fixed;
      inset: 0;
      pointer-events: none;
      z-index: 60;
    }
    .saludo {
      position: absolute;
      left: 50%;
      top: 96px;
      width: min(440px, calc(100vw - 32px));
      transform: translateX(-50%);
      padding: 26px 28px 22px;
      border-radius: 26px;
      background: #13343b;
      color: #f6efe4;
      text-align: center;
      box-shadow: 0 30px 70px -20px rgb(0 0 0 / 0.55);
      pointer-events: auto;
      cursor: pointer;
      overflow: hidden;
      animation: entra 650ms cubic-bezier(0.23, 1, 0.32, 1) both;
    }
    .saludo.sale {
      animation: sale 380ms ease-in both;
    }
    @keyframes entra {
      from {
        opacity: 0;
        transform: translate(-50%, -24px) scale(0.94);
      }
    }
    @keyframes sale {
      to {
        opacity: 0;
        transform: translate(-50%, -16px) scale(0.97);
      }
    }
    .luces {
      position: absolute;
      left: 0;
      right: 0;
      top: 10px;
      display: flex;
      justify-content: space-around;
      i {
        width: 9px;
        height: 12px;
        border-radius: 50% 50% 45% 45%;
        opacity: 0.25;
        animation: prende 1.6s ease-in-out infinite;
        animation-delay: calc(var(--k) * 110ms);
      }
    }
    @keyframes prende {
      30%,
      70% {
        opacity: 1;
        box-shadow: 0 0 12px currentColor;
      }
    }
    .t {
      margin: 14px 0 6px;
      font-family: var(--display);
      font-size: 46px;
      line-height: 1;
      em {
        font-style: italic;
        color: #f0b893;
      }
    }
    .s {
      margin: 0;
      font-size: 15px;
      opacity: 0.85;
    }
    .x {
      position: absolute;
      right: 10px;
      top: 8px;
      width: 34px;
      height: 34px;
      border: 0;
      border-radius: 50%;
      background: transparent;
      color: inherit;
      font-size: 22px;
      cursor: pointer;
      opacity: 0.7;
    }
    .brillos svg {
      position: absolute;
      width: 14px;
      opacity: 0;
      animation: brilla 1.4s ease-out 0.35s both;
      animation-delay: calc(0.3s + var(--r) * 1s);
    }
    @keyframes brilla {
      40% {
        opacity: 1;
        transform: scale(1.2) rotate(40deg);
      }
      to {
        opacity: 0;
        transform: scale(0.4) rotate(90deg);
      }
    }
    @media (prefers-reduced-motion: reduce) {
      .saludo,
      .saludo.sale,
      .luces i,
      .brillos svg {
        animation: none;
      }
      .luces i {
        opacity: 0.9;
      }
    }
    @media (max-width: 560px) {
      .saludo {
        top: 76px;
      }
      .t {
        font-size: 38px;
      }
    }
  `,
})
export class NavidadFx {
  private readonly hoy = hoyTemporada();
  protected readonly saludo = saludoTemporada(this.hoy);
  protected readonly visible = signal(false);
  protected readonly saliendo = signal(false);
  protected readonly luces = Array.from({ length: 12 }, (_, i) => COLORES[i % COLORES.length]);
  protected readonly brillos = Array.from({ length: 9 }, (_, i) => ({
    x: 6 + ((i * 37) % 88),
    y: 12 + ((i * 53) % 76),
    r: (i % 5) / 5,
  }));
  private temporizador?: ReturnType<typeof setTimeout>;

  constructor() {
    const destroy = inject(DestroyRef);
    afterNextRender(() => {
      if (!temporadaActiva(this.hoy)) return;
      const clave = `saludo-temporada-${this.hoy.getFullYear()}-${this.saludo.enfasis}`;
      try {
        if (!sessionStorage.getItem(clave)) {
          sessionStorage.setItem(clave, '1');
          setTimeout(() => this.visible.set(true), 700);
          this.temporizador = setTimeout(() => this.cerrar(), 6200);
        }
      } catch {
        /* sin almacenamiento: no mostrar */
      }
      const quitar = iniciarChispitas();
      destroy.onDestroy(() => {
        quitar();
        clearTimeout(this.temporizador);
      });
    });
  }

  protected cerrar(): void {
    if (!this.visible() || this.saliendo()) return;
    clearTimeout(this.temporizador);
    this.saliendo.set(true);
    setTimeout(() => this.visible.set(false), 380);
  }
}

/** Estrellitas que saltan donde la persona hace clic o toca. Devuelve cómo apagarlas. */
function iniciarChispitas(): () => void {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return () => {};
  const capa = document.createElement('div');
  capa.setAttribute('aria-hidden', 'true');
  capa.style.cssText = 'position:fixed;inset:0;pointer-events:none;z-index:70;overflow:hidden';
  document.body.appendChild(capa);
  let ultimo = 0;
  const alClic = (e: PointerEvent) => {
    const ahora = performance.now();
    if (ahora - ultimo < 120) return;
    ultimo = ahora;
    for (let i = 0; i < 10; i++) {
      const s = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
      s.setAttribute('viewBox', '0 0 24 24');
      s.innerHTML =
        '<path d="M12 0l2.6 9.4L24 12l-9.4 2.6L12 24l-2.6-9.4L0 12l9.4-2.6z" fill="currentColor"/>';
      const tam = 14 + Math.random() * 10;
      s.style.cssText = `position:absolute;left:${e.clientX - tam / 2}px;top:${e.clientY - tam / 2}px;width:${tam}px;height:${tam}px;color:${CHISPAS[i % CHISPAS.length]};filter:drop-shadow(0 1px 2px rgb(0 0 0 / .25))`;
      capa.appendChild(s);
      const ang = (Math.PI * 2 * i) / 10 + Math.random() * 0.5;
      const dist = 36 + Math.random() * 40;
      s.animate(
        [
          { transform: 'translate(0,0) scale(.6) rotate(0deg)', opacity: 1 },
          { opacity: 1, offset: 0.55 },
          {
            transform: `translate(${Math.cos(ang) * dist}px, ${Math.sin(ang) * dist + 14}px) scale(1) rotate(120deg)`,
            opacity: 0,
          },
        ],
        { duration: 650 + Math.random() * 200, easing: 'cubic-bezier(.23,1,.32,1)' },
      ).onfinish = () => s.remove();
    }
  };
  document.addEventListener('pointerdown', alClic, { passive: true });
  return () => {
    document.removeEventListener('pointerdown', alClic);
    capa.remove();
  };
}
