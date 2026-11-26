/**
 * Videos cortos del consultorio (Reels) que se muestran en la página.
 * Los archivos están en public/videos: <archivo>.mp4 (540×960) y <archivo>.webp (portada).
 */
export type CategoriaVideo =
  'navidad' | 'mito' | 'sabias' | 'traduce' | 'harias' | 'consejos' | 'humor';

export interface VideoCorto {
  archivo: string;
  titulo: string;
  categoria: CategoriaVideo;
}

export const CATEGORIAS: {
  id: CategoriaVideo;
  nombre: string;
  desc: string;
  soloTemporada?: boolean;
}[] = [
  {
    id: 'navidad',
    nombre: 'Navidad y Año Nuevo',
    desc: 'Consejos para disfrutar diciembre y empezar el año con salud.',
    soloTemporada: true,
  },
  {
    id: 'mito',
    nombre: '¿Mito o dato?',
    desc: 'Frases que todos hemos oído: ¿son mito o son dato?',
  },
  {
    id: 'sabias',
    nombre: '¿Sabías que…?',
    desc: 'Datos curiosos del cuerpo y de la salud, con fuentes confiables.',
  },
  {
    id: 'traduce',
    nombre: 'Traduce al médico',
    desc: 'Palabras médicas explicadas en español de todos los días.',
  },
  {
    id: 'harias',
    nombre: '¿Qué harías tú?',
    desc: 'Casos de la vida diaria. Pausa antes de la respuesta y elige A o B.',
  },
  {
    id: 'consejos',
    nombre: 'Consejos del doctor',
    desc: 'Cómo es la consulta y cómo sacarle el mejor provecho.',
  },
  { id: 'humor', nombre: 'Con humor', desc: 'Porque también se aprende riendo.' },
];

export const VIDEOS: readonly VideoCorto[] = [
  { archivo: 'navidad-novena', titulo: 'Novena de la salud', categoria: 'navidad' },
  { archivo: 'navidad-mito-o-dato', titulo: '¿Mito o dato? Edición Navidad', categoria: 'navidad' },
  { archivo: 'navidad-frases', titulo: 'Las 3 frases de diciembre', categoria: 'navidad' },
  { archivo: 'navidad-mito-2', titulo: '¿Mito o dato? Navidad · Parte 2', categoria: 'navidad' },
  { archivo: 'navidad-frases-novena', titulo: 'Las 3 frases de la novena', categoria: 'navidad' },
  { archivo: 'navidad-regalos', titulo: 'Regalos que cuidan la salud', categoria: 'navidad' },
  { archivo: 'navidad-viajes', titulo: 'Checklist para viajar en diciembre', categoria: 'navidad' },
  { archivo: 'navidad-guia-31', titulo: 'Guía para el 31', categoria: 'navidad' },
  { archivo: 'navidad-mito-ano-nuevo', titulo: '¿Mito o dato? Año Nuevo', categoria: 'navidad' },
  { archivo: 'navidad-habitos-2027', titulo: '5 hábitos para 2027', categoria: 'navidad' },
  { archivo: 'navidad-agueros', titulo: 'Agüeros, versión salud', categoria: 'navidad' },
  { archivo: 'navidad-frases-enero', titulo: 'Las 3 frases de enero', categoria: 'navidad' },
  { archivo: 'navidad-fin-de-ano', titulo: 'Mensaje de fin de año', categoria: 'navidad' },
  { archivo: 'mito-o-dato-1', titulo: '¿Mito o dato? · Parte 1', categoria: 'mito' },
  { archivo: 'mito-o-dato-2', titulo: '¿Mito o dato? · Parte 2', categoria: 'mito' },
  { archivo: 'mito-o-dato-3', titulo: '¿Mito o dato? · Parte 3', categoria: 'mito' },
  { archivo: 'mito-o-dato-4', titulo: '¿Mito o dato? · Parte 4', categoria: 'mito' },
  { archivo: 'mito-o-dato-5', titulo: '¿Mito o dato? · Parte 5', categoria: 'mito' },
  { archivo: 'mito-o-dato-6', titulo: '¿Mito o dato? · Parte 6', categoria: 'mito' },
  { archivo: 'mito-o-dato-7', titulo: '¿Mito o dato? · Parte 7', categoria: 'mito' },
  { archivo: 'mito-o-dato-8', titulo: '¿Mito o dato? · Parte 8', categoria: 'mito' },
  { archivo: 'mito-o-dato-9', titulo: '¿Mito o dato? · Parte 9', categoria: 'mito' },
  { archivo: 'mito-o-dato-10', titulo: '¿Mito o dato? · Parte 10', categoria: 'mito' },
  { archivo: 'mito-o-dato-11', titulo: '¿Mito o dato? · Parte 11', categoria: 'mito' },
  { archivo: 'mito-o-dato-12', titulo: '¿Mito o dato? · Parte 12', categoria: 'mito' },
  { archivo: 'mito-o-dato-13', titulo: '¿Mito o dato? · Parte 13', categoria: 'mito' },
  { archivo: 'sabias-que-1', titulo: '¿Sabías que…? · Tu cuerpo', categoria: 'sabias' },
  { archivo: 'sabias-que-2', titulo: '¿Sabías que…? · Parte 2', categoria: 'sabias' },
  { archivo: 'sabias-que-3', titulo: '¿Sabías que…? · Parte 3', categoria: 'sabias' },
  { archivo: 'sabias-que-4', titulo: '¿Sabías que…? · Parte 4', categoria: 'sabias' },
  { archivo: 'sabias-que-5', titulo: '¿Sabías que…? · Parte 5', categoria: 'sabias' },
  { archivo: 'sabias-que-6', titulo: '¿Sabías que…? · El cuerpo', categoria: 'sabias' },
  {
    archivo: 'sabias-que-7',
    titulo: '¿Sabías que…? · Historia de la medicina',
    categoria: 'sabias',
  },
  { archivo: 'sabias-que-8', titulo: '¿Sabías que…? · Hábitos según la OMS', categoria: 'sabias' },
  { archivo: 'sabias-que-9', titulo: '¿Sabías que…? · Parte 9', categoria: 'sabias' },
  { archivo: 'sabias-que-10', titulo: '¿Sabías que…? · Parte 10', categoria: 'sabias' },
  { archivo: 'sabias-que-11', titulo: '¿Sabías que…? · Parte 11', categoria: 'sabias' },
  { archivo: 'traduce-1', titulo: 'Traduce al médico · Parte 1', categoria: 'traduce' },
  { archivo: 'traduce-2', titulo: 'Traduce al médico · Parte 2', categoria: 'traduce' },
  { archivo: 'traduce-3', titulo: 'Traduce al médico · Parte 3', categoria: 'traduce' },
  { archivo: 'que-harias-1', titulo: '¿Qué harías tú? · Parte 1', categoria: 'harias' },
  { archivo: 'que-harias-2', titulo: '¿Qué harías tú? · Parte 2', categoria: 'harias' },
  { archivo: 'que-harias-3', titulo: '¿Qué harías tú? · Parte 3', categoria: 'harias' },
  { archivo: 'consejos-con-tiempo', titulo: 'Con tiempo para escucharte', categoria: 'consejos' },
  { archivo: 'consejos-5-preguntas', titulo: '5 preguntas para tu médico', categoria: 'consejos' },
  {
    archivo: 'consejos-preguntale-1',
    titulo: 'Pregúntale al doctor · Parte 1',
    categoria: 'consejos',
  },
  { archivo: 'humor-nevera', titulo: 'La nevera tiene algo que decir', categoria: 'humor' },
  { archivo: 'humor-gps', titulo: 'El GPS de la salud', categoria: 'humor' },
  { archivo: 'humor-chequeo', titulo: 'El chequeo que aplazo', categoria: 'humor' },
  { archivo: 'humor-reloj', titulo: 'El reloj que cuenta pasos', categoria: 'humor' },
  { archivo: 'humor-grupo-familia', titulo: 'El grupo de la familia', categoria: 'humor' },
  { archivo: 'humor-lunes-nunca', titulo: 'El lunes que nunca llega', categoria: 'humor' },
  { archivo: 'humor-estoy-bien', titulo: '«Estoy bien»: traducción', categoria: 'humor' },
  { archivo: 'humor-doctor-internet', titulo: 'Doctor Internet', categoria: 'humor' },
  {
    archivo: 'humor-sintomas-google',
    titulo: 'Cuando buscas tus síntomas en Google',
    categoria: 'humor',
  },
  { archivo: 'humor-lunes-empiezo', titulo: 'El lunes empiezo', categoria: 'humor' },
  { archivo: 'humor-mama-google', titulo: 'Mamá vs. Google: la final', categoria: 'humor' },
  { archivo: 'humor-speedrun', titulo: 'Speedrun: sacar una cita', categoria: 'humor' },
  { archivo: 'humor-trailer', titulo: 'Tráiler: «Ya mañana»', categoria: 'humor' },
];

/** Cuántos videos tiene una categoría. */
export function cuantos(id: CategoriaVideo): number {
  return VIDEOS.filter((v) => v.categoria === id).length;
}

/** Categorías visibles (Navidad solo en temporada) que tienen al menos un video. */
export function categoriasVisibles(enTemporada: boolean) {
  return CATEGORIAS.filter(
    (c) => (enTemporada || !c.soloTemporada) && VIDEOS.some((v) => v.categoria === c.id),
  );
}
