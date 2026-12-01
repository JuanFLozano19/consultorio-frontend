import { Component, afterNextRender, inject } from '@angular/core';
import { NavigationEnd, Router, RouterOutlet } from '@angular/router';
import { SwUpdate } from '@angular/service-worker';
import { filter } from 'rxjs';
import { iniciarAnalitica } from './core/analitica';
import { iniciarEnlacesInternos, quitarHash } from './core/enlaces-internos';

@Component({
  imports: [RouterOutlet],
  selector: 'app-root',
  template: '<router-outlet />',
})
export class App {
  constructor() {
    afterNextRender(() => {
      iniciarAnalitica();
      iniciarEnlacesInternos();
    });
    // App instalada: cuando haya una versión nueva, se aplica la próxima vez que la persona
    // salga de la pestaña (sin interrumpir lo que está haciendo).
    const sw = inject(SwUpdate, { optional: true });
    if (sw?.isEnabled) {
      sw.versionUpdates.pipe(filter((e) => e.type === 'VERSION_READY')).subscribe(() => {
        const alSalir = () => {
          if (document.visibilityState === 'hidden') location.reload();
        };
        document.addEventListener('visibilitychange', alSalir, { once: true });
      });
    }
    // Enlaces con fragmento del router (p. ej. desde la página 404): limpiar el # después.
    inject(Router)
      .events.pipe(filter((e) => e instanceof NavigationEnd))
      .subscribe(() => {
        if (typeof window !== 'undefined' && location.hash) setTimeout(quitarHash, 1500);
      });
  }
}
