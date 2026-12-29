import { Routes } from '@angular/router';
import { SITE } from './core/config/site.config';
import { authGuard } from './core/guards/auth.guard';

/** Panel administrativo: solo existe cuando las citas se guardan en el backend. */
const adminRoutes: Routes = [
  {
    path: 'admin/login',
    loadComponent: () => import('./features/admin/login/login.page').then((m) => m.LoginPage),
    title: 'Acceso del consultorio',
  },
  {
    path: 'admin',
    canActivate: [authGuard],
    loadComponent: () => import('./features/admin/citas/citas.page').then((m) => m.CitasPage),
    title: 'Solicitudes de cita',
  },
];

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./features/home/home.page').then((m) => m.HomePage),
    title: 'Dr. Jeison Patiño · Médico general',
  },
  ...(SITE.features.citasEnLinea ? adminRoutes : []),
  {
    path: 'servicios/:slug',
    loadComponent: () => import('./features/servicios/servicio.page').then((m) => m.ServicioPage),
    title: 'Servicios · Dr. Jeison Patiño',
  },
  {
    path: 'glosario',
    loadComponent: () => import('./features/glosario/glosario.page').then((m) => m.GlosarioPage),
    title: 'Glosario médico en palabras sencillas · Dr. Jeison Patiño',
  },
  {
    path: 'blog',
    loadComponent: () => import('./features/blog/blog.page').then((m) => m.BlogPage),
    title: 'Blog de salud · Dr. Jeison Patiño',
  },
  {
    path: 'blog/:slug',
    loadComponent: () => import('./features/blog/articulo.page').then((m) => m.ArticuloPage),
    title: 'Blog de salud · Dr. Jeison Patiño',
  },
  {
    path: 'privacidad',
    loadComponent: () => import('./features/legal/privacidad.page').then((m) => m.PrivacidadPage),
    title: 'Aviso de privacidad · Dr. Jeison Patiño',
  },
  {
    path: '**',
    loadComponent: () =>
      import('./features/legal/no-encontrada.page').then((m) => m.NoEncontradaPage),
    title: 'Página no encontrada · Dr. Jeison Patiño',
  },
];
