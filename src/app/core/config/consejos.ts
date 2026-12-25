/**
 * Consejo de salud del día (uno distinto cada día, en orden) y saludo según la hora.
 * Los datos con cifras llevan su fuente (OMS o Minsalud).
 */

export interface Consejo {
  emoji: string;
  texto: string;
  fuente?: 'OMS' | 'Minsalud';
}

export const CONSEJOS: readonly Consejo[] = [
  {
    emoji: '🚶',
    texto: 'Camina 30 minutos hoy. Cinco días así suman los 150 minutos de actividad a la semana.',
    fuente: 'OMS',
  },
  {
    emoji: '💪',
    texto: 'Haz ejercicios de fuerza al menos 2 días por semana: sentadillas, flexiones o bandas.',
    fuente: 'OMS',
  },
  {
    emoji: '🧂',
    texto: 'Menos sal: lo recomendado es menos de 5 g al día, más o menos una cucharadita.',
    fuente: 'OMS',
  },
  {
    emoji: '🥗',
    texto: 'Come al menos 400 g de frutas y verduras al día: unas 5 porciones.',
    fuente: 'OMS',
  },
  {
    emoji: '🍬',
    texto: 'Limita los azúcares libres: gaseosas, jugos de caja y dulces.',
    fuente: 'OMS',
  },
  { emoji: '💧', texto: 'Cambia la gaseosa por agua. Tu cuerpo lo agradece.' },
  {
    emoji: '🧼',
    texto: 'Lávate bien las manos con agua y jabón: entre 40 y 60 segundos.',
    fuente: 'OMS',
  },
  {
    emoji: '🩺',
    texto: 'La presión alta muchas veces no da síntomas: la única forma de saberlo es medirla.',
    fuente: 'OMS',
  },
  {
    emoji: '🚭',
    texto: 'Si fumas, dejarlo trae beneficios para la salud a cualquier edad.',
    fuente: 'OMS',
  },
  { emoji: '🍷', texto: 'Con el alcohol, para tu salud, cuanto menos, mejor.', fuente: 'OMS' },
  {
    emoji: '🪑',
    texto: 'Si pasas mucho tiempo sentado, levántate y muévete un poco cada hora.',
    fuente: 'OMS',
  },
  { emoji: '😴', texto: 'Deja el celular una hora antes de dormir: duermes mejor.' },
  { emoji: '💊', texto: 'Toma tus medicamentos como te los indicaron y no te automediques.' },
  { emoji: '📋', texto: 'Lleva a tu consulta la lista de los medicamentos que tomas.' },
  {
    emoji: '🦠',
    texto: 'Los antibióticos no sirven para la gripa: úsalos solo si te los formulan.',
  },
  { emoji: '💉', texto: 'Revisa tu carné de vacunas y el de tu familia.' },
  { emoji: '☀️', texto: 'Protector solar, sombrero y sombra en las horas de sol fuerte.' },
  { emoji: '🍽️', texto: 'Come despacio y sin pantallas: disfrutas más y te llenas mejor.' },
  {
    emoji: '🏃',
    texto: 'Sube escaleras, baila, juega con los niños: cualquier actividad es mejor que ninguna.',
    fuente: 'OMS',
  },
  {
    emoji: '🫁',
    texto: 'Si tienes tos con flema por más de 15 días, consulta.',
    fuente: 'Minsalud',
  },
  { emoji: '🧘', texto: 'Cuando te sientas estresado, haz tres respiraciones lentas y profundas.' },
  { emoji: '💚', texto: 'Hablar de cómo te sientes también es cuidarte. Pedir ayuda está bien.' },
  { emoji: '🪖', texto: 'Casco en la moto y la bici, cinturón en el carro. Siempre.' },
  { emoji: '🩻', texto: 'Hazte tu chequeo preventivo aunque te sientas bien.' },
  { emoji: '🥤', texto: 'Cuando hace calor o haces ejercicio, toma agua antes de tener sed.' },
  { emoji: '📱', texto: 'Sube el celular a la altura de los ojos: tu cuello te lo agradece.' },
  {
    emoji: '🤝',
    texto: 'Llama hoy a alguien que quieres. Las buenas relaciones también son salud.',
  },
  { emoji: '🍎', texto: 'Ten fruta a la mano para cuando te dé hambre entre comidas.' },
  {
    emoji: '🧓',
    texto: 'Ejercicios de equilibrio ayudan a prevenir caídas en las personas mayores.',
    fuente: 'OMS',
  },
  {
    emoji: '🚨',
    texto: 'Dolor de pecho, falta de aire, debilidad súbita o confusión: ve a urgencias.',
  },
];

/** Consejo de hoy: cambia cada día y recorre toda la lista. */
export function indiceDelDia(hoy: Date): number {
  const inicio = Date.UTC(hoy.getFullYear(), 0, 1);
  const dia = Math.round(
    (Date.UTC(hoy.getFullYear(), hoy.getMonth(), hoy.getDate()) - inicio) / 86_400_000,
  );
  return (dia + hoy.getFullYear() * 7) % CONSEJOS.length;
}

/** «Buenos días», «Buenas tardes» o «Buenas noches» según la hora de Bogotá. */
export function saludoDe(minutos: number): { texto: string; emoji: string } {
  if (minutos >= 5 * 60 && minutos < 12 * 60) return { texto: 'Buenos días', emoji: '☀️' };
  if (minutos >= 12 * 60 && minutos < 19 * 60) return { texto: 'Buenas tardes', emoji: '🌤️' };
  return { texto: 'Buenas noches', emoji: '🌙' };
}
