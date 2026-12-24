// Mezcla estable: el mismo id da el mismo orden en el servidor, en el cliente y en cualquier visita (sin error de hidratación).
import { mezclar as mezclarCon, mulberry32 } from '../simuladores/azar';

/** FNV-1a de 32 bits. */
export function fnv1a(texto: string): number {
  let h = 0x811c9dc5;
  for (let i = 0; i < texto.length; i++) h = Math.imul(h ^ texto.charCodeAt(i), 0x01000193);
  return h >>> 0;
}

/** Fisher-Yates con mulberry32. No toca el original. */
export const mezclar = <T>(xs: readonly T[], semilla: number): T[] => mezclarCon(mulberry32(semilla), xs);

/** Posiciones 0..n-1 mezcladas según el id. Nunca devuelve el orden original (si sale, rota uno). */
export function mezclaEstable(id: string, n: number): number[] {
  const orden = mezclar(Array.from({ length: n }, (_, i) => i), fnv1a(id));
  if (n > 1 && orden.every((x, i) => x === i)) orden.push(orden.shift()!);
  return orden;
}
