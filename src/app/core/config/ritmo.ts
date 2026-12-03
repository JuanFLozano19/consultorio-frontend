/**
 * «Vuelve a tu ritmo en 4 semanas»: plan de enero para retomar hábitos después de diciembre.
 * Se muestra del 7 de enero al 7 de febrero (cuando termina la decoración navideña).
 * Consejos generales basados en las recomendaciones de la OMS; no reemplazan la consulta.
 */
export interface SemanaRitmo {
  numero: number;
  titulo: string;
  enfoque: string;
  pasos: string[];
}

export const PLAN_RITMO: SemanaRitmo[] = [
  {
    numero: 1,
    titulo: 'Descanso y agua',
    enfoque: 'Volver a horarios estables es la base de todo lo demás.',
    pasos: [
      'Acostarme y levantarme a la misma hora',
      'Dormir 7 horas o más',
      'Tomar agua con cada comida',
      'Cambiar una gaseosa al día por agua',
    ],
  },
  {
    numero: 2,
    titulo: 'Moverme',
    enfoque: 'Poco a poco hasta los 150 minutos a la semana que recomienda la OMS.',
    pasos: [
      'Caminar 10 minutos después de una comida',
      'Llegar a 30 minutos de caminata, 5 días',
      'Ejercicios de fuerza 2 días (sentadillas, escaleras)',
      'Levantarme y moverme si llevo más de una hora sentado',
    ],
  },
  {
    numero: 3,
    titulo: 'Comer mejor',
    enfoque: 'Sin dietas extremas: pequeños cambios que se quedan.',
    pasos: [
      'Medio plato de verduras en almuerzo y cena',
      'Fruta en lugar de postre 4 días',
      'Probar antes de echar más sal',
      'Comer despacio y sin pantallas',
    ],
  },
  {
    numero: 4,
    titulo: 'Tu chequeo del año',
    enfoque: 'Arranca el año sabiendo cómo estás y con un plan hecho para ti.',
    pasos: [
      'Anotar mis antecedentes y los de mi familia',
      'Hacer la lista de los medicamentos que tomo',
      'Escribir mis preguntas para el médico',
      'Agendar mi chequeo del año',
    ],
  },
];

export const TOTAL_PASOS = PLAN_RITMO.reduce((n, s) => n + s.pasos.length, 0);

const num = (hoy: Date) => hoy.getFullYear() * 10000 + (hoy.getMonth() + 1) * 100 + hoy.getDate();

/** true del 7 de enero al 7 de febrero (cualquier año). */
export function ritmoActivo(hoy: Date): boolean {
  const md = num(hoy) % 10000;
  return md >= 107 && md <= 207;
}

/** Semana del plan según la fecha: 1 (7–13 ene), 2 (14–20), 3 (21–27), 4 (28 ene en adelante). */
export function semanaRitmo(hoy: Date): number {
  if (!ritmoActivo(hoy)) return 0;
  const inicio = new Date(hoy.getFullYear(), 0, 7);
  const dias = Math.floor(
    (new Date(hoy.getFullYear(), hoy.getMonth(), hoy.getDate()).getTime() - inicio.getTime()) /
      86400000,
  );
  return Math.min(4, Math.floor(dias / 7) + 1);
}

/** Clave única de un paso para guardarlo como hecho: «s2-p3». */
export const clavePaso = (semana: number, paso: number) => `s${semana}-p${paso}`;
