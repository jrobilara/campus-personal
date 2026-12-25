import { describe, expect, it } from 'vitest';
import { antecedentes, consecuencias, desdeAnterior, posiciones, textoAnio } from '../src/simuladores/linea-tiempo/calculo';

const ev = [
  { id: 'a', anio: 1936, conecta: [] }, { id: 'b', anio: 1945, conecta: ['a'] }, { id: 'c', anio: 1947, conecta: [] }, { id: 'd', anio: 1958, conecta: ['c', 'a'] },
];

describe('SimLineaTiempo', () => {
  it('años desde el anterior', () => {
    expect([0, 1, 2, 3].map((i) => desdeAnterior(ev, i))).toEqual([null, 9, 2, 11]);
  });
  it('años antes de Cristo', () => {
    expect([textoAnio(-300), textoAnio(1945), textoAnio(-3000)]).toEqual(['300 a. C.', '1945', '3000 a. C.']);
  });
  it('posiciones proporcionales, también si todos son del mismo año', () => {
    expect(posiciones(ev)).toEqual([0, 9 / 22, 0.5, 1]);
    expect(posiciones([{ anio: 1 }, { anio: 1 }])).toEqual([0.5, 0.5]);
  });
  it('conexiones en los dos sentidos', () => {
    expect(antecedentes(ev, 3).map((e) => e.id)).toEqual(['c', 'a']);
    expect(consecuencias(ev, 0).map((e) => e.id)).toEqual(['b', 'd']);
  });
});
