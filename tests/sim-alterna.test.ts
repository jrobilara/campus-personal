import { describe, expect, it } from 'vitest';
import { potencia, rlc, trifasica } from '../src/simuladores/alterna/calculo';

describe('SimAlterna · cálculo (CONTRATO-V2 §9.4)', () => {
  it('rlc a 50 Hz', () => {
    const r = rlc(10, 100, 100, 10, 50);
    expect(r.xl).toBeCloseTo(31.42, 2);
    expect(r.xc).toBeCloseTo(318.31, 2);
    expect(r.z).toBeCloseTo(303.82, 2);
    expect(r.i * 1000).toBeCloseTo(32.91, 2);
    expect(r.fase).toBeCloseTo(-70.8, 1);
    expect(r.f0).toBeCloseTo(159.15, 2);
  });
  it('rlc en resonancia: Z = R', () => {
    const f0 = rlc(10, 100, 100, 10, 50).f0;
    const r = rlc(10, 100, 100, 10, f0);
    expect(r.z).toBeCloseTo(100, 8);
    expect(r.i * 1000).toBeCloseTo(100, 8);
    expect(r.fase).toBeCloseTo(0, 8);
  });
  it('potencia: S, Q, I y capacitor ideal', () => {
    const a = potencia(220, 50, 2, 0.7, 0);
    expect(a.s).toBeCloseTo(2857.1, 1);
    expect(a.q).toBeCloseTo(2040.4, 1);
    expect(a.i).toBeCloseTo(12.99, 2);
    expect(a.capacitorIdealUf).toBeCloseTo(90.96, 2);
    const b = potencia(220, 50, 2, 0.7, a.capacitorIdealUf);
    expect(b.fp).toBeCloseTo(0.95, 6);
    expect(b.i).toBeCloseTo(9.57, 2);
  });
  it('potencia: pasarse da Q negativa y la corriente vuelve a subir', () => {
    const justo = potencia(220, 50, 2, 0.7, 134);
    const pasado = potencia(220, 50, 2, 0.7, 250);
    expect(pasado.q).toBeLessThan(0);
    expect(pasado.i).toBeGreaterThan(justo.i);
    expect(potencia(220, 50, 2, 1, 0).capacitorIdealUf).toBe(0);
  });
  it('trifásica equilibrada y con una fase abierta', () => {
    const e = trifasica(220, [48.4, 48.4, 48.4]);
    expect(e.vLinea).toBeCloseTo(381.05, 2);
    e.corrientes.forEach((i) => expect(i).toBeCloseTo(4.545, 3));
    expect(e.neutro).toBeCloseTo(0, 8);
    expect(e.potencia).toBeCloseTo(3000, 8);
    const a = trifasica(220, [48.4, 48.4, null]);
    expect(a.corrientes[2]).toBe(0);
    expect(a.neutro).toBeCloseTo(4.545, 3);
    expect(trifasica(100, [null, null, null])).toMatchObject({ neutro: 0, potencia: 0 });
  });
});
