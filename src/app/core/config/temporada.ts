/**
 * Temporada de Navidad y Año Nuevo: aviso de arriba y «escena» al pie del inicio.
 * Todo cambia solo según la fecha y la hora de Bogotá. Para otra temporada basta con
 * cambiar las fechas y los textos de este archivo.
 *
 * La decoración va del 1 de diciembre al 6 de enero.
 *
 * Fechas especiales:
 * - 7 dic: noche de velitas.
 * - 16–24 dic: novena (un consejo por día; estrellas que se van encendiendo).
 * - 24 dic desde las 6:00 p. m.: Nochebuena, con cuenta regresiva a la medianoche.
 * - 25 dic: Navidad.
 * - 31 dic: noche vieja, con las 12 uvas y cuenta regresiva al año nuevo.
 * - 1–5 ene: ¡feliz año nuevo! con confeti (y confeti en vez de nieve).
 * - 6 ene: Día de Reyes, despedida de la Navidad.
 */
import { Ahora, ahoraEnBogota } from './horario';
import { PLAN_RITMO, ritmoActivo, semanaRitmo } from './ritmo';
import { fechaEspecialDe, frase } from './fechas-especiales';

export interface AvisoTemporada {
  /** Clave para recordar si la persona lo cerró (cambia con cada mensaje). */
  clave: string;
  etiqueta: string;
  texto: string;
  accion?: {
    texto: string;
    destino:
      | 'instagram'
      | 'whatsapp'
      | 'adviento'
      | 'ritmo'
      | 'propositos'
      | 'inocentes'
      | 'uvas'
      | 'fecha-especial'
      | 'recuperate'
      | 'chequeo-inicio'
      | 'carta-futuro'
      | 'galeria-anio';
  };
  /** Ícono del aviso. */
  icono?: 'estrella' | 'vela' | 'regalo' | 'uvas' | 'confeti' | 'corona';
}

export type Escena =
  | { tipo: 'velitas' }
  | { tipo: 'novena'; dia: number; consejo: string }
  | { tipo: 'nochebuena'; faltan: string }
  | { tipo: 'navidad' }
  | { tipo: 'nochevieja'; faltan: string; anio: number }
  | { tipo: 'anonuevo'; anio: number }
  | { tipo: 'reyes' };

/** [año, mes (1-12), día] */
type Dia = [number, number, number];
const INICIO: Dia = [2026, 12, 1];
const FIN: Dia = [2027, 1, 6];
/** Hora (en minutos) desde la que el 24 se vuelve «Nochebuena». */
const NOCHEBUENA = 18 * 60;

/** Un consejo por día de la novena (16 al 24 de diciembre), igual que las historias de Instagram. */
export const NOVENA = [
  'Baila, que también cuenta.',
  'El agua también se invita.',
  'Natilla sí, con medida.',
  'Celebra sin pólvora.',
  'Si tomas, no manejes.',
  'Dormir también es fiesta.',
  'Frutas en la mesa.',
  'Tus medicamentos no se van de vacaciones.',
  'El mejor regalo: tiempo.',
];

const num = ([a, m, d]: Dia) => a * 10000 + m * 100 + d;
const partes = (hoy: Date): Dia => [hoy.getFullYear(), hoy.getMonth() + 1, hoy.getDate()];

/** true entre INICIO y FIN (decoración navideña de la página). */
export function temporadaActiva(hoy: Date): boolean {
  const n = num(partes(hoy));
  return n >= num(INICIO) && n <= num(FIN);
}

/** 7 de diciembre: noche de velitas. */
export function esDiaDeVelitas(hoy: Date): boolean {
  return hoy.getMonth() === 11 && hoy.getDate() === 7;
}

/** Tiempo que falta para la medianoche: «3 h 20 min», «45 min», «menos de 1 min». */
export function faltaParaMedianoche(minutos: number): string {
  const r = Math.max(0, 1440 - minutos);
  if (r < 1) return 'menos de 1 min';
  const h = Math.floor(r / 60);
  const m = r % 60;
  if (!h) return `${m} min`;
  return m ? `${h} h ${m} min` : `${h} h`;
}

/** Qué se muestra al pie del inicio según la fecha y la hora (null = nada especial). */
export function escenaTemporada(hoy: Date, minutos = 0): Escena | null {
  if (!temporadaActiva(hoy)) return null;
  const [a, m, d] = partes(hoy);
  if (esDiaDeVelitas(hoy)) return { tipo: 'velitas' };
  if (m === 12 && d === 24 && minutos >= NOCHEBUENA) {
    return { tipo: 'nochebuena', faltan: faltaParaMedianoche(minutos) };
  }
  if (m === 12 && d >= 16 && d <= 24)
    return { tipo: 'novena', dia: d - 15, consejo: NOVENA[d - 16] };
  if (m === 12 && d === 25) return { tipo: 'navidad' };
  if (m === 12 && d === 31) {
    return { tipo: 'nochevieja', faltan: faltaParaMedianoche(minutos), anio: a + 1 };
  }
  if (m === 1 && d <= 5) return { tipo: 'anonuevo', anio: a };
  if (m === 1 && d === 6) return { tipo: 'reyes' };
  return null;
}

/** Un aviso distinto cada día del 1 al 5 de enero, que lleva a las secciones del año nuevo. */
const AVISOS_ENERO: ((a: number) => AvisoTemporada)[] = [
  (a) => ({
    clave: `ano-nuevo-${a}`,
    etiqueta: `¡Feliz ${a}!`,
    texto: 'Propósito número 1: tu chequeo preventivo.',
    accion: { texto: 'Agenda por WhatsApp', destino: 'whatsapp' },
    icono: 'confeti',
  }),
  (a) => ({
    clave: `ano-nuevo-${a}-2`,
    etiqueta: `¡Feliz ${a}!`,
    texto: '¿Quedaste cansado de las fiestas? Así recuperas el ritmo, paso a paso.',
    accion: { texto: 'Recupérate', destino: 'recuperate' },
    icono: 'confeti',
  }),
  (a) => ({
    clave: `ano-nuevo-${a}-3`,
    etiqueta: `¡Feliz ${a}!`,
    texto: '¿Cuándo fue tu último chequeo? Descubre qué te conviene revisar este año.',
    accion: { texto: 'Hacer el test', destino: 'chequeo-inicio' },
    icono: 'confeti',
  }),
  (a) => ({
    clave: `ano-nuevo-${a}-4`,
    etiqueta: `¡Feliz ${a}!`,
    texto: 'Escríbele una carta a tu yo de diciembre: se abrirá sola a fin de año.',
    accion: { texto: 'Escribir mi carta', destino: 'carta-futuro' },
    icono: 'confeti',
  }),
  (a) => ({
    clave: `ano-nuevo-${a}-5`,
    etiqueta: `¡Feliz ${a}!`,
    texto: 'Mira las postales de año nuevo del consultorio y compártelas.',
    accion: { texto: 'Ver las postales', destino: 'galeria-anio' },
    icono: 'confeti',
  }),
];

export function avisoTemporada(hoy: Date, minutos = 0): AvisoTemporada | null {
  // Fechas especiales del año (Día de la Madre, Día del Médico…), salvo las noches de Navidad.
  const fe = fechaEspecialDe(hoy);
  if (fe && !escenaTemporada(hoy, minutos)) {
    return {
      clave: `fecha-${fe.id}-${hoy.getFullYear()}`,
      etiqueta: `${fe.emoji} ${fe.titulo}`,
      texto: fe.tarjeta ? 'Hazle una tarjeta a quien quieras y compártela 💛' : frase(fe),
      accion: { texto: fe.tarjeta ? 'Regala una tarjeta' : 'Ver más', destino: 'fecha-especial' },
      icono: 'estrella',
    };
  }
  // Enero (después de Reyes): el plan para volver al ritmo.
  if (ritmoActivo(hoy)) {
    const n = semanaRitmo(hoy);
    return {
      clave: `ritmo-${hoy.getFullYear()}-s${n}`,
      etiqueta: `Vuelve a tu ritmo · Semana ${n}`,
      texto: `${PLAN_RITMO[n - 1].titulo}: el plan de 4 semanas para empezar el año.`,
      accion: { texto: 'Ver el plan', destino: 'ritmo' },
      icono: 'estrella',
    };
  }
  if (!temporadaActiva(hoy)) return null;
  const [a, m, d] = partes(hoy);
  const insta = { texto: 'Síguela en Instagram', destino: 'instagram' as const };
  const escena = escenaTemporada(hoy, minutos);

  switch (escena?.tipo) {
    case 'velitas':
      return {
        clave: `velitas-${a}`,
        etiqueta: 'Noche de velitas',
        texto: 'Prende tus velas lejos de cortinas y de los niños, y celebra sin pólvora.',
        icono: 'vela',
      };
    case 'nochebuena':
      return {
        clave: `nochebuena-${a}`,
        etiqueta: '¡Feliz Nochebuena!',
        texto: `Faltan ${escena.faltan} para la Navidad. Que esta noche tengas tiempo para los tuyos.`,
        icono: 'estrella',
      };
    case 'novena':
      return {
        clave: `novena-${a}-${d}`,
        etiqueta: `Novena de la salud · Día ${escena.dia}`,
        texto: escena.consejo,
        accion: insta,
      };
    case 'navidad':
      return {
        clave: `navidad-${a}`,
        etiqueta: '¡Feliz Navidad!',
        texto: 'Que estas fiestas tengas tiempo para lo que más importa: tu familia y tu salud.',
        icono: 'regalo',
      };
    case 'nochevieja':
      return {
        clave: `nochevieja-${a}`,
        etiqueta: 'Noche vieja',
        texto: `Faltan ${escena.faltan} para ${escena.anio}. Celebra sin pólvora y, si tomas, no manejes.`,
        icono: 'uvas',
      };
    case 'anonuevo':
      return AVISOS_ENERO[d - 1](a);
    case 'reyes':
      return {
        clave: `reyes-${a}`,
        etiqueta: '👑 Día de Reyes',
        texto:
          'Hoy se despide la Navidad. ¡Gracias por celebrarla con nosotros y nos vemos en diciembre!',
        accion: { texto: 'Ver las fotos de año nuevo', destino: 'galeria-anio' },
        icono: 'corona',
      };
  }
  if (m === 12 && d === 28) {
    return {
      clave: `inocentes-${a}`,
      etiqueta: 'Día de los Inocentes 🤡',
      texto: 'El doctor tiene noticias de última hora… ¿te las crees?',
      accion: { texto: 'Leer las noticias', destino: 'inocentes' },
      icono: 'estrella',
    };
  }
  if (m === 12 && d === 30) {
    return {
      clave: `uvas-${a}`,
      etiqueta: 'Fin de año',
      texto: 'Prueba las 12 uvas de la salud: un propósito por cada uva.',
      accion: { texto: 'Comer las uvas', destino: 'uvas' },
      icono: 'uvas',
    };
  }
  if (m === 12 && d >= 26) {
    return {
      clave: `fin-de-ano-${a}`,
      etiqueta: 'Fin de año',
      texto: 'Haz tu tarjeta con tus 3 propósitos de salud y compártela. Este 31, sin pólvora.',
      accion: { texto: 'Hacer mi tarjeta', destino: 'propositos' },
    };
  }
  // 1 al 15 de diciembre: cuenta regresiva a Navidad y el regalo del día del calendario.
  if (m === 12 && d <= 15) {
    const faltan = 25 - d;
    return {
      clave: `cuenta-regresiva-${a}-${d}`,
      etiqueta: `Faltan ${faltan} días para Navidad`,
      texto: 'Abre el regalo de hoy en el calendario de adviento de la salud.',
      accion: { texto: 'Abrir el regalo', destino: 'adviento' },
      icono: 'regalo',
    };
  }
  return null;
}

/**
 * Diferencia (ms) entre la hora simulada y la real. Para revisar cómo se verá la página
 * otro día se puede abrir con `?fecha=2026-12-07` o con hora: `?fecha=2026-12-31T23:58`
 * (solo cambia la decoración y el aviso; el reloj sigue corriendo desde ahí).
 */
function desfaseSimulado(): number {
  try {
    const f = new URLSearchParams(location.search).get('fecha');
    const r = f?.match(/^(\d{4})-(\d{2})-(\d{2})(?:T(\d{2}):(\d{2}))?$/);
    if (r) {
      const [, a, m, d, h = '12', mi = '00'] = r;
      // Bogotá es UTC−5 todo el año.
      return Date.UTC(+a, +m - 1, +d, +h + 5, +mi) - Date.now();
    }
  } catch {
    /* sin ventana (pruebas): hora real */
  }
  return 0;
}

const DESFASE = desfaseSimulado();

/** Instante actual en milisegundos (respeta `?fecha=` para revisar). */
export function ahoraMs(): number {
  return Date.now() + DESFASE;
}

export interface CuentaRegresiva {
  meta: 'navidad' | 'anonuevo';
  /** Año que empieza (solo para año nuevo). */
  anio: number;
  dias: number;
  horas: number;
  minutos: number;
  segundos: number;
}

/**
 * Cuenta regresiva de diciembre (hora de Bogotá, UTC−5): hasta la Navidad (25 a las 00:00)
 * y desde ese momento hasta el año nuevo. Fuera de diciembre no hay cuenta (null).
 */
export function cuentaRegresiva(ms: number): CuentaRegresiva | null {
  const bog = new Date(ms - 5 * 3_600_000);
  if (bog.getUTCMonth() !== 11) return null;
  const a = bog.getUTCFullYear();
  const navidad = Date.UTC(a, 11, 25, 5);
  const anonuevo = Date.UTC(a + 1, 0, 1, 5);
  const meta = ms < navidad ? 'navidad' : 'anonuevo';
  const r = Math.max(0, Math.floor(((meta === 'navidad' ? navidad : anonuevo) - ms) / 1000));
  return {
    meta,
    anio: a + 1,
    dias: Math.floor(r / 86400),
    horas: Math.floor((r % 86400) / 3600),
    minutos: Math.floor((r % 3600) / 60),
    segundos: r % 60,
  };
}

/** Fecha y hora actuales de Bogotá para la temporada (respeta `?fecha=` para revisar). */
export function ahoraTemporada(): Ahora {
  return ahoraEnBogota(new Date(Date.now() + DESFASE));
}

/** Solo la fecha de hoy (Bogotá) para la temporada. */
export function hoyTemporada(): Date {
  return ahoraTemporada().hoy;
}
