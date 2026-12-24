import { describe, expect, it } from 'vitest';
import { conAire, enVacio, oscilador, plano, posicionPlano, posicionVacio } from '../src/simuladores/movimiento/calculo';
import { num } from '../src/simuladores/formato';

describe('SimMovimiento · proyectil', () => {
  it('20 m/s a 45°', () => {
    const r = enVacio(20, 45, 9.81);
    expect([num(r.alcance, 2), num(r.altura, 2), num(r.tiempo, 2)]).toEqual(['40,77', '10,19', '2,88']);
    expect(enVacio(20, 30, 9.81).alcance).toBeCloseTo(enVacio(20, 60, 9.81).alcance, 9);
    expect(posicionVacio(20, 45, 9.81, r.tiempo).y).toBeCloseTo(0, 9);
  });
  it('con aire llega menos lejos y el recorrido termina en el piso', () => {
    const r = conAire(20, 45, 9.81);
    expect(r.alcance).toBeLessThan(40.77);
    expect(r.altura).toBeLessThan(10.19);
    expect(r.puntos.at(-1)![2]).toBeCloseTo(0, 9);
  });
  it('bordes finitos', () => {
    for (const v of [1, 50]) for (const a of [5, 85]) for (const g of [1.6, 25]) {
      const r = conAire(v, a, g);
      expect([r.alcance, r.altura, r.tiempo].every(Number.isFinite)).toBe(true);
    }
  });
});

describe('SimMovimiento · plano inclinado', () => {
  it('30°, μ = 0,2, 5 m', () => {
    const r = plano(30, 0.2, 1, 5);
    expect([num(r.aceleracion, 3), num(r.velocidadFinal, 2), num(r.anguloLimite, 2), r.seMueve]).toEqual(['3,206', '5,66', '11,31', true]);
    expect(posicionPlano(r.aceleracion, 5, r.tiempo!)).toBeCloseTo(5, 9);
  });
  it('si no se mueve, el rozamiento es mg sen θ', () => {
    const r = plano(10, 0.2, 2, 5);
    expect(r).toMatchObject({ seMueve: false, aceleracion: 0, velocidadFinal: 0, tiempo: null });
    expect(r.rozamiento).toBeCloseTo(2 * 9.81 * Math.sin((10 * Math.PI) / 180), 9);
    expect(plano(0, 0, 1, 1).seMueve).toBe(false);
  });
});

describe('SimMovimiento · oscilador', () => {
  it('m = 1, k = 25', () => {
    const r = oscilador(1, 25, 1, 0.5);
    expect([num(r.omega0, 0), num(r.zeta, 3), num(r.omegaD!, 3), num(r.periodo!, 3), r.regimen]).toEqual(['5', '0,100', '4,975', '1,263', 'subamortiguado']);
    expect(oscilador(1, 25, 10, 0.5)).toMatchObject({ regimen: 'crítico', periodo: null });
    expect(oscilador(1, 25, 40, 0.5).regimen).toBe('sobreamortiguado');
    expect(oscilador(1, 25, 0, 0.5).regimen).toBe('sin amortiguamiento');
  });
  it('parte del reposo en la amplitud, en los cuatro regímenes', () => {
    for (const c of [0, 1, 10, 40]) {
      const x = oscilador(1, 25, c, 0.5).x;
      expect(x(0)).toBeCloseTo(0.5, 9);
      expect((x(1e-6) - x(0)) / 1e-6).toBeCloseTo(0, 4);
      expect(Number.isFinite(x(20))).toBe(true);
    }
  });
  it('cumple la ecuación m x″ + c x′ + k x = 0', () => {
    for (const c of [1, 10, 40]) {
      const x = oscilador(1, 25, c, 0.5).x, h = 1e-4, t = 0.3;
      const r = (x(t + h) - 2 * x(t) + x(t - h)) / h ** 2 + (c * (x(t + h) - x(t - h))) / (2 * h) + 25 * x(t);
      expect(Math.abs(r)).toBeLessThan(1e-4);
    }
  });
});
