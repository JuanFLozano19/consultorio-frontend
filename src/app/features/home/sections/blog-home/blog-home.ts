import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { BLOG } from '../../../../core/config/blog';

/** Tres artículos del blog de salud en el inicio, con enlace al blog completo. */
@Component({
  selector: 'app-blog-home',
  imports: [RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section id="blog" class="bh" aria-labelledby="bh-titulo">
      <div class="wrap">
        <div class="cab">
          <div>
            <p class="eyebrow">Blog de salud</p>
            <h2 id="bh-titulo">Para leer <em>con calma</em></h2>
          </div>
          <a class="todos" routerLink="/blog">Ver todos los artículos →</a>
        </div>
        <ul class="lista">
          @for (a of articulos; track a.slug) {
            <li>
              <a class="art" [routerLink]="['/blog', a.slug]">
                <span class="ico" aria-hidden="true">{{ a.emoji }}</span>
                <span class="meta">{{ a.tema }} · {{ a.minutos }} min</span>
                <b>{{ a.titulo }}</b>
                <span class="leer">Leer →</span>
              </a>
            </li>
          }
        </ul>
      </div>
    </section>
  `,
  styles: `
    :host {
      display: block;
    }
    .bh {
      padding: 88px 0;
    }
    .cab {
      display: flex;
      justify-content: space-between;
      align-items: end;
      gap: 20px;
      flex-wrap: wrap;
      margin-bottom: 32px;
    }
    h2 {
      font-size: clamp(34px, 5vw, 54px);
    }
    .todos {
      font-weight: 600;
      color: var(--slate-ink);
      min-height: 44px;
      display: inline-flex;
      align-items: center;
    }
    .lista {
      list-style: none;
      margin: 0;
      padding: 0;
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 18px;
    }
    .art {
      height: 100%;
      display: grid;
      align-content: start;
      gap: 8px;
      padding: 24px;
      border-radius: 22px;
      background: var(--card);
      border: 1px solid var(--line);
      color: inherit;
      text-decoration: none;
      transition: transform 200ms var(--ease-out, ease-out);
      &:hover {
        transform: translateY(-3px);
      }
      b {
        font-family: var(--display);
        font-size: 25px;
        font-weight: 500;
        line-height: 1.15;
        color: var(--slate-ink);
      }
    }
    .ico {
      font-size: 32px;
    }
    .meta {
      font-size: 13px;
      letter-spacing: 0.1em;
      text-transform: uppercase;
      font-weight: 600;
      color: var(--clay);
    }
    .leer {
      font-weight: 600;
      color: var(--slate);
    }
    @media (max-width: 900px) {
      .lista {
        grid-template-columns: 1fr;
      }
      .bh {
        padding: 64px 0;
      }
    }
  `,
})
export class BlogHome {
  protected readonly articulos = BLOG.slice(0, 3);
}
