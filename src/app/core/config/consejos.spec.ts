import { describe, expect, it } from 'vitest';
import { CONSEJOS, indiceDelDia, saludoDe } from './consejos';

const f = (a: number, m: number, d: number) => new Date(a, m - 1, d, 10);

describe('Consejo del día y saludo', () => {
  it('cambia cada día y recorre todos los consejos', () => {
    expect(indiceDelDia(f(2027, 3, 1))).not.toBe(indiceDelDia(f(2027, 3, 2)));
    const vistos = new Set<number>();
    for (let i = 0; i < CONSEJOS.length; i++) vistos.add(indiceDelDia(new Date(2027, 0, 1 + i)));
    expect(vistos.size).toBe(CONSEJOS.length);
  });
  it('todos los consejos son cortos y los de cifras traen fuente', () => {
    CONSEJOS.forEach((c) => {
      expect(c.texto.length).toBeLessThan(110);
      if (/\d/.test(c.texto) && !/15 días/.test(c.texto)) expect(c.fuente).toBeTruthy();
    });
  });
  it('saluda según la hora', () => {
    expect(saludoDe(6 * 60).texto).toBe('Buenos días');
    expect(saludoDe(12 * 60).texto).toBe('Buenas tardes');
    expect(saludoDe(18 * 60 + 59).texto).toBe('Buenas tardes');
    expect(saludoDe(19 * 60).texto).toBe('Buenas noches');
    expect(saludoDe(2 * 60).texto).toBe('Buenas noches');
  });
});
