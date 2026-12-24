import { describe, expect, it } from 'vitest';
import { altura, buscar, cadenaMasLarga, costo, duracion, insertarArbol, insertarHash, buscarArbol, buscarHash, ordenar, peorCaso, sacarArbol, numeroLargo, type Nodo } from '../src/simuladores/algoritmo/calculo';

const D = [5, 2, 8, 1, 9, 3];
const arbol = (xs: number[]) => xs.reduce<Nodo | null>((a, x) => insertarArbol(a, x).raiz, null);

describe('SimAlgoritmo · ordenar', () => {
  it('comparaciones y movimientos de control; todos ordenan', () => {
    const fin = (a: 'burbuja' | 'insercion' | 'mezcla' | 'rapido') => ordenar(a, D).at(-1)!;
    expect([fin('burbuja').comparaciones, fin('insercion').comparaciones, fin('mezcla').comparaciones, fin('rapido').comparaciones]).toEqual([14, 10, 10, 9]);
    expect([fin('burbuja').movimientos, fin('insercion').movimientos]).toEqual([7, 7]);
    for (const a of ['burbuja', 'insercion', 'mezcla', 'rapido'] as const) {
      expect(fin(a).datos).toEqual([1, 2, 3, 5, 8, 9]);
      expect(ordenar(a, [3, 3, 1]).at(-1)!.datos).toEqual([1, 3, 3]);
      // cada paso es una permutación de los datos
      for (const p of ordenar(a, D)) expect([...p.datos].sort((x, y) => x - y)).toEqual([1, 2, 3, 5, 8, 9]);
    }
  });
});

describe('SimAlgoritmo · buscar', () => {
  it('binaria y lineal', () => {
    expect(buscar('binaria', 64, 50)).toMatchObject({ comparaciones: 5, encontrado: true });
    expect(buscar('lineal', 64, 50)).toMatchObject({ comparaciones: 50, encontrado: true });
    expect([peorCaso('binaria', 1000), peorCaso('lineal', 1000), peorCaso('binaria', 64)]).toEqual([10, 1000, 7]);
    expect(buscar('binaria', 64, 500)).toMatchObject({ comparaciones: 7, encontrado: false });
    expect(buscar('lineal', 8, 1000)).toMatchObject({ comparaciones: 8, encontrado: false });
  });
});

describe('SimAlgoritmo · crecimiento', () => {
  it('operaciones con n = 20 y tiempo de 2ⁿ con n = 60', () => {
    expect(numeroLargo(costo('log n', 20))).toBe('4,32');
    expect(costo('n', 20)).toBe(20);
    expect(numeroLargo(costo('n log n', 20))).toBe('86,44');
    expect(costo('n²', 20)).toBe(400);
    expect(numeroLargo(costo('2ⁿ', 20))).toBe('1\u00a0048\u00a0576');
    expect(duracion(costo('2ⁿ', 60) / 1e9)).toBe('36,5 años');
    expect(duracion(costo('2ⁿ', 1000) / 1e9)).not.toContain('Infinity');
    expect(numeroLargo(costo('2ⁿ', 1000))).toBe('1,07 × 10^301');
  });
});

describe('SimAlgoritmo · estructuras', () => {
  it('árbol: altura y pasos de búsqueda', () => {
    const a = arbol([50, 30, 70, 20, 40, 60, 80]);
    expect(altura(a)).toBe(3);
    expect(buscarArbol(a, 60)).toEqual({ pasos: 3, esta: true });
    expect(altura(arbol([10, 20, 30, 40, 50, 60, 70]))).toBe(7);
    expect(altura(arbol([5, 5, 5]))).toBe(1);
    expect(altura(sacarArbol(a, 50).raiz)).toBe(3);
    expect(sacarArbol(a, 99).estaba).toBe(false);
    expect(altura(null)).toBe(0);
  });
  it('hash con 7 cubetas: 10, 3, 17 y 24 chocan', () => {
    const t = [10, 3, 17, 24].reduce((c, x) => insertarHash(c, x), Array.from({ length: 7 }, () => [] as number[]));
    expect(cadenaMasLarga(t)).toBe(4);
    expect(buscarHash(t, 24)).toEqual({ pasos: 4, esta: true });
  });
});
