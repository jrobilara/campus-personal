import { describe, expect, it } from 'vitest';
import { diodo, mosfet, opamp, rectificador, ondaRectificada } from '../src/simuladores/semiconductor/calculo';

describe('SimSemiconductor · cálculo (CONTRATO-V2 §9.5)', () => {
  it('diodo: 5 V y 330 Ω dan 0,603 V y 13,33 mA; en inversa no conduce', () => {
    const d = diodo(5, 330);
    expect(d.v).toBeCloseTo(0.603, 3);
    expect(d.i * 1000).toBeCloseTo(13.33, 2);
    expect(d.conduce).toBe(true);
    const r = diodo(-5, 330);
    expect(r.conduce).toBe(false);
    expect(r.v).toBeCloseTo(-5, 6);
    expect(diodo(0, 10).i).toBeCloseTo(0, 12);
    for (const v of [-5, 12]) for (const res of [10, 10000]) expect(Number.isFinite(diodo(v, res).i)).toBe(true);
  });
  it('rectificador: puente 16,97 / 15,57 / 1,00; media onda 16,27 y 2,00; sin capacitor la ondulación es el pico', () => {
    const p = rectificador(12, 'puente', 1000, 100);
    expect(p.vPico).toBeCloseTo(16.97, 2);
    expect(p.vPicoSalida).toBeCloseTo(15.57, 2);
    expect(p.ondulacion).toBeCloseTo(1, 8);
    const m = rectificador(12, 'media-onda', 1000, 100);
    expect(m.vPicoSalida).toBeCloseTo(16.27, 2);
    expect(m.ondulacion).toBeCloseTo(2, 8);
    const s = rectificador(12, 'puente', 0, 100);
    expect(s.ondulacion).toBeCloseTo(s.vPicoSalida, 10);
    // con capacitor chico y mucha corriente, la ondulación no puede pasar el pico
    expect(rectificador(3, 'media-onda', 10, 1000).ondulacion).toBeCloseTo(rectificador(3, 'media-onda', 10, 1000).vPicoSalida, 10);
  });
  it('la onda filtrada no baja de cero ni supera el pico, y sin capacitor sigue a la rectificada', () => {
    const w = ondaRectificada(12, 'puente', 1000, 100);
    const pico = rectificador(12, 'puente', 1000, 100).vPicoSalida;
    for (const p of w) { expect(p.salida).toBeGreaterThanOrEqual(0); expect(p.salida).toBeLessThanOrEqual(pico + 1e-9); expect(p.salida).toBeGreaterThanOrEqual(p.rectificada - 1e-9); }
    for (const p of ondaRectificada(12, 'puente', 0, 100)) expect(p.salida).toBe(p.rectificada);
  });
  it('mosfet: óhmica a 5 V, saturación a 2,5 V, corte a 1 V', () => {
    const a = mosfet(5, 2, 0.5, 12, 100);
    expect(a.region).toBe('óhmica');
    expect(a.i * 1000).toBeCloseTo(119.19, 2);
    expect(a.vds).toBeCloseTo(0.081, 3);
    const b = mosfet(2.5, 2, 0.5, 12, 100);
    expect(b.region).toBe('saturación');
    expect(b.i * 1000).toBeCloseTo(62.5, 6);
    expect(b.vds).toBeCloseTo(5.75, 6);
    expect(mosfet(1, 2, 0.5, 12, 100)).toMatchObject({ region: 'corte', i: 0, vds: 12, p: 0 });
  });
  it('opamp: inversor, recorte, no inversor, seguidor y comparador', () => {
    expect(opamp('inversor', 1000, 10000, 0.5, 12)).toMatchObject({ ganancia: -10, salida: -5, saturado: false });
    expect(opamp('inversor', 1000, 10000, 2, 12)).toMatchObject({ salida: -12, saturado: true });
    expect(opamp('no-inversor', 1000, 10000, 0.5, 12).ganancia).toBe(11);
    expect(opamp('seguidor', 1000, 10000, 3, 12)).toMatchObject({ ganancia: 1, salida: 3 });
    expect(opamp('comparador', 1000, 10000, -0.1, 12)).toMatchObject({ ganancia: null, salida: -12, saturado: true });
    expect(opamp('comparador', 1000, 10000, 0, 12)).toMatchObject({ salida: 0, saturado: false });
  });
});
