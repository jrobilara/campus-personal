// Lógica de cada acción como función pura (PROGRESO-V2.md §5). `store.ts` solo las envuelve con la escritura atómica.
import { MAX_REPASAR, MAX_SIMULACROS, type ModoTrivia, type Progreso, type ProgresoV2 } from './esquema';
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
