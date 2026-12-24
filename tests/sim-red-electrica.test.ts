import { describe, expect, it } from 'vitest';
import { balance, CONSUMO, solarBateria, transporte, type ParamBalance } from '../src/simuladores/red-electrica/calculo';
import { num } from '../src/simuladores/formato';

const b: ParamBalance = { baseMw: 20000, inerciaS: 5, escalonMw: 1000, estatismo: 0.05, constanteTurbinaS: 8, corteAutomatico: false, umbralCorteHz: 49, porcentajeCorte: 5 };

describe('SimRedElectrica · balance', () => {
  it('perder 1000 MW: ROCOF, mínimo y frecuencia a los 60 s', () => {
    const r = balance(b);
    expect([num(r.rocof, 3), num(r.extrema, 2), num(r.tExtrema, 1), num(r.final, 2), r.cortadaMw]).toEqual(['-0,250', '49,47', '3,4', '49,89', 0]);
  });
  it('2000 MW: 48,94 Hz; con corte automático se cortan 1000 MW y termina más alta', () => {
    const sin = balance({ ...b, escalonMw: 2000 });
    const con = balance({ ...b, escalonMw: 2000, corteAutomatico: true });
    expect(num(sin.extrema, 2)).toBe('48,94');
    expect(con.cortadaMw).toBe(1000);
    expect(con.final).toBeGreaterThan(sin.final);
  });
  it('escalón negativo: se pierde demanda y la frecuencia sube (lo extremo es un máximo)', () => {
    const r = balance({ ...b, escalonMw: -1000 });
    expect(num(r.extrema, 2)).toBe('50,53');
    expect(r.rocof).toBeCloseTo(0.25, 9);
  });
  it('bordes: siempre números finitos', () => {
    for (const baseMw of [100, 50000]) for (const inerciaS of [1, 10]) for (const escalonMw of [-5000, 0, 5000]) {
      const r = balance({ ...b, baseMw, inerciaS, escalonMw, corteAutomatico: true, porcentajeCorte: 20 });
      expect([r.extrema, r.final, r.rocof, r.cortadaMw].every(Number.isFinite)).toBe(true);
    }
  });
});

describe('SimRedElectrica · transporte', () => {
  it('100 MW por 10 ohm', () => {
    const a = transporte(100, 132, 10, 1);
    expect([num(a.corrienteA, 1), num(a.perdidasMw, 2), num(a.perdidasPct, 2), a.viable]).toEqual(['437,4', '5,74', '5,74', true]);
    const c = transporte(100, 500, 10, 1);
    expect([num(c.corrienteA, 1), num(c.perdidasPct, 2)]).toEqual(['115,5', '0,40']);
    expect(transporte(100, 13.2, 10, 1).viable).toBe(false);
  });
});

describe('SimRedElectrica · solar con batería', () => {
  const dia = (bateriaKwh: number) => solarBateria(2, bateriaKwh, 0.75, 0.9);
  it('control: tercer día con 5 kWh de batería', () => {
    const r = dia(5);
    expect([num(r.generado, 2), num(r.consumido, 2), num(r.deLaRed, 2), num(r.inyectado, 2), num(r.autonomiaPct, 1)])
      .toEqual(['11,49', '12,60', '3,39', '1,76', '73,1']);
  });
  it('sin batería', () => {
    const r = dia(0);
    expect([num(r.deLaRed, 2), num(r.inyectado, 2), num(r.autonomiaPct, 1)]).toEqual(['8,13', '7,03', '35,4']);
  });
  it('sin paneles todo viene de la red', () => {
    const r = solarBateria(0, 5, 0.75, 0.9);
    expect(r.deLaRed).toBeCloseTo(CONSUMO.reduce((a, x) => a + x), 9);
    expect(r.autonomiaPct).toBeCloseTo(0, 9);
  });
});
