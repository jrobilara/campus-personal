// Selección de tarjetas para el repaso de hoy (PROGRESO-JSON.md §3.1). Módulo puro.
import type { Catalogo, CatalogoTarjeta } from './tipos';
import type { Progreso } from './esquema';
import type { Areas } from './ajustes';
import { diaLocal, finDelDia } from './fechas';

export interface Filtro { tema?: string; area?: string }
export interface Cola {
  /** vencidas ya (dueAt ≤ ahora), ordenadas por dueAt */
  vencidas: CatalogoTarjeta[];
  /** en aprendizaje o repaso con dueAt más tarde hoy */
  masTarde: CatalogoTarjeta[];
  /** nuevas que entran hoy (respetando el límite diario, salvo en modo tema) */
  nuevas: CatalogoTarjeta[];
  /** nuevas que quedan fuera por el límite diario */
  nuevasFuera: number;
  /** nuevas que no entran porque su área está en pausa (no cuentan en `nuevasFuera`) */
  nuevasEnPausa: number;
}

/** Cuántas tarjetas nuevas se calificaron hoy (revlog de hoy con state 0). */
export function nuevasCalificadasHoy(p: Progreso, ahora: Date): number {
  const hoy = diaLocal(ahora);
  return p.revlog.filter((r) => r.log.state === 0 && diaLocal(new Date(r.log.reviewTime)) === hoy).length;
}

/**
 * Orden de las nuevas según las áreas elegidas: primero una por área en "primero" y por vuelta, después las normales.
 * La vuelta cuenta lo ya calificado hoy: si no, cada recálculo arrancaría por la misma área y la última no saldría nunca.
 */
function ordenarPorAreas(cat: Catalogo, p: Progreso, ahora: Date, nuevas: CatalogoTarjeta[], areas: Areas): CatalogoTarjeta[] {
  const hoy = diaLocal(ahora);
  const areaDe = new Map(cat.tarjetas.map((t) => [t.id, t.area]));
  const yaHoy = new Map<string, number>();
  for (const r of p.revlog) {
    const a = areaDe.get(r.tarjeta);
    if (a && r.log.state === 0 && diaLocal(new Date(r.log.reviewTime)) === hoy) yaHoy.set(a, (yaHoy.get(a) ?? 0) + 1);
  }
  const primero = cat.areas.filter((a) => areas[a.id] === 'primero').sort((a, b) => a.orden - b.orden);
  // turno = en qué vuelta del día cae cada tarjeta; a igual turno manda el orden de las áreas
  const conTurno = primero.flatMap((a, orden) =>
    nuevas.filter((t) => t.area === a.id).map((t, i) => ({ t, turno: (yaHoy.get(a.id) ?? 0) + i, orden })),
  );
  conTurno.sort((a, b) => a.turno - b.turno || a.orden - b.orden);
  const elegidas = new Set(conTurno.map((x) => x.t.id));
  return [...conTurno.map((x) => x.t), ...nuevas.filter((t) => !elegidas.has(t.id) && areas[t.area] !== 'pausa')];
}

export function construirCola(cat: Catalogo, p: Progreso, ahora: Date, nuevasPorDia: number, filtro: Filtro = {}, areas: Areas = {}): Cola {
  const candidatas = cat.tarjetas.filter((t) => (!filtro.tema || t.tema === filtro.tema) && (!filtro.area || t.area === filtro.area));
  const fin = finDelDia(ahora).getTime();
  const venc: { t: CatalogoTarjeta; due: number }[] = [];
  const mas: { t: CatalogoTarjeta; due: number }[] = [];
  const nuevas: CatalogoTarjeta[] = [];
  for (const t of candidatas) {
    const e = p.tarjetas[t.id];
    if (!e) { nuevas.push(t); continue; }
    const due = new Date(e.card.dueAt).getTime();
    if (due <= ahora.getTime()) venc.push({ t, due });
    else if (due <= fin) mas.push({ t, due });
  }
  const orden = (a: { due: number }, b: { due: number }) => a.due - b.due;
  venc.sort(orden);
  mas.sort(orden);
  const limite = filtro.tema ? Infinity : Math.max(0, nuevasPorDia - nuevasCalificadasHoy(p, ahora));
  // con filtro de tema o de área se repasa lo pedido, aunque esté en pausa
  const conAreas = !filtro.tema && !filtro.area && Object.keys(areas).length > 0;
  const enOrden = conAreas ? ordenarPorAreas(cat, p, ahora, nuevas, areas) : nuevas;
  const entran = limite === Infinity ? enOrden : enOrden.slice(0, limite);
  return {
    vencidas: venc.map((x) => x.t),
    masTarde: mas.map((x) => x.t),
    nuevas: entran,
    nuevasFuera: enOrden.length - entran.length,
    nuevasEnPausa: nuevas.length - enOrden.length,
  };
}

/** Número del contador "Para hoy": vencidas + más tarde hoy + nuevas que entran. */
export function contarParaHoy(c: Cola): number {
  return c.vencidas.length + c.masTarde.length + c.nuevas.length;
}
