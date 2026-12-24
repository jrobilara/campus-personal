// Formato común de los simuladores del paquete D: prefijos, decimales y la escala de los controles logarítmicos.
import { num } from '../formato';

const sinCeros = (s: string) => (s.includes(',') ? s.replace(/,?0+$/, '') : s);

/** Hasta `dec` decimales, sin ceros de relleno: 600, 54,55. */
export const corto = (n: number, dec = 2) => (Number.isFinite(n) ? sinCeros(fijo(n, dec)) : '—');

/** `dec` decimales fijos; si el número es tan chico que se vería como cero, pasa a tres cifras significativas. */
export function fijo(n: number, dec = 2): string {
  if (!Number.isFinite(n)) return '—';
  const a = Math.abs(n);
  if (a > 1e-12 && a < 10 ** (1 - dec)) return num(n, Math.min(20, 2 - Math.floor(Math.log10(a))));
  return num(a <= 1e-12 ? 0 : n, dec);
}

/** `cifras` cifras significativas, sin notación científica. */
export function sig(n: number, cifras = 4): string {
  if (!Number.isFinite(n)) return '—';
  if (n === 0) return '0';
  return num(n, Math.min(20, Math.max(0, cifras - 1 - Math.floor(Math.log10(Math.abs(n))))));
}

const PREFIJOS = ['p', 'n', 'µ', 'm', '', 'k', 'M', 'G'];
/** Número con prefijo y unidad: 0.00455, "A" → "4,55 mA". */
export function prefijo(n: number, unidad: string, cifras = 3): string {
  if (!Number.isFinite(n)) return '—';
  if (Math.abs(n) < 1e-13) return `0 ${unidad}`;
  const r = Number(n.toPrecision(cifras));
  const e = Math.max(-4, Math.min(3, Math.floor(Math.log10(Math.abs(r)) / 3 + 1e-9)));
  return `${sinCeros(sig(r / 1000 ** e, cifras))} ${PREFIJOS[e + 4]}${unidad}`;
}

/** Valores de un control logarítmico: dos cifras significativas entre `min` y `max`, con los extremos. */
export function escalaLog(min: number, max: number): number[] {
  const xs = [min];
  for (let e = Math.floor(Math.log10(min)) - 1; 10 ** e <= max; e++) {
    for (let m = 10; m < 100; m++) {
      const v = Number(`${m}e${e}`);
      if (v > min && v < max) xs.push(v);
    }
  }
  xs.push(max);
  return xs;
}

/** Posición del valor más cercano dentro de una escala. */
export function indiceEn(escala: number[], v: number): number {
  let mejor = 0;
  for (let i = 1; i < escala.length; i++) if (Math.abs(escala[i]! - v) < Math.abs(escala[mejor]! - v)) mejor = i;
  return mejor;
}

/** Coordenada de SVG: Node y el navegador difieren en los últimos decimales de sin, cos o log y React lo marca al hidratar. */
export const px2 = (n: number) => Math.round(n * 100) / 100;
