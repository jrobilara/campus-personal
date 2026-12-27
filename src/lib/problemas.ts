// Lo puro de las pantallas de problemas (CONTRATO-V3 §4).
import type { EstadoProblema } from '../progreso/esquema';
import { CLAVE_PROBLEMAS_BORRADORES } from '../progreso/importar';

export type EstadoVisto = 'sin' | 'empezado' | 'pausa' | 'resuelto';
export const ETIQUETA_ESTADO: Record<EstadoVisto, string> = { sin: 'Sin empezar', empezado: 'Empezado', pausa: 'En pausa', resuelto: 'Resuelto' };

/** Una idea en blanco no cuenta: recién con una de verdad se habilitan las pistas y las salidas. */
export const tieneIdea = (ideas: { texto: string }[]) => ideas.some((i) => i.texto.trim() !== '');

export function estadoDe(e: EstadoProblema | undefined): EstadoVisto {
  if (!e) return 'sin';
  if (e.estado !== 'abierto') return e.estado;
  return tieneIdea(e.ideas) || e.pistas > 0 || e.vioSalidas ? 'empezado' : 'sin';
}

export const pistasALaVista = (guardadas: number, pedidas: number, total: number) => Math.min(total, Math.max(guardadas, pedidas));

export interface FichaProblema { id: string; titulo: string; area: string; minutos: number }
export interface FiltrosProblemas { area: string; estado: '' | EstadoVisto }

/** `areas` son los ids en el orden en que se muestran. */
export function ordenarProblemas<F extends FichaProblema>(fichas: F[], areas: string[]): F[] {
  return [...fichas].sort((a, b) => areas.indexOf(a.area) - areas.indexOf(b.area) || a.minutos - b.minutos || a.titulo.localeCompare(b.titulo, 'es'));
}

export const filtrarProblemas = (fichas: FichaProblema[], f: FiltrosProblemas, estados: Record<string, EstadoVisto>): string[] =>
  fichas.filter((x) => (!f.area || x.area === f.area) && (!f.estado || (estados[x.id] ?? 'sin') === f.estado)).map((x) => x.id);

const NUMEROS: Record<number, string> = { 3: 'Tres', 4: 'Cuatro', 5: 'Cinco' };
export const tituloSalidas = (n: number) => `${NUMEROS[n] ?? n} salidas distintas`;

export function textoMarcadas(n: number): string {
  if (n === 0) return 'Marcá las tuyas que no aparecen arriba.';
  const una = n === 1;
  return `${n} de tus ideas no ${una ? 'estaba' : 'estaban'}. Vale la pena pensar cuánto ${una ? 'gana' : 'ganan'} y cuánto ${una ? 'cuesta' : 'cuestan'}.`;
}

export const problemasDelTema = <P extends { data: { temas: string[] } }>(problemas: P[], tema: string): P[] =>
  problemas.filter((p) => p.data.temas.includes(tema));

// La idea a medio escribir se guarda en el acto (localStorage es síncrono) para que una recarga no la borre.
function borradoresDe(json: string | null | undefined): Record<string, unknown> {
  try {
    const x: unknown = JSON.parse(json ?? '{}');
    return x && typeof x === 'object' && !Array.isArray(x) ? (x as Record<string, unknown>) : {};
  } catch {
    return {};
  }
}
function borradores() {
  try {
    return borradoresDe(globalThis.localStorage?.getItem(CLAVE_PROBLEMAS_BORRADORES));
  } catch {
    return {}; // almacenamiento bloqueado
  }
}
/** El borrador de un problema dentro de lo guardado (o de lo que trae un evento `storage`). */
export function borradorEn(json: string | null, slug: string): string {
  const t = borradoresDe(json)[slug];
  return typeof t === 'string' ? t : '';
}
export function leerBorradorIdea(slug: string): string {
  const t = borradores()[slug];
  return typeof t === 'string' ? t : '';
}
export function guardarBorradorIdea(slug: string, texto: string) {
  const todos = borradores();
  if (texto.trim()) todos[slug] = texto;
  else delete todos[slug];
  try {
    if (Object.keys(todos).length === 0) globalThis.localStorage?.removeItem(CLAVE_PROBLEMAS_BORRADORES);
    else globalThis.localStorage?.setItem(CLAVE_PROBLEMAS_BORRADORES, JSON.stringify(todos));
  } catch { /* sin almacenamiento: el texto sigue en el campo */ }
}
