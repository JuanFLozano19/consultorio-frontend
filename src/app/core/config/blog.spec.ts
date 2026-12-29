import { describe, expect, it } from 'vitest';
import { BLOG, articuloPorSlug, relacionados } from './blog';

describe('Blog de salud', () => {
  it('cada artículo está completo y su enlace es único', () => {
    const slugs = new Set(BLOG.map((a) => a.slug));
    expect(slugs.size).toBe(BLOG.length);
    for (const a of BLOG) {
      expect(a.slug).toMatch(/^[a-z0-9-]+$/);
      expect(a.titulo.length).toBeGreaterThan(10);
      expect(a.descripcion.length).toBeGreaterThan(50);
      expect(a.descripcion.length).toBeLessThan(170);
      expect(a.secciones.length).toBeGreaterThan(1);
      a.fuentes.forEach((f) =>
        expect(f.url).toMatch(/^https:\/\/(www2?\.)?(who\.int|minsalud\.gov\.co)\//),
      );
    }
  });
  it('busca por enlace y sugiere otros artículos', () => {
    const a = articuloPorSlug('presion-alta-sin-sintomas')!;
    expect(a.titulo).toContain('Presión alta');
    expect(articuloPorSlug('no-existe')).toBeUndefined();
    const r = relacionados(a);
    expect(r).toHaveLength(3);
    expect(r.some((x) => x.slug === a.slug)).toBe(false);
  });
});
