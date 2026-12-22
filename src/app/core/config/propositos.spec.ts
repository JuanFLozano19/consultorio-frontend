import { describe, expect, it } from 'vitest';
import { PROPOSITOS, anioPropositos, propositoLibre, propositosActivo } from './propositos';

const fecha = (a: number, m: number, d: number) => new Date(a, m - 1, d, 10);

describe('Mis 3 propósitos', () => {
  it('se muestra del 26 de diciembre al 15 de enero', () => {
    expect(propositosActivo(fecha(2026, 12, 25))).toBe(false);
    expect(propositosActivo(fecha(2026, 12, 26))).toBe(true);
    expect(propositosActivo(fecha(2026, 12, 31))).toBe(true);
    expect(propositosActivo(fecha(2027, 1, 1))).toBe(true);
    expect(propositosActivo(fecha(2027, 1, 15))).toBe(true);
    expect(propositosActivo(fecha(2027, 1, 16))).toBe(false);
    expect(propositosActivo(fecha(2027, 6, 1))).toBe(false);
  });

  it('en diciembre apunta al año siguiente', () => {
    expect(anioPropositos(fecha(2026, 12, 28))).toBe(2027);
    expect(anioPropositos(fecha(2027, 1, 3))).toBe(2027);
  });

  it('limpia el propósito escrito a mano', () => {
    expect(propositoLibre('  Aprender a <b>nadar</b> 🏊 ')).toBe('Aprender a bnadarb');
    expect(propositoLibre('x'.repeat(60))).toHaveLength(40);
    expect(propositoLibre(null)).toBe('');
  });

  it('tiene opciones con id único', () => {
    expect(new Set(PROPOSITOS.map((p) => p.id)).size).toBe(PROPOSITOS.length);
  });
});
