// Corrección de ejercicios numéricos (CONTRATO §8.3). Módulo puro: lo usa la isla y lo prueba Vitest.

export interface Tolerancia {
  absoluta?: number;
  relativa?: number;
}

/** Acepta coma o punto decimal, espacios y el signo menos tipográfico. Devuelve null si no es un número. */
export function parsearNumero(entrada: string): number | null {
  const t = entrada.trim().replace(/\s+/g, '').replace(/[−–]/g, '-').replace(',', '.');
  if (!/^[+-]?(\d+(\.\d*)?|\.\d+)$/.test(t)) return null;
  const n = Number(t);
  return Number.isFinite(n) ? n : null;
}

/** "20.473" o "1.133,33", como escribe los miles el sitio. `null` si no tiene esa forma. */
function leerConMiles(entrada: string): number | null {
  const t = entrada.trim().replace(/\s+/g, '').replace(/[−–]/g, '-');
  return /^[+-]?[1-9]\d{0,2}(\.\d{3})+(,\d*)?$/.test(t) ? parsearNumero(t.replace(/\./g, '')) : null;
}

/** Correcto si |x − respuesta| ≤ absoluta o |x − respuesta| ≤ relativa·|respuesta| (alcanza una de las dos). */
export function dentroDeTolerancia(x: number, respuesta: number, tol: Tolerancia): boolean {
  const d = Math.abs(x - respuesta);
  const eps = 1e-9 * Math.max(1, Math.abs(respuesta));
  if (tol.absoluta !== undefined && d <= tol.absoluta + eps) return true;
  if (tol.relativa !== undefined && d <= tol.relativa * Math.abs(respuesta) + eps) return true;
  return false;
}

export type ResultadoNumerico =
  | { estado: 'invalido' }
  | { estado: 'ok'; valor: number }
  | { estado: 'error'; valor: number; errorComun?: number };

/**
 * Corrige una respuesta. Si es incorrecta y coincide (con la misma tolerancia) con algún `erroresComunes[i].valor`,
 * devuelve el índice `errorComun` para mostrar esa explicación específica.
 */
export function corregirNumerico(
  entrada: string,
  ej: { respuesta: number; tolerancia: Tolerancia; erroresComunes: { valor: number }[] },
): ResultadoNumerico {
  // "1.500" puede ser uno y medio o mil quinientos: vale la lectura que dé bien
  const lecturas = [parsearNumero(entrada), leerConMiles(entrada)].filter((x) => x !== null);
  const [valor] = lecturas;
  if (valor === undefined) return { estado: 'invalido' };
  const bien = lecturas.find((x) => dentroDeTolerancia(x, ej.respuesta, ej.tolerancia));
  if (bien !== undefined) return { estado: 'ok', valor: bien };
  const i = ej.erroresComunes.findIndex((e) => lecturas.some((x) => dentroDeTolerancia(x, e.valor, ej.tolerancia)));
  return { estado: 'error', valor, errorComun: i >= 0 ? i : undefined };
}
