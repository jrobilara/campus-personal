// Qué preguntas tocan (PROGRESO-V2 §6). Todo puro: la semilla y el día llegan de afuera.
import { fnv1a, mezclar } from '../lib/mezcla';
import { CLAVE_DESAFIO } from '../progreso/importar';
import type { Progreso } from '../progreso/esquema';
import type { PreguntaBanco } from './tipos';

export { CLAVE_DESAFIO as CLAVE_PARA_PRUEBA };
export const CANTIDAD_DESAFIO = 5;

export const temaDe = (id: string) => id.split('#')[0]!;
export const areaDe = (q: Pick<PreguntaBanco, 'id' | 'area'>) => q.area ?? q.id.split('/')[0]!;

/**
 * Las 5 del día: cada pregunta se puntúa sola con `dia|id`, así el orden del banco no importa.
 * `congelados` son los ids elegidos antes en el mismo día: se respetan y solo se completa lo que falte.
 * Con menos de 5 preguntas en el banco no hay desafío.
 */
export function elegirDesafio(banco: PreguntaBanco[], dia: string, congelados: string[] = []): PreguntaBanco[] {
  if (banco.length < CANTIDAD_DESAFIO) return [];
  const porId = new Map(banco.map((q) => [q.id, q]));
  const elegidas = [...new Set(congelados)].flatMap((id) => porId.get(id) ?? []).slice(0, CANTIDAD_DESAFIO);
  const usadas = new Set(elegidas.map((q) => q.id));
  const areas = new Set(elegidas.map(areaDe));
  const orden = banco
    .filter((q) => !usadas.has(q.id))
    .map((q) => ({ q, n: fnv1a(`${dia}|${q.id}`) }))
    .sort((a, b) => a.n - b.n || (a.q.id < b.q.id ? -1 : 1))
    .map((x) => x.q);
  // una por área mientras queden áreas sin usar; si no alcanzan, se completa por puntaje
  for (const soloAreasNuevas of [true, false]) {
    for (const q of orden) {
      if (elegidas.length === CANTIDAD_DESAFIO) return elegidas;
      if (usadas.has(q.id) || (soloAreasNuevas && areas.has(areaDe(q)))) continue;
      elegidas.push(q);
      usadas.add(q.id);
      areas.add(areaDe(q));
    }
  }
  return elegidas;
}

export interface Filtro { areas?: string[]; tema?: string }
export const filtrar = (banco: PreguntaBanco[], { areas, tema }: Filtro) =>
  banco.filter((q) => (tema ? temaDe(q.id) === tema : !areas?.length || areas.includes(areaDe(q))));

/** Reparte `cantidad` entre las áreas lo más parejo posible; `grupos` ya viene ordenado por prioridad. */
function repartir(grupos: PreguntaBanco[][], cantidad: number): PreguntaBanco[] {
  const salida: PreguntaBanco[] = [];
  for (let vuelta = 0; salida.length < cantidad && grupos.some((g) => vuelta < g.length); vuelta++) {
    for (const g of grupos) if (vuelta < g.length && salida.length < cantidad) salida.push(g[vuelta]!);
  }
  return salida;
}

function porAreaMezcladas(banco: PreguntaBanco[], semilla: number, prioridad: (q: PreguntaBanco) => number): PreguntaBanco[][] {
  const areas = new Map<string, PreguntaBanco[]>();
  for (const q of mezclar([...banco].sort((a, b) => (a.id < b.id ? -1 : 1)), semilla)) {
    const a = areaDe(q);
    areas.set(a, [...(areas.get(a) ?? []), q]);
  }
  // el orden entre áreas también se mezcla: el resto de la división no cae siempre en las mismas
  return mezclar([...areas.values()], semilla + 1).map((g) => g.sort((a, b) => prioridad(a) - prioridad(b)));
}

/** Trivia: dentro de cada área van primero las falladas la última vez, después las nunca vistas y después el resto. */
export function elegirRonda(
  banco: PreguntaBanco[], opciones: Filtro & { cantidad: number; semilla: number }, preguntas: Progreso['trivia']['preguntas'],
): PreguntaBanco[] {
  const prioridad = (q: PreguntaBanco) => (preguntas[q.id]?.ultimoResultado === 'error' ? 0 : preguntas[q.id] ? 2 : 1);
  const elegidas = repartir(porAreaMezcladas(filtrar(banco, opciones), opciones.semilla, prioridad), opciones.cantidad);
  return mezclar(elegidas, opciones.semilla + 2);
}

/** Simulacro: parejo por área y sin mirar el historial, porque mide. */
export function elegirSimulacro(banco: PreguntaBanco[], opciones: Filtro & { cantidad: number; semilla: number }): PreguntaBanco[] {
  const elegidas = repartir(porAreaMezcladas(filtrar(banco, opciones), opciones.semilla, () => 0), opciones.cantidad);
  return mezclar(elegidas, opciones.semilla + 2);
}

/** Orden en que se ven las 4 opciones (posiciones de `o`). */
export const ordenOpciones = (id: string, semilla: number): number[] => mezclar([0, 1, 2, 3], fnv1a(`${id}|${semilla}`));

// ---------- Desafío congelado (localStorage) ----------
/** Los ids ya elegidos hoy. Si el almacenamiento falla o trae basura, sigue sin congelar. */
export function leerCongelado(dia: string): string[] {
  try {
    const x = JSON.parse(globalThis.localStorage?.getItem(CLAVE_DESAFIO) ?? 'null') as { dia?: unknown; ids?: unknown } | null;
    return x?.dia === dia && Array.isArray(x.ids) ? x.ids.filter((i): i is string => typeof i === 'string') : [];
  } catch { return []; }
}
export function congelar(dia: string, ids: string[]): void {
  try { globalThis.localStorage?.setItem(CLAVE_DESAFIO, JSON.stringify({ dia, ids })); } catch { /* sin almacenamiento */ }
}
