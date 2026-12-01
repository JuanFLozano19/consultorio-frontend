/**
 * Calendario de adviento de la salud: un consejo por día del 1 al 24 de diciembre.
 * Los días 16 al 24 son los mismos de la novena (ver temporada.ts).
 */
import { NOVENA } from './temporada';

export interface ConsejoAdviento {
  titulo: string;
  texto: string;
}

const PRIMEROS: ConsejoAdviento[] = [
  {
    titulo: 'Agenda tu chequeo',
    texto: 'Diciembre pasa rápido: revisa tu salud antes de las fiestas.',
  },
  {
    titulo: 'Muévete 30 minutos',
    texto: '30 minutos, 5 días: así sumas los 150 minutos semanales que recomienda la OMS.',
  },
  { titulo: 'Agua a la mano', texto: 'Entre natilla y buñuelos, el agua también cuenta.' },
  {
    titulo: 'Sol de paseo',
    texto: 'En los paseos de diciembre usa protector solar, gorra y busca sombra.',
  },
  {
    titulo: 'Duerme bien',
    texto: 'Que las fiestas no te roben el sueño: intenta mantener tus horarios.',
  },
  {
    titulo: 'Revisa el botiquín',
    texto: 'Mira las fechas de vencimiento antes de salir de viaje.',
  },
  {
    titulo: 'Velitas seguras',
    texto: 'Prende las velas lejos de cortinas y de los niños. Celebra sin pólvora.',
  },
  {
    titulo: 'Porciones con medida',
    texto: 'Disfruta la comida de temporada sin repetir tres veces.',
  },
  {
    titulo: 'Manos limpias',
    texto: 'Antes de comer y al llegar a casa: 40–60 segundos con agua y jabón.',
  },
  {
    titulo: 'Medicamentos de viaje',
    texto: 'Si viajas, lleva tus medicamentos y la fórmula en el equipaje de mano.',
  },
  {
    titulo: 'Pausas activas',
    texto: '¿Mucho tiempo sentado? Levántate cada hora, camina y estírate.',
  },
  {
    titulo: 'Alcohol con medida',
    texto: 'Si tomas, come antes, alterna con agua y nunca manejes.',
  },
  { titulo: 'Frutas de temporada', texto: 'Pon frutas en la mesa: también son de diciembre.' },
  {
    titulo: 'Date un respiro',
    texto: 'Diciembre también puede ser pesado. Hablar con alguien de confianza ayuda.',
  },
  {
    titulo: 'En carretera',
    texto: 'Descansa antes de manejar y haz paradas en los viajes largos.',
  },
];

const NOVENA_TEXTO = [
  'Bailar en la novena también es actividad física.',
  'Ten agua a la mano entre villancico y villancico.',
  'Disfrútala, pero sin repetir tres veces.',
  'Luces y música sí; pólvora no. Cuida tus manos y las de los niños.',
  'Entrega las llaves o pide un servicio.',
  'Descansa bien entre una celebración y otra.',
  'Que acompañen a los buñuelos.',
  'Sigue tus horarios aunque estés de fiesta.',
  'Comparte con los tuyos. ¡Feliz Nochebuena!',
];

export const ADVIENTO: readonly ConsejoAdviento[] = [
  ...PRIMEROS,
  ...NOVENA.map((titulo, i) => ({ titulo, texto: NOVENA_TEXTO[i] })),
];

/**
 * Hasta qué día del calendario se puede abrir: 0 antes del 1 de diciembre,
 * 1–24 en diciembre y 24 después de Nochebuena (todo abierto hasta el 6 de enero).
 */
export function diaAdviento(hoy: Date): number {
  const m = hoy.getMonth() + 1;
  const d = hoy.getDate();
  if (m === 12) return Math.min(d, 24);
  if (m === 1 && d <= 6) return 24;
  return 0;
}

/** Saludo de la bienvenida y de la postal según la fecha. */
export function saludoTemporada(hoy: Date): { titulo: string; enfasis: string } {
  const m = hoy.getMonth() + 1;
  const d = hoy.getDate();
  if (m === 1 || (m === 12 && d >= 26)) return { titulo: '¡Feliz', enfasis: 'Año Nuevo!' };
  return { titulo: '¡Feliz', enfasis: 'Navidad!' };
}

/** Texto que acompaña la postal al compartirla por WhatsApp. */
export function mensajePostal(para: string, de: string, url: string): string {
  const a = para.trim() ? `${para.trim()}, ` : '';
  const firma = de.trim() ? ` Con cariño, ${de.trim()}.` : '';
  return (
    `${a}te deseo una feliz Navidad: que tengas tiempo para lo que más importa, ` +
    `tu salud y los tuyos 🎄${firma}\n\nArma la tuya aquí: ${url}`
  );
}
