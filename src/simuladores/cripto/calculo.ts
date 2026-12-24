// Cuentas de SimCripto (CONTRATO-V2 §9.13). Solo didáctico: nada de esto protege datos reales.

const K = [
  0x428a2f98, 0x71374491, 0xb5c0fbcf, 0xe9b5dba5, 0x3956c25b, 0x59f111f1, 0x923f82a4, 0xab1c5ed5,
  0xd807aa98, 0x12835b01, 0x243185be, 0x550c7dc3, 0x72be5d74, 0x80deb1fe, 0x9bdc06a7, 0xc19bf174,
  0xe49b69c1, 0xefbe4786, 0x0fc19dc6, 0x240ca1cc, 0x2de92c6f, 0x4a7484aa, 0x5cb0a9dc, 0x76f988da,
  0x983e5152, 0xa831c66d, 0xb00327c8, 0xbf597fc7, 0xc6e00bf3, 0xd5a79147, 0x06ca6351, 0x14292967,
  0x27b70a85, 0x2e1b2138, 0x4d2c6dfc, 0x53380d13, 0x650a7354, 0x766a0abb, 0x81c2c92e, 0x92722c85,
  0xa2bfe8a1, 0xa81a664b, 0xc24b8b70, 0xc76c51a3, 0xd192e819, 0xd6990624, 0xf40e3585, 0x106aa070,
  0x19a4c116, 0x1e376c08, 0x2748774c, 0x34b0bcb5, 0x391c0cb3, 0x4ed8aa4a, 0x5b9cca4f, 0x682e6ff3,
  0x748f82ee, 0x78a5636f, 0x84c87814, 0x8cc70208, 0x90befffa, 0xa4506ceb, 0xbef9a3f7, 0xc67178f2,
];
const rot = (x: number, n: number) => (x >>> n) | (x << (32 - n));

/** SHA-256 (FIPS 180-4) del texto en UTF-8, en hexadecimal. */
export function sha256(texto: string): string {
  const datos = new TextEncoder().encode(texto);
  const largo = Math.ceil((datos.length + 9) / 64) * 64;
  const m = new Uint8Array(largo);
  m.set(datos);
  m[datos.length] = 0x80;
  const vista = new DataView(m.buffer);
  vista.setUint32(largo - 4, (datos.length * 8) >>> 0);
  vista.setUint32(largo - 8, Math.floor((datos.length * 8) / 2 ** 32));
  const H = [0x6a09e667, 0xbb67ae85, 0x3c6ef372, 0xa54ff53a, 0x510e527f, 0x9b05688c, 0x1f83d9ab, 0x5be0cd19];
  const w = new Array<number>(64);
  for (let base = 0; base < largo; base += 64) {
    for (let t = 0; t < 64; t++) {
      if (t < 16) w[t] = vista.getUint32(base + t * 4);
      else {
        const s0 = rot(w[t - 15]!, 7) ^ rot(w[t - 15]!, 18) ^ (w[t - 15]! >>> 3);
        const s1 = rot(w[t - 2]!, 17) ^ rot(w[t - 2]!, 19) ^ (w[t - 2]! >>> 10);
        w[t] = (w[t - 16]! + s0 + w[t - 7]! + s1) >>> 0;
      }
    }
    let [a, b, c, d, e, f, g, h] = H as [number, number, number, number, number, number, number, number];
    for (let t = 0; t < 64; t++) {
      const t1 = (h + (rot(e, 6) ^ rot(e, 11) ^ rot(e, 25)) + ((e & f) ^ (~e & g)) + K[t]! + w[t]!) >>> 0;
      const t2 = ((rot(a, 2) ^ rot(a, 13) ^ rot(a, 22)) + ((a & b) ^ (a & c) ^ (b & c))) >>> 0;
      h = g; g = f; f = e; e = (d + t1) >>> 0;
      d = c; c = b; b = a; a = (t1 + t2) >>> 0;
    }
    [a, b, c, d, e, f, g, h].forEach((v, i) => { H[i] = (H[i]! + v) >>> 0; });
  }
  return H.map((v) => v.toString(16).padStart(8, '0')).join('');
}

/** Para cada uno de los 256 bits, si difiere. */
export function bitsDistintos(a: string, b: string): boolean[] {
  return [...a].flatMap((c, i) => {
    const x = parseInt(c, 16) ^ parseInt(b[i]!, 16);
    return [8, 4, 2, 1].map((m) => (x & m) !== 0);
  });
}

/** base^exp mod m elevando al cuadrado (los números son chicos: no hay desborde). */
export function potenciaMod(base: number, exp: number, m: number): number {
  let r = 1;
  for (let b = base % m, e = exp; e > 0; e >>= 1, b = (b * b) % m) if (e & 1) r = (r * b) % m;
  return r;
}

export const GENERADOR = 5;
export function diffieHellman(p: number, a: number, b: number) {
  const publicoA = potenciaMod(GENERADOR, a, p), publicoB = potenciaMod(GENERADOR, b, p);
  return { publicoA, publicoB, compartidoA: potenciaMod(publicoB, a, p), compartidoB: potenciaMod(publicoA, b, p) };
}

export const CLAVES_RSA = {
  '61x53': { p: 61, q: 53, n: 3233, e: 17, d: 2753 },
  '11x13': { p: 11, q: 13, n: 143, e: 7, d: 103 },
  '17x11': { p: 17, q: 11, n: 187, e: 7, d: 23 },
} as const;

export function rsa(clave: keyof typeof CLAVES_RSA, mensaje: number) {
  const k = CLAVES_RSA[clave];
  const cifrado = potenciaMod(mensaje, k.e, k.n);
  return { ...k, phi: (k.p - 1) * (k.q - 1), cifrado, descifrado: potenciaMod(cifrado, k.d, k.n), entra: mensaje < k.n };
}
