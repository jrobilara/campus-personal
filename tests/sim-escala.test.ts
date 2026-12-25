import { describe, expect, it } from 'vitest';
import { cientifica, comparar, rango, ubicar, acercar, textoCociente } from '../src/simuladores/escala/calculo';
import { num } from '../src/simuladores/formato';

describe('SimEscala', () => {
  it('10⁻⁹ contra 1', () => {
    const r = comparar(1e-9, 1);
    expect([textoCociente(r.cociente), num(r.ordenes, 1)]).toEqual(['1,0 × 10⁹', '9,0']);
  });
  it('valores iguales y el orden no importa', () => {
    expect(textoCociente(comparar(5, 5).cociente)).toBe('1');
    expect(num(comparar(5, 5).ordenes, 1)).toBe('0,0');
    expect(comparar(100, 1).cociente).toBe(100);
  });
  it('notación', () => {
    expect([textoCociente(99999), textoCociente(1e5), textoCociente(2.5)]).toEqual(['99999', '1,0 × 10⁵', '2,5']);
    expect([cientifica(1e-9), cientifica(5e-3), cientifica(1), cientifica(250), cientifica(9.99999e6)]).toEqual(['1 × 10⁻⁹', '0,005', '1', '250', '1 × 10⁷']);
  });
  it('eje logarítmico por décadas, ubicación y zoom', () => {
    const r = rango([1e-9, 1e-7, 5e-3]);
    expect(r).toEqual([-10, -2]);
    expect(ubicar(1e-6, r)).toBeCloseTo(0.5, 9);
    const z = acercar(r, 1e-9, 1e-7);
    expect(z[1] - z[0]).toBeLessThan(r[1] - r[0]);
    expect(z[0]).toBeLessThanOrEqual(-9);
    expect(acercar([-9, -8], 1e-9, 1e-9)[1] - acercar([-9, -8], 1e-9, 1e-9)[0]).toBeGreaterThanOrEqual(1);
  });
});
