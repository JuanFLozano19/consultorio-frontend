import { Reveal } from '../../../../shared/directives/reveal';
import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { SITE } from '../../../../core/config/site.config';
import { ServicioService } from '../../../../core/services/servicio.service';
import { Icon } from '../../../../shared/components/icon/icon';
import { RouterLink } from '@angular/router';
import { slugDeServicio } from '../../../../core/config/servicios-paginas';
import { hoyTemporada, temporadaActiva } from '../../../../core/config/temporada';

@Component({
  selector: 'app-services',
  imports: [Reveal, Icon, RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './services.html',
  styleUrl: './services.scss',
  host: { '[class.navidad]': 'navidad' },
})
export class Services {
  /** En diciembre, nieve acumulada encima de cada tarjeta. */
  protected readonly navidad = temporadaActiva(hoyTemporada());
  private readonly servicioService = inject(ServicioService);
  protected readonly servicios = toSignal(this.servicioService.listarActivos(), {
    initialValue: SITE.servicios,
  });

  protected readonly slug = slugDeServicio;

  /** Mueve el brillo de la tarjeta según la posición del mouse. */
  protected luz(e: PointerEvent): void {
    const el = e.currentTarget as HTMLElement;
    const r = el.getBoundingClientRect();
    el.style.setProperty('--x', `${e.clientX - r.left}px`);
    el.style.setProperty('--y', `${e.clientY - r.top}px`);
  }
}
