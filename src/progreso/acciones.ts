// Lógica de cada acción como función pura (PROGRESO-V2.md §5 y CONTRATO-V3.md §2). `store.ts` solo las envuelve con la escritura atómica.
import type { z } from 'astro/zod';
import {
  esquemaCuaderno, esquemaEstadoProblema, esquemaPropio, MAX_REPASAR, MAX_SIMULACROS, RE_ID_PROPIO,
  type Cuaderno, type DatosPropio, type Esperado, type EstadoProblema, type Medicion, type ModoTrivia, type Nota,
  type Progreso, type ProgresoV2,
} from './esquema';
import { diaLocal } from './fechas';

export type ResultadoCaso = 'bien' | 'regular' | 'mal';
export type Simulacro = ProgresoV2['simulacros'][number];
export interface RespuestaSimulacro { id: string; ok: boolean; respondida: boolean }
export interface Ronda { modo: ModoTrivia | null; aciertos: number; total: number; racha: number }

export function sumarDia(p: Progreso, ahora: Date, cuanto = 1): Progreso['diasDeEstudio'] {
  if (cuanto <= 0) return p.diasDeEstudio;
  const d = diaLocal(ahora);
  return { ...p.diasDeEstudio, [d]: (p.diasDeEstudio[d] ?? 0) + cuanto };
}

const intento = (prev: { intentos: number; aciertos: number } | undefined, ok: boolean, ahora: Date) => ({
  intentos: (prev?.intentos ?? 0) + 1,
  aciertos: (prev?.aciertos ?? 0) + (ok ? 1 : 0),
  ultimoResultado: ok ? ('acierto' as const) : ('error' as const),
  ultimoEn: ahora.toISOString(),
});

export function registrarEjercicio(p: Progreso, id: string, ok: boolean, ahora: Date): Progreso {
  return { ...p, ejercicios: { ...p.ejercicios, [id]: intento(p.ejercicios[id], ok, ahora) }, diasDeEstudio: sumarDia(p, ahora) };
}

const PUNTOS = { bien: 2, regular: 1, mal: 0 } as const;
export function registrarCaso(p: Progreso, id: string, resultado: ResultadoCaso, ahora: Date): Progreso {
  const prev = p.casos[id];
  const mejor = prev && PUNTOS[prev.mejorResultado] >= PUNTOS[resultado] ? prev.mejorResultado : resultado;
  return {
    ...p,
    casos: { ...p.casos, [id]: { intentos: (prev?.intentos ?? 0) + 1, mejorResultado: mejor, ultimoResultado: resultado, ultimoEn: ahora.toISOString() } },
    diasDeEstudio: sumarDia(p, ahora),
  };
}

export function registrarPregunta(p: Progreso, id: string, ok: boolean, ahora: Date): Progreso {
  const preguntas = { ...p.trivia.preguntas, [id]: intento(p.trivia.preguntas[id], ok, ahora) };
  return { ...p, trivia: { ...p.trivia, preguntas }, diasDeEstudio: sumarDia(p, ahora) };
}

export function registrarRonda(p: Progreso, r: Ronda, ahora: Date): Progreso {
  const records = { ...p.trivia.records };
  const previo = r.modo ? records[r.modo] : undefined;
  // gana el de más aciertos; si empatan, queda el más viejo
  if (r.modo && r.total > 0 && (!previo || r.aciertos > previo.aciertos)) records[r.modo] = { aciertos: r.aciertos, total: r.total, en: ahora.toISOString() };
  return { ...p, trivia: { ...p.trivia, records, rondas: p.trivia.rondas + 1, mejorRacha: Math.max(p.trivia.mejorRacha, r.racha) } };
}

export function registrarDesafio(p: Progreso, dia: string, r: { aciertos: number; total: number }): Progreso {
  if (p.trivia.desafios[dia]) return p;
  return { ...p, trivia: { ...p.trivia, desafios: { ...p.trivia.desafios, [dia]: { aciertos: r.aciertos, total: r.total } } } };
}

export function registrarSimulacro(p: Progreso, s: Simulacro, respuestas: RespuestaSimulacro[], ahora: Date): Progreso {
  const respondidas = respuestas.filter((r) => r.respondida);
  const preguntas = { ...p.trivia.preguntas };
  for (const r of respondidas) preguntas[r.id] = intento(preguntas[r.id], r.ok, ahora);
  return {
    ...p,
    trivia: { ...p.trivia, preguntas },
    simulacros: [...p.simulacros, { ...s, repasar: s.repasar.slice(0, MAX_REPASAR) }].slice(-MAX_SIMULACROS),
    diasDeEstudio: sumarDia(p, ahora, respondidas.length),
  };
}

export function marcarPaso(p: Progreso, proyecto: string, paso: string, hecho: boolean, ahora: Date): Progreso {
  const antes = p.proyectos[proyecto]?.hechos ?? [];
  if (antes.includes(paso) === hecho) return p;
  const hechos = hecho ? [...antes, paso] : antes.filter((x) => x !== paso);
  return {
    ...p,
    proyectos: { ...p.proyectos, [proyecto]: { hechos, actualizadoEn: ahora.toISOString() } },
    diasDeEstudio: hecho ? sumarDia(p, ahora) : p.diasDeEstudio,
  };
}

// ---------- v3: cuadernos, proyectos propios y problemas ----------
// Cada acción toca solo su campo (dos pestañas no se pisan) y, si no cambia nada, devuelve el mismo `p`.

/** Lo que se iba a guardar no pasa el esquema: no se escribe (guardarlo dejaría TODO el progreso como dañado). */
export class ErrorDatoInvalido extends Error {
  constructor(readonly detalle: string) {
    super(`No pude guardar: ${detalle}`);
    this.name = 'ErrorDatoInvalido';
  }
}
function validar<T>(esquema: z.ZodType<T>, dato: T): T {
  const r = esquema.safeParse(dato);
  if (!r.success) throw new ErrorDatoInvalido(r.error.issues.slice(0, 3).map((i) => `${i.path.map(String).join('.') || 'dato'}: ${i.message}`).join('; '));
  return r.data;
}

export type CambioCuaderno =
  | { tipo: 'agregar-esperado' | 'editar-esperado'; renglon: Esperado }
  | { tipo: 'agregar-medicion' | 'editar-medicion'; renglon: Medicion }
  | { tipo: 'agregar-nota' | 'editar-nota'; renglon: Nota }
  | { tipo: 'borrar-esperado' | 'borrar-medicion' | 'borrar-nota'; id: string }
  | { tipo: 'cerrar'; campos: Partial<Pick<Cuaderno, 'horas' | 'usd' | 'distinto' | 'cambiaria'>> };

/** `null` = no hay nada que cambiar. Agregar un id que ya está (doble clic) o editar uno borrado no hace nada. */
function aplicar(c: Cuaderno, x: CambioCuaderno): Partial<Cuaderno> | null {
  if (x.tipo === 'cerrar') {
    const campos = Object.fromEntries(Object.entries(x.campos).filter(([k, v]) => v !== undefined && v !== c[k as keyof Cuaderno]));
    return Object.keys(campos).length ? campos : null;
  }
  const [verbo, cual] = x.tipo.split('-') as ['agregar' | 'editar' | 'borrar', 'esperado' | 'medicion' | 'nota'];
  const campo = ({ esperado: 'esperado', medicion: 'mediciones', nota: 'notas' } as const)[cual];
  const lista: { id: string }[] = c[campo];
  const id = 'renglon' in x ? x.renglon.id : x.id;
  const esta = lista.some((r) => r.id === id);
  if (verbo === 'agregar' ? esta : !esta) return null;
  const nueva = !('renglon' in x) ? lista.filter((r) => r.id !== id) : verbo === 'agregar' ? [...lista, x.renglon] : lista.map((r) => (r.id === id ? x.renglon : r));
  return { [campo]: nueva };
}

export function cambiarCuaderno(p: Progreso, clave: string, cambio: CambioCuaderno, ahora: Date): Progreso {
  // un propio borrado en otra pestaña no recibe un cuaderno que ya nadie puede ver
  if (clave.startsWith('mio-') && !p.propios[clave]) throw new ErrorDatoInvalido('este proyecto ya no existe. Copiá lo que escribiste antes de salir.');
  const t = ahora.toISOString();
  const antes: Cuaderno = p.cuadernos[clave] ?? { esperado: [], mediciones: [], notas: [], horas: null, usd: null, distinto: '', cambiaria: '', creadoEn: t, actualizadoEn: t };
  const parcial = aplicar(antes, cambio);
  if (!parcial) return p;
  const cuaderno = validar(esquemaCuaderno, { ...antes, ...parcial, actualizadoEn: t });
  const suma = cambio.tipo === 'agregar-medicion' || cambio.tipo === 'agregar-nota';
  return { ...p, cuadernos: { ...p.cuadernos, [clave]: cuaderno }, diasDeEstudio: suma ? sumarDia(p, ahora) : p.diasDeEstudio };
}

export function guardarPropio(p: Progreso, id: string, datos: DatosPropio, ahora: Date): Progreso {
  if (!RE_ID_PROPIO.test(id)) throw new ErrorDatoInvalido(`id de proyecto propio inválido: "${id}"`);
  const t = ahora.toISOString();
  const propio = validar(esquemaPropio, { ...datos, creadoEn: p.propios[id]?.creadoEn ?? t, actualizadoEn: t });
  return { ...p, propios: { ...p.propios, [id]: propio } };
}

/** Se lleva su cuaderno. */
export function borrarPropio(p: Progreso, id: string): Progreso {
  if (!p.propios[id]) return p;
  const { [id]: _propio, ...propios } = p.propios;
  const { [id]: _cuaderno, ...cuadernos } = p.cuadernos;
  return { ...p, propios, cuadernos };
}

function cambiarProblema(p: Progreso, slug: string, ahora: Date, cambio: (e: EstadoProblema) => Partial<EstadoProblema> | null): Progreso {
  const antes: EstadoProblema = p.problemas[slug] ?? { ideas: [], pistas: 0, vioSalidas: false, estado: 'abierto', actualizadoEn: ahora.toISOString() };
  const parcial = cambio(antes);
  if (!parcial) return p;
  const nuevo = validar(esquemaEstadoProblema, { ...antes, ...parcial, actualizadoEn: ahora.toISOString() });
  return { ...p, problemas: { ...p.problemas, [slug]: nuevo } };
}

/** Volver a trabajarlo lo saca de la pausa; resuelto sigue resuelto. */
const retomar = (e: EstadoProblema) => (e.estado === 'pausa' ? { estado: 'abierto' as const } : null);

/** Anotar en un problema en pausa lo retoma. La misma idea que la última (llega de dos pestañas) no se repite. */
export const anotarIdea = (p: Progreso, slug: string, texto: string, ahora: Date): Progreso =>
  cambiarProblema(p, slug, ahora, (e) => {
    const idea = texto.trim();
    if (!idea) return null;
    if (e.ideas.at(-1)?.texto.trim() === idea) return retomar(e);
    return { ideas: [...e.ideas, { texto, en: ahora.toISOString(), noEstaba: false }], ...retomar(e) };
  });

/** "Esta idea mía no estaba en las salidas". `indice` es la posición en `ideas`. */
export const marcarIdea = (p: Progreso, slug: string, indice: number, noEstaba: boolean, ahora: Date): Progreso =>
  cambiarProblema(p, slug, ahora, (e) =>
    e.ideas[indice] && e.ideas[indice].noEstaba !== noEstaba ? { ideas: e.ideas.map((x, i) => (i === indice ? { ...x, noEstaba } : x)) } : null,
  );

/** `numero` es cuántas pistas quedan a la vista (1 para la primera): pedir la misma desde dos pestañas cuenta una. */
export const pedirPista = (p: Progreso, slug: string, numero: number, ahora: Date): Progreso =>
  cambiarProblema(p, slug, ahora, (e) => (numero > e.pistas ? { pistas: numero, ...retomar(e) } : retomar(e)));

/** Resuelto es el final: no vuelve a pausa. */
export const pausarProblema = (p: Progreso, slug: string, ahora: Date): Progreso =>
  cambiarProblema(p, slug, ahora, (e) => (e.estado === 'abierto' ? { estado: 'pausa' } : null));

export const verSalidas = (p: Progreso, slug: string, ahora: Date): Progreso =>
  cambiarProblema(p, slug, ahora, (e) => (e.vioSalidas ? retomar(e) : { vioSalidas: true, ...retomar(e) }));

export function resolverProblema(p: Progreso, slug: string, ahora: Date): Progreso {
  const q = cambiarProblema(p, slug, ahora, (e) => (e.estado === 'resuelto' ? null : { estado: 'resuelto' }));
  return q === p ? p : { ...q, diasDeEstudio: sumarDia(p, ahora) };
}
