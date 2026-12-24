import { describe, expect, it } from 'vitest';
import { binario, compuerta, contar, flanco, ffInicial, sumar, tabla, type EstadoFF, type TipoFF } from '../src/simuladores/logica/calculo';

const correr = (tipo: TipoFF, a: boolean, b: boolean, n: number, e: EstadoFF = ffInicial) => Array.from({ length: n }).reduce<EstadoFF>((s) => flanco(tipo, s, a, b), e);

describe('SimLogica · cálculo (CONTRATO-V2 §9.6)', () => {
  it('compuertas', () => {
    expect(compuerta('xor', true, true)).toBe(false);
    expect(compuerta('nand', true, true)).toBe(false);
    expect(compuerta('xnor', false, false)).toBe(true);
    expect(compuerta('not', true, true)).toBe(false);
    expect(tabla('not')).toHaveLength(2);
    expect(tabla('and')).toHaveLength(4);
    // XOR y OR solo difieren con las dos en 1
    expect(tabla('xor').filter((f, i) => f.salida !== tabla('or')[i]!.salida).map((f) => [f.a, f.b])).toEqual([[true, true]]);
  });
  it('sumador: 5+3 = 1000 sin acarreo; 9+8 en 4 bits = 0001 con acarreo; acarreo inicial', () => {
    const a = sumar(5, 3, 4, false);
    expect(binario(a.suma, 4)).toBe('1000');
    expect(a.acarreoFinal).toBe(false);
    const b = sumar(9, 8, 4, false);
    expect(binario(b.suma, 4)).toBe('0001');
    expect(b.suma).toBe(1);
    expect(b.acarreoFinal).toBe(true);
    expect(sumar(255, 255, 8, true)).toMatchObject({ suma: 255, acarreoFinal: true });
    expect(sumar(5, 3, 4, false).etapas.map((e) => [e.a, e.b, e.entra, e.s, e.sale])).toEqual([[1, 1, 0, 0, 1], [0, 1, 1, 0, 1], [1, 0, 1, 0, 1], [0, 0, 1, 1, 0]]);
  });
  it('flip-flops: T conmuta, JK 11 invierte, D copia', () => {
    expect(correr('t', true, false, 3).q).toBe(1);
    expect(correr('jk', true, true, 2).q).toBe(0);
    expect(correr('d', true, false, 1).q).toBe(1);
    expect(correr('d', false, false, 1, correr('d', true, false, 1)).q).toBe(0);
    expect(correr('jk', false, false, 1, correr('jk', true, false, 1)).q).toBe(1);
    expect(correr('jk', false, true, 1, correr('jk', true, false, 1)).q).toBe(0);
  });
  it('SR: S = R = 1 da Q = 0 y /Q = 0 (no válido), y al volver a 00 es impredecible', () => {
    const puesto = correr('sr', true, false, 1);
    expect(puesto).toMatchObject({ q: 1, qn: 0, estado: 'normal' });
    const mal = flanco('sr', puesto, true, true);
    expect(mal).toMatchObject({ q: 0, qn: 0, estado: 'no válido' });
    const vuelta = flanco('sr', mal, false, false);
    expect(vuelta).toMatchObject({ q: null, qn: null, estado: 'impredecible' });
    expect(flanco('sr', vuelta, false, false).estado).toBe('impredecible');
    expect(flanco('sr', vuelta, false, true)).toMatchObject({ q: 0, qn: 1, estado: 'normal' });
    // salir de 11 poniendo o borrando sí define el estado
    expect(flanco('sr', mal, true, false)).toMatchObject({ q: 1, estado: 'normal' });
  });
  it('contador', () => {
    expect(contar(3, undefined, 'sube', 8)).toEqual({ valor: 0, vueltas: 1, modulo: 8 });
    expect(contar(3, 6, 'sube', 6)).toEqual({ valor: 0, vueltas: 1, modulo: 6 });
    expect(contar(3, undefined, 'baja', 1)).toEqual({ valor: 7, vueltas: 1, modulo: 8 });
    expect(contar(2, 16, 'sube', 1).modulo).toBe(4);
    expect(contar(3, 6, 'sube', 0)).toEqual({ valor: 0, vueltas: 0, modulo: 6 });
  });
});
