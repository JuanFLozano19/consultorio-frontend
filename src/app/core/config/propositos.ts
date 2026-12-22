/** «Mis 3 propósitos de salud»: opciones y fechas en que se muestra en el inicio. */

export interface Proposito {
  id: string;
  emoji: string;
  texto: string;
}

export const PROPOSITOS: readonly Proposito[] = [
  { id: 'caminar', emoji: '🚶', texto: 'Caminar 30 minutos al día' },
  { id: 'agua', emoji: '💧', texto: 'Tomar más agua' },
  { id: 'dormir', emoji: '😴', texto: 'Dormir mejor' },
  { id: 'frutas', emoji: '🥗', texto: 'Comer más frutas y verduras' },
  { id: 'chequeo', emoji: '🩺', texto: 'Hacerme mi chequeo médico' },
  { id: 'fuerza', emoji: '💪', texto: 'Hacer ejercicio de fuerza' },
  { id: 'azucar', emoji: '🍬', texto: 'Menos azúcar y gaseosa' },
  { id: 'sal', emoji: '🧂', texto: 'Menos sal en la comida' },
  { id: 'fumar', emoji: '🚭', texto: 'Dejar de fumar' },
  { id: 'alcohol', emoji: '🍷', texto: 'Tomar menos alcohol' },
  { id: 'pantallas', emoji: '📵', texto: 'Menos celular antes de dormir' },
  { id: 'familia', emoji: '💛', texto: 'Más tiempo con los míos' },
  { id: 'mente', emoji: '🧘', texto: 'Cuidar mi salud mental' },
];

export const MAX_PROPOSITOS = 3;

const num = (d: Date) => d.getFullYear() * 10000 + (d.getMonth() + 1) * 100 + d.getDate();

/** Del 26 de diciembre al 15 de enero. */
export function propositosActivo(hoy: Date): boolean {
  const md = num(hoy) % 10000;
  return md >= 1226 || md <= 115;
}

/** Año al que apuntan los propósitos: en diciembre, el siguiente. */
export function anioPropositos(hoy: Date): number {
  return hoy.getMonth() === 11 ? hoy.getFullYear() + 1 : hoy.getFullYear();
}

/** Propósito escrito a mano: solo texto sencillo y corto. */
export function propositoLibre(valor: string | null | undefined): string {
  return (valor ?? '')
    .replace(/[^\p{L}\p{M}\p{N} .,'!¡¿?-]/gu, '')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, 40);
}
