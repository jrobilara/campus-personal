// Cuentas de SimAlgoritmo (CONTRATO-V2 §9.10).
import { num } from '../formato';

export type Algoritmo = 'burbuja' | 'insercion' | 'mezcla' | 'rapido';
export interface Paso { datos: number[]; marcados: number[]; comparaciones: number; movimientos: number; texto: string }

/** Lista de estados del ordenamiento, uno por comparación o movimiento. */
export function ordenar(algoritmo: Algoritmo, entrada: readonly number[]): Paso[] {
  const a = [...entrada];
  let comparaciones = 0, movimientos = 0;
  const pasos: Paso[] = [];
  const anotar = (marcados: number[], texto: string) => pasos.push({ datos: [...a], marcados, comparaciones, movimientos, texto });
  const comparar = (i: number, j: number) => { comparaciones++; anotar([i, j], `Compara ${a[i]} con ${a[j]}.`); };
  const cambiar = (i: number, j: number) => { [a[i], a[j]] = [a[j]!, a[i]!]; movimientos++; anotar([i, j], `Intercambia ${a[j]} y ${a[i]}.`); };
  anotar([], 'Sin empezar.');
  if (algoritmo === 'burbuja') {
    for (let fin = a.length - 1, hubo = true; fin > 0 && hubo; fin--) {
      hubo = false;
      for (let i = 0; i < fin; i++) {
        comparar(i, i + 1);
        if (a[i]! > a[i + 1]!) { cambiar(i, i + 1); hubo = true; }
      }
    }
  } else if (algoritmo === 'insercion') {
    for (let i = 1; i < a.length; i++) {
      for (let j = i; j > 0; j--) {
        comparar(j - 1, j);
        if (a[j - 1]! <= a[j]!) break;
        cambiar(j - 1, j);
      }
    }
  } else if (algoritmo === 'mezcla') {
    const mezclar = (desde: number, hasta: number) => {
      if (hasta - desde < 2) return;
      const medio = desde + Math.floor((hasta - desde) / 2);
      mezclar(desde, medio);
      mezclar(medio, hasta);
      const izq = a.slice(desde, medio), der = a.slice(medio, hasta), junto: number[] = [];
      let i = 0, j = 0;
      while (i < izq.length && j < der.length) {
        comparaciones++;
        anotar([desde + i, medio + j], `Compara ${izq[i]} con ${der[j]}.`);
        junto.push(izq[i]! <= der[j]! ? izq[i++]! : der[j++]!);
      }
      junto.push(...izq.slice(i), ...der.slice(j));
      a.splice(desde, junto.length, ...junto);
      movimientos += junto.length;
      anotar(junto.map((_, k) => desde + k), `Escribe el tramo mezclado: ${junto.join(', ')}.`);
    };
    mezclar(0, a.length);
  } else {
    const partir = (desde: number, hasta: number) => {
      if (hasta - desde < 2) return;
      const pivote = a[hasta - 1]!;
      const menores: number[] = [], mayores: number[] = [];
      for (let i = desde; i < hasta - 1; i++) {
        comparaciones++;
        anotar([i, hasta - 1], `Compara ${a[i]} con el pivote ${pivote}.`);
        (a[i]! <= pivote ? menores : mayores).push(a[i]!);
      }
      a.splice(desde, hasta - desde, ...menores, pivote, ...mayores);
      movimientos += menores.length + mayores.length;
      const p = desde + menores.length;
      anotar([p], `El pivote ${pivote} queda en su lugar definitivo.`);
      partir(desde, p);
      partir(p + 1, hasta);
    };
    partir(0, a.length);
  }
  anotar([], `Listo: ${a.join(', ')}.`);
  return pasos;
}

export type Metodo = 'lineal' | 'binaria';
export const peorCaso = (metodo: Metodo, n: number) => (metodo === 'lineal' ? n : Math.floor(Math.log2(n)) + 1);

/** Busca `objetivo` en 1…n. `tramos` es el rango que queda vivo antes de cada mirada. */
export function buscar(metodo: Metodo, n: number, objetivo: number) {
  const tramos: { a: number; b: number; mira: number }[] = [];
  let a = 1, b = n, comparaciones = 0, encontrado = false;
  while (a <= b && !encontrado) {
    const mira = metodo === 'lineal' ? a : Math.floor((a + b) / 2);
    tramos.push({ a, b, mira });
    comparaciones++;
    if (mira === objetivo) encontrado = true;
    else if (mira < objetivo) a = mira + 1;
    else b = mira - 1;
  }
  return { comparaciones, encontrado, tramos };
}

export const FUNCIONES = ['1', 'log n', 'n', 'n log n', 'n²', '2ⁿ'] as const;
export type Funcion = (typeof FUNCIONES)[number];
export const CLAVES: Record<Funcion, string> = { '1': '1', 'log n': 'log-n', n: 'n', 'n log n': 'n-log-n', 'n²': 'n2', '2ⁿ': '2n' };

export function costo(f: Funcion, n: number): number {
  if (f === '1') return 1;
  if (f === 'log n') return Math.log2(n);
  if (f === 'n') return n;
  if (f === 'n log n') return n * Math.log2(n);
  if (f === 'n²') return n * n;
  return 2 ** n;
}

/** Entero con grupos de tres separados por espacio duro; decimales con coma; desde 10¹², potencia de 10. */
export function numeroLargo(v: number): string {
  if (v >= 1e12) {
    const e = Math.floor(Math.log10(v));
    return `${num(v / 10 ** e, 2)} × 10^${e}`;
  }
  if (!Number.isInteger(v)) return num(v, 2);
  return v >= 10000 ? String(v).replace(/\B(?=(\d{3})+$)/g, '\u00a0') : String(v);
}

// año juliano (365,25 días)
export function duracion(segundos: number): string {
  const unidades: [number, string][] = [[31557600, 'años'], [86400, 'días'], [3600, 'h'], [60, 'min'], [1, 's'], [1e-3, 'ms'], [1e-6, 'µs'], [1e-9, 'ns']];
  if (segundos === 0) return '0 ns';
  const [tam, nombre] = unidades.find(([t]) => segundos >= t) ?? unidades.at(-1)!;
  const v = segundos / tam;
  if (v >= 1e6) return `${numeroLargo(v >= 1e12 ? v : Math.round(v))} ${nombre}`;
  return `${num(v, 1)} ${nombre}`;
}

// ───── estructuras ─────
export interface Nodo { v: number; izq: Nodo | null; der: Nodo | null }

/** Inserta sin balancear; los duplicados se ignoran. `pasos` = nodos mirados más el que se crea. */
export function insertarArbol(raiz: Nodo | null, v: number): { raiz: Nodo; pasos: number } {
  if (!raiz) return { raiz: { v, izq: null, der: null }, pasos: 1 };
  if (v === raiz.v) return { raiz, pasos: 1 };
  const lado = v < raiz.v ? 'izq' : 'der';
  const r = insertarArbol(raiz[lado], v);
  return { raiz: { ...raiz, [lado]: r.raiz }, pasos: r.pasos + 1 };
}
export function buscarArbol(raiz: Nodo | null, v: number) {
  let n = raiz, pasos = 0;
  while (n) {
    pasos++;
    if (n.v === v) return { pasos, esta: true };
    n = v < n.v ? n.izq : n.der;
  }
  return { pasos, esta: false };
}
export function sacarArbol(raiz: Nodo | null, v: number): { raiz: Nodo | null; estaba: boolean; pasos: number } {
  const b = buscarArbol(raiz, v);
  const sacar = (n: Nodo | null, x: number): Nodo | null => {
    if (!n) return null;
    if (x < n.v) return { ...n, izq: sacar(n.izq, x) };
    if (x > n.v) return { ...n, der: sacar(n.der, x) };
    if (!n.izq) return n.der;
    if (!n.der) return n.izq;
    let s = n.der; // el siguiente en orden toma su lugar
    while (s.izq) s = s.izq;
    return { v: s.v, izq: n.izq, der: sacar(n.der, s.v) };
  };
  return { raiz: b.esta ? sacar(raiz, v) : raiz, estaba: b.esta, pasos: b.pasos };
}
export const altura = (n: Nodo | null): number => (n ? 1 + Math.max(altura(n.izq), altura(n.der)) : 0);
export const contar = (n: Nodo | null): number => (n ? 1 + contar(n.izq) + contar(n.der) : 0);

export const insertarHash = (t: number[][], v: number) => t.map((c, i) => (i === v % t.length && !c.includes(v) ? [...c, v] : c));
export function buscarHash(t: number[][], v: number) {
  const cadena = t[v % t.length]!;
  const i = cadena.indexOf(v);
  return { pasos: i >= 0 ? i + 1 : cadena.length, esta: i >= 0 };
}
export const sacarHash = (t: number[][], v: number) => t.map((c) => c.filter((x) => x !== v));
export const cadenaMasLarga = (t: number[][]) => Math.max(...t.map((c) => c.length));
