// El simulacro (PROGRESO-V2 §6.3): estado que sobrevive a una recarga, corrección y entrega una sola vez.
import { CLAVE_SIMULACRO } from '../progreso/importar';
import { MAX_REPASAR } from '../progreso/esquema';
import type { RespuestaSimulacro, Simulacro } from '../progreso/acciones';
import { areaDe, temaDe } from './seleccion';
import type { PreguntaBanco } from './tipos';

export interface EstadoSimulacro {
  ids: string[];
  /** id → posición elegida en `o`. No se guarda si está bien: recién se sabe al entregar. */
  respuestas: Record<string, number>;
  marcadas: string[];
  minutos: number;
  empezoEn: number;
  venceEn: number;
}
export type Deposito = Pick<Storage, 'getItem' | 'setItem' | 'removeItem'>;
export type Entrega = Simulacro['entrega'];

export const crearSimulacro = (preguntas: PreguntaBanco[], minutos: number, ahora: number): EstadoSimulacro => ({
  ids: preguntas.map((q) => q.id), respuestas: {}, marcadas: [], minutos, empezoEn: ahora, venceEn: ahora + minutos * 60_000,
});
export const vencido = (s: EstadoSimulacro, ahora: number) => ahora >= s.venceEn;

/** `false` si no se pudo guardar: la pantalla avisa que recargar lo pierde. */
export function guardarSimulacro(d: Deposito | null, s: EstadoSimulacro): boolean {
  try { if (!d) return false; d.setItem(CLAVE_SIMULACRO, JSON.stringify(s)); return true; } catch { return false; }
}
export function leerSimulacro(d: Deposito | null): EstadoSimulacro | null {
  try {
    const x = JSON.parse(d?.getItem(CLAVE_SIMULACRO) ?? 'null') as EstadoSimulacro | null;
    const sano = x && Array.isArray(x.ids) && x.ids.length > 0 && x.ids.every((i) => typeof i === 'string') && Array.isArray(x.marcadas) &&
      typeof x.respuestas === 'object' && x.respuestas !== null && [x.minutos, x.empezoEn, x.venceEn].every(Number.isFinite) && x.minutos >= 1;
    return sano ? x : null;
  } catch { return null; }
}
export function borrarSimulacro(d: Deposito | null): void {
  try { d?.removeItem(CLAVE_SIMULACRO); } catch { /* sin almacenamiento */ }
}

export interface Corregido {
  resumen: Simulacro;
  respuestas: RespuestaSimulacro[];
  detalle: { q: PreguntaBanco; elegida: number | null; ok: boolean }[];
}

export function corregir(s: EstadoSimulacro, porId: Map<string, PreguntaBanco>, ahora: number, entrega: Entrega): Corregido {
  // si el tiempo ya venció, se entregó por tiempo y a la hora del vencimiento, aunque se corrija más tarde
  const fin = Math.min(ahora, s.venceEn);
  const detalle = s.ids.flatMap((id) => {
    const q = porId.get(id);
    if (!q) return []; // el contenido cambió mientras estaba abierto
    const elegida = s.respuestas[id] ?? null;
    return [{ q, elegida, ok: elegida === q.c }];
  });
  const porArea: Simulacro['porArea'] = {};
  const fallos = new Map<string, number>();
  for (const { q, ok } of detalle) {
    const a = (porArea[areaDe(q)] ??= { aciertos: 0, total: 0 });
    a.total++;
    if (ok) a.aciertos++;
    else fallos.set(temaDe(q.id), (fallos.get(temaDe(q.id)) ?? 0) + 1);
  }
  return {
    detalle,
    respuestas: detalle.map(({ q, elegida, ok }) => ({ id: q.id, ok, respondida: elegida !== null })),
    resumen: {
      en: new Date(fin).toISOString(),
      entrega: vencido(s, ahora) ? 'tiempo' : entrega,
      minutos: s.minutos,
      segundosUsados: Math.max(0, Math.min(s.minutos * 60, Math.round((fin - s.empezoEn) / 1000))),
      total: Math.max(1, detalle.length),
      aciertos: detalle.filter((x) => x.ok).length,
      sinResponder: detalle.filter((x) => x.elegida === null).length,
      porArea,
      repasar: [...fallos].sort((a, b) => b[1] - a[1] || (a[0] < b[0] ? -1 : 1)).slice(0, MAX_REPASAR).map(([t]) => t),
    },
  };
}

const entregados = new Set<number>();
/**
 * Idempotente: primero borra lo guardado y recién después devuelve qué registrar, una sola vez,
 * aunque coincidan el botón y el reloj. `null` si ya se entregó.
 */
export function entregar(d: Deposito | null, s: EstadoSimulacro, porId: Map<string, PreguntaBanco>, ahora: number, entrega: Entrega): Corregido | null {
  if (entregados.has(s.empezoEn)) return null;
  entregados.add(s.empezoEn);
  borrarSimulacro(d);
  return corregir(s, porId, ahora, entrega);
}
