// Tres hallazgos de la revisión de la migración: aviso del progreso dañado, orden al reiniciar y lectura fallida de IndexedDB.
import { beforeEach, describe, expect, it, vi } from 'vitest';

const bd = new Map<string, unknown>();
const ctl = { falla: false };
vi.mock('idb-keyval', () => ({
  get: vi.fn(async (k: string) => { if (ctl.falla) throw new Error('IndexedDB bloqueado'); return structuredClone(bd.get(k)); }),
  set: vi.fn(async (k: string, v: unknown) => { bd.set(k, structuredClone(v)); }),
  del: vi.fn(async (k: string) => { bd.delete(k); }),
  update: vi.fn(async (k: string, fn: (v: unknown) => unknown) => { bd.set(k, structuredClone(fn(structuredClone(bd.get(k))))); }),
}));

import { progresoVacio } from '../src/progreso/esquema';
import {
  almacenEnMemoria, CLAVE_PROGRESO, CLAVE_PROGRESO_DANADO, CLAVE_PROGRESO_V1, leerParaExportar, leerProgresoDe, reiniciarProgreso,
} from '../src/progreso/importar';

const DANADO = { app: 'campus-personal', version: 2, tarjetas: 'roto' };
const ID = 'analisis-datos/limpieza-y-eda#e-uno';
/** El store guarda estado en el módulo: cada caso arranca uno nuevo. */
const storeNuevo = async () => { vi.resetModules(); return import('../src/progreso/store'); };

beforeEach(() => { bd.clear(); ctl.falla = false; vi.spyOn(console, 'warn').mockImplementation(() => {}); });

describe('1. progreso dañado', () => {
  it('el estado sigue siendo "danado" después de escribir, mientras exista la copia', async () => {
    bd.set(CLAVE_PROGRESO, DANADO);
    const store = await storeNuevo();
    await store.recargar();
    expect(store.estadoGuardado()).toBe('danado');
    await store.registrarEjercicio(ID, true);
    expect(store.estadoGuardado()).toBe('danado');
    await store.recargar();
    expect(store.estadoGuardado()).toBe('danado');
    bd.delete(CLAVE_PROGRESO_DANADO);
    await store.recargar();
    expect(store.estadoGuardado()).toBe('ok');
  });
});

describe('2. reiniciar', () => {
  it('si falla a mitad, lo viejo de v1 no reaparece', async () => {
    const viejo = { app: 'campus-personal', version: 1, exportadoEn: null, fsrs: progresoVacio().fsrs, tarjetas: {}, revlog: [], ejercicios: {}, casos: {}, diasDeEstudio: { '2026-01-01': 3 } };
    for (let corte = 1; corte <= 4; corte++) {
      const almacen = almacenEnMemoria({ [CLAVE_PROGRESO]: progresoVacio(), [CLAVE_PROGRESO_V1]: viejo });
      const borrar = almacen.borrar;
      let n = 0;
      almacen.borrar = async (c) => { if (++n > corte) throw new Error('se cortó'); await borrar(c); };
      await reiniciarProgreso(almacen).catch(() => {});
      expect((await leerProgresoDe(almacen)).diasDeEstudio, `corte después de ${corte}`).toEqual({});
    }
  });
});

describe('3. IndexedDB no se puede leer', () => {
  it('el estado queda "ilegible" y no hay nada para exportar', async () => {
    ctl.falla = true;
    const store = await storeNuevo();
    await store.recargar();
    expect(store.estadoGuardado()).toBe('ilegible');
    await expect(leerParaExportar(store.almacenIdb)).rejects.toThrow('IndexedDB bloqueado');
    ctl.falla = false;
    await store.recargar();
    expect(store.estadoGuardado()).toBe('ok');
  });

  it('tampoco exporta un vacío en lugar de un guardado dañado', async () => {
    await expect(leerParaExportar(almacenEnMemoria({ [CLAVE_PROGRESO]: DANADO }))).rejects.toThrow('dañado');
    await expect(leerParaExportar(almacenEnMemoria())).resolves.toEqual(progresoVacio());
  });
});
