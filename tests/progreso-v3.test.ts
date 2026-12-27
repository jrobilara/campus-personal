// Progreso v3 (CONTRATO-V3 §2): cuadernos, proyectos propios y problemas, sin perder nada de v1 ni de v2.
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';

const bd = new Map<string, unknown>();
vi.mock('idb-keyval', () => ({
  get: vi.fn(async (k: string) => structuredClone(bd.get(k))),
  set: vi.fn(async (k: string, v: unknown) => { bd.set(k, structuredClone(v)); }),
  del: vi.fn(async (k: string) => { bd.delete(k); }),
  update: vi.fn(async (k: string, fn: (v: unknown) => unknown) => { bd.set(k, structuredClone(fn(structuredClone(bd.get(k))))); }),
}));

import { camposNuevosV2, camposNuevosV3, progresoVacio, TOPES, VERSION_ACTUAL, type DatosPropio, type Progreso } from '../src/progreso/esquema';
import {
  almacenEnMemoria, analizarImport, CLAVE_INVENTAR, CLAVE_PROGRESO, CLAVE_PROGRESO_V1, contarHuerfanos, deshacerImportacion, exportarProgreso,
  importarProgreso, leerProgresoDe, limpiarHuerfanos, reiniciarProgreso,
} from '../src/progreso/importar';
import { interpretarProgreso } from '../src/progreso/migrar';
import {
  anotarIdea, borrarPropio, cambiarCuaderno, ErrorDatoInvalido, guardarPropio, marcarIdea, marcarPaso, pausarProblema, pedirPista,
  registrarPregunta, registrarRonda, resolverProblema, verSalidas,
} from '../src/progreso/acciones';
import { nuevoIdPropio, nuevoIdRenglon } from '../src/progreso/ids';
import * as store from '../src/progreso/store';
import type { Catalogo } from '../src/progreso/tipos';

const FIXTURE = readFileSync(resolve(import.meta.dirname, 'fixtures/progreso-v1.json'), 'utf8');
const v1 = () => JSON.parse(FIXTURE) as Record<string, any>;
const AHORA = new Date('2026-03-10T13:00:00-03:00');
const DESPUES = new Date('2026-03-11T13:00:00-03:00');
const MIO = 'mio-abc12345';
const A = 'analisis-datos/limpieza-y-eda';
const vacio: Catalogo = { areas: [], temas: [], tarjetas: [], ejercicios: [], casos: [], preguntas: [], proyectos: [] };

const ficha = (cambios: Partial<DatosPropio> = {}): DatosPropio => ({
  titulo: 'La pieza del fondo', problema: 'Hace calor', sabe: '', medir: 'Temperatura',
  ideas: ['cortina', 'ventilador', 'aislar'], elegida: 1,
  materiales: [{ nombre: 'Termómetro', usd: 5, tengo: false }],
  criterio: { que: 'temperatura', valor: 27, unidad: '°C' }, seguro: true, ...cambios,
});
const esperado = { id: 'e1', que: 'temperatura', valor: 27, unidad: '°C' };
const medicion = { id: 'm1', fecha: '2026-03-10', que: 'temperatura', valor: -3.5, unidad: '°C' };
const nota = { id: 'n1', fecha: '2026-03-10', texto: 'anduvo' };

/** Un v2 con algo en cada colección. */
const v2 = () => {
  let p = registrarPregunta({ ...progresoVacio(), ...v1(), version: 3 } as Progreso, `${A}#q-uno`, true, AHORA);
  p = registrarRonda(p, { modo: '10-libre', aciertos: 3, total: 10, racha: 2 }, AHORA);
  p = marcarPaso(p, 'medir-latencia', 's-uno', true, AHORA);
  const { cuadernos: _c, propios: _p, problemas: _q, ...resto } = p;
  return { ...resto, version: 2 as const };
};
const conTodo = (): Progreso => {
  let p = guardarPropio(progresoVacio(), MIO, ficha(), AHORA);
  p = cambiarCuaderno(p, MIO, { tipo: 'agregar-esperado', renglon: esperado }, AHORA);
  p = cambiarCuaderno(p, MIO, { tipo: 'agregar-medicion', renglon: medicion }, AHORA);
  p = cambiarCuaderno(p, 'tu-luz-en-graficos', { tipo: 'agregar-nota', renglon: nota }, AHORA);
  p = cambiarCuaderno(p, 'tu-luz-en-graficos', { tipo: 'cerrar', campos: { horas: 3, usd: 0, distinto: 'nada' } }, AHORA);
  p = anotarIdea(p, 'corte-de-luz', 'botellas congeladas', AHORA);
  return p;
};

beforeEach(() => bd.clear());

describe('migrar', () => {
  it('la versión actual es la 3 y el vacío es válido', () => {
    expect(VERSION_ACTUAL).toBe(3);
    expect(interpretarProgreso(progresoVacio())).toMatchObject({ estado: 'ok' });
    expect(progresoVacio()).toMatchObject({ version: 3, ...camposNuevosV3() });
  });
  it('v1 → v3 sin perder un dato', () => {
    const r = interpretarProgreso(v1());
    if (r.estado !== 'ok') throw new Error(r.estado);
    expect(r.migradoDesde).toBe(1);
    expect(r.progreso).toEqual({ ...v1(), version: 3, ...camposNuevosV2(), ...camposNuevosV3() });
  });
  it('v2 → v3 sin perder un dato', () => {
    const r = interpretarProgreso(v2());
    if (r.estado !== 'ok') throw new Error(r.estado);
    expect(r.migradoDesde).toBe(2);
    expect(r.progreso).toEqual({ ...v2(), version: 3, ...camposNuevosV3() });
    expect(r.progreso.trivia.preguntas).not.toEqual({});
    expect(r.progreso.proyectos['medir-latencia']!.hechos).toEqual(['s-uno']);
  });
  it('v3 vuelve igual', () => {
    const p = conTodo();
    expect(interpretarProgreso(structuredClone(p))).toEqual({ estado: 'ok', progreso: p });
  });
  it('lee un v2 y un v1 guardados sin escribir, y la primera escritura conserva todo', async () => {
    bd.set(CLAVE_PROGRESO, v2());
    expect((await store.recargar()).version).toBe(3);
    expect(bd.get(CLAVE_PROGRESO)).toEqual(v2());
    await store.anotarIdea('corte-de-luz', 'una idea');
    const g = bd.get(CLAVE_PROGRESO) as Progreso;
    expect(g.version).toBe(3);
    expect(g.tarjetas).toEqual(v1().tarjetas);
    expect(g.trivia).toEqual(v2().trivia);
    expect(g.proyectos).toEqual(v2().proyectos);
  });
});

describe('v3 inválido avisa y no pisa', () => {
  const malos: [string, unknown, RegExp][] = [
    ['sin cuadernos', (() => { const { cuadernos: _, ...x } = progresoVacio(); return x; })(), /cuadernos/],
    ['propio sin control de seguridad', { ...progresoVacio(), propios: { [MIO]: { ...ficha(), seguro: false, creadoEn: AHORA.toISOString(), actualizadoEn: AHORA.toISOString() } } }, /seguro/],
    ['propio con id suelto', { ...progresoVacio(), propios: { suelto: { ...ficha(), creadoEn: AHORA.toISOString(), actualizadoEn: AHORA.toISOString() } } }, /propios/],
    ['problema con estado raro', { ...progresoVacio(), problemas: { x: { ideas: [], pistas: 0, vioSalidas: false, estado: 'roto', actualizadoEn: AHORA.toISOString() } } }, /estado/],
    ['version 4', { ...progresoVacio(), version: 4 }, /más nueva de la app \(v4\)/],
  ];
  for (const [nombre, dato, mensaje] of malos) {
    it(nombre, async () => {
      const almacen = almacenEnMemoria({ [CLAVE_PROGRESO]: conTodo() });
      const antes = structuredClone([...almacen.datos.entries()]);
      const r = await importarProgreso(JSON.stringify(dato), almacen, AHORA);
      expect(r.ok).toBe(false);
      if (!r.ok) expect(r.error).toMatch(mensaje);
      expect([...almacen.datos.entries()]).toEqual(antes);
    });
  }
});

describe('huérfanos, importación y reinicio', () => {
  it('huérfanos no cuenta ni borra cuadernos, propios ni problemas', () => {
    const p = conTodo();
    expect(contarHuerfanos(p, vacio)).toBe(0);
    const limpio = limpiarHuerfanos(p, vacio);
    expect([limpio.cuadernos, limpio.propios, limpio.problemas]).toEqual([p.cuadernos, p.propios, p.problemas]);
  });
  it('exportar e importar con los tres da lo mismo, y el resumen los nombra', async () => {
    const p = conTodo();
    const { texto } = exportarProgreso(p, AHORA);
    const a = analizarImport(texto);
    expect(a.ok && a.resumen).toMatchObject({ cuadernos: 2, propios: 1, problemas: 1 });
    const almacen = almacenEnMemoria();
    expect((await importarProgreso(texto, almacen, AHORA)).ok).toBe(true);
    expect(await leerProgresoDe(almacen)).toEqual({ ...p, exportadoEn: null });
  });
  it('importar un v2 encima de un v3 y deshacer devuelve lo escrito', async () => {
    const almacen = almacenEnMemoria({ [CLAVE_PROGRESO]: conTodo() });
    await importarProgreso(JSON.stringify(v2()), almacen, AHORA);
    expect((await leerProgresoDe(almacen)).propios).toEqual({});
    await deshacerImportacion(almacen);
    expect(await leerProgresoDe(almacen)).toEqual(conTodo());
  });
  it('reiniciar borra todo, también el borrador de la guía', async () => {
    const borradas: string[] = [];
    vi.stubGlobal('localStorage', { removeItem: (k: string) => borradas.push(k) });
    const almacen = almacenEnMemoria({ [CLAVE_PROGRESO]: conTodo(), [CLAVE_PROGRESO_V1]: v1() });
    await reiniciarProgreso(almacen);
    vi.unstubAllGlobals();
    expect(almacen.datos.size).toBe(0);
    expect(CLAVE_INVENTAR).toBe('campus:inventar');
    expect(borradas).toContain(CLAVE_INVENTAR);
  });
});

describe('cuaderno', () => {
  const dias = (p: Progreso) => p.diasDeEstudio['2026-03-10'] ?? 0;
  it('el primer cambio lo crea; medir y anotar suman un día, lo demás no', () => {
    let p = cambiarCuaderno(progresoVacio(), 'x', { tipo: 'agregar-esperado', renglon: esperado }, AHORA);
    expect(p.cuadernos.x).toEqual({ esperado: [esperado], mediciones: [], notas: [], horas: null, usd: null, distinto: '', cambiaria: '', creadoEn: AHORA.toISOString(), actualizadoEn: AHORA.toISOString() });
    expect(dias(p)).toBe(0);
    p = cambiarCuaderno(p, 'x', { tipo: 'agregar-medicion', renglon: medicion }, AHORA);
    p = cambiarCuaderno(p, 'x', { tipo: 'agregar-nota', renglon: nota }, AHORA);
    expect(dias(p)).toBe(2);
    p = cambiarCuaderno(p, 'x', { tipo: 'editar-medicion', renglon: { ...medicion, valor: 4 } }, AHORA);
    p = cambiarCuaderno(p, 'x', { tipo: 'cerrar', campos: { horas: 2 } }, DESPUES);
    p = cambiarCuaderno(p, 'x', { tipo: 'borrar-nota', id: 'n1' }, DESPUES);
    expect(p.cuadernos.x).toMatchObject({ mediciones: [{ ...medicion, valor: 4 }], notas: [], horas: 2, usd: null, actualizadoEn: DESPUES.toISOString() });
    expect(dias(p)).toBe(2);
    expect(p.diasDeEstudio['2026-03-11']).toBeUndefined();
  });
  it('dos clics no duplican el renglón; editar o borrar uno que no está no hace nada', () => {
    let p = cambiarCuaderno(progresoVacio(), 'x', { tipo: 'agregar-medicion', renglon: medicion }, AHORA);
    expect(cambiarCuaderno(p, 'x', { tipo: 'agregar-medicion', renglon: medicion }, AHORA)).toBe(p);
    expect(cambiarCuaderno(p, 'x', { tipo: 'editar-nota', renglon: nota }, AHORA)).toBe(p);
    expect(cambiarCuaderno(p, 'x', { tipo: 'borrar-medicion', id: 'otro' }, AHORA)).toBe(p);
    const q = progresoVacio();
    expect(cambiarCuaderno(q, 'x', { tipo: 'borrar-medicion', id: 'm1' }, AHORA)).toBe(q);
    expect(cambiarCuaderno(p, 'x', { tipo: 'cerrar', campos: {} }, AHORA)).toBe(p);
    expect(p.cuadernos.x!.mediciones).toHaveLength(1);
  });
  it('cerrar toca solo los campos que recibe', () => {
    let p = cambiarCuaderno(progresoVacio(), 'x', { tipo: 'cerrar', campos: { distinto: 'uno' } }, AHORA);
    p = cambiarCuaderno(p, 'x', { tipo: 'cerrar', campos: { cambiaria: 'dos', horas: undefined } }, AHORA);
    expect(p.cuadernos.x).toMatchObject({ distinto: 'uno', cambiaria: 'dos', horas: null });
  });
  it('lo que el esquema no aceptaría no se escribe: tira y lo guardado queda igual', async () => {
    const largo = 'a'.repeat(TOPES.que + 1);
    const malos: Parameters<typeof cambiarCuaderno>[2][] = [
      { tipo: 'agregar-medicion', renglon: { ...medicion, que: largo } },
      { tipo: 'agregar-medicion', renglon: { ...medicion, valor: Number.NaN } },
      { tipo: 'agregar-medicion', renglon: { ...medicion, fecha: '' } },
      { tipo: 'cerrar', campos: { horas: -1 } },
    ];
    for (const c of malos) expect(() => cambiarCuaderno(progresoVacio(), 'x', c, AHORA)).toThrow(ErrorDatoInvalido);
    await store.cambiarCuaderno('x', { tipo: 'agregar-nota', renglon: nota });
    const antes = structuredClone(bd.get(CLAVE_PROGRESO));
    await expect(store.cambiarCuaderno('x', { tipo: 'agregar-nota', renglon: { ...nota, id: 'n2', texto: 'a'.repeat(TOPES.texto + 1) } })).rejects.toThrow(ErrorDatoInvalido);
    expect(bd.get(CLAVE_PROGRESO)).toEqual(antes);
  });
  it(`no pasa de ${TOPES.esperado} renglones esperados`, () => {
    let p = progresoVacio();
    for (let i = 0; i < TOPES.esperado; i++) p = cambiarCuaderno(p, 'x', { tipo: 'agregar-esperado', renglon: { ...esperado, id: `e${i}` } }, AHORA);
    expect(() => cambiarCuaderno(p, 'x', { tipo: 'agregar-esperado', renglon: { ...esperado, id: 'de-mas' } }, AHORA)).toThrow(ErrorDatoInvalido);
  });
  it('un proyecto propio borrado en otra pestaña no recibe cuaderno fantasma', () => {
    expect(() => cambiarCuaderno(progresoVacio(), MIO, { tipo: 'agregar-nota', renglon: nota }, AHORA)).toThrow(ErrorDatoInvalido);
  });
});

describe('proyectos propios', () => {
  it('guardar crea y después edita sin cambiar la fecha de creación', () => {
    let p = guardarPropio(progresoVacio(), MIO, ficha(), AHORA);
    p = guardarPropio(p, MIO, ficha({ titulo: 'Otro' }), DESPUES);
    expect(p.propios[MIO]).toMatchObject({ titulo: 'Otro', creadoEn: AHORA.toISOString(), actualizadoEn: DESPUES.toISOString() });
    expect(p.diasDeEstudio).toEqual({});
  });
  it('sin el control de seguridad o con un id que no es "mio-…" no se guarda', () => {
    expect(() => guardarPropio(progresoVacio(), MIO, ficha({ seguro: false as true }), AHORA)).toThrow(ErrorDatoInvalido);
    expect(() => guardarPropio(progresoVacio(), 'mi-proyecto', ficha(), AHORA)).toThrow(ErrorDatoInvalido);
  });
  it('borrar un proyecto propio borra su cuaderno y ninguno más', () => {
    const p = borrarPropio(conTodo(), MIO);
    expect(p.propios).toEqual({});
    expect(Object.keys(p.cuadernos)).toEqual(['tu-luz-en-graficos']);
    expect(borrarPropio(p, MIO)).toBe(p);
  });
});

describe('problemas', () => {
  const S = 'corte-de-luz';
  it('ideas, marca, pistas y salidas', () => {
    let p = anotarIdea(progresoVacio(), S, 'una', AHORA);
    p = anotarIdea(p, S, 'dos', AHORA);
    p = marcarIdea(p, S, 1, true, AHORA);
    expect(marcarIdea(p, S, 7, true, AHORA)).toBe(p);
    expect(anotarIdea(p, S, '   ', AHORA)).toBe(p);
    p = pedirPista(p, S, 1, AHORA);
    expect(pedirPista(p, S, 1, AHORA)).toBe(p); // la misma pista desde otra pestaña no cuenta dos veces
    p = pedirPista(p, S, 2, AHORA);
    p = verSalidas(p, S, AHORA);
    expect(p.problemas[S]).toEqual({
      ideas: [{ texto: 'una', en: AHORA.toISOString(), noEstaba: false }, { texto: 'dos', en: AHORA.toISOString(), noEstaba: true }],
      pistas: 2, vioSalidas: true, estado: 'abierto', actualizadoEn: AHORA.toISOString(),
    });
    expect(p.diasDeEstudio).toEqual({});
  });
  it('pausa, retomar y resolver: el día se suma solo la primera vez y resuelto no vuelve atrás', () => {
    let p = pausarProblema(progresoVacio(), S, AHORA);
    expect(p.problemas[S]!.estado).toBe('pausa');
    p = anotarIdea(p, S, 'volví', AHORA);
    expect(p.problemas[S]!.estado).toBe('abierto');
    p = resolverProblema(p, S, AHORA);
    expect(p.diasDeEstudio['2026-03-10']).toBe(1);
    expect(resolverProblema(p, S, DESPUES)).toBe(p);
    expect(pausarProblema(p, S, DESPUES)).toBe(p);
    expect(anotarIdea(p, S, 'otra', AHORA).problemas[S]!.estado).toBe('resuelto');
  });
  it('dos pestañas: cada acción toca solo su campo', async () => {
    await store.anotarIdea(S, 'una');
    await Promise.all([store.pedirPista(S, 1), store.verSalidas(S), store.marcarIdea(S, 0, true)]);
    const g = (bd.get(CLAVE_PROGRESO) as Progreso).problemas[S]!;
    expect([g.pistas, g.vioSalidas, g.ideas[0]!.noEstaba]).toEqual([1, true, true]);
    await store.pausarProblema(S);
    await store.resolverProblema(S);
    await store.guardarPropio(MIO, ficha());
    await store.borrarPropio(MIO);
    expect((bd.get(CLAVE_PROGRESO) as Progreso).problemas[S]!.estado).toBe('resuelto');
  });
});

describe('ids', () => {
  it('tienen la forma del contrato', () => {
    expect(nuevoIdPropio()).toMatch(/^mio-[a-z0-9]{8}$/);
    expect(nuevoIdRenglon()).toMatch(/^[a-z0-9]{8}$/);
    expect(new Set(Array.from({ length: 200 }, nuevoIdRenglon)).size).toBe(200);
  });
});
