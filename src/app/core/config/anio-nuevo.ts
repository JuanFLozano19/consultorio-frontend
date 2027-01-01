/**
 * Secciones de comienzo de año (se muestran solas según la fecha de Bogotá):
 * - 1–20 ene: «Recupérate de las fiestas».
 * - 1–31 ene: «Tu chequeo de inicio de año» (cuándo fue tu último control).
 * - 26 dic – 31 ene: «Carta para mi yo de diciembre» (se abre el 1 de diciembre).
 * - 1–15 ene: galería «Feliz año nuevo».
 * Contenido orientativo basado en recomendaciones de la OMS; no reemplaza la consulta.
 */
const md = (d: Date) => (d.getMonth() + 1) * 100 + d.getDate();

export function recuperateActivo(hoy: Date): boolean {
  return md(hoy) >= 101 && md(hoy) <= 120;
}

export function chequeoInicioActivo(hoy: Date): boolean {
  return hoy.getMonth() === 0;
}

export function galeriaAnioActiva(hoy: Date): boolean {
  return md(hoy) >= 101 && md(hoy) <= 115;
}

/** Se puede escribir la carta del 26 de diciembre al 31 de enero. */
export function cartaEscribirActiva(hoy: Date): boolean {
  const x = md(hoy);
  return x >= 1226 || x <= 131;
}

/** Año en que se abre la carta escrita hoy (diciembre de ese mismo año «nuevo»). */
export function anioDeApertura(hoy: Date): number {
  return hoy.getMonth() === 11 ? hoy.getFullYear() + 1 : hoy.getFullYear();
}

/** Fecha (AAAA-MM-DD) en que se abre una carta escrita hoy. */
export function fechaDeApertura(hoy: Date): string {
  return `${anioDeApertura(hoy)}-12-01`;
}

/** true si ya llegó el día de abrir la carta. */
export function cartaLista(abre: string, hoy: Date): boolean {
  const r = abre.match(/^(\d{4})-(\d{2})-(\d{2})$/);
  if (!r) return false;
  const n = hoy.getFullYear() * 10000 + (hoy.getMonth() + 1) * 100 + hoy.getDate();
  return n >= +r[1] * 10000 + +r[2] * 100 + +r[3];
}

export const CLAVE_CARTA = 'carta-futuro-v1';

export interface CartaGuardada {
  texto: string;
  creada: string;
  abre: string;
}

/** Lee la carta guardada en este navegador (null si no hay o no se puede leer). */
export function leerCarta(): CartaGuardada | null {
  try {
    const c = JSON.parse(localStorage.getItem(CLAVE_CARTA) ?? 'null') as CartaGuardada | null;
    return c && typeof c.texto === 'string' && typeof c.abre === 'string' ? c : null;
  } catch {
    return null;
  }
}

export interface ConsejoRecuperar {
  icono: 'agua' | 'sueno' | 'plato' | 'copa' | 'caminar';
  titulo: string;
  texto: string;
}

export const RECUPERAR: readonly ConsejoRecuperar[] = [
  {
    icono: 'agua',
    titulo: 'Vuelve al agua',
    texto: 'Un vaso con cada comida y cambia una gaseosa al día por agua.',
  },
  {
    icono: 'sueno',
    titulo: 'Recupera el sueño',
    texto:
      'Acuéstate y levántate a la misma hora. La mayoría de los adultos necesita 7 horas o más.',
  },
  {
    icono: 'plato',
    titulo: 'Comida casera y liviana',
    texto: 'La mitad del plato con verduras y frutas; menos fritos, sal y azúcar.',
  },
  {
    icono: 'copa',
    titulo: 'Un descanso del trago',
    texto: 'Según la OMS, no hay una cantidad de alcohol segura para la salud: entre menos, mejor.',
  },
  {
    icono: 'caminar',
    titulo: 'Muévete un poco cada día',
    texto: 'Camina 10 minutos después de comer y ve sumando hasta 150 minutos a la semana.',
  },
];

export type Cuando = 'reciente' | 'viejo' | 'nose';

export interface PreguntaChequeo {
  id: string;
  texto: string;
  /** Qué conviene revisar si hace más de un año o no se recuerda. */
  revisar: string;
  /** Cómo se dice en el mensaje de WhatsApp. */
  corto: string;
}

export const PREGUNTAS_CHEQUEO: readonly PreguntaChequeo[] = [
  {
    id: 'control',
    texto: 'Tu último control médico general',
    revisar: 'Un control general para saber cómo empiezas el año.',
    corto: 'Control médico general',
  },
  {
    id: 'presion',
    texto: 'La última vez que te tomaron la presión arterial',
    revisar: 'Tomarte la presión: la presión alta muchas veces no da síntomas.',
    corto: 'Toma de presión arterial',
  },
  {
    id: 'examenes',
    texto: 'Tus últimos exámenes de sangre (azúcar, colesterol)',
    revisar: 'Preguntar si te conviene actualizar tus exámenes de sangre.',
    corto: 'Revisar si debo actualizar mis exámenes de sangre',
  },
  {
    id: 'vacunas',
    texto: 'La última revisión de tu carné de vacunas',
    revisar: 'Llevar tu carné de vacunas para revisar si te falta alguna.',
    corto: 'Revisión de mi carné de vacunas',
  },
];

export const OPCIONES_CUANDO: readonly { valor: Cuando; texto: string }[] = [
  { valor: 'reciente', texto: 'Hace menos de 1 año' },
  { valor: 'viejo', texto: 'Hace más de 1 año' },
  { valor: 'nose', texto: 'No recuerdo' },
];

/** Lo que conviene revisar en el chequeo según las respuestas. */
export function pendientesChequeo(
  resp: Readonly<Record<string, Cuando | undefined>>,
  diasActivo: number | null,
): string[] {
  const p = PREGUNTAS_CHEQUEO.filter((q) => resp[q.id] === 'viejo' || resp[q.id] === 'nose').map(
    (q) => q.revisar,
  );
  if (diasActivo !== null && diasActivo < 5)
    p.push('Un plan de actividad física a tu medida para llegar a los 150 minutos semanales.');
  return p;
}

/** Lo mismo que pendientesChequeo, dicho en primera persona para el mensaje de WhatsApp. */
export function resumenChequeo(
  resp: Readonly<Record<string, Cuando | undefined>>,
  diasActivo: number | null,
): string[] {
  const p = PREGUNTAS_CHEQUEO.filter((q) => resp[q.id] === 'viejo' || resp[q.id] === 'nose').map(
    (q) => q.corto,
  );
  if (diasActivo !== null && diasActivo < 5) p.push('Un plan de actividad física');
  return p;
}
