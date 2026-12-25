import { describe, expect, it } from 'vitest';
import {
  ALARMA,
  FECHAS,
  diaDe,
  fechaEspecialDe,
  frase,
  proximasFechas,
  textoDia,
  textoFaltan,
} from './fechas-especiales';

const f = (a: number, m: number, d: number) => new Date(a, m - 1, d, 10);
const id = (d: Date) => fechaEspecialDe(d)?.id ?? null;

describe('Fechas especiales', () => {
  it('calcula las fechas que cambian cada año (Colombia)', () => {
    expect(id(f(2027, 4, 24))).toBe('nino'); // último sábado de abril
    expect(id(f(2027, 5, 9))).toBe('madre'); // segundo domingo de mayo
    expect(id(f(2027, 6, 20))).toBe('padre'); // tercer domingo de junio
    expect(id(f(2027, 8, 29))).toBe('adulto-mayor'); // último domingo de agosto
    expect(id(f(2027, 9, 18))).toBe('amor-amistad'); // tercer sábado de septiembre
    expect(id(f(2026, 5, 10))).toBe('madre');
    expect(id(f(2026, 9, 19))).toBe('amor-amistad');
  });

  it('las fechas fijas caen en su día y no en el de al lado', () => {
    expect(id(f(2027, 3, 8))).toBe('mujer');
    expect(id(f(2027, 12, 3))).toBe('medico');
    expect(id(f(2027, 5, 12))).toBe('enfermeria');
    expect(id(f(2027, 9, 29))).toBe('corazon');
    expect(id(f(2027, 3, 9))).toBeNull();
    expect(id(f(2026, 12, 24))).toBeNull();
  });

  it('si dos fechas caen el mismo día, gana la celebración', () => {
    // 2030: el Día de la Madre cae el 12 de mayo, igual que el de la Enfermería.
    expect(id(f(2030, 5, 12))).toBe('madre');
    // Las fijas no se repiten entre sí.
    const fijas = FECHAS.filter((x) => 'dia' in x.regla).map((x) =>
      diaDe(x.regla, 2027).toDateString(),
    );
    expect(new Set(fijas).size).toBe(fijas.length);
  });

  it('cada fecha está completa y los temas del corazón llevan la señal de alarma', () => {
    const ids = new Set(FECHAS.map((x) => x.id));
    expect(ids.size).toBe(FECHAS.length);
    for (const x of FECHAS) {
      expect(x.titulo.length).toBeGreaterThan(5);
      expect(x.mensaje.length).toBeGreaterThan(20);
      expect(x.decor.length).toBeGreaterThan(1);
      if (x.fuente) expect(x.dato).toBeTruthy();
    }
    expect(FECHAS.find((x) => x.id === 'corazon')?.alarma).toBe(true);
    expect(FECHAS.find((x) => x.id === 'hipertension')?.alarma).toBe(true);
    expect(ALARMA).toContain('urgencias');
  });

  it('lista las próximas fechas en orden y pasa al año siguiente', () => {
    const p = proximasFechas(f(2026, 12, 24), 3);
    expect(p.map((x) => x.fecha.id)).toEqual(['cancer', 'mujer', 'tuberculosis']);
    expect(p[0].faltan).toBe(42);
    expect(p[0].dia.getFullYear()).toBe(2027);
    expect(proximasFechas(f(2027, 3, 8), 1)[0].faltan).toBe(0);
  });

  it('textos de apoyo', () => {
    expect(textoDia(f(2027, 3, 8))).toBe('8 de marzo');
    expect(textoFaltan(0)).toBe('¡Hoy!');
    expect(textoFaltan(1)).toBe('Mañana');
    expect(textoFaltan(9)).toBe('En 9 días');
    expect(frase(FECHAS[0])).toBe(
      'Hoy celebramos a todas las mujeres: las que cuidan, las que sueñan, las que luchan y las que inspiran.',
    );
  });
});
