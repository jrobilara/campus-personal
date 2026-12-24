import { describe, expect, it } from 'vitest';
import { aBinario, aHex, conSigno, flotante, sinSigno, subred, sumar, trama } from '../src/simuladores/bits/calculo';

describe('SimBits · entero', () => {
  it('-5 en 8 bits: 11111011, FB, 251', () => {
    const p = sinSigno(-5, 8);
    expect([aBinario(p, 8), aHex(p, 8), p, conSigno(p, 8)]).toEqual(['11111011', 'FB', 251, -5]);
  });
  it('100 + 50 en 8 bits da -106 con desborde', () => {
    expect(sumar(100, 50, 8)).toEqual({ resultado: -106, desborde: true });
    expect(sumar(100, 27, 8)).toEqual({ resultado: 127, desborde: false });
    expect(sumar(-100, -50, 8)).toEqual({ resultado: 106, desborde: true });
    expect(sumar(-1, 1, 8)).toEqual({ resultado: 0, desborde: false });
  });
  it('bordes de 16 bits', () => {
    expect(aHex(sinSigno(-32768, 16), 16)).toBe('8000');
    expect(conSigno(65535, 16)).toBe(-1);
  });
});

describe('SimBits · flotante', () => {
  it('0,1 y -6,5', () => {
    const a = flotante(0.1);
    expect([a.binario, a.exponente]).toEqual(['00111101110011001100110011001101', -4]);
    expect(a.guardado.toPrecision(11)).toBe('0.10000000149');
    const b = flotante(-6.5);
    expect([b.binario, b.error]).toEqual(['11000000110100000000000000000000', 0]);
  });
  it('cero no tiene exponente', () => {
    expect(flotante(0)).toMatchObject({ exponente: null, clase: 'cero', error: 0 });
    expect(flotante(1e-40)).toMatchObject({ exponente: -126, clase: 'subnormal' });
  });
});

describe('SimBits · subred', () => {
  it('192.168.10.77/26', () => {
    expect(subred('192.168.10.77', 26)).toMatchObject({
      mascara: '255.255.255.192', red: '192.168.10.64', broadcast: '192.168.10.127',
      primero: '192.168.10.65', ultimo: '192.168.10.126', hosts: 62,
    });
  });
  it('/31, /32 y /8', () => {
    expect(subred('10.0.0.7', 31)).toMatchObject({ hosts: 2, broadcast: null, primero: '10.0.0.6', ultimo: '10.0.0.7' });
    expect(subred('10.0.0.7', 32)).toMatchObject({ hosts: 1, broadcast: null, primero: '10.0.0.7', ultimo: '10.0.0.7' });
    expect(subred('200.1.2.3', 8)).toMatchObject({ red: '200.0.0.0', broadcast: '200.255.255.255', hosts: 16777214 });
  });
});

describe('SimBits · trama UART', () => {
  it("'A' en 8N1 a 9600", () => {
    const t = trama('A', 9600, 'ninguna', 1);
    expect([t.bits.join(''), t.bits.length]).toEqual(['0100000101', 10]);
    expect(t.bitUs.toFixed(2)).toBe('104.17');
    expect(t.duracionUs.toFixed(1)).toBe('1041.7');
    expect(t.bytesPorSegundo).toBe(960);
  });
  it("paridad de 'A': par 0, impar 1", () => {
    expect(trama('A', 9600, 'par', 1).bits[9]).toBe(0);
    expect(trama('A', 9600, 'impar', 1).bits[9]).toBe(1);
  });
  it('a 115200 con paridad y dos bits de parada', () => {
    expect(trama('A', 115200, 'par', 1).bytesPorSegundo).toBeCloseTo(10472.7, 1);
    expect(trama('~', 115200, 'impar', 2).bits).toHaveLength(12);
  });
});
