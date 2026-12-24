import { describe, expect, it } from 'vitest';
import { filtro, frecuenciaCorte, respuesta, tau } from '../src/simuladores/transitorio/calculo';

describe('SimTransitorio · cálculo (CONTRATO-V2 §9.3)', () => {
  it('rc: τ = 1000 ms; en 1τ 3,161 V (63,2 %); en 5τ 4,966 V', () => {
    expect(tau.rc(10000, 100) * 1000).toBeCloseTo(1000, 8);
    expect(respuesta(5, 1, 'carga')).toBeCloseTo(3.161, 3);
    expect(respuesta(5, 1, 'carga') / 5).toBeCloseTo(0.632, 3);
    expect(respuesta(5, 5, 'carga')).toBeCloseTo(4.966, 3);
    expect(respuesta(5, 1, 'descarga')).toBeCloseTo(1.839, 3);
  });
  it('rl: τ = 1 ms; en 1τ 75,85 mA', () => {
    expect(tau.rl(100, 100) * 1000).toBeCloseTo(1, 10);
    expect(respuesta(12 / 100, 1, 'carga') * 1000).toBeCloseTo(75.85, 2);
  });
  it('filtro pasa-bajos: fc 1591,55 Hz; en fc 0,707, −3,01 dB y −45°; en 10·fc −20,04 dB', () => {
    const fc = frecuenciaCorte(1000, 100);
    expect(fc).toBeCloseTo(1591.55, 2);
    const a = filtro('pasa-bajos', fc, fc);
    expect(a.ganancia).toBeCloseTo(0.707, 3);
    expect(a.db).toBeCloseTo(-3.01, 2);
    expect(a.fase).toBeCloseTo(-45, 8);
    expect(filtro('pasa-bajos', 10 * fc, fc).db).toBeCloseTo(-20.04, 2);
  });
  it('filtro pasa-altos: el espejo', () => {
    const a = filtro('pasa-altos', 1000, 1000);
    expect(a.ganancia).toBeCloseTo(0.707, 3);
    expect(a.fase).toBeCloseTo(45, 8);
    expect(filtro('pasa-altos', 100, 1000).db).toBeCloseTo(-20.04, 2);
  });
  it('los extremos de las props no dan NaN ni Infinity', () => {
    for (const r of [10, 1e6]) for (const c of [0.1, 1e5]) for (const f of [1, 1e6]) for (const t of ['pasa-bajos', 'pasa-altos'] as const) {
      const x = filtro(t, f, frecuenciaCorte(r, c));
      expect([x.ganancia, x.db, x.fase].every(Number.isFinite)).toBe(true);
    }
  });
});
