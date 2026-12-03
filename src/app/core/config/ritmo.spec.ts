import { describe, expect, it } from 'vitest';
import { PLAN_RITMO, TOTAL_PASOS, clavePaso, ritmoActivo, semanaRitmo } from './ritmo';

const fecha = (a: number, m: number, d: number) => new Date(a, m - 1, d, 10);

describe('Vuelve a tu ritmo', () => {
  it('tiene 4 semanas con 4 pasos cada una', () => {
    expect(PLAN_RITMO.map((s) => s.numero)).toEqual([1, 2, 3, 4]);
    expect(TOTAL_PASOS).toBe(16);
    expect(PLAN_RITMO.every((s) => s.pasos.length === 4 && s.titulo && s.enfoque)).toBe(true);
  });

  it('se muestra del 7 de enero al 7 de febrero, justo después de la Navidad', () => {
    expect(ritmoActivo(fecha(2027, 1, 6))).toBe(false);
    expect(ritmoActivo(fecha(2027, 1, 7))).toBe(true);
    expect(ritmoActivo(fecha(2027, 2, 7))).toBe(true);
    expect(ritmoActivo(fecha(2027, 2, 8))).toBe(false);
    expect(ritmoActivo(fecha(2026, 12, 20))).toBe(false);
  });

  it('calcula la semana del plan', () => {
    expect(semanaRitmo(fecha(2027, 1, 7))).toBe(1);
    expect(semanaRitmo(fecha(2027, 1, 13))).toBe(1);
    expect(semanaRitmo(fecha(2027, 1, 14))).toBe(2);
    expect(semanaRitmo(fecha(2027, 1, 21))).toBe(3);
    expect(semanaRitmo(fecha(2027, 1, 28))).toBe(4);
    expect(semanaRitmo(fecha(2027, 2, 7))).toBe(4);
    expect(semanaRitmo(fecha(2027, 3, 1))).toBe(0);
  });

  it('arma claves únicas para cada paso', () => {
    const claves = PLAN_RITMO.flatMap((s) => s.pasos.map((_, i) => clavePaso(s.numero, i)));
    expect(new Set(claves).size).toBe(16);
    expect(clavePaso(2, 3)).toBe('s2-p3');
  });
});
