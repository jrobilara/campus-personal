// Pagefind, si una palabra no está en el índice, la acorta hasta que algo coincide: "kwxjkvbnm" termina encontrando la "k" de una fórmula.
const normal = (s: string) => s.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase();
const palabras = (s: string) => normal(s).match(/[\p{L}\p{N}]+/gu) ?? [];
const LETRAS_EN_COMUN = 3;

/** ¿Lo marcado en el extracto se parece a lo que se buscó? Sin marcas (coincidió el título), vale. */
export function coincideDeVerdad(consulta: string, extracto: string): boolean {
  const marcas = [...extracto.matchAll(/<mark>(.*?)<\/mark>/gs)].flatMap((m) => palabras(m[1]!));
  const buscadas = palabras(consulta);
  if (marcas.length === 0 || buscadas.length === 0) return true;
  return buscadas.some((b) => {
    const inicio = b.slice(0, LETRAS_EN_COMUN);
    return marcas.some((m) => m.startsWith(inicio));
  });
}
