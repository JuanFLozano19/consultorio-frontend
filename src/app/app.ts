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
    const sw = inject(SwUpdate, { optional: true });
    if (sw?.isEnabled) {
      // Si hay una versión nueva y la persona acaba de entrar, se carga enseguida;
      // si ya estaba leyendo, se aplica cuando cambie de pestaña para no interrumpirla.
      sw.versionUpdates.pipe(filter((e) => e.type === 'VERSION_READY')).subscribe(() => {
        if (performance.now() < 20000 && scrollY < 200) {
          location.reload();
          return;
        }
        const alSalir = () => {
          if (document.visibilityState === 'hidden') location.reload();
        };
        document.addEventListener('visibilitychange', alSalir);
      });
      // Al volver a una pestaña que llevaba tiempo abierta, revisar si hay versión nueva.
      document.addEventListener('visibilitychange', () => {
        if (document.visibilityState === 'visible') sw.checkForUpdate().catch(() => {});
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
