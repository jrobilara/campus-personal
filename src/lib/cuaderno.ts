// Lo puro del cuaderno (CONTRATO-V3 §5) y los borradores en localStorage de lo que todavía no está guardado.
import { CLAVE_INVENTAR } from '../progreso/importar';
import type { Esperado, Medicion } from '../progreso/esquema';
import { parsearNumero } from './correccion';

export const normalizar = (s: string) => s.trim().replace(/\s+/g, ' ').toLocaleLowerCase('es');

export type Comparacion =
  | { estado: 'sin-medir' }
  | { estado: 'unidades'; medido: number; unidad: string }
  | { estado: 'ok'; medido: number; diferencia: number; porcentaje: number | null };

/** Para comparar: º y ˚ son °, µ es μ y los espacios no cuentan de más. Las mayúsculas sí: mW no es MW. */
const normalizarUnidad = (u: string) =>
  u.replace(/℃/g, '°C').replace(/℉/g, '°F').replace(/[º˚]/g, '°').replace(/µ/g, 'μ').trim().replace(/\s+/g, ' ').replace(/° /g, '°');

/** La última medición del mismo "qué": por fecha y, si empatan, la última cargada. */
export function comparar(esperado: Esperado, mediciones: Medicion[]): Comparacion {
  const que = normalizar(esperado.que);
  let m: Medicion | undefined;
  for (const x of mediciones) if (normalizar(x.que) === que && (!m || x.fecha >= m.fecha)) m = x;
  if (!m) return { estado: 'sin-medir' };
  if (normalizarUnidad(m.unidad) !== normalizarUnidad(esperado.unidad)) return { estado: 'unidades', medido: m.valor, unidad: m.unidad };
  const e = esperado.valor;
  return { estado: 'ok', medido: m.valor, diferencia: m.valor - e, porcentaje: e === 0 ? null : ((m.valor - e) / Math.abs(e)) * 100 };
}

const conSigno = (n: number, decimales: number) => n.toLocaleString('es-AR', { maximumFractionDigits: decimales, signDisplay: 'exceptZero' });
/** "+0,3 A (+18 %)". En °C y °F el cero es arbitrario: un porcentaje no dice nada. */
export function textoDiferencia(esperado: Esperado, c: Comparacion): string {
  if (c.estado !== 'ok') return '';
  const d = `${conSigno(c.diferencia, 6)} ${esperado.unidad}`;
  return c.porcentaje === null || /^°[cf]$/i.test(normalizarUnidad(esperado.unidad)) ? d : `${d} (${conSigno(c.porcentaje, 0)} %)`;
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

/**
 * Un campo en su tope: de lo que se agrega entra lo que hay lugar; lo que ya estaba no se toca.
 * Lo agregado sale de comparar el antes y el después (el cursor no sirve: al soltar texto queda al principio).
 * `cursor`: dónde termina lo que entró. `cortado`: '' entró todo, 'parte' entró un pedazo, 'nada' no entró.
 */
export function limitar(anterior: string, nuevo: string, tope: number): { texto: string; cursor: number; cortado: '' | 'parte' | 'nada' } {
  const corto = Math.min(anterior.length, nuevo.length);
  let p = 0;
  while (p < corto && anterior[p] === nuevo[p]) p++;
  if (/[\uD800-\uDBFF]/.test(anterior[p - 1] ?? '')) p--; // sin partir un emoji
  let s = 0;
  while (s < corto - p && anterior[anterior.length - 1 - s] === nuevo[nuevo.length - 1 - s]) s++;
  if (/[\uDC00-\uDFFF]/.test(anterior[anterior.length - s] ?? '')) s--;
  // borrar siempre se puede
  if (nuevo.length <= tope || nuevo.length < anterior.length) return { texto: nuevo, cursor: nuevo.length - s, cortado: '' };
  const { texto: entra } = cortar(nuevo.slice(p, nuevo.length - s), Math.max(0, tope - p - s));
  if (!entra) return { texto: anterior, cursor: p, cortado: 'nada' };
  return { texto: nuevo.slice(0, p) + entra + nuevo.slice(nuevo.length - s), cursor: p + entra.length, cortado: 'parte' };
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
function comoObjeto(texto: string): Record<string, unknown> {
  try {
    const x: unknown = JSON.parse(texto);
    return x && typeof x === 'object' && !Array.isArray(x) ? (x as Record<string, unknown>) : {};
  } catch {
    return {};
  }
}
function todos(): Record<string, unknown> {
  try {
    return comoObjeto(globalThis.localStorage?.getItem(CLAVE_INVENTAR) ?? '{}');
  } catch {
    return {};
  }
}
/**
 * Los casilleros que borró otra pestaña, a partir del antes y el después de su evento `storage`.
 * La clave entera desaparece solo al reiniciar el progreso: ahí no hay nada que reponer.
 */
export function casillerosBorrados(antes: string | null, despues: string | null): string[] {
  if (antes === null || despues === null) return [];
  const quedan = comoObjeto(despues);
  return Object.keys(comoObjeto(antes)).filter((k) => !(k in quedan));
}
export const leerBorrador = (casillero: string): unknown => todos()[casillero] ?? null;
/** `null` lo borra. Devuelve `false` si el navegador no dejó escribir. */
export function guardarBorrador(casillero: string, valor: unknown): boolean {
  const x = todos();
  if (valor === null) delete x[casillero];
  else x[casillero] = valor;
  try {
    // vacía queda como "{}": que la clave desaparezca quiere decir "Reiniciar" y nada más
    globalThis.localStorage.setItem(CLAVE_INVENTAR, JSON.stringify(x));
    return true;
  } catch {
    return false;
  }
}
export const casilleros = (prefijo: string): string[] => Object.keys(todos()).filter((k) => k.startsWith(prefijo));
/** Todos los que empiezan así (al borrar un proyecto propio). */
export function borrarBorradores(prefijo: string) {
  for (const k of casilleros(prefijo)) guardarBorrador(k, null);
}
