import { CATEGORIAS_GLOSARIO, GLOSARIO, buscarTerminos, normalizar } from './glosario';
import { VIDEOS } from './videos';

describe('glosario', () => {
  it('busca sin importar tildes ni mayúsculas', () => {
    expect(normalizar('Síncope')).toBe('sincope');
    expect(buscarTerminos('CEFALEA', null)[0].t).toBe('Cefalea');
    expect(buscarTerminos('dolor de cabeza', null).some((x) => x.t === 'Cefalea')).toBe(true);
  });

  it('filtra por categoría', () => {
    expect(buscarTerminos('', 'medicamentos').every((x) => x.c === 'medicamentos')).toBe(true);
  });

  it('cada término tiene una categoría válida y su video existe', () => {
    const cats = CATEGORIAS_GLOSARIO.map((c) => c.id as string);
    const vids = VIDEOS.map((v) => v.archivo);
    GLOSARIO.forEach((x) => {
      expect(cats).toContain(x.c);
      if (x.v) expect(vids).toContain(x.v);
    });
  });
});
