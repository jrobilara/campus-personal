import { describe, expect, it } from 'vitest';
import { coincideDeVerdad } from '../src/lib/coincidencia';

describe('coincideDeVerdad', () => {
  it('descarta lo que Pagefind encontró acortando la palabra', () => {
    expect(coincideDeVerdad('kwxjkvbnm', 'picos = <mark>[k</mark> for <mark>k</mark> in range')).toBe(false);
    expect(coincideDeVerdad('qxqxqx', 'el <mark>Q.</mark> del filtro')).toBe(false);
  });
  it('acepta la palabra, sus formas y lo escrito a medias, con o sin tilde', () => {
    expect(coincideDeVerdad('varianza', 'la <mark>varianza.</mark>')).toBe(true);
    expect(coincideDeVerdad('capacitores', 'un <mark>capacitor</mark>')).toBe(true);
    expect(coincideDeVerdad('vari', 'la <mark>varianza</mark>')).toBe(true);
    expect(coincideDeVerdad('teoría', 'la <mark>TEORIA</mark>')).toBe(true);
    expect(coincideDeVerdad('teoria', 'la <mark>teoría</mark>')).toBe(true);
  });
  it('acepta búsquedas cortas y basta con una de varias palabras', () => {
    expect(coincideDeVerdad('Q', 'el <mark>Q</mark> del filtro')).toBe(true);
    expect(coincideDeVerdad('555', 'el <mark>555</mark>')).toBe(true);
    expect(coincideDeVerdad('ley de ohm', 'la <mark>ley</mark>')).toBe(true);
  });
  it('sin marcas en el extracto (coincidió el título) no descarta', () => {
    expect(coincideDeVerdad('docker', 'empaquetar una app')).toBe(true);
  });
});
