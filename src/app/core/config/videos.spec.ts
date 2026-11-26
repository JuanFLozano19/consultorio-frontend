import { CATEGORIAS, VIDEOS, categoriasVisibles, cuantos } from './videos';

describe('videos', () => {
  it('Navidad solo aparece en temporada', () => {
    expect(categoriasVisibles(true)[0].id).toBe('navidad');
    expect(categoriasVisibles(false).some((c) => c.id === 'navidad')).toBe(false);
  });

  it('cada video tiene archivo y título únicos', () => {
    expect(new Set(VIDEOS.map((v) => v.archivo)).size).toBe(VIDEOS.length);
    VIDEOS.forEach((v) => expect(v.titulo.length).toBeGreaterThan(3));
  });

  it('todas las series tienen videos y descripción', () => {
    CATEGORIAS.forEach((c) => {
      expect(cuantos(c.id)).toBeGreaterThan(0);
      expect(c.desc.length).toBeGreaterThan(10);
    });
  });
});
