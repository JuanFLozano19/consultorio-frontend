/**
 * Fechas especiales del año: celebraciones (Día de la Madre, Amor y Amistad…), días del
 * mundo de la medicina (Día del Médico, de la Enfermería…) y días mundiales de la salud.
 *
 * Cada fecha se activa sola ese día (hora de Bogotá): aviso arriba, sección con su
 * decoración y, según el caso, una tarjeta para regalar o un dato de salud para compartir.
 * Para agregar una fecha basta con sumarla a FECHAS.
 */

export type TipoFecha = 'celebracion' | 'medicina' | 'salud';

/** Día fijo, o «n-ésimo día de la semana del mes» (n = -1: el último). diaSemana: 0 = domingo. */
export type Regla = { mes: number; dia: number } | { mes: number; diaSemana: number; n: number };

export interface FechaEspecial {
  id: string;
  nombre: string;
  tipo: TipoFecha;
  regla: Regla;
  emoji: string;
  titulo: string;
  mensaje: string;
  /** Dato corto de salud (con su fuente si la tiene). */
  dato?: string;
  fuente?: 'OMS' | 'Minsalud';
  /** Muestra la señal de alarma (temas del corazón y la presión). */
  alarma?: boolean;
  /** Texto de la tarjeta para regalar (si la fecha la tiene). */
  tarjeta?: string;
  /** Dos colores del tema (degradado). */
  colores: [string, string];
  /** Íconos que flotan en la decoración. */
  decor: string[];
}

export const ALARMA =
  'Dolor de pecho, falta de aire, debilidad súbita o confusión: ve a urgencias.';

export const FECHAS: readonly FechaEspecial[] = [
  // ---------- Celebraciones ----------
  {
    id: 'mujer',
    nombre: 'Día de la Mujer',
    tipo: 'celebracion',
    regla: { mes: 3, dia: 8 },
    emoji: '💜',
    titulo: '¡Feliz Día de la Mujer!',
    mensaje:
      'Hoy celebramos a todas las mujeres: las que cuidan, las que sueñan, las que luchan y las que inspiran. Que nunca les falten el respeto, la alegría y la salud.',
    tarjeta: 'Gracias por ser como eres. Hoy y siempre, ¡feliz día!',
    colores: ['#7b4fa8', '#e2774a'],
    decor: ['💜', '🌷', '✨', '🌸'],
  },
  {
    id: 'nino',
    nombre: 'Día del Niño',
    tipo: 'celebracion',
    regla: { mes: 4, diaSemana: 6, n: -1 },
    emoji: '🎈',
    titulo: '¡Feliz Día del Niño!',
    mensaje:
      'Que los niños jueguen, rían, corran y sueñen mucho. Su salud también se cuida jugando al aire libre y durmiendo bien.',
    dato: 'Niños y adolescentes deberían hacer, en promedio, 60 minutos al día de actividad física moderada a intensa.',
    fuente: 'OMS',
    colores: ['#2c8c88', '#ffd23f'],
    decor: ['🎈', '🪁', '⭐', '🎨'],
  },
  {
    id: 'madre',
    nombre: 'Día de la Madre',
    tipo: 'celebracion',
    regla: { mes: 5, diaSemana: 0, n: 2 },
    emoji: '💐',
    titulo: '¡Feliz Día de la Madre!',
    mensaje:
      'A las mamás, a las abuelas y a todas las que cuidan como mamá: gracias por el amor de todos los días. Que hoy tengan abrazos, descanso y mucha salud.',
    tarjeta: 'Gracias por tu amor, tus abrazos y por cuidarme siempre. ¡Te quiero mucho!',
    colores: ['#c2185b', '#f0b893'],
    decor: ['💐', '🌷', '💗', '🌸'],
  },
  {
    id: 'padre',
    nombre: 'Día del Padre',
    tipo: 'celebracion',
    regla: { mes: 6, diaSemana: 0, n: 3 },
    emoji: '💙',
    titulo: '¡Feliz Día del Padre!',
    mensaje:
      'A los papás, a los abuelos y a todos los que cuidan como papá: gracias por estar. Que hoy sea un día de risas, buena comida y tiempo en familia.',
    tarjeta: 'Gracias por tu ejemplo, tus consejos y por estar siempre. ¡Feliz día!',
    colores: ['#1d4e57', '#4a6670'],
    decor: ['💙', '👔', '⭐', '🏆'],
  },
  {
    id: 'adulto-mayor',
    nombre: 'Día del Adulto Mayor',
    tipo: 'celebracion',
    regla: { mes: 8, diaSemana: 0, n: -1 },
    emoji: '🌻',
    titulo: '¡Feliz Día del Adulto Mayor!',
    mensaje:
      'A nuestros abuelos y abuelas: gracias por su sabiduría, sus historias y su cariño. Que sigan disfrutando la vida con salud y en buena compañía.',
    dato: 'Las personas mayores también ganan al moverse: entre 150 y 300 minutos de actividad moderada a la semana, con ejercicios de equilibrio y fuerza.',
    fuente: 'OMS',
    tarjeta: 'Gracias por tus historias, tus consejos y tu cariño. ¡Te quiero mucho!',
    colores: ['#8a4b2e', '#e2b04a'],
    decor: ['💛', '🌻', '☕', '🧶'],
  },
  {
    id: 'amor-amistad',
    nombre: 'Amor y Amistad',
    tipo: 'celebracion',
    regla: { mes: 9, diaSemana: 6, n: 3 },
    emoji: '💌',
    titulo: '¡Feliz Amor y Amistad!',
    mensaje:
      'Hoy es un buen día para escribirle a ese amigo, abrazar a quien quieres y agradecer a los que siempre están. El cariño también es salud.',
    tarjeta: 'Gracias por estar en las buenas y en las malas. ¡Feliz Amor y Amistad!',
    colores: ['#c8302c', '#e2774a'],
    decor: ['💌', '❤️', '🤝', '🎁'],
  },
  {
    id: 'halloween',
    nombre: 'Día de los Niños (Halloween)',
    tipo: 'celebracion',
    regla: { mes: 10, dia: 31 },
    emoji: '🎃',
    titulo: '¡Feliz Halloween!',
    mensaje:
      'Que los niños disfruten sus disfraces con seguridad: ropa que se vea en la oscuridad, siempre acompañados y los dulces con medida.',
    colores: ['#e2774a', '#2b1d3a'],
    decor: ['🎃', '👻', '🦇', '🍬'],
  },

  // ---------- Mundo de la medicina ----------
  {
    id: 'enfermeria',
    nombre: 'Día Internacional de la Enfermería',
    tipo: 'medicina',
    regla: { mes: 5, dia: 12 },
    emoji: '💉',
    titulo: '¡Feliz Día de la Enfermería!',
    mensaje:
      'Gracias a las enfermeras y enfermeros que cuidan con ciencia, paciencia y corazón, de día y de noche. Su trabajo hace la diferencia.',
    tarjeta: 'Gracias por cuidar de todos con tanto cariño. ¡Feliz día!',
    colores: ['#2c8c88', '#1d4e57'],
    decor: ['💙', '🩺', '⭐', '💉'],
  },
  {
    id: 'medico-familia',
    nombre: 'Día Mundial del Médico de Familia',
    tipo: 'medicina',
    regla: { mes: 5, dia: 19 },
    emoji: '🏡',
    titulo: 'Día Mundial del Médico de Familia',
    mensaje:
      'Hoy celebramos a quienes acompañan a las familias a lo largo de la vida. Conocer tu historia y tener tiempo para escucharte también es medicina.',
    colores: ['#4a6670', '#e2b04a'],
    decor: ['🩺', '🏡', '💛', '⭐'],
  },
  {
    id: 'fisioterapia',
    nombre: 'Día Mundial de la Fisioterapia',
    tipo: 'medicina',
    regla: { mes: 9, dia: 8 },
    emoji: '💪',
    titulo: '¡Feliz Día de la Fisioterapia!',
    mensaje:
      'Gracias a las y los fisioterapeutas que nos ayudan a recuperar el movimiento y la confianza. Moverte también es medicina.',
    dato: 'Los adultos deberían hacer entre 150 y 300 minutos de actividad física moderada a la semana, y ejercicios de fuerza al menos 2 días.',
    fuente: 'OMS',
    colores: ['#2c8c88', '#e2774a'],
    decor: ['💪', '🏃', '⭐', '🦴'],
  },
  {
    id: 'farmaceutico',
    nombre: 'Día Mundial del Farmacéutico',
    tipo: 'medicina',
    regla: { mes: 9, dia: 25 },
    emoji: '💊',
    titulo: 'Día Mundial del Farmacéutico',
    mensaje:
      'Gracias a quienes nos orientan con los medicamentos todos los días, con paciencia y buena información.',
    dato: 'Toma tus medicamentos como te los indicaron y no te automediques. Si tienes dudas, pregunta.',
    colores: ['#2f6b3e', '#8fd3c8'],
    decor: ['💊', '🧪', '💚', '⭐'],
  },
  {
    id: 'radiologia',
    nombre: 'Día Internacional de la Radiología',
    tipo: 'medicina',
    regla: { mes: 11, dia: 8 },
    emoji: '🩻',
    titulo: 'Día Internacional de la Radiología',
    mensaje:
      'Gracias a los profesionales de imágenes diagnósticas, que nos ayudan a ver lo que no se ve y a decidir mejor.',
    colores: ['#13343b', '#5fa8d3'],
    decor: ['🩻', '✨', '💙', '⭐'],
  },
  {
    id: 'medico',
    nombre: 'Día del Médico',
    tipo: 'medicina',
    regla: { mes: 12, dia: 3 },
    emoji: '🩺',
    titulo: '¡Feliz Día del Médico!',
    mensaje:
      'Gracias a los médicos y médicas que dedican su vida a cuidar la de los demás. Desde el consultorio, un abrazo a todos los colegas.',
    tarjeta: 'Gracias por cuidarme y por escucharme. ¡Feliz Día del Médico!',
    colores: ['#1d4e57', '#4a6670'],
    decor: ['🩺', '💙', '⭐', '✨'],
  },

  // ---------- Días mundiales de la salud ----------
  {
    id: 'cancer',
    nombre: 'Día Mundial contra el Cáncer',
    tipo: 'salud',
    regla: { mes: 2, dia: 4 },
    emoji: '🎗️',
    titulo: 'Día Mundial contra el Cáncer',
    mensaje:
      'Un abrazo a quienes están en tratamiento y a sus familias. La prevención y la detección a tiempo salvan vidas.',
    dato: 'Entre el 30 % y el 50 % de los cánceres se pueden prevenir evitando factores de riesgo como el tabaco y el alcohol, y con hábitos saludables.',
    fuente: 'OMS',
    colores: ['#7b4fa8', '#4a6670'],
    decor: ['🎗️', '💜', '✨'],
  },
  {
    id: 'tuberculosis',
    nombre: 'Día Mundial de la Tuberculosis',
    tipo: 'salud',
    regla: { mes: 3, dia: 24 },
    emoji: '🫁',
    titulo: 'Día Mundial de la Tuberculosis',
    mensaje:
      'La tuberculosis se puede prevenir, diagnosticar y tratar. Consultar a tiempo hace la diferencia.',
    dato: 'Si tienes tos con flema por más de 15 días, consulta.',
    fuente: 'Minsalud',
    colores: ['#4a6670', '#8fd3c8'],
    decor: ['🫁', '💙', '✨'],
  },
  {
    id: 'actividad-fisica',
    nombre: 'Día Mundial de la Actividad Física',
    tipo: 'salud',
    regla: { mes: 4, dia: 6 },
    emoji: '🏃',
    titulo: 'Día Mundial de la Actividad Física',
    mensaje: 'Hoy muévete un poquito más: camina, baila, sube escaleras. Todo cuenta.',
    dato: 'Los adultos deberían hacer entre 150 y 300 minutos de actividad física moderada a la semana, y ejercicios de fuerza al menos 2 días.',
    fuente: 'OMS',
    colores: ['#e2774a', '#ffd23f'],
    decor: ['🏃', '🚴', '💪', '⭐'],
  },
  {
    id: 'salud',
    nombre: 'Día Mundial de la Salud',
    tipo: 'salud',
    regla: { mes: 4, dia: 7 },
    emoji: '🌎',
    titulo: 'Día Mundial de la Salud',
    mensaje:
      'Hoy es un buen día para preguntarte cómo estás de verdad, y para cuidarte un poco más.',
    dato: 'La salud no es solo la ausencia de enfermedad: es un estado de bienestar físico, mental y social.',
    fuente: 'OMS',
    colores: ['#1d4e57', '#2c8c88'],
    decor: ['🌎', '💚', '✨', '🩺'],
  },
  {
    id: 'manos',
    nombre: 'Día Mundial de la Higiene de Manos',
    tipo: 'salud',
    regla: { mes: 5, dia: 5 },
    emoji: '🧼',
    titulo: 'Día Mundial de la Higiene de Manos',
    mensaje: 'Un gesto sencillo que protege a toda la familia.',
    dato: 'Lavarse bien las manos con agua y jabón toma entre 40 y 60 segundos.',
    fuente: 'OMS',
    colores: ['#2c8c88', '#8fd3c8'],
    decor: ['🧼', '🫧', '💧', '✨'],
  },
  {
    id: 'hipertension',
    nombre: 'Día Mundial de la Hipertensión',
    tipo: 'salud',
    regla: { mes: 5, dia: 17 },
    emoji: '❤️',
    titulo: 'Día Mundial de la Hipertensión',
    mensaje: 'Conocer tu presión es el primer paso para cuidar tu corazón.',
    dato: 'La presión alta muchas veces no da síntomas: la única forma de saberlo es medirla.',
    fuente: 'OMS',
    alarma: true,
    colores: ['#c8302c', '#4a6670'],
    decor: ['❤️', '🩺', '💙', '✨'],
  },
  {
    id: 'sin-tabaco',
    nombre: 'Día Mundial Sin Tabaco',
    tipo: 'salud',
    regla: { mes: 5, dia: 31 },
    emoji: '🚭',
    titulo: 'Día Mundial Sin Tabaco',
    mensaje: 'Nunca es tarde para dejarlo, y no tienes que hacerlo solo.',
    dato: 'Dejar de fumar trae beneficios para la salud a cualquier edad.',
    fuente: 'OMS',
    colores: ['#4a6670', '#2f6b3e'],
    decor: ['🚭', '🌿', '💚', '✨'],
  },
  {
    id: 'donante',
    nombre: 'Día Mundial del Donante de Sangre',
    tipo: 'salud',
    regla: { mes: 6, dia: 14 },
    emoji: '🩸',
    titulo: 'Día Mundial del Donante de Sangre',
    mensaje: 'Gracias a quienes donan sangre: un gesto de minutos que puede salvar vidas.',
    colores: ['#c8302c', '#f0b893'],
    decor: ['🩸', '❤️', '🤝', '✨'],
  },
  {
    id: 'seguridad-paciente',
    nombre: 'Día Mundial de la Seguridad del Paciente',
    tipo: 'salud',
    regla: { mes: 9, dia: 17 },
    emoji: '🤝',
    titulo: 'Día Mundial de la Seguridad del Paciente',
    mensaje: 'Una buena consulta se hace entre dos: tú también haces parte de tu cuidado.',
    dato: 'Lleva a tu consulta la lista de tus medicamentos y pregunta todo lo que no entiendas.',
    colores: ['#1d4e57', '#e2b04a'],
    decor: ['🤝', '📋', '💙', '✨'],
  },
  {
    id: 'corazon',
    nombre: 'Día Mundial del Corazón',
    tipo: 'salud',
    regla: { mes: 9, dia: 29 },
    emoji: '❤️',
    titulo: 'Día Mundial del Corazón',
    mensaje: 'Tu corazón trabaja todo el día por ti. Hoy cuídalo tú a él.',
    dato: 'La mayoría de las enfermedades del corazón se pueden prevenir: no fumar, comer sano, moverse y moderar el alcohol y la sal.',
    fuente: 'OMS',
    alarma: true,
    colores: ['#c8302c', '#e2774a'],
    decor: ['❤️', '💓', '🏃', '✨'],
  },
  {
    id: 'salud-mental',
    nombre: 'Día Mundial de la Salud Mental',
    tipo: 'salud',
    regla: { mes: 10, dia: 10 },
    emoji: '💚',
    titulo: 'Día Mundial de la Salud Mental',
    mensaje: 'Cuidar la mente también es cuidar la salud. Date un respiro hoy.',
    dato: 'Hablar de cómo te sientes también es cuidarte. Si lo necesitas, pide ayuda: no tienes que pasarlo solo.',
    colores: ['#2f6b3e', '#8fd3c8'],
    decor: ['💚', '🌿', '☀️', '✨'],
  },
  {
    id: 'cancer-mama',
    nombre: 'Día Internacional contra el Cáncer de Mama',
    tipo: 'salud',
    regla: { mes: 10, dia: 19 },
    emoji: '🎀',
    titulo: 'Día contra el Cáncer de Mama',
    mensaje: 'Octubre rosa: un abrazo a todas las que luchan y a sus familias.',
    dato: 'Conocer tus mamas y consultar ante cualquier cambio ayuda a detectarlo a tiempo.',
    fuente: 'OMS',
    colores: ['#d6337a', '#f0b893'],
    decor: ['🎀', '💗', '🌸', '✨'],
  },
  {
    id: 'diabetes',
    nombre: 'Día Mundial de la Diabetes',
    tipo: 'salud',
    regla: { mes: 11, dia: 14 },
    emoji: '💙',
    titulo: 'Día Mundial de la Diabetes',
    mensaje: 'Con información y buenos hábitos se puede prevenir y controlar.',
    dato: 'Comer sano, moverse con regularidad, mantener un peso saludable y no fumar ayudan a prevenir o retrasar la diabetes tipo 2.',
    fuente: 'OMS',
    colores: ['#2b4a7a', '#5fa8d3'],
    decor: ['💙', '🥗', '🚶', '✨'],
  },
  {
    id: 'sida',
    nombre: 'Día Mundial de la Lucha contra el Sida',
    tipo: 'salud',
    regla: { mes: 12, dia: 1 },
    emoji: '🎗️',
    titulo: 'Día Mundial de la Lucha contra el Sida',
    mensaje: 'Información, prevención y cero discriminación.',
    dato: 'La única forma de saber si tienes VIH es hacerte la prueba.',
    fuente: 'OMS',
    colores: ['#c8302c', '#4a6670'],
    decor: ['🎗️', '❤️', '🤝', '✨'],
  },
];

/** Fecha (local) en que cae la regla ese año. */
export function diaDe(r: Regla, anio: number): Date {
  if ('dia' in r) return new Date(anio, r.mes - 1, r.dia);
  if (r.n > 0) {
    const primero = new Date(anio, r.mes - 1, 1).getDay();
    const d = 1 + ((r.diaSemana - primero + 7) % 7) + (r.n - 1) * 7;
    return new Date(anio, r.mes - 1, d);
  }
  const ultimo = new Date(anio, r.mes, 0);
  const d = ultimo.getDate() - ((ultimo.getDay() - r.diaSemana + 7) % 7);
  return new Date(anio, r.mes - 1, d);
}

const mismoDia = (a: Date, b: Date) =>
  a.getFullYear() === b.getFullYear() &&
  a.getMonth() === b.getMonth() &&
  a.getDate() === b.getDate();

/** La fecha especial de hoy (null si no hay). Si caen dos, gana la primera de la lista (las celebraciones). */
export function fechaEspecialDe(hoy: Date): FechaEspecial | null {
  return FECHAS.find((f) => mismoDia(diaDe(f.regla, hoy.getFullYear()), hoy)) ?? null;
}

export interface ProximaFecha {
  fecha: FechaEspecial;
  dia: Date;
  /** Días que faltan (0 = hoy). */
  faltan: number;
}

/** Las próximas `n` fechas (incluye hoy). */
export function proximasFechas(hoy: Date, n = 4): ProximaFecha[] {
  const base = new Date(hoy.getFullYear(), hoy.getMonth(), hoy.getDate());
  return FECHAS.map((fecha) => {
    let dia = diaDe(fecha.regla, base.getFullYear());
    if (dia < base) dia = diaDe(fecha.regla, base.getFullYear() + 1);
    return { fecha, dia, faltan: Math.round((dia.getTime() - base.getTime()) / 86_400_000) };
  })
    .sort((a, b) => a.faltan - b.faltan)
    .slice(0, n);
}

const MESES = [
  'enero',
  'febrero',
  'marzo',
  'abril',
  'mayo',
  'junio',
  'julio',
  'agosto',
  'septiembre',
  'octubre',
  'noviembre',
  'diciembre',
];

/** «8 de marzo». */
export function textoDia(d: Date): string {
  return `${d.getDate()} de ${MESES[d.getMonth()]}`;
}

/** «¡Hoy!», «Mañana», «En 12 días». */
export function textoFaltan(n: number): string {
  if (n === 0) return '¡Hoy!';
  if (n === 1) return 'Mañana';
  return `En ${n} días`;
}

/** Primera frase del mensaje, para el aviso de arriba. */
export function frase(f: FechaEspecial): string {
  const m = f.mensaje.match(/^.*?[.!?](\s|$)/);
  return (m ? m[0] : f.mensaje).trim();
}
