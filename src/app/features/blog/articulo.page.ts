import { ChangeDetectionStrategy, Component, computed, effect, inject } from '@angular/core';
import { DOCUMENT } from '@angular/common';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { map } from 'rxjs';
import { SITE } from '../../core/config/site.config';
import { articuloPorSlug, relacionados } from '../../core/config/blog';
import { Logo } from '../../shared/components/logo/logo';
import { URL_BASE, fechaTexto, usarMeta } from './blog-meta';

/** Un artículo del blog de salud. */
@Component({
  selector: 'app-articulo',
  imports: [RouterLink, Logo],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="barra">
      <div class="wrap">
        <a class="marca" routerLink="/"
          ><app-logo [size]="40" /><span>{{ doctor.name }}</span></a
        >
        <a class="volver" routerLink="/blog">← Todos los artículos</a>
      </div>
    </div>
    @if (a(); as a) {
      <main class="wrap doc articulo">
        <p class="eyebrow">{{ a.tema }} · {{ a.minutos }} min de lectura</p>
        <h1>
          <span class="emo" aria-hidden="true">{{ a.emoji }}</span> {{ a.titulo }}
        </h1>
        <p class="por">Por el {{ doctor.name }}, médico general · {{ fecha(a.fecha) }}</p>
        <p class="lead">{{ a.descripcion }}</p>
        @for (s of a.secciones; track s.h) {
          <section>
            <h2>{{ s.h }}</h2>
            @for (p of s.p ?? []; track $index) {
              <p>{{ p }}</p>
            }
            @if (s.lista) {
              <ul>
                @for (x of s.lista; track $index) {
                  <li>{{ x }}</li>
                }
              </ul>
            }
          </section>
        }
        @if (a.alarma) {
          <p class="alarma" role="note">
            ⚠️ Dolor de pecho, falta de aire, debilidad súbita o confusión: ve a urgencias.
          </p>
        }
        <div class="cta">
          <b>¿Quieres revisarlo en consulta?</b>
          <span>Consulta particular, sin filas y con tiempo para escucharte.</span>
          <a class="btn" [href]="wa()" target="_blank" rel="noopener">Escribir por WhatsApp</a>
        </div>
        @if (a.fuentes.length) {
          <div class="fuentes">
            <b>Fuentes</b>
            <ul>
              @for (f of a.fuentes; track f.url) {
                <li>
                  <a [href]="f.url" target="_blank" rel="noopener">{{ f.nombre }}</a>
                </li>
              }
            </ul>
          </div>
        }
        <p class="nota">Información general; no reemplaza la valoración médica.</p>
        <h2 class="sigue">Sigue leyendo</h2>
        <ul class="lista">
          @for (r of otros(); track r.slug) {
            <li>
              <a class="art" [routerLink]="['/blog', r.slug]">
                <span class="ico" aria-hidden="true">{{ r.emoji }}</span>
                <span class="meta">{{ r.tema }}</span>
                <b>{{ r.titulo }}</b>
                <span class="leer">Leer →</span>
              </a>
            </li>
          }
        </ul>
      </main>
    } @else {
      <main class="wrap doc">
        <h1>No encontramos ese artículo</h1>
        <p><a routerLink="/blog">Ver todos los artículos</a></p>
      </main>
    }
  `,
  styleUrls: ['../legal/marco-legal.scss', './blog.scss'],
})
export class ArticuloPage {
  private readonly route = inject(ActivatedRoute);
  private readonly doc = inject(DOCUMENT);
  protected readonly doctor = SITE.doctor;
  protected readonly fecha = fechaTexto;
  private readonly slug = toSignal(this.route.paramMap.pipe(map((p) => p.get('slug'))), {
    initialValue: this.route.snapshot.paramMap.get('slug'),
  });
  protected readonly a = computed(() => articuloPorSlug(this.slug()));
  protected readonly otros = computed(() => {
    const a = this.a();
    return a ? relacionados(a) : [];
  });
  protected readonly wa = computed(() => {
    const t = this.a()
      ? `Hola Dr. Patiño, leí el artículo «${this.a()!.titulo}» y quisiera agendar una consulta.`
      : SITE.contact.whatsappMessage;
    return `https://wa.me/${SITE.contact.whatsapp}?text=${encodeURIComponent(t)}`;
  });

  constructor() {
    const poner = usarMeta();
    effect(() => {
      const a = this.a();
      if (!a) return;
      poner(`${a.titulo} · Dr. Jeison Patiño`, a.descripcion, `/blog/${a.slug}`, {
        '@context': 'https://schema.org',
        '@type': 'BlogPosting',
        headline: a.titulo,
        description: a.descripcion,
        datePublished: a.fecha,
        url: `${URL_BASE}/blog/${a.slug}`,
        inLanguage: 'es-CO',
        author: { '@type': 'Physician', name: 'Dr. Jeison Patiño', url: URL_BASE + '/' },
        citation: a.fuentes.map((f) => f.url),
      });
      this.doc.defaultView?.scrollTo({ top: 0 });
    });
  }
}
