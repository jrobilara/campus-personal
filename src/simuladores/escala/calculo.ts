// Cuentas de SimEscala (CONTRATO-V2 §9.15). Los rangos son exponentes de 10.
import { num } from '../formato';

const SUPER: Record<string, string> = { '-': '⁻', 0: '⁰', 1: '¹', 2: '²', 3: '³', 4: '⁴', 5: '⁵', 6: '⁶', 7: '⁷', 8: '⁸', 9: '⁹' };
export const potencia = (e: number) => `10${[...String(e)].map((c) => SUPER[c]).join('')}`;
const sinCeros = (t: string) => t.replace(/,?0+$/, (m) => (m.startsWith(',') ? '' : m));

function partes(v: number) {
  let e = Math.floor(Math.log10(v));
  let m = v / 10 ** e;
  if (Number(m.toFixed(2)) >= 10) { m /= 10; e++; }
  return { m, e };
}

/** Valor legible: entre 0,001 y 100 000 tal cual; afuera, con potencia de 10. */
export function cientifica(v: number): string {
  if (v >= 0.001 && v < 1e5) {
    const t = String(Number(v.toPrecision(4))).replace('.', ',');
    return t;
  }
  const { m, e } = partes(v);
  return `${sinCeros(num(m, 2))} × ${potencia(e)}`;
}

export function textoCociente(c: number): string {
  if (c >= 1e5) {
    const { m, e } = partes(c);
    return `${num(m, 1)} × ${potencia(e)}`;
  }
  return sinCeros(num(c, c < 100 ? 1 : 0));
}

export function comparar(a: number, b: number) {
  const cociente = Math.max(a, b) / Math.min(a, b);
  return { cociente, ordenes: Math.log10(cociente) };
}

/** Décadas enteras que contienen todos los valores, con lugar a los costados. */
export function rango(valores: number[]): [number, number] {
  const logs = valores.map(Math.log10);
  return [Math.ceil(Math.min(...logs)) - 1, Math.floor(Math.max(...logs)) + 1];
}
export const ubicar = (v: number, [a, b]: [number, number]) => (Math.log10(v) - a) / (b - a);

/** Acerca el eje a la mitad, centrado entre los dos comparados; nunca menos de una década. */
export function acercar([a, b]: [number, number], x: number, y: number): [number, number] {
  const centro = (Math.log10(x) + Math.log10(y)) / 2;
  const medio = Math.max(0.5, (b - a) / 4);
  return [centro - medio, centro + medio];
}
