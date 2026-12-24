import { describe, expect, it } from 'vitest';
import { calcularDivisor, calcularLed, calcularOhm, calcularSerieParalelo } from '../src/simuladores/circuito/calculo';
import { escalaLog, fijo, prefijo } from '../src/simuladores/circuito/formato';

describe('SimCircuito · cálculo (controles de CONTRATO-V2 §9.2)', () => {
  it('ohm: 12 V y 4000 Ω dan 3 mA y 36 mW', () => {
    const r = calcularOhm(12, 4000);
    expect(r.corriente * 1000).toBeCloseTo(3, 10);
    expect(r.potencia * 1000).toBeCloseTo(36, 10);
  });
  it('divisor: sin carga 8 V; con 2000 Ω, 6 V; con 10 kΩ, 7,5 V', () => {
    expect(calcularDivisor(12, 1000, 2000, null).salida).toBeCloseTo(8, 10);
    expect(calcularDivisor(12, 1000, 2000, 2000).salida).toBeCloseTo(6, 10);
    expect(calcularDivisor(12, 1000, 2000, 10000).salida).toBeCloseTo(7.5, 10);
    expect(calcularDivisor(12, 1000, 2000, 2000).sinCarga).toBeCloseTo(8, 10);
    expect(calcularDivisor(12, 1000, 2000, 2000).corriente * 1000).toBeCloseTo(6, 10);
  });
  it('serie y paralelo de 100, 200 y 300 Ω a 9 V', () => {
    const s = calcularSerieParalelo(9, [100, 200, 300], 'serie');
    expect(s.equivalente).toBe(600);
    expect(s.corriente * 1000).toBeCloseTo(15, 10);
    expect(s.tensiones.map((v) => +v.toFixed(2))).toEqual([1.5, 3, 4.5]);
    const p = calcularSerieParalelo(9, [100, 200, 300], 'paralelo');
    expect(p.equivalente).toBeCloseTo(54.55, 2);
    expect(p.corriente * 1000).toBeCloseTo(165, 10);
    expect(p.tensiones).toEqual([9, 9, 9]);
  });
  it('led: R mínima 300 Ω; con 330 Ω, 9,09 mA y 27,3 mW', () => {
    const r = calcularLed(5, 2, 10, 330);
    expect(r.rMinima).toBeCloseTo(300, 8);
    expect(r.corriente * 1000).toBeCloseTo(9.09, 2);
    expect(r.potencia * 1000).toBeCloseTo(27.3, 1);
    expect(r.estado).toBe('bien');
  });
  it('led: justo en el máximo está bien, por debajo de R mínima se pasa, sin tensión está apagado', () => {
    expect(calcularLed(5, 2, 10, 300).estado).toBe('bien');
    expect(calcularLed(5, 2, 10, 290).estado).toBe('se pasa');
    const a = calcularLed(3, 3.6, 10, 330);
    expect(a.estado).toBe('apagado');
    expect(a.corriente).toBe(0);
    expect(a.rMinima).toBeNull();
  });
});

describe('formato común del paquete D', () => {
  it('prefijos legibles', () => {
    expect(prefijo(0.00455, 'A')).toBe('4,55 mA');
    expect(prefijo(4000, 'Ω')).toBe('4 kΩ');
    expect(prefijo(1e6, 'Ω')).toBe('1 MΩ');
    expect(prefijo(1e-7, 'F')).toBe('100 nF');
    expect(prefijo(0, 'V')).toBe('0 V');
    expect(prefijo(999.99, 'Hz')).toBe('1 kHz');
  });
  it('las lecturas chicas no se muestran como cero', () => {
    expect(fijo(3, 2)).toBe('3,00');
    expect(fijo(0.0005, 2)).toBe('0,000500');
    expect(fijo(0, 2)).toBe('0,00');
    expect(fijo(Infinity, 2)).toBe('—');
  });
  it('la escala logarítmica trae los valores redondos y sus extremos', () => {
    const e = escalaLog(10, 1e6);
    for (const v of [10, 150, 220, 330, 670, 2000, 4000, 8000, 1e6]) expect(e).toContain(v);
    expect(e[0]).toBe(10);
    expect(e.at(-1)).toBe(1e6);
    expect([...e].sort((a, b) => a - b)).toEqual(e);
    expect(escalaLog(0.01, 4700).at(-1)).toBe(4700);
  });
});
