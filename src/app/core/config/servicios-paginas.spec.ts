import { SITE } from './site.config';
import { PAGINAS_SERVICIO, paginaServicio, slugDeServicio } from './servicios-paginas';

describe('páginas de servicio', () => {
  it('cada servicio de la portada tiene su página', () => {
    SITE.servicios.forEach((s) => expect(slugDeServicio(s.id)).toBeTruthy());
  });

  it('títulos y descripciones caben en Google y los slugs son únicos', () => {
    expect(new Set(PAGINAS_SERVICIO.map((p) => p.slug)).size).toBe(PAGINAS_SERVICIO.length);
    PAGINAS_SERVICIO.forEach((p) => {
      expect(p.titulo.length).toBeLessThanOrEqual(70);
      expect(p.descripcion.length).toBeLessThanOrEqual(230);
      expect(p.faq.length).toBeGreaterThan(1);
    });
  });

  it('un slug desconocido no devuelve página', () => {
    expect(paginaServicio('no-existe')).toBeUndefined();
  });
});
