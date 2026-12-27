// Progreso en el navegador: idb-keyval + suscripción para que las islas se actualicen (también entre pestañas).
import { del, get, set, update } from 'idb-keyval';
import { useSyncExternalStore } from 'react';
import { progresoVacio, type DatosPropio, type Progreso } from './esquema';
import * as acciones from './acciones';
import { calificarSync, crearPlanificador, type Nota } from './fsrs';
import { CLAVE_PROGRESO, CLAVE_PROGRESO_DANADO, CLAVE_PROGRESO_V1, leerCrudo, type Almacen } from './importar';
import { ErrorVersionFutura, interpretarProgreso, type Lectura } from './migrar';

export const almacenIdb: Almacen = {
  leer: (c) => get(c),
  escribir: (c, v) => set(c, v),
  borrar: (c) => del(c),
};

/**
 * Cómo está lo guardado: con `futuro` no se escribe; `danado` dura mientras exista la copia del dato dañado;
 * `ilegible` es que IndexedDB no se dejó leer y lo que se ve vacío no es el progreso real.
 */
export type EstadoGuardado = 'ok' | 'futuro' | 'danado' | 'ilegible';
let cache: Progreso | null = null;
let estado: EstadoGuardado = 'ok';
export const estadoGuardado = (): EstadoGuardado => estado;
let cargando: Promise<void> | null = null;
const oyentes = new Set<() => void>();
const canal = typeof BroadcastChannel !== 'undefined' ? new BroadcastChannel('campus-progreso') : null;

const notificar = () => oyentes.forEach((f) => f());
const estadoDe = (r: Lectura): EstadoGuardado => (r.estado === 'futuro' ? 'futuro' : r.estado === 'invalido' || r.estado === 'ajeno' ? 'danado' : 'ok');
const comoProgreso = (r: Lectura): Progreso => {
  if (r.estado === 'ok') return r.progreso;
  if (estadoDe(r) === 'danado') console.warn('[progreso] el progreso guardado no es válido; empiezo vacío', r.estado === 'invalido' ? r.problemas[0] : r.estado);
  return progresoVacio();
};
/** Base de una escritura: un progreso de una versión futura corta la transacción. */
const paraEscribir = (crudo: unknown): Progreso => {
  const r = interpretarProgreso(crudo);
  if (r.estado === 'futuro') throw new ErrorVersionFutura(r.version);
  return comoProgreso(r);
};

/** Se incrementa cuando termina una escritura: una lectura que arrancó antes ya trae datos viejos y no puede pisar la caché. */
let generacion = 0;

export async function recargar(): Promise<Progreso> {
  const g = generacion;
  try {
    const r = interpretarProgreso(await leerCrudo(almacenIdb));
    const conCopia = await hayCopiaDanada();
    if (g === generacion) { cache = comoProgreso(r); estado = conCopia && estadoDe(r) === 'ok' ? 'danado' : estadoDe(r); }
  } catch (e) {
    // IndexedDB bloqueado o sin espacio: sin esto la promesa queda rechazada para siempre y las islas se quedan en "Cargando…".
    console.warn('[progreso] no pude leer el progreso guardado', e);
    cache ??= progresoVacio();
    estado = 'ilegible';
  }
  notificar();
  return cache!;
}
function asegurarCarga() {
  if (!cache && !cargando) cargando = recargar().then(() => { cargando = null; });
}
if (canal) canal.onmessage = () => { void recargar(); };

export async function leerProgreso(): Promise<Progreso> {
  return cache ?? (await recargar());
}

/** Escritura atómica (transacción de idb-keyval): dos pestañas no se pisan a mitad de una escritura. */
export async function mutar(fn: (p: Progreso) => Progreso): Promise<Progreso> {
  await resguardarSiEstaDanado();
  const conCopia = await hayCopiaDanada();
  // sin v2 todavía, la base es el v1: se lee antes de abrir la transacción. Si otra pestaña migra en el medio, gana `viejo`.
  const base = (await get(CLAVE_PROGRESO)) === undefined ? await get(CLAVE_PROGRESO_V1) : undefined;
  let nuevo = progresoVacio();
  try {
    await update<unknown>(CLAVE_PROGRESO, (viejo) => { nuevo = fn(paraEscribir(viejo ?? base)); return nuevo; });
  } catch (e) {
    if (e instanceof ErrorVersionFutura) { estado = 'futuro'; notificar(); }
    throw e;
  }
  generacion++;
  cache = nuevo;
  estado = conCopia ? 'danado' : 'ok';
  notificar();
  canal?.postMessage('cambio');
  return nuevo;
}

const hayCopiaDanada = async () => (await get(CLAVE_PROGRESO_DANADO)) !== undefined;

/** Si lo guardado no pasa el esquema, se trata como vacío y la próxima escritura lo borraría: antes se guarda una copia aparte. */
async function resguardarSiEstaDanado() {
  const guardado = await leerCrudo(almacenIdb);
  if (estadoDe(interpretarProgreso(guardado)) !== 'danado') return;
  if ((await get(CLAVE_PROGRESO_DANADO)) === undefined) await set(CLAVE_PROGRESO_DANADO, guardado);
}

/** Después de importar, deshacer o reiniciar: vuelve a leer y avisa a las demás pestañas. */
export async function avisarCambioExterno() {
  await recargar();
  canal?.postMessage('cambio');
}

const suscribir = (cb: () => void) => { oyentes.add(cb); asegurarCarga(); return () => { oyentes.delete(cb); }; };

/** `null` mientras carga (y en el servidor). */
export function useProgreso(): Progreso | null {
  return useSyncExternalStore(suscribir, () => cache, () => null);
}
export function useEstadoGuardado(): EstadoGuardado {
  return useSyncExternalStore(suscribir, () => estado, () => 'ok');
}

// ---------- Acciones (la lógica, pura, está en acciones.ts) ----------
const hacer = (fn: (p: Progreso, ahora: Date) => Progreso) => {
  const ahora = new Date();
  return mutar((p) => fn(p, ahora));
};
export const registrarEjercicio = (id: string, ok: boolean) => hacer((p, t) => acciones.registrarEjercicio(p, id, ok, t));
export const registrarCaso = (id: string, resultado: acciones.ResultadoCaso) => hacer((p, t) => acciones.registrarCaso(p, id, resultado, t));
export const registrarPregunta = (id: string, ok: boolean) => hacer((p, t) => acciones.registrarPregunta(p, id, ok, t));
export const registrarRonda = (r: acciones.Ronda) => hacer((p, t) => acciones.registrarRonda(p, r, t));
export const registrarDesafio = (dia: string, r: { aciertos: number; total: number }) => hacer((p) => acciones.registrarDesafio(p, dia, r));
export const registrarSimulacro = (s: acciones.Simulacro, respuestas: acciones.RespuestaSimulacro[]) => hacer((p, t) => acciones.registrarSimulacro(p, s, respuestas, t));
export const marcarPaso = (proyecto: string, paso: string, hecho: boolean) => hacer((p, t) => acciones.marcarPaso(p, proyecto, paso, hecho, t));

export const cambiarCuaderno = (clave: string, cambio: acciones.CambioCuaderno) => hacer((p, t) => acciones.cambiarCuaderno(p, clave, cambio, t));
export const guardarPropio = (id: string, datos: DatosPropio) => hacer((p, t) => acciones.guardarPropio(p, id, datos, t));
export const borrarPropio = (id: string) => hacer((p) => acciones.borrarPropio(p, id));
export const anotarIdea = (slug: string, texto: string) => hacer((p, t) => acciones.anotarIdea(p, slug, texto, t));
export const marcarIdea = (slug: string, indice: number, noEstaba: boolean) => hacer((p, t) => acciones.marcarIdea(p, slug, indice, noEstaba, t));
export const pedirPista = (slug: string, numero: number) => hacer((p, t) => acciones.pedirPista(p, slug, numero, t));
export const pausarProblema = (slug: string) => hacer((p, t) => acciones.pausarProblema(p, slug, t));
export const verSalidas = (slug: string) => hacer((p, t) => acciones.verSalidas(p, slug, t));
export const resolverProblema = (slug: string) => hacer((p, t) => acciones.resolverProblema(p, slug, t));

export async function calificarTarjeta(id: string, nota: Nota) {
  const plan = await crearPlanificador();
  return hacer((p, t) => calificarSync(plan, p, id, nota, t));
}
