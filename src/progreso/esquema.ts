// Formato del progreso: v1 (PROGRESO-JSON.md §2.2) y v2 (PROGRESO-V2.md §2). Módulo puro: no importa nada del navegador ni de astro:content.
import { z } from 'astro/zod';

const RE_ID_GLOBAL = /^[a-z0-9]+(?:-[a-z0-9]+)*\/[a-z0-9]+(?:-[a-z0-9]+)*#[tecpq]-[a-z0-9]+(?:-[a-z0-9]+)*$/;
const RE_DIA = /^\d{4}-\d{2}-\d{2}$/;
const iso = z.iso.datetime({ offset: true });

const idGlobal = z.string().regex(RE_ID_GLOBAL);

/** Card de ts-fsrs 6 serializado (fechas como string ISO). looseObject: tolera campos nuevos de versiones futuras. */
export const esquemaCardSerializado = z.looseObject({
  stability: z.number().nonnegative(),
  stabilityFast: z.number().nonnegative(),
  difficulty: z.number().nonnegative(),
  dueAt: iso,
  lastReviewAt: iso.nullable(),
  state: z.number().int().min(0).max(3),
  scheduleStatus: z.string(),
  cardId: z.string(),
  reps: z.number().int().nonnegative(),
  lapses: z.number().int().nonnegative(),
  scheduledDays: z.number().nonnegative(),
  learningStep: z.number().int().nonnegative(),
});

export const esquemaRevlogSerializado = z.looseObject({
  rating: z.number().int().min(1).max(4),
  state: z.number().int().min(0).max(3),
  reviewTime: iso,
  dueAt: iso,
  lastReviewAt: iso.nullable(),
  stability: z.number(),
  stabilityFast: z.number(),
  difficulty: z.number(),
  scheduledDays: z.number(),
  learningStep: z.number().int(),
  scheduleStatus: z.string(),
  cardId: z.string(),
});

const resultadoCaso = z.enum(['bien', 'regular', 'mal']);

/** Campos de v1 sin `version`: los comparten los dos formatos. */
const camposV1 = {
  app: z.literal('campus-personal'),
  exportadoEn: iso.nullable(),
  fsrs: z.object({ libreria: z.string(), modelo: z.string() }),
  tarjetas: z.record(idGlobal, z.object({ card: esquemaCardSerializado })),
  revlog: z.array(z.object({ tarjeta: idGlobal, log: esquemaRevlogSerializado })),
  ejercicios: z
    .record(
      idGlobal,
      z.object({
        intentos: z.number().int().min(1),
        aciertos: z.number().int().min(0),
        ultimoResultado: z.enum(['acierto', 'error']),
        ultimoEn: iso,
      }),
    )
    .refine((r) => Object.values(r).every((e) => e.aciertos <= e.intentos), 'aciertos no puede superar intentos'),
  casos: z.record(
    idGlobal,
    z.object({ intentos: z.number().int().min(1), mejorResultado: resultadoCaso, ultimoResultado: resultadoCaso, ultimoEn: iso }),
  ),
  diasDeEstudio: z.record(z.string().regex(RE_DIA), z.number().int().min(1)),
};

type CamposConIds = { tarjetas: object; ejercicios: object; casos: object; revlog: { tarjeta: string }[] };
function revisarPrefijosV1(p: CamposConIds, ctx: z.RefinementCtx) {
  // Prefijo por colección: t- en tarjetas, e- en ejercicios, c- en casos.
  const prefijo = (coleccion: string, ids: string[], pref: string) =>
    ids.forEach((id) => {
      if (!id.split('#')[1]?.startsWith(`${pref}-`)) {
        ctx.addIssue({ code: 'custom', path: [coleccion, id], message: `el id tiene que ser de ${coleccion} (empieza con "${pref}-" después del #)` });
      }
    });
  prefijo('tarjetas', Object.keys(p.tarjetas), 't');
  prefijo('ejercicios', Object.keys(p.ejercicios), 'e');
  prefijo('casos', Object.keys(p.casos), 'c');
  p.revlog.forEach((r, i) => {
    if (!r.tarjeta.split('#')[1]?.startsWith('t-')) {
      ctx.addIssue({ code: 'custom', path: ['revlog', i, 'tarjeta'], message: 'el id tiene que ser de una tarjeta (empieza con "t-" después del #)' });
    }
  });
}

export const esquemaProgresoV1 = z.object({ ...camposV1, version: z.literal(1) }).superRefine(revisarPrefijosV1);

export type ProgresoV1 = z.infer<typeof esquemaProgresoV1>;
export type CardSerializado = z.infer<typeof esquemaCardSerializado>;
export type RevlogSerializado = z.infer<typeof esquemaRevlogSerializado>;

// ---------- v2 ----------
const RE_ID_TEMA = /^[a-z0-9]+(?:-[a-z0-9]+)*\/[a-z0-9]+(?:-[a-z0-9]+)*$/;
const RE_SLUG = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const RE_ID_PASO = /^s-[a-z0-9]+(?:-[a-z0-9]+)*$/;
const entero = z.number().int().nonnegative();
const cuenta = z.object({ aciertos: entero, total: z.number().int().min(1) }).refine((c) => c.aciertos <= c.total, 'aciertos no puede superar total');

export const MAX_SIMULACROS = 50;
export const MAX_REPASAR = 40;
export const MODOS_TRIVIA = ['10-reloj', '10-libre', '20-reloj', '20-libre'] as const;
export type ModoTrivia = (typeof MODOS_TRIVIA)[number];

const camposV2 = {
  trivia: z.object({
    /** por pregunta (id global con q-); la alimentan la trivia, el desafío del día y el simulacro */
    preguntas: z.record(
      idGlobal,
      z.object({ intentos: z.number().int().min(1), aciertos: entero, ultimoResultado: z.enum(['acierto', 'error']), ultimoEn: iso })
        .refine((e) => e.aciertos <= e.intentos, 'aciertos no puede superar intentos'),
    ),
    mejorRacha: entero, // aciertos seguidos dentro de una ronda
    rondas: entero, // rondas de trivia terminadas (no cuenta el desafío)
    records: z.partialRecord(z.enum(MODOS_TRIVIA), z.object({ aciertos: entero, total: z.number().int().min(1), en: iso })),
    /** día local → resultado del PRIMER intento de ese día */
    desafios: z.record(z.string().regex(RE_DIA), cuenta),
  }),
  /** del más viejo al más nuevo; al pasar MAX_SIMULACROS se caen los más viejos */
  simulacros: z.array(z.object({
    en: iso, // momento de la entrega
    entrega: z.enum(['usuario', 'tiempo']),
    minutos: z.number().int().min(1), // los elegidos
    segundosUsados: entero,
    total: z.number().int().min(1),
    aciertos: entero,
    sinResponder: entero,
    porArea: z.record(z.string().regex(RE_SLUG), cuenta),
    repasar: z.array(z.string().regex(RE_ID_TEMA)).max(MAX_REPASAR), // temas con ≥1 mal o sin responder
  })).max(MAX_SIMULACROS),
  /** slug del proyecto → pasos hechos */
  proyectos: z.record(z.string().regex(RE_SLUG), z.object({ hechos: z.array(z.string().regex(RE_ID_PASO)), actualizadoEn: iso })),
};

export const esquemaProgresoV2 = z
  .object({ ...camposV1, version: z.literal(2), ...camposV2 })
  .superRefine((p, ctx) => {
    revisarPrefijosV1(p, ctx);
    Object.keys(p.trivia.preguntas).forEach((id) => {
      if (!id.split('#')[1]?.startsWith('q-')) ctx.addIssue({ code: 'custom', path: ['trivia', 'preguntas', id], message: 'el id tiene que ser de una pregunta (empieza con "q-" después del #)' });
    });
    Object.entries(p.proyectos).forEach(([slug, x]) => {
      if (new Set(x.hechos).size !== x.hechos.length) ctx.addIssue({ code: 'custom', path: ['proyectos', slug, 'hechos'], message: 'hay pasos repetidos' });
    });
  });
export type ProgresoV2 = z.infer<typeof esquemaProgresoV2>;
/** El formato que usa la app. El resto del código importa ESTOS nombres, no los numerados. */
export type Progreso = ProgresoV2;
export const esquemaProgreso = esquemaProgresoV2;
export const VERSION_ACTUAL = 2;

export const camposNuevosV2 = (): Pick<ProgresoV2, 'trivia' | 'simulacros' | 'proyectos'> => ({
  trivia: { preguntas: {}, mejorRacha: 0, rondas: 0, records: {}, desafios: {} },
  simulacros: [],
  proyectos: {},
});
export const progresoVacio = (): Progreso => ({
  app: 'campus-personal', version: 2, exportadoEn: null,
  fsrs: { libreria: 'ts-fsrs@6.0.0', modelo: 'FSRS-7' },
  tarjetas: {}, revlog: [], ejercicios: {}, casos: {}, diasDeEstudio: {},
  ...camposNuevosV2(),
});
