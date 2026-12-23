/** Días especiales de fin de año: Día de los Inocentes y las 12 uvas. */

const md = (d: Date) => (d.getMonth() + 1) * 100 + d.getDate();

/** 28 de diciembre. */
export function esDiaInocentes(hoy: Date): boolean {
  return md(hoy) === 1228;
}

/** Del 30 de diciembre al 1 de enero. */
export function uvasActivo(hoy: Date): boolean {
  const x = md(hoy);
  return x >= 1230 || x === 101;
}

export interface Noticia {
  titular: string;
  verdad: string;
  fuente?: string;
}

/** «Noticias» de inocentada: cada una se revela con lo que sí es verdad. */
export const NOTICIAS: readonly Noticia[] = [
  {
    titular: 'Confirmado: el buñuelo cuenta como verdura 🥦',
    verdad: 'Frutas y verduras todos los días: la OMS recomienda al menos 400 g al día.',
    fuente: 'OMS',
  },
  {
    titular: 'Estudio revela: la natilla no engorda si la comes de pie',
    verdad: 'Lo que sí ayuda es moverte: entre 150 y 300 minutos de actividad a la semana.',
    fuente: 'OMS',
  },
  {
    titular: 'Las 12 uvas del 31 reemplazan el chequeo médico 🍇',
    verdad: 'Tu chequeo te ayuda a saber cómo estás, aunque te sientas bien.',
  },
];

/** Un propósito por cada uva. */
export const UVAS: readonly string[] = [
  'Caminar más',
  'Tomar agua',
  'Dormir bien',
  'Más frutas y verduras',
  'Menos sal',
  'Menos azúcar',
  'Mi chequeo médico',
  'Moverme cada día',
  'Menos celular de noche',
  'Reírme más',
  'Tiempo con los míos',
  '¡Cuidarme todo el año!',
];
