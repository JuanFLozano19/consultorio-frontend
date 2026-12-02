import {
  ADVIENTO,
  consejoDelDia,
  diaAdviento,
  esFinDeAnio,
  mensajePostal,
  nombreDeCarta,
  saludoTemporada,
} from './adviento';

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

  it('da el consejo del día para la carta en toda la temporada', () => {
    expect(consejoDelDia(fecha(2026, 12, 5))).toEqual({
      etiqueta: 'Consejo del día 5',
      ...ADVIENTO[4],
    });
    expect(consejoDelDia(fecha(2026, 12, 24))?.titulo).toBe(ADVIENTO[23].titulo);
    expect(consejoDelDia(fecha(2026, 12, 31))?.etiqueta).toBe('Consejo de hoy');
    expect(consejoDelDia(fecha(2027, 1, 6))?.texto).toBeTruthy();
    expect(consejoDelDia(fecha(2027, 1, 7))).toBeNull();
    expect(consejoDelDia(fecha(2026, 11, 30))).toBeNull();
  });

  it('solo hay fuegos el 31 de diciembre y el 1 de enero', () => {
    expect(esFinDeAnio(fecha(2026, 12, 31))).toBe(true);
    expect(esFinDeAnio(fecha(2027, 1, 1))).toBe(true);
    expect(esFinDeAnio(fecha(2026, 12, 30))).toBe(false);
    expect(esFinDeAnio(fecha(2027, 1, 2))).toBe(false);
  });

  it('limpia el nombre que llega en el enlace de la carta', () => {
    expect(nombreDeCarta('  Ana   María ')).toBe('Ana María');
    expect(nombreDeCarta('<script>Jo')).toBe('scriptJo');
    expect(nombreDeCarta("José-Luis O'Neil 123")).toBe("José-Luis O'Neil");
    expect(nombreDeCarta(null)).toBe('');
    expect(nombreDeCarta('x'.repeat(50)).length).toBe(30);
  });
});
