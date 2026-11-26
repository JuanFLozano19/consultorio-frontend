import DATOS from './glosario.json';

/** Glosario «Traduce al médico»: palabras médicas explicadas fácil. Se edita en glosario.json. */
export type CategoriaTermino =
  'sintomas' | 'examenes' | 'condiciones' | 'medicamentos' | 'consulta';

export interface Termino {
  t: string;
  c: string;
  d: string;
  /** Video de la serie «Traduce al médico» donde aparece (archivo en public/videos). */
  v?: string;
  /** Síntoma que puede ser señal de alarma. */
  alarma?: boolean;
}

export const GLOSARIO: readonly Termino[] = [...DATOS].sort((a, b) => a.t.localeCompare(b.t, 'es'));

export const CATEGORIAS_GLOSARIO: { id: CategoriaTermino; nombre: string }[] = [
  { id: 'sintomas', nombre: 'Síntomas' },
  { id: 'condiciones', nombre: 'Condiciones' },
  { id: 'examenes', nombre: 'Exámenes y medidas' },
  { id: 'medicamentos', nombre: 'Medicamentos' },
  { id: 'consulta', nombre: 'En consulta' },
];

/** Quita tildes y mayúsculas para buscar «glicemia» con «Glicemía», «sintoma», etc. */
export function normalizar(t: string): string {
  return t.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().trim();
}

export function buscarTerminos(texto: string, categoria: string | null): Termino[] {
  const q = normalizar(texto);
  return GLOSARIO.filter(
    (x) =>
      (!categoria || x.c === categoria) &&
      (!q || normalizar(x.t).includes(q) || normalizar(x.d).includes(q)),
  );
}
