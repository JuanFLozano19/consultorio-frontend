import DATOS from './servicios-paginas.json';

/** Contenido de cada página de servicio (/servicios/:slug). Se edita en servicios-paginas.json. */
export interface PaginaServicio {
  slug: string;
  servicioId: number;
  icono: string;
  nombre: string;
  /** Título visible; puede llevar una palabra en <em>. */
  h1: string;
  /** Título de la pestaña y de Google. */
  titulo: string;
  /** Descripción para Google y al compartir el enlace. */
  descripcion: string;
  intro: string;
  incluye: string[];
  paraQuien: string[];
  faq: { p: string; r: string }[];
  video: { archivo: string; titulo: string };
  mensaje: string;
}

export const PAGINAS_SERVICIO: readonly PaginaServicio[] = DATOS;

export function paginaServicio(slug: string | null): PaginaServicio | undefined {
  return PAGINAS_SERVICIO.find((p) => p.slug === slug);
}

/** Slug de la página de un servicio de la portada (por su id). */
export function slugDeServicio(id: number): string | undefined {
  return PAGINAS_SERVICIO.find((p) => p.servicioId === id)?.slug;
}
