import { describe, expect, it } from 'vitest';
import { gananciaCritica, lazo, pid, recortar, type DatosPid } from '../src/simuladores/control/calculo';
import { propsSimControl } from '../src/simuladores/props';

describe('SimControl · lazo (PLAN-spec2 d)', () => {
  const base = { lazo: 'cerrado' as const, kp: 4, gananciaPlanta: 1, tauS: 10, referencia: 50, perturbacion: -10 };
  const fin = (p: Partial<Parameters<typeof lazo>[0]>) => { const r = lazo({ ...base, ...p }); return [r.final, r.error, r.tauS]; };
  it('cerrado: 38,0, error 12,0, 2 s', () => expect(fin({})).toEqual([38, 12, 2]));
  it('cerrado sin perturbación: 40 y 10', () => expect(fin({ perturbacion: 0 })).toEqual([40, 10, 2]));
  it('Kp = 49: 48,8, error 1,2, 0,2 s', () => {
    const [f, e, t] = fin({ kp: 49 });
    expect(f).toBeCloseTo(48.8, 10); expect(e).toBeCloseTo(1.2, 10); expect(t).toBeCloseTo(0.2, 10);
  });
  it('abierto: 40, error 10, 10 s; sin perturbación llega justo', () => {
    expect(fin({ lazo: 'abierto' })).toEqual([40, 10, 10]);
    expect(fin({ lazo: 'abierto', perturbacion: 0 })).toEqual([50, 0, 10]);
  });
  it('la salida arranca en 0 y en una constante de tiempo llega al 63,2 %', () => {
    const r = lazo(base);
    expect(r.salida(0)).toBe(0);
    expect(r.salida(r.tauS) / r.final).toBeCloseTo(0.6321, 4);
  });
});

describe('SimControl · PID', () => {
  const base: DatosPid = { kp: 3, ki: 0.3, kd: 0, gananciaPlanta: 1, tauS: 10, retardoS: 2, limite: 10, antiWindup: true };
  const correr = (p: Partial<DatosPid>) => pid({ ...base, ...p });
  it('por defecto: 11,8 %, 11,37 s, 1,000, u máx 3,60, se asienta', () => {
    const r = correr({});
    expect(r.sobrepicoPct).toBeCloseTo(11.8, 1);
    expect(r.asentamientoS).toBeCloseTo(11.37, 2);
    expect(r.final).toBeCloseTo(1, 3);
    expect(r.uMax).toBeCloseTo(3.6, 2);
    expect(r.estado).toBe('se asienta');
    expect(r.salida).toHaveLength(6001);
    expect(r.accion).toHaveLength(6000);
  });
  it('con kd = 2: 4,0 % y 20,47 s', () => {
    const r = correr({ kd: 2 });
    expect(r.sobrepicoPct).toBeCloseTo(4, 1);
    expect(r.asentamientoS).toBeCloseTo(20.47, 2);
  });
  it('sin integral queda con error en 0,750; con kp = 9 no se asienta', () => {
    const r = correr({ ki: 0 });
    expect([r.estado, r.asentamientoS]).toEqual(['queda con error', null]);
    expect(r.final).toBeCloseTo(0.75, 3);
    expect(correr({ ki: 0, kp: 9 }).estado).toBe('no se asienta');
  });
  it('anti-windup: 0,1 % con él y 37,3 % sin él (límite 1,5, ki 0,6)', () => {
    expect(correr({ limite: 1.5, ki: 0.6 }).sobrepicoPct).toBeCloseTo(0.1, 1);
    expect(correr({ limite: 1.5, ki: 0.6, antiWindup: false }).sobrepicoPct).toBeCloseTo(37.3, 1);
  });
  it('sin retardo, el lazo estable no explota por el paso de cálculo (Kp o Kd altos)', () => {
    // En el sistema continuo estos tres lazos son estables: el final es K·Kp / (1 + K·Kp) sin integral.
    const p = correr({ kp: 20, ki: 0, gananciaPlanta: 10, tauS: 1, retardoS: 0, limite: 20 });
    expect([p.estado, p.sobrepicoPct]).toEqual(['se asienta', 0]);
    expect(p.final).toBeCloseTo(200 / 201, 3);
    const d = correr({ kp: 1, ki: 0, kd: 10, retardoS: 0 });
    expect(d.final).toBeCloseTo(0.5 * (1 - Math.exp(-60 / 10)), 2);
    const pd = correr({ kd: 10, gananciaPlanta: 10, tauS: 1, retardoS: 0, limite: 20 });
    expect(pd.estado).toBe('se asienta');
    expect(pd.final).toBeCloseTo(1, 2);
  });
  it('un lazo que se descontrola se marca: el sobrepico de miles % no se muestra', () => {
    const r = correr({ gananciaPlanta: 10, tauS: 1, retardoS: 5, limite: 20 });
    expect(r.sobrepicoPct).toBeGreaterThan(1000);
    expect(r.descontrolado).toBe(true);
    expect(correr({}).descontrolado).toBe(false);
    expect(correr({ ki: 0, kp: 9 }).descontrolado).toBe(false);
    expect(correr({ limite: 1.5, ki: 0.6, antiWindup: false }).descontrolado).toBe(false);
  });
  it('la acción se recorta también del lado negativo; la ganancia crítica baja con K', () => {
    const r = correr({ ki: 2, retardoS: 5, limite: 2 });
    expect(Math.min(...r.accion)).toBe(-2);
    expect(r.final).toBeCloseTo(0.848, 3);
    expect(gananciaCritica(2, 10, 2)).toBeCloseTo(4.25, 2);
  });
  it('ganancia crítica 8,50; sin retardo no hay', () => {
    expect(gananciaCritica(1, 10, 2)).toBeCloseTo(8.5, 2);
    expect(gananciaCritica(1, 10, 0)).toBeNull();
  });
  it('bordes: nunca NaN ni Infinity', () => {
    for (const r of [correr({ kp: 20, ki: 5, kd: 10, gananciaPlanta: 10, tauS: 1, retardoS: 0, limite: 20 }), correr({ kp: 0, ki: 0, gananciaPlanta: 0.1 })]) {
      expect([...r.salida, ...r.accion, r.sobrepicoPct, r.final, r.uMax].every(Number.isFinite)).toBe(true);
    }
  });
  it('el recorte para dibujar conserva el máximo y el mínimo de cada tramo', () => {
    const xs = Array.from({ length: 6000 }, (_, i) => (i === 1234 ? 9 : i % 2 ? -1 : 1));
    const pts = recortar(xs, 0.01);
    expect(pts.length).toBeLessThanOrEqual(1200);
    expect(Math.max(...pts.map((p) => p[1]))).toBe(9);
    expect(Math.min(...pts.map((p) => p[1]))).toBe(-1);
    expect(pts.every((p, i) => !i || p[0] >= pts[i - 1]![0])).toBe(true);
  });
});

describe('SimControl · props', () => {
  const ok = (p: object) => propsSimControl.safeParse({ consigna: 'x', ...p }).success;
  it('los dos modos validan solos y respetan los rangos', () => {
    expect(ok({ modo: 'lazo' })).toBe(true);
    expect(ok({ modo: 'pid' })).toBe(true);
    expect(ok({ modo: 'algo' })).toBe(false);
    expect(ok({ modo: 'lazo', kp: 60 })).toBe(false);
    expect(ok({ modo: 'pid', retardoS: 6 })).toBe(false);
  });
});
