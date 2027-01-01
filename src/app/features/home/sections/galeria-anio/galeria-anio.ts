import { ChangeDetectionStrategy, Component } from '@angular/core';
import { ImagenCarrusel } from '../../../../core/config/galeria';
import { hoyTemporada } from '../../../../core/config/temporada';
import { Carrusel } from '../../../../shared/components/carrusel/carrusel';
import { Reveal } from '../../../../shared/directives/reveal';

const postal = (archivo: string, alt: string, titulo: string): ImagenCarrusel => ({
  src: `images/anio-nuevo/${archivo}.webp`,
  alt,
  titulo,
  ancho: 900,
  alto: 1125,
});

const POSTALES: readonly ImagenCarrusel[] = [
  postal(
    '01-feliz-ano-nuevo',
    'El Dr. Jeison Patiño con uniforme negro y el texto Feliz año nuevo y deseos para 2027',
    'Deseos para el año',
  ),
  postal(
    '02-portada-2027',
    'Portada de revista con el número 2027 gigante detrás del doctor',
    'Edición especial',
  ),
  postal(
    '03-arco-dorado',
    'El doctor dentro de un arco dorado con el texto Feliz año nuevo',
    'Arco dorado',
  ),
  postal(
    '04-negro-y-oro',
    'Postal negra y dorada: Bienvenido 2027, salud, calma y abrazos',
    'Negro y oro',
  ),
  postal(
    '05-pase-de-abordar',
    'Pase de abordar de 2026 a 2027, equipaje: solo lo bueno',
    'Destino 2027',
  ),
  postal(
    '06-retrato-circular',
    'Retrato circular del doctor con fuegos artificiales y Feliz y próspero año',
    'Feliz y próspero año',
  ),
  postal(
    '07-prospero-ano-nuevo',
    'Próspero Año Nuevo con el doctor en un marco dorado',
    'Próspero Año Nuevo',
  ),
  postal('08-bienvenido-2027', 'Bienvenido 2027 con un amanecer y el doctor', 'Bienvenido 2027'),
];

/** 1–15 ene: postales de año nuevo del consultorio en el carrusel. */
@Component({
  selector: 'app-galeria-anio',
  imports: [Carrusel, Reveal],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section id="galeria-anio" class="band galeria-anio" aria-labelledby="ga-titulo">
      <div class="wrap">
        <div class="section-head" appReveal>
          <p class="eyebrow">Postales {{ anio }}</p>
          <h2 id="ga-titulo">¡Feliz <em>año nuevo</em>!</h2>
          <p>
            Un abrazo desde el consultorio para todos. Toca una postal para verla en grande y
            compártela con quien quieras.
          </p>
        </div>
        <app-carrusel
          [appReveal]="120"
          [imagenes]="postales"
          etiqueta="Postales de año nuevo del consultorio"
        />
      </div>
    </section>
  `,
  styles: `
    :host {
      display: block;
    }
    .galeria-anio {
      background:
        radial-gradient(60% 50% at 10% 0%, rgb(255 210 63 / 0.16), transparent 70%),
        radial-gradient(60% 50% at 90% 100%, rgb(226 119 74 / 0.12), transparent 70%), var(--ground);
    }
    h2 em {
      font-style: italic;
      color: var(--clay);
    }
  `,
})
export class GaleriaAnio {
  protected readonly postales = POSTALES;
  protected readonly anio = hoyTemporada().getFullYear();
}
