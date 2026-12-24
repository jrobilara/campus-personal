import { createHash } from 'node:crypto';
import { describe, expect, it } from 'vitest';
import { bitsDistintos, CLAVES_RSA, diffieHellman, potenciaMod, rsa, sha256 } from '../src/simuladores/cripto/calculo';

describe('SimCripto · hash', () => {
  it('abc', () => {
    expect(sha256('abc')).toBe('ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad');
  });
  it('coincide con la implementación de Node, también con varios bloques y acentos', () => {
    for (const t of ['', 'hola', 'ñandú 🚀', 'a'.repeat(55), 'a'.repeat(56), 'a'.repeat(64), 'x'.repeat(200)]) {
      expect(sha256(t), t).toBe(createHash('sha256').update(t, 'utf8').digest('hex'));
    }
  });
  it('hola y holb difieren en 129 de 256 bits', () => {
    expect(bitsDistintos(sha256('hola'), sha256('holb')).filter(Boolean)).toHaveLength(129);
  });
});

describe('SimCripto · Diffie-Hellman y RSA', () => {
  it('control del intercambio', () => {
    expect(diffieHellman(23, 6, 15)).toMatchObject({ publicoA: 8, publicoB: 19, compartidoA: 2, compartidoB: 2 });
  });
  it('las dos partes coinciden siempre', () => {
    for (const p of [23, 47, 97]) for (const a of [2, 40, 95]) for (const b of [2, 33, 95]) {
      const r = diffieHellman(p, a, b);
      expect(r.compartidoA).toBe(r.compartidoB);
    }
  });
  it('RSA: claves y 65 → 2790 → 65; descifra cualquier mensaje menor que n', () => {
    expect(rsa('61x53', 65)).toMatchObject({ n: 3233, e: 17, d: 2753, cifrado: 2790, descifrado: 65, entra: true });
    expect(CLAVES_RSA['11x13']).toMatchObject({ e: 7, d: 103 });
    expect(rsa('17x11', 100)).toMatchObject({ n: 187, e: 7, d: 23, descifrado: 100 });
    for (let m = 2; m < 143; m++) expect(rsa('11x13', m).descifrado).toBe(m);
    expect(potenciaMod(5, 0, 23)).toBe(1);
  });
});
