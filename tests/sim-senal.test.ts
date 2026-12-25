import { describe, expect, it } from 'vitest';
import { convolucion, espectro, linea, modulacion, besselJ, coeficiente, sumaArmonicos, modulada } from '../src/simuladores/senal/calculo';
import { propsSimSenal } from '../src/simuladores/props';

describe('SimSenal · convolución (PLAN-spec2 d)', () => {
  const base = { entrada: 'pulso', largoPulso: 5, respuesta: 'promedio', largoRespuesta: 5, a: 0.8 } as const;
  it('pulso de 5 con promedio de 5: y[2] 0,600; y[4] 1; y[6] 0,600; largo 9', () => {
    const c = convolucion(base);
    expect(c.y).toHaveLength(32);
    expect([c.y[2], c.y[4], c.y[6], c.y[9]].map((v) => v!.toFixed(3))).toEqual(['0.600', '1.000', '0.600', '0.000']);
    expect(c.largo).toBe(9);
  });
  it('exponencial a = 0,8: y[4] 0,672; y[9] 0,220; no termina', () => {
    const c = convolucion({ ...base, respuesta: 'exponencial' });
    expect(c.y[4]).toBeCloseTo(0.672, 3);
    expect(c.y[9]).toBeCloseTo(0.22, 3);
    expect(c.largo).toBeNull();
  });
  it('impulso: sale la respuesta al impulso', () => {
    const c = convolucion({ ...base, entrada: 'impulso' });
    expect(c.y[4]).toBeCloseTo(0.2, 12);
    expect(c.y[5]).toBe(0);
    expect(c.largo).toBe(5);
  });
  it('escalón: no termina', () => expect(convolucion({ ...base, entrada: 'escalon' }).largo).toBeNull());
});

describe('SimSenal · espectro', () => {
  it('cuadrada con 9 armónicos', () => {
    const e = espectro('cuadrada', 9);
    expect(e.componentes).toBe(5);
    expect(e.potenciaPct).toBeCloseTo(95.96, 2);
    expect(e.errorRms).toBeCloseTo(0.201, 4);
    expect(e.pico).toBeCloseTo(1.1823, 4);
    expect(e.thdPct).toBeCloseTo(48.34, 2);
  });
  it('cuadrada con 49: el pico de Gibbs no baja a 1', () => {
    const e = espectro('cuadrada', 49);
    expect(e.potenciaPct).toBeCloseTo(99.19, 2);
    expect(e.pico).toBeCloseTo(1.1791, 4);
    expect(e.thdPct).toBeCloseTo(48.34, 2);
  });
  it('triangular y diente con 9', () => {
    const t = espectro('triangular', 9), d = espectro('diente', 9);
    expect(t.potenciaPct).toBeCloseTo(99.98, 2);
    expect(t.thdPct).toBeCloseTo(12.12, 2);
    expect(d.componentes).toBe(9);
    expect(d.potenciaPct).toBeCloseTo(93.61, 2);
    expect(d.thdPct).toBeCloseTo(80.31, 2);
  });
  it('los coeficientes reconstruyen la forma: en un cuarto de período vale 1 (triangular) y 0,5 (diente)', () => {
    expect(sumaArmonicos('triangular', 49, 0.25)).toBeCloseTo(1, 1);
    expect(sumaArmonicos('diente', 49, 0.25)).toBeCloseTo(0.5, 1);
    expect(coeficiente('cuadrada', 2)).toBe(0);
  });
});

describe('SimSenal · modulación', () => {
  const am = (indice: number) => modulacion({ tipo: 'am', indice, moduladoraKhz: 5 });
  it('AM 0,5, 1 y 1,5', () => {
    const a = am(0.5);
    expect(a.tipo === 'am' && [a.bandaKhz, a.lateral, a.sobremodula]).toEqual([10, 0.25, false]);
    expect(a.tipo === 'am' && a.eficienciaPct).toBeCloseTo(11.11, 2);
    const b = am(1), c = am(1.5);
    expect(b.tipo === 'am' && b.eficienciaPct).toBeCloseTo(33.33, 2);
    expect(b.tipo === 'am' && b.sobremodula).toBe(false);
    expect(c.tipo === 'am' && c.sobremodula).toBe(true);
  });
  it('FM con índice 2: banda 30, desviación 10, J0 0,2239, J1 0,5767', () => {
    const f = modulacion({ tipo: 'fm', indice: 2, moduladoraKhz: 5 });
    if (f.tipo !== 'fm') throw new Error('tipo');
    expect(f.bandaKhz).toBeCloseTo(30, 10);
    expect(f.desviacionKhz).toBeCloseTo(10, 10);
    expect(f.j0).toBeCloseTo(0.2239, 4);
    expect(f.j1).toBeCloseTo(0.5767, 4);
  });
  it('J0(2,4048) es cero y las líneas de FM conservan la potencia, también con índice 8', () => {
    expect(Math.abs(besselJ(0, 2.4048))).toBeLessThan(5e-5);
    const f = modulacion({ tipo: 'fm', indice: 8, moduladoraKhz: 5 });
    expect(f.lineas.reduce((s, l) => s + l.amplitud ** 2, 0)).toBeCloseTo(1, 2);
    expect(besselJ(3, 0)).toBeCloseTo(0, 10);
    expect(besselJ(0, 0)).toBeCloseTo(1, 10);
  });
});

describe('SimSenal · lo que se dibuja', () => {
  it('AM: portadora 1 y dos laterales de m/2', () => {
    const a = modulacion({ tipo: 'am', indice: 0.5, moduladoraKhz: 5 });
    expect(a.lineas.map((l) => [l.k, l.amplitud])).toEqual([[-1, 0.25], [0, 1], [1, 0.25]]);
  });
  it('la onda modulada: AM sube y baja con el coseno del mensaje; FM corre la fase con su seno', () => {
    expect(modulada('am', 0.5, 0, 20)).toBeCloseTo(1.5, 10);
    expect(modulada('am', 0.5, 0.5, 20)).toBeCloseTo(0.5, 10);
    expect(modulada('fm', 2, 0, 20)).toBeCloseTo(1, 10);
    expect(modulada('fm', 2, 0.25, 20)).toBeCloseTo(Math.cos(2), 10);
  });
  it('con carga menor que el cable, la tensión es mínima en la carga', () => {
    const l = linea({ z0: 50, cargaOhm: 25, frecuenciaMhz: 100, largoM: 1, factorVelocidad: 0.66 });
    expect(l.envolvente(0)).toBeCloseTo(2 / 3, 10);
    expect(l.envolvente(l.lambdaM / 4)).toBeCloseTo(4 / 3, 10);
  });
});

describe('SimSenal · línea', () => {
  const base = { z0: 50, cargaOhm: 100 as number | null, frecuenciaMhz: 100, largoM: 1, factorVelocidad: 0.66 };
  it('control con 100 Ω', () => {
    const l = linea(base);
    expect(l.gamma).toBeCloseTo(0.333, 3);
    expect(l.roe).toBeCloseTo(2, 10);
    expect(l.entregadaPct).toBeCloseTo(88.89, 2);
    expect(l.retornoDb).toBeCloseTo(9.54, 2);
    expect(l.lambdaM).toBeCloseTo(1.979, 3);
    expect(l.retardoNs).toBeCloseTo(5.05, 2);
    expect(l.zEntrada).toBeCloseTo(99.78, 2);
  });
  it('con largo λ/4 la entrada ve 25 Ω', () => {
    expect(linea({ ...base, largoM: linea(base).lambdaM / 4 }).zEntrada).toBeCloseTo(25, 8);
  });
  it('carga adaptada, punta abierta y cortocircuito', () => {
    const a = linea({ ...base, cargaOhm: 50 });
    expect([a.roe, a.retornoDb, a.zEntrada]).toEqual([1, Infinity, 50]);
    const b = linea({ ...base, cargaOhm: null });
    expect([b.gamma, b.roe, b.entregadaPct, b.retornoDb]).toEqual([1, Infinity, 0, 0]);
    const c = linea({ ...base, cargaOhm: 0 });
    expect([c.gamma, c.roe, c.entregadaPct]).toEqual([-1, Infinity, 0]);
    expect(Object.values(c).some(Number.isNaN)).toBe(false);
  });
  it('envolvente: en la carga vale |1 + Γ| y a λ/4, |1 − Γ|', () => {
    const l = linea(base);
    expect(l.envolvente(0)).toBeCloseTo(1 + 1 / 3, 10);
    expect(l.envolvente(l.lambdaM / 4)).toBeCloseTo(1 - 1 / 3, 10);
  });
  it('punta abierta con λ/4: la entrada es un cortocircuito; con λ/2, un abierto', () => {
    const lam = linea(base).lambdaM;
    expect(linea({ ...base, cargaOhm: null, largoM: lam / 4 }).zEntrada).toBeCloseTo(0, 8);
    expect(linea({ ...base, cargaOhm: null, largoM: lam / 2 }).zEntrada).toBe(Infinity);
  });
});

describe('SimSenal · props', () => {
  const ok = (p: object) => propsSimSenal.safeParse({ consigna: 'x', ...p }).success;
  it('los cuatro modos validan con sus valores por defecto', () => {
    for (const modo of ['convolucion', 'espectro', 'modulacion', 'linea']) expect(ok({ modo }), modo).toBe(true);
    expect(ok({ modo: 'linea', cargaOhm: null })).toBe(true);
    expect(ok({ modo: 'algo' })).toBe(false);
  });
  it('en AM el índice llega hasta 2; en FM hasta 8', () => {
    expect(ok({ modo: 'modulacion', indice: 2.5 })).toBe(false);
    expect(ok({ modo: 'modulacion', tipo: 'fm', indice: 8 })).toBe(true);
    expect(ok({ modo: 'modulacion', tipo: 'fm', indice: 9 })).toBe(false);
  });
});
