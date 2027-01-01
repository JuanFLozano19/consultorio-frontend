import { NOVENA, avisoTemporada, esDiaDeVelitas, temporadaActiva } from './temporada';

const dia = (a: number, m: number, d: number) => new Date(a, m - 1, d);

describe('avisoTemporada', () => {
  it('no se muestra fuera de la temporada', () => {
    expect(avisoTemporada(dia(2026, 11, 30))).toBeNull();
    expect(avisoTemporada(dia(2027, 2, 8))).toBeNull();
  });

  it('del 7 de enero al 7 de febrero invita al plan «Vuelve a tu ritmo»', () => {
    expect(avisoTemporada(dia(2027, 1, 6))?.etiqueta).toContain('Reyes');
    const a = avisoTemporada(dia(2027, 1, 7));
    expect(a?.etiqueta).toBe('Vuelve a tu ritmo · Semana 1');
    expect(a?.accion?.destino).toBe('ritmo');
    expect(avisoTemporada(dia(2027, 1, 21))?.etiqueta).toBe('Vuelve a tu ritmo · Semana 3');
  });

  it('antes de la novena no hay aviso (salvo el Día de Velitas)', () => {
    expect(avisoTemporada(dia(2026, 12, 2))?.etiqueta).toBe('Faltan 23 días para Navidad');
    expect(avisoTemporada(dia(2026, 12, 15))?.etiqueta).toBe('Faltan 10 días para Navidad');
    expect(avisoTemporada(dia(2026, 12, 15))?.accion?.destino).toBe('adviento');
    expect(avisoTemporada(dia(2026, 12, 16))?.etiqueta).toContain('Día 1');
  });

  it('durante la novena muestra el consejo del día', () => {
    const a = avisoTemporada(dia(2026, 12, 18));
    expect(a?.etiqueta).toContain('Día 3');
    expect(a?.texto).toBe(NOVENA[2]);
    expect(avisoTemporada(dia(2026, 12, 24))?.texto).toBe(NOVENA[8]);
  });

  it('cambia en Navidad, fin de año y año nuevo', () => {
    expect(avisoTemporada(dia(2026, 12, 25))?.etiqueta).toBe('¡Feliz Navidad!');
    expect(avisoTemporada(dia(2026, 12, 31))?.texto).toContain('pólvora');
    expect(avisoTemporada(dia(2026, 12, 27))?.accion?.destino).toBe('propositos');
    expect(avisoTemporada(dia(2026, 12, 28))?.accion?.destino).toBe('inocentes');
    expect(avisoTemporada(dia(2026, 12, 30))?.accion?.destino).toBe('uvas');
    const enero = avisoTemporada(dia(2027, 1, 1));
    expect(enero?.etiqueta).toBe('¡Feliz 2027!');
    expect(enero?.accion?.destino).toBe('whatsapp');
    expect(avisoTemporada(dia(2027, 1, 2))?.accion?.destino).toBe('recuperate');
    expect(avisoTemporada(dia(2027, 1, 3))?.accion?.destino).toBe('chequeo-inicio');
    expect(avisoTemporada(dia(2027, 1, 4))?.accion?.destino).toBe('carta-futuro');
    expect(avisoTemporada(dia(2027, 1, 5))?.accion?.destino).toBe('galeria-anio');
    expect(avisoTemporada(dia(2027, 1, 6))?.etiqueta).toContain('Reyes');
  });

  it('cada mensaje tiene su propia clave para recordar si se cerró', () => {
    expect(avisoTemporada(dia(2026, 12, 16))?.clave).not.toBe(
      avisoTemporada(dia(2026, 12, 17))?.clave,
    );
  });
});

describe('temporadaActiva', () => {
  it('solo entre el 1 de diciembre y el 6 de enero', () => {
    expect(temporadaActiva(dia(2026, 11, 30))).toBe(false);
    expect(temporadaActiva(dia(2026, 12, 1))).toBe(true);
    expect(temporadaActiva(dia(2027, 1, 6))).toBe(true);
    expect(temporadaActiva(dia(2027, 1, 7))).toBe(false);
  });
});

describe('Día de Velitas', () => {
  it('el 7 de diciembre muestra el aviso de velitas', () => {
    expect(esDiaDeVelitas(dia(2026, 12, 7))).toBe(true);
    expect(esDiaDeVelitas(dia(2026, 12, 8))).toBe(false);
    const a = avisoTemporada(dia(2026, 12, 7));
    expect(a?.etiqueta).toBe('Noche de velitas');
    expect(a?.icono).toBe('vela');
  });
});

describe('fechas especiales con hora', () => {
  const h = (hh: number, mm = 0) => hh * 60 + mm;

  it('la cuenta regresiva se escribe bonito', async () => {
    const { faltaParaMedianoche } = await import('./temporada');
    expect(faltaParaMedianoche(h(20, 40))).toBe('3 h 20 min');
    expect(faltaParaMedianoche(h(23, 15))).toBe('45 min');
    expect(faltaParaMedianoche(h(22))).toBe('2 h');
    expect(faltaParaMedianoche(h(23, 59) + 0.5)).toBe('menos de 1 min');
  });

  it('el 24 es novena de día y Nochebuena desde las 6 p. m.', async () => {
    const { escenaTemporada } = await import('./temporada');
    expect(escenaTemporada(dia(2026, 12, 24), h(10))?.tipo).toBe('novena');
    const e = escenaTemporada(dia(2026, 12, 24), h(21, 30));
    expect(e?.tipo).toBe('nochebuena');
    expect(avisoTemporada(dia(2026, 12, 24), h(21, 30))?.texto).toContain('2 h 30 min');
  });

  it('a la medianoche del 24 llega la Navidad', async () => {
    const { escenaTemporada } = await import('./temporada');
    expect(escenaTemporada(dia(2026, 12, 25), 0)?.tipo).toBe('navidad');
  });

  it('el 31 es noche vieja con cuenta regresiva al año siguiente', async () => {
    const { escenaTemporada } = await import('./temporada');
    const e = escenaTemporada(dia(2026, 12, 31), h(23, 50));
    expect(e).toEqual({ tipo: 'nochevieja', faltan: '10 min', anio: 2027 });
    expect(avisoTemporada(dia(2026, 12, 31), h(23, 50))?.texto).toContain('para 2027');
  });

  it('del 1 al 5 de enero es año nuevo, el 6 Reyes y el 7 ya no hay escena', async () => {
    const { escenaTemporada } = await import('./temporada');
    expect(escenaTemporada(dia(2027, 1, 1), 1)).toEqual({ tipo: 'anonuevo', anio: 2027 });
    expect(escenaTemporada(dia(2027, 1, 5), 1)).toEqual({ tipo: 'anonuevo', anio: 2027 });
    expect(escenaTemporada(dia(2027, 1, 6), 1)).toEqual({ tipo: 'reyes' });
    expect(escenaTemporada(dia(2027, 1, 7), 1)).toBeNull();
  });

  it('la novena enciende una estrella por día', async () => {
    const { escenaTemporada } = await import('./temporada');
    expect(escenaTemporada(dia(2026, 12, 16))).toMatchObject({ tipo: 'novena', dia: 1 });
    expect(escenaTemporada(dia(2026, 12, 20))).toMatchObject({ tipo: 'novena', dia: 5 });
  });

  it('cuenta regresiva: a Navidad hasta el 25 y luego al año nuevo', async () => {
    const { cuentaRegresiva } = await import('./temporada');
    // 13 dic 2026, 5:47 p. m. en Bogotá (22:47 UTC)
    expect(cuentaRegresiva(Date.UTC(2026, 11, 13, 22, 47, 30))).toEqual({
      meta: 'navidad',
      anio: 2027,
      dias: 11,
      horas: 6,
      minutos: 12,
      segundos: 30,
    });
    // 24 dic, 11:59:59 p. m. en Bogotá: falta 1 segundo
    expect(cuentaRegresiva(Date.UTC(2026, 11, 25, 4, 59, 59))).toMatchObject({
      meta: 'navidad',
      dias: 0,
      segundos: 1,
    });
    // 25 dic a la medianoche: ya cuenta para el año nuevo (7 días)
    expect(cuentaRegresiva(Date.UTC(2026, 11, 25, 5))).toMatchObject({ meta: 'anonuevo', dias: 7 });
    // En enero y en noviembre no hay cuenta
    expect(cuentaRegresiva(Date.UTC(2027, 0, 1, 5, 0, 1))).toBeNull();
    expect(cuentaRegresiva(Date.UTC(2026, 10, 30, 12))).toBeNull();
  });
});
