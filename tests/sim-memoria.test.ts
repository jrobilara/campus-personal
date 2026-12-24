import { describe, expect, it } from 'vitest';
import { cache, paginas, planificar, type Proceso } from '../src/simuladores/memoria/calculo';
import { num } from '../src/simuladores/formato';

const SEC = [1, 2, 3, 4, 1, 2, 5, 1, 2, 3, 4, 5];
const PROCS: Proceso[] = [{ nombre: 'P1', llegada: 0, rafaga: 8 }, { nombre: 'P2', llegada: 1, rafaga: 4 }, { nombre: 'P3', llegada: 2, rafaga: 9 }, { nombre: 'P4', llegada: 3, rafaga: 5 }];

describe('SimMemoria · caché', () => {
  it('por filas 192 de 256; por columnas 0', () => {
    expect(cache(16, 8, 16, 1, 'filas')).toMatchObject({ aciertos: 192, fallos: 64 });
    expect(cache(16, 8, 16, 1, 'columnas')).toMatchObject({ aciertos: 0, fallos: 256 });
  });
  it('bordes de los selectores', () => {
    for (const lado of [8, 32]) for (const lineas of [4, 32]) for (const b of [8, 64]) for (const v of [1, 4]) {
      const r = cache(lado, lineas, b, v, 'columnas');
      expect(r.aciertos + r.fallos).toBe(lado * lado);
    }
  });
});

describe('SimMemoria · páginas', () => {
  it('fallos de FIFO, LRU y óptimo con 3 y 4 marcos (Belady)', () => {
    const f = (a: 'fifo' | 'lru' | 'optimo', m: number) => paginas(a, m, SEC).fallos;
    expect([f('fifo', 3), f('lru', 3), f('optimo', 3)]).toEqual([9, 10, 7]);
    expect([f('fifo', 4), f('lru', 4), f('optimo', 4)]).toEqual([10, 8, 6]);
    expect(f('lru', 1)).toBe(12);
    expect(f('fifo', 7)).toBe(5);
  });
});

describe('SimMemoria · planificador', () => {
  it('espera y retorno medios de control', () => {
    const r = (a: 'fcfs' | 'sjf' | 'srtf' | 'round-robin') => {
      const x = planificar(a, PROCS, 4);
      return [num(x.esperaMedia, 2), num(x.retornoMedio, 2)];
    };
    expect(r('fcfs')).toEqual(['8,75', '15,25']);
    expect(r('sjf')).toEqual(['7,75', '14,25']);
    expect(r('srtf')).toEqual(['6,50', '13,00']);
    expect(r('round-robin')).toEqual(['11,75', '18,25']);
  });
  it('huecos sin procesos y cambios de contexto', () => {
    const x = planificar('fcfs', [{ nombre: 'A', llegada: 3, rafaga: 2 }, { nombre: 'B', llegada: 10, rafaga: 1 }], 4);
    expect(x.tramos).toEqual([{ nombre: null, desde: 0, hasta: 3 }, { nombre: 'A', desde: 3, hasta: 5 }, { nombre: null, desde: 5, hasta: 10 }, { nombre: 'B', desde: 10, hasta: 11 }]);
    expect(x.cambios).toBe(1);
  });
});
