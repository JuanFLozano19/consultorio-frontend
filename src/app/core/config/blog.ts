import DATOS from './blog.json';

/** Artículos del blog de salud (/blog). El contenido se edita en blog.json. */
export interface SeccionBlog {
  h: string;
  p?: string[];
  lista?: string[];
}
export interface ArticuloBlog {
  slug: string;
  titulo: string;
  descripcion: string;
  fecha: string;
  emoji: string;
  tema: string;
  minutos: number;
  alarma?: boolean;
  secciones: SeccionBlog[];
  fuentes: { nombre: string; url: string }[];
}

export const BLOG: readonly ArticuloBlog[] = DATOS as ArticuloBlog[];

export function articuloPorSlug(slug: string | null | undefined): ArticuloBlog | undefined {
  return BLOG.find((a) => a.slug === slug);
}

export const TEMAS_BLOG: readonly string[] = [...new Set(BLOG.map((a) => a.tema))];

/** Otros artículos para «Sigue leyendo» (primero los del mismo tema). */
export function relacionados(a: ArticuloBlog, n = 3): ArticuloBlog[] {
  const otros = BLOG.filter((x) => x.slug !== a.slug);
  return [
    ...otros.filter((x) => x.tema === a.tema),
    ...otros.filter((x) => x.tema !== a.tema),
  ].slice(0, n);
}
