import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SITE } from '../../core/config/site.config';
import { BLOG, TEMAS_BLOG } from '../../core/config/blog';
import { Logo } from '../../shared/components/logo/logo';
import { URL_BASE, fechaTexto, usarMeta } from './blog-meta';

const TITULO = 'Blog de salud en palabras sencillas · Dr. Jeison Patiño';
const DESCRIPCION =
  'Artículos cortos de salud en palabras sencillas: presión alta, actividad física, sal, antibióticos, diabetes y más. Por el Dr. Jeison Patiño, médico general en Bogotá.';

/** Lista de artículos del blog, con filtro por tema. */
@Component({
  selector: 'app-blog',
  imports: [RouterLink, Logo],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="barra">
      <div class="wrap">
        <a class="marca" routerLink="/"
          ><app-logo [size]="40" /><span>{{ doctor.name }}</span></a
        >
        <a class="volver" routerLink="/">← Volver al inicio</a>
      </div>
    </div>
    <main class="wrap doc">
      <p class="eyebrow">Blog de salud</p>
      <h1>Tu salud, <em>en palabras sencillas</em></h1>
      <p class="lead">
        Artículos cortos para entender tu cuerpo y cuidarte mejor, con información de la OMS y del
        Ministerio de Salud.
      </p>
      <div class="chips" role="group" aria-label="Filtrar por tema">
        <button type="button" [attr.aria-pressed]="!tema()" (click)="tema.set(null)">Todos</button>
        @for (t of temas; track t) {
          <button type="button" [attr.aria-pressed]="tema() === t" (click)="tema.set(t)">
            {{ t }}
          </button>
        }
      </div>
      <ul class="lista">
        @for (a of lista(); track a.slug) {
          <li>
            <a class="art" [routerLink]="['/blog', a.slug]">
              <span class="ico" aria-hidden="true">{{ a.emoji }}</span>
              <span class="meta">{{ a.tema }} · {{ a.minutos }} min de lectura</span>
              <b>{{ a.titulo }}</b>
              <span class="desc">{{ a.descripcion }}</span>
              <span class="leer">Leer artículo →</span>
            </a>
          </li>
        }
      </ul>
      <p class="nota">
        Información general; no reemplaza la valoración médica.
        <b>Dolor de pecho, falta de aire, debilidad súbita o confusión: ve a urgencias.</b>
      </p>
    </main>
  `,
  styleUrls: ['../legal/marco-legal.scss', './blog.scss'],
})
export class BlogPage {
  protected readonly doctor = SITE.doctor;
  protected readonly temas = TEMAS_BLOG;
  protected readonly tema = signal<string | null>(null);
  protected readonly lista = computed(() =>
    BLOG.filter((a) => !this.tema() || a.tema === this.tema()),
  );
  protected readonly fecha = fechaTexto;

  constructor() {
    usarMeta()(TITULO, DESCRIPCION, '/blog', {
      '@context': 'https://schema.org',
      '@type': 'Blog',
      name: 'Blog de salud · Dr. Jeison Patiño',
      url: URL_BASE + '/blog',
      blogPost: BLOG.map((a) => ({
        '@type': 'BlogPosting',
        headline: a.titulo,
        url: `${URL_BASE}/blog/${a.slug}`,
        datePublished: a.fecha,
      })),
    });
  }
}
