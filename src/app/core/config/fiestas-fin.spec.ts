import { describe, expect, it } from 'vitest';
import { NOTICIAS, UVAS, esDiaInocentes, uvasActivo } from './fiestas-fin';

const f = (a: number, m: number, d: number) => new Date(a, m - 1, d, 10);

describe('Fiestas de fin de año', () => {
  it('Día de los Inocentes solo el 28 de diciembre', () => {
    expect(esDiaInocentes(f(2026, 12, 27))).toBe(false);
    expect(esDiaInocentes(f(2026, 12, 28))).toBe(true);
    expect(esDiaInocentes(f(2026, 12, 29))).toBe(false);
  });
  it('las uvas van del 30 de diciembre al 1 de enero', () => {
    expect(uvasActivo(f(2026, 12, 29))).toBe(false);
    expect(uvasActivo(f(2026, 12, 30))).toBe(true);
    expect(uvasActivo(f(2026, 12, 31))).toBe(true);
    expect(uvasActivo(f(2027, 1, 1))).toBe(true);
    expect(uvasActivo(f(2027, 1, 2))).toBe(false);
  });
  it('hay 12 uvas y cada noticia trae su verdad', () => {
    expect(UVAS).toHaveLength(12);
    NOTICIAS.forEach((n) => expect(n.verdad.length).toBeGreaterThan(20));
  });
});
