// Cuentas de SimBits (CONTRATO-V2 §9.9).

/** Patrón de bits (sin signo) de un entero en complemento a dos. */
export const sinSigno = (v: number, bits: number) => ((v % 2 ** bits) + 2 ** bits) % 2 ** bits;
export const conSigno = (patron: number, bits: number) => (patron >= 2 ** (bits - 1) ? patron - 2 ** bits : patron);
export const aBinario = (patron: number, bits: number) => patron.toString(2).padStart(bits, '0');
export const aHex = (patron: number, bits: number) => patron.toString(16).toUpperCase().padStart(bits / 4, '0');

export function sumar(a: number, b: number, bits: number) {
  const resultado = conSigno(sinSigno(a + b, bits), bits);
  // desborda si el resultado verdadero no entra en el rango con signo
  return { resultado, desborde: resultado !== a + b };
}

/** IEEE 754 de 32 bits, con DataView como pide el contrato. */
export function flotante(valor: number) {
  const dv = new DataView(new ArrayBuffer(4));
  dv.setFloat32(0, valor);
  const crudo = dv.getUint32(0);
  const binario = aBinario(crudo, 32);
  const campo = (crudo >>> 23) & 0xff;
  const mantisa = crudo & 0x7fffff;
  const guardado = dv.getFloat32(0);
  const clase = campo === 0 ? (mantisa === 0 ? 'cero' as const : 'subnormal' as const) : 'normal' as const;
  const exponente = clase === 'cero' ? null : clase === 'subnormal' ? -126 : campo - 127;
  return { binario, campo, exponente, clase, guardado, error: guardado - valor };
}

export const ipANumero = (ip: string) => ip.split('.').reduce((n, o) => n * 256 + Number(o), 0);
export const numeroAIp = (n: number) => [24, 16, 8, 0].map((s) => (n >>> s) & 255).join('.');
export const esIp = (t: string) => /^((25[0-5]|2[0-4]\d|1?\d?\d)\.){3}(25[0-5]|2[0-4]\d|1?\d?\d)$/.test(t);

export function subred(ip: string, prefijo: number) {
  const mascaraN = prefijo === 0 ? 0 : (0xffffffff << (32 - prefijo)) >>> 0;
  const redN = (ipANumero(ip) & mascaraN) >>> 0;
  const finN = (redN | (~mascaraN >>> 0)) >>> 0;
  const punto = prefijo >= 31; // /31 (RFC 3021) y /32: sin dirección de red ni de broadcast
  return {
    mascara: numeroAIp(mascaraN), red: numeroAIp(redN),
    broadcast: punto ? null : numeroAIp(finN),
    primero: numeroAIp(punto ? redN : redN + 1),
    ultimo: numeroAIp(punto ? finN : finN - 1),
    hosts: punto ? 2 ** (32 - prefijo) : 2 ** (32 - prefijo) - 2,
  };
}

export type Paridad = 'ninguna' | 'par' | 'impar';
export interface Trama { bits: number[]; nombres: string[]; bitUs: number; duracionUs: number; bytesPorSegundo: number }

/** Trama UART de 8 datos: inicio 0, datos con el menos significativo primero, paridad opcional y parada en 1. */
export function trama(caracter: string, baudios: number, paridad: Paridad, bitsParada: number): Trama {
  const c = caracter.charCodeAt(0);
  const datos = Array.from({ length: 8 }, (_, i) => (c >> i) & 1);
  const unos = datos.reduce((a, b) => a + b, 0);
  const p = paridad === 'ninguna' ? [] : [paridad === 'par' ? unos % 2 : 1 - (unos % 2)];
  const bits = [0, ...datos, ...p, ...Array<number>(bitsParada).fill(1)];
  const nombres = ['I', ...datos.map((_, i) => `D${i}`), ...p.map(() => 'P'), ...Array<string>(bitsParada).fill('S')];
  const bitUs = 1e6 / baudios;
  return { bits, nombres, bitUs, duracionUs: bits.length * bitUs, bytesPorSegundo: baudios / bits.length };
}
