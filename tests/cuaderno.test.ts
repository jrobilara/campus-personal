// Lo puro del cuaderno (CONTRATO-V3 §5): comparar, previsto contra real, CSV, números y borradores.
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { aCsv, casillerosBorrados, comparar, contraPrevisto, cortar, guardarBorrador, limitar, textoDiferencia, leerBorrador, leerNumero, textoNumero } from '../src/lib/cuaderno';
import { CLAVE_INVENTAR } from '../src/progreso/importar';

const med = (que: string, valor: number, unidad: string, fecha = '2026-12-20', id = 'a') => ({ id, fecha, que, valor, unidad });
const esp = (valor: number, unidad = 'kWh', que = 'Heladera por día') => ({ id: 'e', que, valor, unidad });

describe('comparar', () => {
  it('toma la última por fecha del mismo "qué", sin mayúsculas ni espacios de más', () => {
    const r = comparar(esp(2), [med('  heladera   POR día ', 1.7, 'kWh', '2026-12-22'), med('Heladera por día', 9, 'kWh', '2026-12-21'), med('otra', 5, 'kWh', '2026-12-30')]);
    expect(r).toMatchObject({ estado: 'ok', medido: 1.7 });
    expect(r.estado === 'ok' && r.porcentaje).toBeCloseTo(-15);
  });
  it('si empatan en fecha, gana la última cargada', () => {
    expect(comparar(esp(2), [med('Heladera por día', 1, 'kWh'), med('Heladera por día', 3, 'kWh')])).toMatchObject({ medido: 3 });
  });
  it('sin medición lo dice', () => expect(comparar(esp(2), [])).toEqual({ estado: 'sin-medir' }));
  it('con otra unidad no compara, y el caso de la unidad importa (mW no es MW)', () => {
    expect(comparar(esp(2), [med('Heladera por día', 1700, 'Wh')])).toEqual({ estado: 'unidades', medido: 1700, unidad: 'Wh' });
    expect(comparar(esp(2, 'mW'), [med('Heladera por día', 2, 'MW')]).estado).toBe('unidades');
    expect(comparar(esp(2, ' kWh '), [med('Heladera por día', 2, 'kWh')]).estado).toBe('ok');
  });
  it('con esperado 0 no da porcentaje', () => {
    expect(comparar(esp(0), [med('Heladera por día', 3, 'kWh')])).toEqual({ estado: 'ok', medido: 3, diferencia: 3, porcentaje: null });
  });
  it('con valores negativos el signo del porcentaje dice si subió o bajó', () => {
    const r = comparar(esp(-10), [med('Heladera por día', -5, 'kWh')]);
    expect(r.estado === 'ok' && r.porcentaje).toBe(50);
  });
  it.each([['°C', 'ºC'], ['°C', '˚C'], ['°C', '℃'], ['µA', 'μA'], ['m / s', '  m  /  s '], ['°C', '° C']])('%s y %s son la misma unidad', (a, b) => {
    expect(comparar(esp(2, a), [med('Heladera por día', 2, b)]).estado).toBe('ok');
  });
});

describe('textoDiferencia', () => {
  const dif = (e: number, m: number, u: string) => textoDiferencia(esp(e, u), comparar(esp(e, u), [med('Heladera por día', m, u)]));
  it('en °C y °F no hay porcentaje', () => {
    expect(dif(27, 31.5, '°C')).toBe('+4,5 °C');
    expect(dif(80, 70, 'ºF')).toBe('-10 ºF');
  });
  it('en las demás unidades van las dos', () => expect(dif(1.7, 2, 'A')).toBe('+0,3 A (+18 %)'));
  it('con esperado 0, solo la diferencia', () => expect(dif(0, 3, 'W')).toBe('+3 W'));
});

describe('contraPrevisto', () => {
  it('falta, adentro, debajo y pasado', () => {
    expect(contraPrevisto(null, 2, 4)).toEqual({ estado: 'falta' });
    expect(contraPrevisto(4, 2, 4)).toEqual({ estado: 'entro' });
    expect(contraPrevisto(1, 2, 4)).toEqual({ estado: 'debajo' });
    expect(contraPrevisto(6, 2, 4)).toEqual({ estado: 'pasado', porcentaje: 50 });
    expect(contraPrevisto(3, 0, 0)).toEqual({ estado: 'pasado', porcentaje: null });
  });
});

describe('aCsv', () => {
  it('punto y coma, coma decimal, BOM y negativos que siguen siendo números', () => {
    expect(aCsv([med('Temperatura', -1.5, '°C')])).toBe('﻿fecha;que;valor;unidad\r\n2026-12-20;Temperatura;-1,5;°C\r\n');
  });
  it('comillas y saltos de línea van entre comillas y dobladas', () => {
    expect(aCsv([med('la "vieja"; atrás\nabajo', 2, 'W')])).toContain(';"la ""vieja""; atrás\nabajo";2;W');
  });
  it('neutraliza los textos que empiezan como fórmula', () => {
    for (const t of ['=1+1', '+54', '-x', '@SUM(A1)', '  =A1', '\t=A1']) expect(aCsv([med(t, 1, 'W')]).split('\r\n')[1]).toMatch(/^2026-12-20;"?'/);
    expect(aCsv([med('a', 1, '=W')])).toContain(";1;'=W");
  });
  it('no usa notación científica', () => expect(aCsv([med('a', 0.0000001, 'A')])).toContain(';0,0000001;'));
});

describe('leerNumero', () => {
  it.each([['1,7', 1.7], ['1.7', 1.7], ['1.234,5', 1234.5], ['1.234.567', 1234567], ['-3,5', -3.5], ['−2', -2], ['0.125', 0.125], ['0', 0], ['12', 12]])('%s', (t, n) => {
    expect(leerNumero(t as string)).toEqual({ ok: true, valor: n });
  });
  it('"1.234" puede ser dos cosas: pregunta en vez de adivinar', () => {
    const r = leerNumero('1.234');
    expect(r.ok).toBe(false);
    expect(!r.ok && r.error).toContain('1234');
  });
  it.each(['', 'abc', '1,2,3', '1,234.5', 'Infinity', '1e3'])('rechaza %j', (t) => expect(leerNumero(t).ok).toBe(false));
  it('textoNumero vuelve a leerse igual', () => {
    for (const n of [1.7, -0.5, 1234.5, 0.0000001]) expect(leerNumero(textoNumero(n))).toEqual({ ok: true, valor: n });
    expect(textoNumero(null)).toBe('');
  });
});

describe('cortar', () => {
  it('deja lo corto y corta en el tope sin partir un emoji', () => {
    expect(cortar('abc', 3)).toEqual({ texto: 'abc', cortado: false });
    expect(cortar('abcd', 3)).toEqual({ texto: 'abc', cortado: true });
    expect(cortar('ab🙂', 3)).toEqual({ texto: 'ab', cortado: true });
  });
});

describe('limitar: en el tope no se toca lo que ya estaba', () => {
  const lleno = 'abcdefghij';
  it('rechaza lo escrito al principio', () => expect(limitar(lleno, 'Xabcdefghij', 10)).toEqual({ texto: lleno, cursor: 0, cortado: 'nada' }));
  it('rechaza lo escrito en el medio', () => expect(limitar(lleno, 'abcXdefghij', 10)).toEqual({ texto: lleno, cursor: 3, cortado: 'nada' }));
  it('de lo pegado entra lo que hay lugar, donde está el cursor', () => expect(limitar('abcdefgh', 'abXYZWcdefgh', 10)).toEqual({ texto: 'abXYcdefgh', cursor: 4, cortado: 'parte' }));
  it('pegar sobre una selección reemplaza la selección y respeta el resto', () => expect(limitar(lleno, 'aZZZZZefghij', 10)).toEqual({ texto: 'aZZZefghij', cursor: 4, cortado: 'parte' }));
  it('con letras repetidas no pierde ninguna', () => expect(limitar('aaaa', 'aaaaa', 4)).toMatchObject({ texto: 'aaaa', cortado: 'nada' }));
  it('no parte un emoji', () => expect(limitar('abc', '🙂abc', 4)).toEqual({ texto: 'abc', cursor: 0, cortado: 'nada' }));
  it('lo que entra pasa igual', () => expect(limitar('ab', 'abc', 10)).toEqual({ texto: 'abc', cursor: 3, cortado: '' }));
  it('dos emojis que comparten la mitad no quedan partidos', () => expect(limitar('ab😀', 'ab😁😀', 5).texto).toBe('ab😀'));
  it('borrar siempre se puede', () => expect(limitar('abcdef', 'abcde', 3)).toMatchObject({ texto: 'abcde', cortado: '' }));

  it('propiedad: con textos y posiciones al azar lo anterior queda entero y no se pasa el tope', () => {
    let semilla = 1234;
    const azar = (n: number) => { semilla = (semilla * 48271) % 2147483647; return semilla % n; };
    const letras = ['a', 'a', 'a', 'b', ' ', '😀', '😁'];
    const texto = (n: number) => Array.from({ length: n }, () => letras[azar(letras.length)]!);
    for (let vuelta = 0; vuelta < 20_000; vuelta++) {
      const antes = texto(azar(9));
      const anterior = antes.join('');
      const tope = anterior.length + azar(5);
      const i = azar(antes.length + 1);
      const j = vuelta % 2 ? i : i + azar(antes.length - i + 1); // inserción pura o pegado sobre una selección
      const [a, b] = [antes.slice(0, i).join(''), antes.slice(j).join('')];
      const nuevo = a + texto(1 + azar(8)).join('') + b;
      const r = limitar(anterior, nuevo, tope);
      const caso = JSON.stringify({ anterior, nuevo, tope, r });
      expect(r.texto.length <= tope || nuevo.length < anterior.length, caso).toBe(true);
      expect(r.texto.isWellFormed(), caso).toBe(true);
      const entero = Array.from({ length: anterior.length + 1 }, (_, k) => k).some((k) => r.texto.length >= anterior.length && r.texto.startsWith(anterior.slice(0, k)) && r.texto.endsWith(anterior.slice(k)));
      // si se reemplazó una selección, lo que tiene que quedar es lo de afuera de ella
      const afuera = r.texto.startsWith(a) && r.texto.endsWith(b) && r.texto.length >= a.length + b.length;
      expect(i === j ? entero : entero || afuera || nuevo.length < anterior.length, caso).toBe(true);
    }
  });
});

describe('borradores', () => {
  const datos = new Map<string, string>();
  beforeEach(() => {
    datos.clear();
    vi.stubGlobal('localStorage', { getItem: (k: string) => datos.get(k) ?? null, setItem: (k: string, v: string) => void datos.set(k, v), removeItem: (k: string) => void datos.delete(k) });
  });
  it('van todos en la clave que "Reiniciar" borra, sin pisarse, y la clave queda aunque se vacíen', () => {
    guardarBorrador('a', { x: 1 });
    guardarBorrador('b', 'dos');
    expect([...datos.keys()]).toEqual([CLAVE_INVENTAR]);
    expect(leerBorrador('a')).toEqual({ x: 1 });
    guardarBorrador('a', null);
    expect(leerBorrador('b')).toBe('dos');
    guardarBorrador('b', null);
    // así, que la clave desaparezca quiere decir "Reiniciar" y nada más
    expect(datos.get(CLAVE_INVENTAR)).toBe('{}');
  });
  it('dice qué casilleros borró otra pestaña; un reinicio o un cambio no cuentan', () => {
    expect(casillerosBorrados('{"a":1,"b":2}', '{"b":3}')).toEqual(['a']);
    expect(casillerosBorrados('{"a":1}', '{"a":2}')).toEqual([]);
    expect(casillerosBorrados('{"a":1}', null)).toEqual([]);
    expect(casillerosBorrados(null, '{"a":1}')).toEqual([]);
    expect(casillerosBorrados('{roto', '{}')).toEqual([]);
  });
  it('un borrador roto se ignora y si no se puede escribir lo dice', () => {
    datos.set(CLAVE_INVENTAR, '{roto');
    expect(leerBorrador('a')).toBeNull();
    vi.stubGlobal('localStorage', { getItem: () => null, setItem: () => { throw new Error('lleno'); }, removeItem: () => {} });
    expect(guardarBorrador('a', 1)).toBe(false);
  });
});
