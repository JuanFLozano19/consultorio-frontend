import { ADVIENTO, diaAdviento, mensajePostal, saludoTemporada } from './adviento';

const fecha = (a: number, m: number, d: number) => new Date(a, m - 1, d);

describe('adviento', () => {
  it('tiene un consejo para cada día del 1 al 24', () => {
    expect(ADVIENTO.length).toBe(24);
    ADVIENTO.forEach((c) => expect(c.titulo && c.texto).toBeTruthy());
  });

  it('abre hasta el día de hoy en diciembre y todo después de Nochebuena', () => {
    expect(diaAdviento(fecha(2026, 11, 30))).toBe(0);
    expect(diaAdviento(fecha(2026, 12, 1))).toBe(1);
    expect(diaAdviento(fecha(2026, 12, 15))).toBe(15);
    expect(diaAdviento(fecha(2026, 12, 28))).toBe(24);
    expect(diaAdviento(fecha(2027, 1, 3))).toBe(24);
    expect(diaAdviento(fecha(2027, 1, 7))).toBe(0);
  });

  it('cambia el saludo a Año Nuevo después del 25', () => {
    expect(saludoTemporada(fecha(2026, 12, 10)).enfasis).toBe('Navidad!');
    expect(saludoTemporada(fecha(2027, 1, 2)).enfasis).toBe('Año Nuevo!');
  });

  it('arma el mensaje de la postal', () => {
    const m = mensajePostal(' Mamá ', 'Juan', 'https://x.co');
    expect(m.startsWith('Mamá, te deseo')).toBe(true);
    expect(m).toContain('Con cariño, Juan.');
    expect(m).toContain('https://x.co');
  });
});
