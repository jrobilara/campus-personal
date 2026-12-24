// Lógica digital (CONTRATO-V2 §9.6 y ajuste 5 del director).
export type Compuerta = 'and' | 'or' | 'not' | 'nand' | 'nor' | 'xor' | 'xnor';
const OPERACION: Record<Compuerta, (a: boolean, b: boolean) => boolean> = {
  and: (a, b) => a && b, or: (a, b) => a || b, not: (a) => !a,
  nand: (a, b) => !(a && b), nor: (a, b) => !(a || b), xor: (a, b) => a !== b, xnor: (a, b) => a === b,
};
export const compuerta = (c: Compuerta, a: boolean, b: boolean) => OPERACION[c](a, b);
export function tabla(c: Compuerta) {
  const filas = c === 'not' ? [[false, false], [true, false]] : [[false, false], [false, true], [true, false], [true, true]];
  return filas.map(([a, b]) => ({ a: a!, b: b!, salida: compuerta(c, a!, b!) }));
}

export const binario = (v: number, bits: number) => v.toString(2).padStart(bits, '0');

/** Cadena de sumadores completos; `etapas[0]` es el bit menos significativo. */
export function sumar(a: number, b: number, bits: number, acarreoInicial: boolean) {
  let c = acarreoInicial ? 1 : 0, suma = 0;
  const etapas = Array.from({ length: bits }, (_, i) => {
    const x = (a >> i) & 1, y = (b >> i) & 1, entra = c;
    const s = x ^ y ^ entra;
    c = (x & y) | (entra & (x ^ y));
    suma |= s << i;
    return { a: x, b: y, entra, s, sale: c };
  });
  return { etapas, suma, acarreoFinal: c === 1 };
}

export type TipoFF = 'sr' | 'd' | 'jk' | 't';
export type Bit = 0 | 1 | null;
export interface EstadoFF { q: Bit; qn: Bit; estado: 'normal' | 'no válido' | 'impredecible' }
export const ffInicial: EstadoFF = { q: 0, qn: 1, estado: 'normal' };
const fijo = (q: 0 | 1): EstadoFF => ({ q, qn: q ? 0 : 1, estado: 'normal' });

/** Estado después de un flanco de reloj. `a` es S, D, J o T; `b` es R o K. */
export function flanco(tipo: TipoFF, e: EstadoFF, a: boolean, b: boolean): EstadoFF {
  if (tipo === 'd') return fijo(a ? 1 : 0);
  if (tipo === 't') return a && e.q !== null ? fijo(e.q ? 0 : 1) : e;
  if (a && b) return tipo === 'jk' ? fijo(e.q ? 0 : 1) : { q: 0, qn: 0, estado: 'no válido' };
  if (a) return fijo(1);
  if (b) return fijo(0);
  // "Conservar" justo después del caso no válido: el circuito queda en un estado que no se puede saber.
  return e.estado === 'no válido' ? { q: null, qn: null, estado: 'impredecible' } : e;
}

/** Valor y vueltas de un contador que arranca en 0 después de `flancos`. */
export function contar(bits: number, modulo: number | undefined, sentido: 'sube' | 'baja', flancos: number) {
  const m = Math.min(modulo ?? 2 ** bits, 2 ** bits);
  const resto = flancos % m;
  return sentido === 'sube'
    ? { valor: resto, vueltas: Math.floor(flancos / m), modulo: m }
    : { valor: (m - resto) % m, vueltas: Math.ceil(flancos / m), modulo: m };
}
