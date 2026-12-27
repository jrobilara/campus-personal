// Progreso v2 (PROGRESO-V2.md §7): el progreso v1 guardado no se puede perder.
// `progreso-v1.json` lo generó el código de v1 y NO se regenera con código de v2.
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';

const bd = new Map<string, unknown>();
vi.mock('idb-keyval', () => {
  // `update` en serie, como una transacción de IndexedDB
  let cola: Promise<unknown> = Promise.resolve();
  return {
    get: vi.fn(async (k: string) => structuredClone(bd.get(k))),
    set: vi.fn(async (k: string, v: unknown) => { bd.set(k, structuredClone(v)); }),
    del: vi.fn(async (k: string) => { bd.delete(k); }),
    update: vi.fn((k: string, fn: (v: unknown) => unknown) => {
      const t = cola.then(() => { bd.set(k, structuredClone(fn(structuredClone(bd.get(k))))); });
      cola = t.catch(() => {});
      return t;
    }),
  };
});

import { camposNuevosV2, progresoVacio, VERSION_ACTUAL, type Progreso, type ProgresoV2 } from '../src/progreso/esquema';
import {
  almacenEnMemoria, analizarImport, CLAVE_ANTES, CLAVE_PROGRESO, CLAVE_PROGRESO_DANADO, CLAVE_PROGRESO_V1, confirmarImport,
  contarHuerfanos, deshacerImportacion, exportarProgreso, importarProgreso, leerProgresoDe, limpiarHuerfanos, reiniciarProgreso,
} from '../src/progreso/importar';
import { ErrorVersionFutura, interpretarProgreso } from '../src/progreso/migrar';
import { MAX_SIMULACROS } from '../src/progreso/esquema';
import { marcarPaso, registrarDesafio, registrarPregunta, registrarRonda, registrarSimulacro } from '../src/progreso/acciones';
import { calificarSync, crearPlanificador } from '../src/progreso/fsrs';
import { calcularPanel } from '../src/progreso/metricas';
import type { Catalogo } from '../src/progreso/tipos';
import * as store from '../src/progreso/store';

const FIXTURE = readFileSync(resolve(import.meta.dirname, 'fixtures/progreso-v1.json'), 'utf8');
const v1 = () => JSON.parse(FIXTURE) as Record<string, any>;
const AHORA = new Date('2026-03-10T13:00:00-03:00');
const A = 'analisis-datos/limpieza-y-eda';
const S = 'soporte/prioridad-y-sla';
const Q = `${A}#q-uno`;

const catalogo: Catalogo = {
  areas: [
    { id: 'analisis-datos', nombre: 'Análisis de datos', orden: 1, color: '#2563eb', colorOscuro: '#60a5fa', exigeCasoDeGuardia: false },
    { id: 'soporte', nombre: 'Soporte técnico', orden: 2, color: '#4d7c0f', colorOscuro: '#a3e635', exigeCasoDeGuardia: true },
  ],
  temas: [{ id: A, area: 'analisis-datos', titulo: 'Limpieza', orden: 1 }, { id: S, area: 'soporte', titulo: 'Prioridad', orden: 1 }],
  tarjetas: [
    { id: `${A}#t-eda-objetivo`, tema: A, area: 'analisis-datos' },
    { id: `${A}#t-drop-duplicates-primero`, tema: A, area: 'analisis-datos' },
    { id: `${S}#t-prioridad-dos-factores`, tema: S, area: 'soporte' },
  ],
  ejercicios: [{ id: `${A}#e-media-sin-cuelgue`, tema: A, area: 'analisis-datos' }, { id: `${S}#e-quien-va-primero`, tema: S, area: 'soporte' }],
  casos: [{ id: `${S}#c-lunes-gerente-enojado`, tema: S, area: 'soporte' }],
  preguntas: [{ id: Q, tema: A, area: 'analisis-datos' }],
  proyectos: [{ id: 'medir-latencia', titulo: 'Medir', area: 'analisis-datos', magnitud: 'chico', temas: [A], pasos: ['s-uno', 's-dos'] }],
};

const CAMPOS_V1 = ['tarjetas', 'revlog', 'ejercicios', 'casos', 'diasDeEstudio'] as const;
const conservaV1 = (p: Progreso | Record<string, any>) => {
  for (const c of CAMPOS_V1) expect((p as Record<string, unknown>)[c], c).toEqual(v1()[c]);
};
const migrado = (): Progreso => {
  const r = interpretarProgreso(v1());
  if (r.estado !== 'ok') throw new Error(r.estado);
  return r.progreso;
};

beforeEach(() => bd.clear());

describe('1. migrar v1 a v2', () => {
  it('conserva todo y suma los campos nuevos vacíos', () => {
    const r = interpretarProgreso(v1());
    expect(r.estado).toBe('ok');
    if (r.estado !== 'ok') return;
    expect(r.migradoDesde).toBe(1);
    expect(r.progreso.version).toBe(VERSION_ACTUAL);
    conservaV1(r.progreso);
    expect(r.progreso.trivia).toEqual(camposNuevosV2().trivia);
    expect(r.progreso.simulacros).toEqual([]);
    expect(r.progreso.proyectos).toEqual({});
  });
  it('el panel da los mismos números que antes y una tarjeta migrada se puede calificar', async () => {
    const p = migrado();
    const panel = await calcularPanel(catalogo, p, AHORA);
    // calculados con el código de v1 sobre el mismo fixture (mismos pesos: la trivia no entra)
    const antes = await calcularPanel(catalogo, { ...v1(), ...camposNuevosV2() } as unknown as Progreso, AHORA);
    expect(panel).toEqual(antes);
    expect(panel.areas[0]!.tarjetasVistas).toBe(2);
    expect(panel.areas[1]!.casos).toBe(1);
    const plan = await crearPlanificador();
    const despues = calificarSync(plan, p, `${A}#t-eda-objetivo`, 3, new Date('2026-04-05T10:00:00-03:00'));
    expect(despues.tarjetas[`${A}#t-eda-objetivo`]!.card.reps).toBe(3);
  });
});

describe('2 a 4. leer y escribir lo guardado (store)', () => {
  it('con v1 en la clave vieja y nada en v2, lee lo migrado sin escribir', async () => {
    const almacen = almacenEnMemoria({ [CLAVE_PROGRESO_V1]: v1() });
    conservaV1(await leerProgresoDe(almacen));
    expect([...almacen.datos.keys()]).toEqual([CLAVE_PROGRESO_V1]);
  });
  it('las claves son las del contrato', () => {
    expect(CLAVE_PROGRESO).toBe('campus:progreso-v2');
    expect(CLAVE_PROGRESO_V1).toBe('campus:progreso');
  });
  it('después de una acción, v2 tiene lo viejo más lo nuevo y v1 sigue igual byte por byte', async () => {
    bd.set(CLAVE_PROGRESO_V1, v1());
    const antes = JSON.stringify(bd.get(CLAVE_PROGRESO_V1));
    await store.registrarEjercicio(`${A}#e-nuevo`, true);
    const v2 = bd.get(CLAVE_PROGRESO) as ProgresoV2;
    expect(v2.version).toBe(VERSION_ACTUAL);
    expect(v2.tarjetas).toEqual(v1().tarjetas);
    expect(v2.ejercicios).toMatchObject(v1().ejercicios);
    expect(v2.ejercicios).toHaveProperty([`${A}#e-nuevo`]);
    expect(JSON.stringify(bd.get(CLAVE_PROGRESO_V1))).toBe(antes);
    expect(bd.has(CLAVE_PROGRESO_DANADO)).toBe(false);
  });
  it('una pestaña vieja que escribe un v1 casi vacío no cambia lo que se lee', async () => {
    bd.set(CLAVE_PROGRESO_V1, v1());
    await store.registrarEjercicio(`${A}#e-nuevo`, true);
    bd.set(CLAVE_PROGRESO_V1, { ...v1(), tarjetas: {}, revlog: [], ejercicios: {}, casos: {}, diasDeEstudio: {} });
    const p = await store.recargar();
    expect(p.tarjetas).toEqual(v1().tarjetas);
  });
  it('dos escrituras a la vez sobre un v1: quedan las dos y todo lo de v1', async () => {
    bd.set(CLAVE_PROGRESO_V1, v1());
    await Promise.all([store.registrarEjercicio(`${A}#e-a`, true), store.registrarEjercicio(`${A}#e-b`, false)]);
    const v2 = bd.get(CLAVE_PROGRESO) as ProgresoV2;
    expect(v2.ejercicios).toHaveProperty([`${A}#e-a`]);
    expect(v2.ejercicios).toHaveProperty([`${A}#e-b`]);
    expect(v2.tarjetas).toEqual(v1().tarjetas);
  });
});

describe('5 y 6. progreso de una versión futura o dañado', () => {
  it('con version 4 guardado no se escribe nunca', async () => {
    const futuro = { ...progresoVacio(), version: 4, cosaNueva: 1 };
    bd.set(CLAVE_PROGRESO, futuro);
    await expect(store.registrarEjercicio(`${A}#e-a`, true)).rejects.toBeInstanceOf(ErrorVersionFutura);
    expect(bd.get(CLAVE_PROGRESO)).toEqual(futuro);
    expect(bd.has(CLAVE_PROGRESO_DANADO)).toBe(false);
  });
  it('v2 dañado con v1 válido: vacío (no v1), y copia antes de escribir', async () => {
    const roto = { app: 'campus-personal', version: 2, tarjetas: 'roto' };
    bd.set(CLAVE_PROGRESO, roto);
    bd.set(CLAVE_PROGRESO_V1, v1());
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {});
    expect((await store.recargar()).tarjetas).toEqual({});
    await store.registrarEjercicio(`${A}#e-a`, true);
    warn.mockRestore();
    expect(bd.get(CLAVE_PROGRESO_DANADO)).toEqual(roto);
    expect((bd.get(CLAVE_PROGRESO) as ProgresoV2).tarjetas).toEqual({});
  });
});

describe('7. importar', () => {
  it('un v1 válido se migra', async () => {
    const almacen = almacenEnMemoria();
    const r = await importarProgreso(FIXTURE, almacen, AHORA, catalogo);
    expect(r.ok).toBe(true);
    conservaV1(await leerProgresoDe(almacen));
    expect((almacen.datos.get(CLAVE_PROGRESO) as ProgresoV2).version).toBe(VERSION_ACTUAL);
  });
  const malos: [string, string, RegExp][] = [
    ['v1 inválido', JSON.stringify({ ...v1(), diasDeEstudio: { ayer: 1 } }), /datos inválidos:\ndiasDeEstudio/],
    ['otra app', JSON.stringify({ ...v1(), app: 'otra' }), /no es un progreso del campus/],
    ['version 4', JSON.stringify({ ...v1(), version: 4 }), /versión más nueva de la app \(v4\)/],
    ['version como texto', JSON.stringify({ ...v1(), version: '1' }), /version/],
    ['sin version', JSON.stringify({ app: 'campus-personal' }), /version/],
    ['pregunta sin q-', JSON.stringify({ ...progresoVacio(), trivia: { ...progresoVacio().trivia, preguntas: { [`${A}#t-x`]: { intentos: 1, aciertos: 1, ultimoResultado: 'acierto', ultimoEn: AHORA.toISOString() } } } }), /trivia/],
    ['no es JSON', 'esto no es json {', /no es un JSON válido/],
  ];
  for (const [nombre, texto, mensaje] of malos) {
    it(`${nombre}: avisa y el almacén queda idéntico`, async () => {
      const almacen = almacenEnMemoria({ [CLAVE_PROGRESO_V1]: v1() });
      const antes = structuredClone([...almacen.datos.entries()]);
      const r = await importarProgreso(texto, almacen, AHORA);
      expect(r.ok).toBe(false);
      if (!r.ok) expect(r.error).toMatch(mensaje);
      expect([...almacen.datos.entries()]).toEqual(antes);
    });
  }
});

describe('8 a 10. ida y vuelta, deshacer y reiniciar', () => {
  it('exportar v2 e importar en vacío da lo mismo', async () => {
    let p = registrarPregunta(migrado(), Q, true, AHORA);
    p = marcarPaso(p, 'medir-latencia', 's-uno', true, AHORA);
    const almacen = almacenEnMemoria();
    expect((await importarProgreso(exportarProgreso(p, AHORA).texto, almacen, AHORA)).ok).toBe(true);
    expect(await leerProgresoDe(almacen)).toEqual({ ...p, exportadoEn: null });
  });
  it('deshacer con una copia v1 previa la escribe migrada en la clave v2', async () => {
    const almacen = almacenEnMemoria({ [CLAVE_ANTES]: v1(), [CLAVE_PROGRESO]: progresoVacio() });
    expect(await deshacerImportacion(almacen)).toBe(true);
    conservaV1(almacen.datos.get(CLAVE_PROGRESO) as Progreso);
    expect((almacen.datos.get(CLAVE_PROGRESO) as ProgresoV2).version).toBe(VERSION_ACTUAL);
  });
  it('importar con solo v1 guardado y deshacer: vuelve el progreso real', async () => {
    const almacen = almacenEnMemoria({ [CLAVE_PROGRESO_V1]: v1() });
    await confirmarImport(progresoVacio(), almacen);
    expect((await leerProgresoDe(almacen)).tarjetas).toEqual({});
    await deshacerImportacion(almacen);
    conservaV1(await leerProgresoDe(almacen));
  });
  it('si lo guardado está dañado, la copia previa a importar es el dato crudo (no se pierde)', async () => {
    const roto = { app: 'campus-personal', version: 2, tarjetas: 'roto' };
    const almacen = almacenEnMemoria({ [CLAVE_PROGRESO]: roto });
    await confirmarImport(migrado(), almacen);
    expect(almacen.datos.get(CLAVE_ANTES)).toEqual(roto);
  });
  it('reiniciar borra v2 y v1: volver a leer da vacío', async () => {
    const almacen = almacenEnMemoria({ [CLAVE_PROGRESO_V1]: v1(), [CLAVE_PROGRESO]: migrado(), [CLAVE_ANTES]: v1(), [CLAVE_PROGRESO_DANADO]: {} });
    await reiniciarProgreso(almacen);
    expect(almacen.datos.size).toBe(0);
    expect(await leerProgresoDe(almacen)).toEqual(progresoVacio());
  });
});

const simulacro = (i: number): ProgresoV2['simulacros'][number] => ({
  en: new Date(AHORA.getTime() + i * 60_000).toISOString(), entrega: 'usuario', minutos: 15, segundosUsados: 30,
  total: 10, aciertos: 4, sinResponder: 1, porArea: { 'analisis-datos': { aciertos: 4, total: 10 } }, repasar: [A],
});

describe('11. acciones y topes', () => {
  it('registrarPregunta suma intento, aciertos y día', () => {
    let p = registrarPregunta(progresoVacio(), Q, false, AHORA);
    p = registrarPregunta(p, Q, true, AHORA);
    expect(p.trivia.preguntas[Q]).toEqual({ intentos: 2, aciertos: 1, ultimoResultado: 'acierto', ultimoEn: AHORA.toISOString() });
    expect(p.diasDeEstudio['2026-03-10']).toBe(2);
  });
  it(`el simulacro ${MAX_SIMULACROS + 1} saca al más viejo`, () => {
    let p = progresoVacio();
    for (let i = 0; i <= MAX_SIMULACROS; i++) p = registrarSimulacro(p, simulacro(i), [], AHORA);
    expect(p.simulacros).toHaveLength(MAX_SIMULACROS);
    expect(p.simulacros[0]!.en).toBe(simulacro(1).en);
  });
  it('el simulacro registra resumen, preguntas respondidas y días en un paso', () => {
    const p = registrarSimulacro(progresoVacio(), simulacro(0), [{ id: Q, ok: true, respondida: true }, { id: `${A}#q-dos`, ok: false, respondida: false }], AHORA);
    expect(Object.keys(p.trivia.preguntas)).toEqual([Q]);
    expect(p.diasDeEstudio['2026-03-10']).toBe(1);
  });
  it('el segundo desafío del mismo día no pisa al primero', () => {
    let p = registrarDesafio(progresoVacio(), '2026-03-10', { aciertos: 2, total: 5 });
    p = registrarDesafio(p, '2026-03-10', { aciertos: 5, total: 5 });
    expect(p.trivia.desafios['2026-03-10']).toEqual({ aciertos: 2, total: 5 });
  });
  it('el récord solo sube; modo null no compite; la mejor racha queda', () => {
    let p = registrarRonda(progresoVacio(), { modo: '10-libre', aciertos: 7, total: 10, racha: 5 }, AHORA);
    p = registrarRonda(p, { modo: '10-libre', aciertos: 7, total: 10, racha: 2 }, new Date(AHORA.getTime() + 1000));
    p = registrarRonda(p, { modo: '10-libre', aciertos: 3, total: 10, racha: 1 }, AHORA);
    p = registrarRonda(p, { modo: null, aciertos: 5, total: 5, racha: 9 }, AHORA);
    expect(p.trivia.records).toEqual({ '10-libre': { aciertos: 7, total: 10, en: AHORA.toISOString() } });
    expect(p.trivia.mejorRacha).toBe(9);
    expect(p.trivia.rondas).toBe(4);
  });
  it('marcar un paso suma día; desmarcar no resta; no hay repetidos', () => {
    let p = marcarPaso(progresoVacio(), 'medir-latencia', 's-uno', true, AHORA);
    p = marcarPaso(p, 'medir-latencia', 's-uno', true, AHORA);
    p = marcarPaso(p, 'medir-latencia', 's-uno', false, AHORA);
    expect(p.proyectos['medir-latencia']!.hechos).toEqual([]);
    expect(p.diasDeEstudio['2026-03-10']).toBe(1);
  });
  it('las acciones del store persisten', async () => {
    await store.registrarPregunta(Q, true);
    await store.marcarPaso('medir-latencia', 's-uno', true);
    await store.registrarDesafio('2026-03-10', { aciertos: 1, total: 5 });
    await store.registrarRonda({ modo: null, aciertos: 1, total: 5, racha: 1 });
    await store.registrarSimulacro(simulacro(0), []);
    const p = bd.get(CLAVE_PROGRESO) as ProgresoV2;
    expect(p.trivia.preguntas).toHaveProperty([Q]);
    expect(p.proyectos['medir-latencia']!.hechos).toEqual(['s-uno']);
    expect(p.simulacros).toHaveLength(1);
    expect(p.trivia.rondas).toBe(1);
  });
});

describe('14. huérfanos', () => {
  it('cuenta y limpia preguntas, proyectos y pasos que ya no existen; el historial queda', () => {
    let p = registrarPregunta(migrado(), Q, true, AHORA);
    p = registrarPregunta(p, `${A}#q-borrada`, true, AHORA);
    p = marcarPaso(p, 'medir-latencia', 's-uno', true, AHORA);
    p = marcarPaso(p, 'medir-latencia', 's-borrado', true, AHORA);
    p = marcarPaso(p, 'proyecto-borrado', 's-uno', true, AHORA);
    p = registrarSimulacro(p, simulacro(0), [], AHORA);
    expect(contarHuerfanos(p, catalogo)).toBe(3);
    const limpio = limpiarHuerfanos(p, catalogo);
    expect(contarHuerfanos(limpio, catalogo)).toBe(0);
    expect(Object.keys(limpio.trivia.preguntas)).toEqual([Q]);
    expect(Object.keys(limpio.proyectos)).toEqual(['medir-latencia']);
    expect(limpio.proyectos['medir-latencia']!.hechos).toEqual(['s-uno']);
    expect(limpio.simulacros).toHaveLength(1);
  });
  it('el resumen de importación cuenta preguntas, simulacros y proyectos', () => {
    let p = registrarPregunta(migrado(), Q, true, AHORA);
    p = marcarPaso(p, 'medir-latencia', 's-uno', true, AHORA);
    p = registrarSimulacro(p, simulacro(0), [], AHORA);
    const a = analizarImport(exportarProgreso(p, AHORA).texto, catalogo);
    expect(a.ok && a.resumen).toMatchObject({ preguntas: 1, simulacros: 1, proyectos: 1, huerfanos: 0 });
  });
});
