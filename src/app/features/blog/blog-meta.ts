import { DOCUMENT } from '@angular/common';
import { DestroyRef, inject } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';

export const URL_BASE = 'https://dr-jeison-patino.vercel.app';

/** Cambia título, descripción, URL canónica y datos para Google; los restaura al salir. */
export function usarMeta() {
  const doc = inject(DOCUMENT);
  const meta = inject(Meta);
  const titulo = inject(Title);
  const antes = (sel: string) => doc.querySelector(`meta[${sel}]`)?.getAttribute('content');
  const original = {
    desc: antes('name="description"'),
    ogTitle: antes('property="og:title"'),
    ogDesc: antes('property="og:description"'),
  };
  inject(DestroyRef).onDestroy(() => {
    doc.getElementById('ld-blog')?.remove();
    if (original.desc) meta.updateTag({ name: 'description', content: original.desc });
    if (original.ogTitle) meta.updateTag({ property: 'og:title', content: original.ogTitle });
    if (original.ogDesc) meta.updateTag({ property: 'og:description', content: original.ogDesc });
    meta.updateTag({ property: 'og:url', content: URL_BASE + '/' });
    doc.querySelector('link[rel="canonical"]')?.setAttribute('href', URL_BASE + '/');
  });
  return (t: string, d: string, ruta: string, ld: object) => {
    const url = URL_BASE + ruta;
    titulo.setTitle(t);
    meta.updateTag({ name: 'description', content: d });
    meta.updateTag({ property: 'og:title', content: t });
    meta.updateTag({ property: 'og:description', content: d });
    meta.updateTag({ property: 'og:url', content: url });
    doc.querySelector('link[rel="canonical"]')?.setAttribute('href', url);
    let s = doc.getElementById('ld-blog') as HTMLScriptElement | null;
    if (!s) {
      s = doc.createElement('script');
      s.type = 'application/ld+json';
      s.id = 'ld-blog';
      doc.head.appendChild(s);
    }
    s.textContent = JSON.stringify(ld);
  };
}

const MESES = [
  'enero',
  'febrero',
  'marzo',
  'abril',
  'mayo',
  'junio',
  'julio',
  'agosto',
  'septiembre',
  'octubre',
  'noviembre',
  'diciembre',
];
export function fechaTexto(iso: string): string {
  const [a, m, d] = iso.split('-').map(Number);
  return `${d} de ${MESES[m - 1]} de ${a}`;
}
