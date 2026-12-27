// Exportar, importar (reemplazo, no merge), deshacer, limpiar huérfanos y reiniciar (PROGRESO-JSON.md §4).
// Todo contra la interfaz `Almacen`: en producción idb-keyval, en Vitest un Map en memoria.
import { progresoVacio, type Progreso } from './esquema';
import { ErrorVersionFutura, interpretarProgreso } from './migrar';
import type { Catalogo } from './tipos';

export const CLAVE_PROGRESO = 'campus:progreso-v2';
/** Clave de la app v1: se lee, no se escribe. Así una pestaña vieja no puede pisar el progreso nuevo y queda de respaldo. */
export const CLAVE_PROGRESO_V1 = 'campus:progreso';
/** localStorage y sessionStorage de "Ponete a prueba": reiniciar también los borra. */
export const CLAVE_DESAFIO = 'campus:desafio';
export const CLAVE_SIMULACRO = 'campus:simulacro';
/** localStorage del borrador de "Inventá tu proyecto". */
export const CLAVE_INVENTAR = 'campus:inventar';
/** localStorage de las ideas de problemas a medio escribir: un mapa slug → texto. */
export const CLAVE_PROBLEMAS_BORRADORES = 'campus:problemas-borradores';
/** Copia del progreso guardado cuando no pasó el esquema, hecha antes de pisarlo con una escritura nueva. */
export const CLAVE_PROGRESO_DANADO = 'campus:progreso-danado';
export const CLAVE_ANTES = 'campus:progreso-antes-de-importar';

export interface Almacen {
  leer(clave: string): Promise<unknown>;
  escribir(clave: string, valor: unknown): Promise<void>;
  borrar(clave: string): Promise<void>;
}

/** Almacén en memoria (tests). */
export function almacenEnMemoria(inicial: Record<string, unknown> = {}): Almacen & { datos: Map<string, unknown> } {
  const datos = new Map<string, unknown>(Object.entries(inicial));
  return {
    datos,
    leer: async (c) => (datos.has(c) ? structuredClone(datos.get(c)) : undefined),
    escribir: async (c, v) => { datos.set(c, structuredClone(v)); },
    borrar: async (c) => { datos.delete(c); },
  };
}

/** Lo guardado tal cual: v2 y, solo si no hay v2, v1. Con v2 presente (aunque esté dañado) v1 ni se mira. */
export async function leerCrudo(almacen: Almacen): Promise<unknown> {
  return (await almacen.leer(CLAVE_PROGRESO)) ?? (await almacen.leer(CLAVE_PROGRESO_V1));
}

/** Lee el progreso guardado; si no hay o está dañado, devuelve uno vacío. No escribe. */
export async function leerProgresoDe(almacen: Almacen): Promise<Progreso> {
  const r = interpretarProgreso(await leerCrudo(almacen));
  return r.estado === 'ok' ? r.progreso : progresoVacio();
}

export class ErrorProgresoDanado extends Error {
  constructor() {
    super('El progreso guardado está dañado.');
    this.name = 'ErrorProgresoDanado';
  }
}

/**
 * Lo que se exporta se vuelve a leer del disco: si no se puede leer o está dañado, tira un error.
 * Nunca se descarga un archivo vacío como si fuera el progreso real.
 */
export async function leerParaExportar(almacen: Almacen): Promise<Progreso> {
  const r = interpretarProgreso(await leerCrudo(almacen));
  if (r.estado === 'ok') return r.progreso;
  if (r.estado === 'vacio') return progresoVacio();
  if (r.estado === 'futuro') throw new ErrorVersionFutura(r.version);
  throw new ErrorProgresoDanado();
}

export function exportarProgreso(p: Progreso, ahora: Date): { nombre: string; texto: string } {
  const d = ahora;
  const dia = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  return { nombre: `campus-progreso-${dia}.json`, texto: JSON.stringify({ ...p, exportadoEn: ahora.toISOString() }, null, 2) };
}

export interface ResumenImport {
  tarjetas: number;
  dias: number;
  preguntas: number;
  simulacros: number;
  proyectos: number;
  cuadernos: number;
  propios: number;
  problemas: number;
  exportadoEn: string | null;
  huerfanos: number;
}
export type Analisis = { ok: true; progreso: Progreso; resumen: ResumenImport } | { ok: false; error: string };

/** Pasos 1 a 4 de §4.2: no escribe nada. */
export function analizarImport(texto: string, catalogo?: Catalogo): Analisis {
  let crudo: unknown;
  try {
    crudo = JSON.parse(texto);
  } catch {
    return { ok: false, error: 'El archivo no es un JSON válido.' };
  }
  const r = interpretarProgreso(crudo);
  if (r.estado === 'ok') return { ok: true, progreso: r.progreso, resumen: resumir(r.progreso, catalogo) };
  if (r.estado === 'futuro') return { ok: false, error: `El archivo es de una versión más nueva de la app (v${r.version}). Actualizá la página e intentá de nuevo.` };
  if (r.estado === 'invalido') return { ok: false, error: `El archivo tiene datos inválidos:\n${r.problemas.join('\n')}` };
  return { ok: false, error: 'Este archivo no es un progreso del campus.' };
}

export function resumir(p: Progreso, catalogo?: Catalogo): ResumenImport {
  return {
    tarjetas: Object.keys(p.tarjetas).length,
    dias: Object.keys(p.diasDeEstudio).length,
    preguntas: Object.keys(p.trivia.preguntas).length,
    simulacros: p.simulacros.length,
    proyectos: Object.keys(p.proyectos).length,
    cuadernos: Object.keys(p.cuadernos).length,
    propios: Object.keys(p.propios).length,
    problemas: Object.keys(p.problemas).length,
    exportadoEn: p.exportadoEn,
    huerfanos: catalogo ? contarHuerfanos(p, catalogo) : 0,
  };
}

/** Lo que se guarda para "Deshacer": el progreso interpretado; si está dañado, el dato crudo (no se pierde). */
async function copiaDelActual(almacen: Almacen): Promise<unknown> {
  const crudo = await leerCrudo(almacen);
  const r = interpretarProgreso(crudo);
  if (r.estado === 'futuro') throw new ErrorVersionFutura(r.version);
  if (r.estado === 'ok') return r.progreso;
  return r.estado === 'vacio' ? progresoVacio() : crudo;
}

/** Paso 6: guarda una copia del progreso actual y después escribe el importado (con exportadoEn: null). */
export async function confirmarImport(progreso: Progreso, almacen: Almacen): Promise<void> {
  // sin progreso previo también se guarda una copia (vacía): así "Deshacer" siempre vuelve al estado de antes
  await almacen.escribir(CLAVE_ANTES, await copiaDelActual(almacen));
  await almacen.escribir(CLAVE_PROGRESO, { ...progreso, exportadoEn: null });
}

/** Análisis + confirmación en un paso (lo usan los tests). Si el análisis falla, el almacén no se toca. */
export async function importarProgreso(texto: string, almacen: Almacen, _ahora: Date, catalogo?: Catalogo): Promise<Analisis> {
  const a = analizarImport(texto, catalogo);
  if (a.ok) await confirmarImport(a.progreso, almacen);
  return a;
}

export async function hayCopiaPrevia(almacen: Almacen): Promise<boolean> {
  return (await almacen.leer(CLAVE_ANTES)) !== undefined;
}
export async function deshacerImportacion(almacen: Almacen): Promise<boolean> {
  const copia = await almacen.leer(CLAVE_ANTES);
  if (copia === undefined) return false;
  const actual = interpretarProgreso(await leerCrudo(almacen));
  if (actual.estado === 'futuro') throw new ErrorVersionFutura(actual.version);
  // la copia puede ser un v1 guardado antes de actualizar: se interpreta y va a la clave v2
  const r = interpretarProgreso(copia);
  await almacen.escribir(CLAVE_PROGRESO, r.estado === 'ok' ? r.progreso : copia);
  await almacen.borrar(CLAVE_ANTES);
  return true;
}
/** Borra también v1: si quedara, el progreso viejo reaparecería al recargar. */
export async function reiniciarProgreso(almacen: Almacen): Promise<void> {
  // lo que escribió una versión más nueva no se puede leer acá, así que tampoco se borra
  const actual = interpretarProgreso(await leerCrudo(almacen));
  if (actual.estado === 'futuro') throw new ErrorVersionFutura(actual.version);
  // v1 primero: si algo falla a mitad, queda lo nuevo y no reaparece lo viejo
  for (const c of [CLAVE_PROGRESO_V1, CLAVE_PROGRESO, CLAVE_ANTES, CLAVE_PROGRESO_DANADO]) await almacen.borrar(c);
  try {
    globalThis.localStorage?.removeItem(CLAVE_DESAFIO);
    globalThis.localStorage?.removeItem(CLAVE_INVENTAR);
    globalThis.localStorage?.removeItem(CLAVE_PROBLEMAS_BORRADORES);
    globalThis.sessionStorage?.removeItem(CLAVE_SIMULACRO);
  } catch { /* almacenamiento bloqueado: no hay nada que borrar */ }
}

function idsDelCatalogo(c: Catalogo) {
  return {
    tarjetas: new Set(c.tarjetas.map((t) => t.id)),
    ejercicios: new Set(c.ejercicios.map((t) => t.id)),
    casos: new Set(c.casos.map((t) => t.id)),
    preguntas: new Set(c.preguntas.map((t) => t.id)),
    proyectos: new Map(c.proyectos.map((x) => [x.id, new Set(x.pasos)])),
  };
}
export function contarHuerfanos(p: Progreso, c: Catalogo): number {
  const ids = idsDelCatalogo(c);
  const fuera = (o: object, ok: Set<string>) => Object.keys(o).filter((k) => !ok.has(k)).length;
  return (
    fuera(p.tarjetas, ids.tarjetas) +
    fuera(p.ejercicios, ids.ejercicios) +
    fuera(p.casos, ids.casos) +
    fuera(p.trivia.preguntas, ids.preguntas) +
    Object.entries(p.proyectos).reduce((n, [slug, x]) => {
      const pasos = ids.proyectos.get(slug);
      return n + (pasos ? x.hechos.filter((h) => !pasos.has(h)).length : 1);
    }, 0)
  );
}
/** Lo que conoce cualquiera de los dos catálogos: la copia instalada y la publicada pueden ir desfasadas. */
export function unirCatalogos(a: Catalogo, b: Catalogo): Catalogo {
  const proyectos = new Map(a.proyectos.map((x) => [x.id, x]));
  for (const x of b.proyectos) proyectos.set(x.id, { ...x, pasos: [...new Set([...(proyectos.get(x.id)?.pasos ?? []), ...x.pasos])] });
  return {
    areas: a.areas,
    temas: a.temas,
    tarjetas: [...a.tarjetas, ...b.tarjetas],
    ejercicios: [...a.ejercicios, ...b.ejercicios],
    casos: [...a.casos, ...b.casos],
    preguntas: [...a.preguntas, ...b.preguntas],
    proyectos: [...proyectos.values()],
    problemas: [...new Map([...(a.problemas ?? []), ...(b.problemas ?? [])].map((x) => [x.id, x])).values()],
  };
}
/** El historial (simulacros, récords, desafíos) no se limpia. Cuadernos, proyectos propios y problemas tampoco: son textos del usuario. */
export function limpiarHuerfanos(p: Progreso, c: Catalogo): Progreso {
  const ids = idsDelCatalogo(c);
  const filtrar = <T,>(o: Record<string, T>, ok: { has(k: string): boolean }) => Object.fromEntries(Object.entries(o).filter(([k]) => ok.has(k)));
  return {
    ...p,
    tarjetas: filtrar(p.tarjetas, ids.tarjetas),
    revlog: p.revlog.filter((r) => ids.tarjetas.has(r.tarjeta)),
    ejercicios: filtrar(p.ejercicios, ids.ejercicios),
    casos: filtrar(p.casos, ids.casos),
    trivia: { ...p.trivia, preguntas: filtrar(p.trivia.preguntas, ids.preguntas) },
    proyectos: Object.fromEntries(
      Object.entries(filtrar(p.proyectos, ids.proyectos)).map(([slug, x]) => [slug, { ...x, hechos: x.hechos.filter((h) => ids.proyectos.get(slug)!.has(h)) }]),
    ),
  };
}
