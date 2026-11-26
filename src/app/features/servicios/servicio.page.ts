import { DOCUMENT } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  computed,
  effect,
  inject,
} from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { Meta, Title } from '@angular/platform-browser';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { map } from 'rxjs';
import { SITE, whatsappDisplay } from '../../core/config/site.config';
import { PAGINAS_SERVICIO, paginaServicio } from '../../core/config/servicios-paginas';
import { Icon } from '../../shared/components/icon/icon';
import { Logo } from '../../shared/components/logo/logo';

const URL_BASE = 'https://dr-jeison-patino.vercel.app';

/** Página propia de cada servicio, pensada para aparecer en Google («médico general Bogotá»). */
@Component({
  selector: 'app-servicio',
  imports: [RouterLink, Logo, Icon],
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

    @if (pagina(); as p) {
      <main>
        <header class="hero wrap">
          <div class="hero__txt">
            <nav class="migas" aria-label="Ruta">
              <a routerLink="/">Inicio</a> / <a routerLink="/" fragment="servicios">Servicios</a> /
              <span aria-current="page">{{ p.nombre }}</span>
            </nav>
            <span class="icono"><app-icon [name]="p.icono" [size]="34" /></span>
            <h1 [innerHTML]="p.h1"></h1>
            <p class="lead">{{ p.intro }}</p>
            <div class="acciones">
              <a
                class="btn btn--wa"
                [href]="wa()"
                target="_blank"
                rel="noopener"
                data-clic="whatsapp"
                >Agendar por WhatsApp</a
              >
              <span class="tel">{{ telefono }}</span>
            </div>
          </div>
          <figure class="hero__foto">
            <img
              src="images/dr-jeison-hero-420.webp"
              width="420"
              height="525"
              alt="Dr. Jeison Patiño, médico general"
            />
          </figure>
        </header>

        <section class="band band--sand">
          <div class="wrap dos">
            <div>
              <p class="eyebrow">Qué incluye</p>
              <h2>En la <em>consulta</em></h2>
              <ul class="lista">
                @for (x of p.incluye; track x) {
                  <li>{{ x }}</li>
                }
              </ul>
            </div>
            <div>
              <p class="eyebrow">Para ti si…</p>
              <h2>¿Es para <em>mí</em>?</h2>
              <ul class="lista lista--check">
                @for (x of p.paraQuien; track x) {
                  <li>{{ x }}</li>
                }
              </ul>
            </div>
          </div>
        </section>

        <section class="band">
          <div class="wrap">
            <p class="eyebrow">Cómo funciona</p>
            <h2>Tres pasos, <em>sin filas</em></h2>
            <ol class="pasos">
              <li>
                <b>Escríbenos</b
                ><span>Por WhatsApp, cuéntanos qué necesitas y elige el horario.</span>
              </li>
              <li>
                <b>Ven a consulta</b
                ><span>{{ a.street }}, {{ a.floor.toLowerCase() }}, {{ a.building }}.</span>
              </li>
              <li>
                <b>Sal con un plan</b><span>Claro, por escrito y con tus dudas resueltas.</span>
              </li>
            </ol>
            <p class="horario">
              Lunes a viernes 3:00–7:00 p. m. · Sábados 9:00 a. m.–12:00 m. · Domingos y festivos
              sin atención.
            </p>
          </div>
        </section>

        <section class="band band--sand">
          <div class="wrap dos dos--video">
            <div>
              <p class="eyebrow">Preguntas frecuentes</p>
              <h2>Lo que más nos <em>preguntan</em></h2>
              @for (f of p.faq; track f.p) {
                <details>
                  <summary>{{ f.p }}</summary>
                  <p>{{ f.r }}</p>
                </details>
              }
            </div>
            <figure class="video">
              <video
                [src]="'videos/' + p.video.archivo + '.mp4'"
                [poster]="'videos/' + p.video.archivo + '.webp'"
                preload="none"
                playsinline
                controls
                width="540"
                height="960"
                [attr.aria-label]="p.video.titulo"
              ></video>
              <figcaption>{{ p.video.titulo }}</figcaption>
            </figure>
          </div>
        </section>

        <section class="band">
          <div class="wrap">
            <div class="cta">
              <h2>¿Agendamos?</h2>
              <p>Consulta particular en Bogotá, con tiempo para escucharte.</p>
              <a
                class="btn btn--wa"
                [href]="wa()"
                target="_blank"
                rel="noopener"
                data-clic="whatsapp"
                >Escribir por WhatsApp</a
              >
            </div>
            <p class="eyebrow otros__t">Otros servicios</p>
            <div class="otros">
              @for (o of otros(); track o.slug) {
                <a [routerLink]="['/servicios', o.slug]" class="otro">
                  <app-icon [name]="o.icono" [size]="26" />
                  <span>{{ o.nombre }}</span>
                </a>
              }
            </div>
            <p class="nota">
              Información general; no reemplaza la valoración médica.
              <b>Dolor de pecho, falta de aire, debilidad súbita o confusión: ve a urgencias.</b>
            </p>
          </div>
        </section>
      </main>
    } @else {
      <main class="wrap vacio">
        <h1>Este servicio no existe</h1>
        <p><a routerLink="/" fragment="servicios">Ver todos los servicios</a></p>
      </main>
    }
  `,
  styleUrl: '../legal/marco-legal.scss',
  styles: `
    h1,
    h2 {
      font-family: var(--display);
      font-weight: 400;
      color: var(--slate-ink);
    }
    h1 {
      font-size: clamp(38px, 5.4vw, 64px);
      line-height: 1.05;
      margin: 18px 0 20px;
    }
    h2 {
      font-size: clamp(32px, 4vw, 46px);
      margin: 10px 0 24px;
    }
    :is(h1, h2) ::ng-deep em,
    h2 em {
      font-style: italic;
      color: var(--clay);
    }
    .hero {
      display: grid;
      grid-template-columns: 1.3fr 0.7fr;
      gap: 48px;
      align-items: center;
      padding-block: 56px 72px;
    }
    .migas {
      font-size: 14px;
      color: var(--muted);
      a {
        color: inherit;
      }
    }
    .icono {
      display: grid;
      place-items: center;
      width: 64px;
      height: 64px;
      margin-top: 26px;
      border-radius: 20px;
      background: var(--sand);
      color: var(--slate);
    }
    .lead {
      font-size: 19px;
      color: var(--muted);
      max-width: 620px;
    }
    .acciones {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 16px;
      margin-top: 30px;
    }
    .tel {
      font-weight: 500;
      color: var(--slate-ink);
    }
    .btn--wa {
      background: #137a3d;
      color: #fff;
      &:hover {
        background: #0f6331;
      }
    }
    .hero__foto {
      margin: 0;
      img {
        width: 100%;
        height: auto;
        border-radius: 28px;
        box-shadow: 0 30px 60px -30px rgb(20 40 46 / 0.55);
      }
    }
    .dos {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 56px;
    }
    .dos--video {
      grid-template-columns: 1.3fr 0.7fr;
      align-items: start;
    }
    .lista {
      list-style: none;
      padding: 0;
      margin: 0;
      display: grid;
      gap: 14px;
      li {
        position: relative;
        padding: 16px 18px 16px 48px;
        background: var(--card);
        border-radius: 16px;
        border: 1px solid var(--line);
        &::before {
          content: '✦';
          position: absolute;
          left: 18px;
          color: var(--clay);
        }
      }
    }
    .lista--check li::before {
      content: '✓';
      font-weight: 700;
      color: #137a3d;
    }
    .pasos {
      list-style: none;
      padding: 0;
      margin: 0;
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 18px;
      counter-reset: paso;
      li {
        counter-increment: paso;
        padding: 26px;
        border-radius: 20px;
        background: var(--card);
        border: 1px solid var(--line);
        display: grid;
        gap: 8px;
        &::before {
          content: counter(paso);
          display: grid;
          place-items: center;
          width: 44px;
          height: 44px;
          border-radius: 50%;
          background: var(--clay);
          color: #fff;
          font-weight: 700;
        }
        b {
          font-size: 19px;
          color: var(--slate-ink);
        }
        span {
          color: var(--muted);
        }
      }
    }
    .horario {
      margin-top: 22px;
      color: var(--muted);
    }
    details {
      background: var(--card);
      border: 1px solid var(--line);
      border-radius: 16px;
      padding: 18px 22px;
      margin-bottom: 12px;
      summary {
        cursor: pointer;
        font-weight: 600;
        color: var(--slate-ink);
      }
      p {
        margin-top: 10px;
        color: var(--muted);
      }
    }
    .video {
      margin: 0;
      max-width: 300px;
      justify-self: center;
      video {
        display: block;
        width: 100%;
        height: auto;
        aspect-ratio: 9 / 16;
        border-radius: 20px;
        background: var(--slate-ink);
      }
      figcaption {
        margin-top: 10px;
        font-weight: 500;
        color: var(--slate-ink);
      }
    }
    .cta {
      text-align: center;
      padding: 48px 24px;
      border-radius: 28px;
      background: var(--slate-ink);
      color: var(--on-slate);
      h2 {
        color: var(--on-slate);
        margin: 0 0 10px;
      }
      p {
        margin-bottom: 26px;
        opacity: 0.9;
      }
    }
    .otros__t {
      margin-top: 56px;
    }
    .otros {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 14px;
      margin-top: 16px;
    }
    .otro {
      display: flex;
      align-items: center;
      gap: 12px;
      padding: 18px 20px;
      border-radius: 16px;
      border: 1.5px solid var(--line);
      background: var(--card);
      color: var(--slate-ink);
      font-weight: 500;
      text-decoration: none;
      transition:
        border-color 0.2s,
        transform 160ms var(--ease-out);
      &:hover {
        border-color: var(--slate);
      }
      &:active {
        transform: scale(0.98);
      }
    }
    .nota {
      margin-top: 36px;
      font-size: 14px;
      color: var(--muted);
    }
    .vacio {
      padding-block: 120px;
      text-align: center;
    }
    @media (max-width: 860px) {
      .hero,
      .dos,
      .dos--video {
        grid-template-columns: 1fr;
        gap: 36px;
      }
      .hero__foto {
        max-width: 320px;
      }
      .pasos,
      .otros {
        grid-template-columns: 1fr;
      }
    }
  `,
})
export class ServicioPage {
  private readonly route = inject(ActivatedRoute);
  private readonly titulo = inject(Title);
  private readonly meta = inject(Meta);
  private readonly doc = inject(DOCUMENT);

  protected readonly doctor = SITE.doctor;
  protected readonly a = SITE.contact.address;
  protected readonly telefono = whatsappDisplay();

  private readonly slug = toSignal(this.route.paramMap.pipe(map((p) => p.get('slug'))), {
    initialValue: this.route.snapshot.paramMap.get('slug'),
  });
  protected readonly pagina = computed(() => paginaServicio(this.slug()));
  protected readonly otros = computed(() => PAGINAS_SERVICIO.filter((p) => p.slug !== this.slug()));
  protected readonly wa = computed(
    () =>
      `https://wa.me/${SITE.contact.whatsapp}?text=${encodeURIComponent(this.pagina()?.mensaje ?? SITE.contact.whatsappMessage)}`,
  );

  constructor() {
    const antes = (sel: string) => this.doc.querySelector(`meta[${sel}]`)?.getAttribute('content');
    const original = {
      desc: antes('name="description"'),
      ogTitle: antes('property="og:title"'),
      ogDesc: antes('property="og:description"'),
    };
    effect(() => {
      const p = this.pagina();
      if (!p) return;
      const url = `${URL_BASE}/servicios/${p.slug}`;
      this.titulo.setTitle(p.titulo);
      this.meta.updateTag({ name: 'description', content: p.descripcion });
      this.meta.updateTag({ property: 'og:title', content: p.titulo });
      this.meta.updateTag({ property: 'og:description', content: p.descripcion });
      this.meta.updateTag({ property: 'og:url', content: url });
      this.doc.querySelector('link[rel="canonical"]')?.setAttribute('href', url);
      this.datosGoogle(p, url);
      this.doc.defaultView?.scrollTo({ top: 0 });
    });
    inject(DestroyRef).onDestroy(() => {
      this.doc.getElementById('ld-servicio')?.remove();
      if (original.desc) this.meta.updateTag({ name: 'description', content: original.desc });
      if (original.ogTitle)
        this.meta.updateTag({ property: 'og:title', content: original.ogTitle });
      if (original.ogDesc)
        this.meta.updateTag({ property: 'og:description', content: original.ogDesc });
      this.meta.updateTag({ property: 'og:url', content: URL_BASE + '/' });
      this.doc.querySelector('link[rel="canonical"]')?.setAttribute('href', URL_BASE + '/');
    });
  }

  /** Datos estructurados del servicio y sus preguntas frecuentes (schema.org). */
  private datosGoogle(p: NonNullable<ReturnType<typeof paginaServicio>>, url: string): void {
    let s = this.doc.getElementById('ld-servicio') as HTMLScriptElement | null;
    if (!s) {
      s = this.doc.createElement('script');
      s.type = 'application/ld+json';
      s.id = 'ld-servicio';
      this.doc.head.appendChild(s);
    }
    s.textContent = JSON.stringify({
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'MedicalWebPage',
          name: p.titulo,
          description: p.descripcion,
          url,
          about: { '@type': 'MedicalProcedure', name: p.nombre },
          provider: {
            '@type': 'Physician',
            name: SITE.doctor.name,
            telephone: '+57 312 688 5199',
            address: {
              '@type': 'PostalAddress',
              streetAddress: 'Carrera 18 # 80-74, Edificio Habital Medical Center, piso 5',
              addressLocality: 'Bogotá',
              addressCountry: 'CO',
            },
          },
        },
        {
          '@type': 'FAQPage',
          mainEntity: p.faq.map((f) => ({
            '@type': 'Question',
            name: f.p,
            acceptedAnswer: { '@type': 'Answer', text: f.r },
          })),
        },
      ],
    });
  }
}
