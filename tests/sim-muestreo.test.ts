import { describe, expect, it } from 'vitest';
import { adc, aliasing, pwm, ondaPwm } from '../src/simuladores/muestreo/calculo';
import { redondearLog } from '../src/simuladores/muestreo/comun';
import { num } from '../src/simuladores/formato';

describe('SimMuestreo · adc', () => {
  it('control del contrato: 8 bits, 5 V, 3,3 V', () => {
    const r = adc(8, 5, 3.3);
    expect(num(r.lsb * 1000, 3)).toBe('19,531');
    expect(r.codigo).toBe(168);
    expect(num(r.reconstruida, 3)).toBe('3,281');
    expect(num(r.error * 1000, 2)).toBe('18,75');
  });
  it('5 V satura en 255 y la entrada se recorta a [0, Vref]', () => {
    expect(adc(8, 5, 5).codigo).toBe(255);
    expect(adc(8, 3.3, 5)).toMatchObject({ entrada: 3.3, codigo: 255 });
    expect(adc(8, 5, -1).codigo).toBe(0);
  });
  it('consigna de adc-dac-y-pwm: 0,23 V con 10 y 8 bits', () => {
    expect(num(adc(10, 5, 0.23).lsb * 1000, 3)).toBe('4,883');
    expect(adc(10, 5, 0.23).codigo).toBe(47);
    expect(num(adc(8, 5, 0.23).lsb * 1000, 3)).toBe('19,531');
    expect(num(adc(8, 5, 0.23).error * 1000, 2)).toBe('15,16');
  });
  it('justo en un borde de escalón cae en el de arriba (1,65 V de 3,3 V)', () => {
    expect(adc(10, 3.3, 1.65).codigo).toBe(512);
  });
  it('bordes: 1 y 12 bits, todo finito', () => {
    for (const b of [1, 12]) for (const v of [0, 5]) expect(Object.values(adc(b, 5, v)).every(Number.isFinite)).toBe(true);
  });
});

describe('SimMuestreo · aliasing', () => {
  it('controles del contrato', () => {
    expect(aliasing(10, 12)).toMatchObject({ aparente: 2, alcanza: false, nyquist: 6 });
    expect(aliasing(7, 10).aparente).toBe(3);
    expect(aliasing(10, 25)).toMatchObject({ aparente: 10, alcanza: true });
  });
  it('muestrear justo al doble no alcanza', () => {
    expect(aliasing(10, 20).alcanza).toBe(false);
  });
  it('la frecuencia con signo pasa por las mismas muestras que la real', () => {
    for (const [f, fs] of [[10, 12], [7, 10], [40, 3], [10, 25]] as const) {
      const { conSigno } = aliasing(f, fs);
      for (let n = 0; n < 8; n++) expect(Math.sin((2 * Math.PI * conSigno * n) / fs)).toBeCloseTo(Math.sin((2 * Math.PI * f * n) / fs), 9);
    }
  });
});

describe('SimMuestreo · pwm', () => {
  it('control del contrato: 25 %, 1 kHz, 5 V', () => {
    const r = pwm(25, 1000, 5);
    expect([num(r.media, 3), num(r.eficaz, 3), r.periodoUs, r.altoUs]).toEqual(['1,250', '2,500', 1000, 250]);
  });
  it('0 % y 100 %', () => {
    expect(pwm(0, 1, 1)).toMatchObject({ media: 0, eficaz: 0, altoUs: 0 });
    expect(pwm(100, 20000, 12)).toMatchObject({ media: 12, eficaz: 12, periodoUs: 50 });
  });
  it('la onda solo vale 0 o V', () => {
    expect(new Set(ondaPwm(25, 5, 3).map((p) => p[1]))).toEqual(new Set([0, 5]));
    expect(new Set(ondaPwm(0, 5, 3).map((p) => p[1]))).toEqual(new Set([0]));
    expect(new Set(ondaPwm(100, 5, 3).map((p) => p[1]))).toEqual(new Set([5]));
  });
});

describe('sliders logarítmicos con redondeo', () => {
  // recorre el slider como lo hace el teclado: una posición por flecha, de un extremo al otro
  it.each([[1, 20000, 1], [100, 50000, 100], [1, 2000, 1], [0.1, 100, 0.1], [1, 1000, 1], [1, 200, 1]])('de %s a %s, de a %s, no se traba', (min, max, u) => {
    const pos = (v: number) => Math.round((Math.log(v / min) / Math.log(max / min)) * 1000);
    const valor = (p: number) => min * (max / min) ** (p / 1000);
    for (const dir of [1, -1]) {
      const fin = dir > 0 ? max : min;
      let v = dir > 0 ? min : max;
      for (let i = 0; i < 1100 && v !== fin; i++) {
        const sig = redondearLog(v, valor(pos(v) + dir), min, max, u);
        expect((pos(sig) - pos(v)) * dir > 0 || sig === fin).toBe(true);
        v = sig;
      }
      expect(v).toBe(fin);
    }
  });
  it('el aviso repetido con la posición ya dibujada no mueve nada', () => {
    const dibujado = 1000 ** (Math.round((Math.log(60) / Math.log(1000)) * 1000) / 1000);
    expect(redondearLog(60, dibujado, 1, 1000)).toBe(60);
  });
});
