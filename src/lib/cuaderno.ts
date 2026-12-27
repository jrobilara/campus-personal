// Lo puro del cuaderno (CONTRATO-V3 §5) y los borradores en localStorage de lo que todavía no está guardado.
import { CLAVE_INVENTAR } from '../progreso/importar';
import type { Esperado, Medicion } from '../progreso/esquema';
import { parsearNumero } from './correccion';

export const normalizar = (s: string) => s.trim().replace(/\s+/g, ' ').toLocaleLowerCase('es');

export type Comparacion =
  | { estado: 'sin-medir' }
  | { estado: 'unidades'; medido: number; unidad: string }
  | { estado: 'ok'; medido: number; porcentaje: number | null };

/** La última medición del mismo "qué": por fecha y, si empatan, la última cargada. */
export function comparar(esperado: Esperado, mediciones: Medicion[]): Comparacion {
  const que = normalizar(esperado.que);
  let m: Medicion | undefined;
  for (const x of mediciones) if (normalizar(x.que) === que && (!m || x.fecha >= m.fecha)) m = x;
  if (!m) return { estado: 'sin-medir' };
  // las unidades distinguen mayúsculas: mW no es MW
  if (m.unidad.trim() !== esperado.unidad.trim()) return { estado: 'unidades', medido: m.valor, unidad: m.unidad };
  const e = esperado.valor;
  return { estado: 'ok', medido: m.valor, porcentaje: e === 0 ? null : ((m.valor - e) / Math.abs(e)) * 100 };
}

export type Prevision = { estado: 'falta' | 'entro' | 'debajo' } | { estado: 'pasado'; porcentaje: number | null };
export function contraPrevisto(real: number | null, min: number, max: number): Prevision {
  if (real === null) return { estado: 'falta' };
  if (real > max) return { estado: 'pasado', porcentaje: max === 0 ? null : ((real - max) / max) * 100 };
  return { estado: real < min ? 'debajo' : 'entro' };
}

/** El número como lo escribe una persona acá: coma decimal, sin miles ni notación científica. Se vuelve a leer igual. */
export const textoNumero = (n: number | null): string =>
  n === null ? '' : n.toLocaleString('en-US', { useGrouping: false, maximumFractionDigits: 20 }).replace('.', ',');
/** Para mostrar. */
export const num = (n: number, decimales = 6) => n.toLocaleString('es-AR', { maximumFractionDigits: decimales });

export type Numero = { ok: true; valor: number } | { ok: false; error: string };
const ERROR_NUMERO = 'Escribí un número, por ejemplo 1,7 o 1.234,5.';
/** "1,7", "1.7" y "1.234,5". "1.234" solo puede ser dos números distintos: se pregunta en vez de adivinar. */
export function leerNumero(entrada: string): Numero {
  const t = entrada.trim().replace(/\s+/g, '').replace(/[−–]/g, '-');
  const miles = /^[+-]?[1-9]\d{0,2}(\.\d{3})+(,\d*)?$/.test(t);
  if (miles && !t.includes(',') && t.split('.').length === 2) {
    return { ok: false, error: `«${t}» se puede leer de dos formas. Escribí ${t.replace('.', '')} si son miles, o ${t.replace('.', ',')} si es con decimales.` };
  }
  const valor = parsearNumero(miles ? t.replace(/\./g, '') : t);
  return valor === null ? { ok: false, error: ERROR_NUMERO } : { ok: true, valor };
}

/** Corta en el tope (sin partir un emoji) y dice si cortó. */
export function cortar(texto: string, tope: number): { texto: string; cortado: boolean } {
  if (texto.length <= tope) return { texto, cortado: false };
  return { texto: texto.slice(0, tope).replace(/[\uD800-\uDBFF]$/, ''), cortado: true };
}

/** Comillas dobladas, y un apóstrofo delante de lo que una planilla tomaría como fórmula. */
function celda(texto: string): string {
  const t = /^\s*[=+\-@]|^[\t\r]/.test(texto) ? `'${texto}` : texto;
  return /[;"\r\n]/.test(t) ? `"${t.replace(/"/g, '""')}"` : t;
}
/** CSV para una planilla en español: BOM (tildes), ";" y coma decimal. */
export function aCsv(mediciones: Medicion[]): string {
  const filas = mediciones.map((m) => [m.fecha, celda(m.que), textoNumero(m.valor), celda(m.unidad)].join(';'));
  return `\uFEFF${['fecha;que;valor;unidad', ...filas].join('\r\n')}\r\n`;
}

// ---------- Borradores ----------
// Todos viven bajo CLAVE_INVENTAR (la que "Reiniciar progreso" borra), cada uno en su casillero.
// Se escriben en el acto (localStorage es síncrono): sobreviven a cerrar la pestaña, IndexedDB no lo garantiza.
function todos(): Record<string, unknown> {
  try {
    const x: unknown = JSON.parse(globalThis.localStorage?.getItem(CLAVE_INVENTAR) ?? '{}');
    return x && typeof x === 'object' && !Array.isArray(x) ? (x as Record<string, unknown>) : {};
  } catch {
    return {};
  }
}
export const leerBorrador = (casillero: string): unknown => todos()[casillero] ?? null;
/** `null` lo borra. Devuelve `false` si el navegador no dejó escribir. */
export function guardarBorrador(casillero: string, valor: unknown): boolean {
  const x = todos();
  if (valor === null) delete x[casillero];
  else x[casillero] = valor;
  try {
    if (Object.keys(x).length === 0) globalThis.localStorage.removeItem(CLAVE_INVENTAR);
    else globalThis.localStorage.setItem(CLAVE_INVENTAR, JSON.stringify(x));
    return true;
  } catch {
    return false;
  }
}
/** Todos los casilleros que empiezan así (al borrar un proyecto propio). */
export function borrarBorradores(prefijo: string) {
  for (const k of Object.keys(todos())) if (k.startsWith(prefijo)) guardarBorrador(k, null);
}
