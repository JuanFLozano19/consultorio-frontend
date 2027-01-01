import {
  cartaEscribirActiva,
  cartaLista,
  chequeoInicioActivo,
  fechaDeApertura,
  galeriaAnioActiva,
  pendientesChequeo,
  recuperateActivo,
  resumenChequeo,
} from './anio-nuevo';

const dia = (a: number, m: number, d: number) => new Date(a, m - 1, d);

describe('secciones de año nuevo', () => {
  it('cada sección tiene su ventana de fechas', () => {
    expect(recuperateActivo(dia(2027, 1, 2))).toBe(true);
    expect(recuperateActivo(dia(2027, 1, 21))).toBe(false);
    expect(chequeoInicioActivo(dia(2027, 1, 31))).toBe(true);
    expect(chequeoInicioActivo(dia(2027, 2, 1))).toBe(false);
    expect(galeriaAnioActiva(dia(2027, 1, 15))).toBe(true);
    expect(galeriaAnioActiva(dia(2027, 1, 16))).toBe(false);
    expect(galeriaAnioActiva(dia(2026, 12, 31))).toBe(false);
  });

  it('la carta se escribe del 26 de diciembre al 31 de enero y se abre en diciembre', () => {
    expect(cartaEscribirActiva(dia(2026, 12, 26))).toBe(true);
    expect(cartaEscribirActiva(dia(2027, 1, 31))).toBe(true);
    expect(cartaEscribirActiva(dia(2027, 2, 1))).toBe(false);
    expect(fechaDeApertura(dia(2026, 12, 28))).toBe('2027-12-01');
    expect(fechaDeApertura(dia(2027, 1, 5))).toBe('2027-12-01');
    expect(cartaLista('2027-12-01', dia(2027, 11, 30))).toBe(false);
    expect(cartaLista('2027-12-01', dia(2027, 12, 1))).toBe(true);
    expect(cartaLista('mal', dia(2030, 1, 1))).toBe(false);
  });

  it('el chequeo sugiere revisar lo que tiene más de un año o no se recuerda', () => {
    const p = pendientesChequeo({ control: 'reciente', presion: 'viejo', examenes: 'nose' }, 6);
    expect(p.length).toBe(2);
    expect(p[0]).toContain('presión');
    expect(pendientesChequeo({}, 2).at(-1)).toContain('150 minutos');
    expect(pendientesChequeo({ vacunas: 'reciente' }, null)).toEqual([]);
    expect(resumenChequeo({ presion: 'nose' }, 1)).toEqual([
      'Toma de presión arterial',
      'Un plan de actividad física',
    ]);
  });
});
