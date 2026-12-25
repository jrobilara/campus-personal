// Cuentas de SimAprendizaje (CONTRATO-V2 §9.12).
import { mulberry32, normal } from '../azar';
import type { Dia } from '../presets/quinlan';

// ───── sobreajuste ─────
export type Punto = [number, number];

export function datosSobreajuste(ruido: number, semilla: number) {
  const r = mulberry32(semilla);
  const tanda = (n: number) => Array.from({ length: n }, (_, i): Punto => {
    const x = -1 + (2 * (i + 0.5)) / n;
    return [x, Math.sin(Math.PI * x) + ruido * normal(r)];
  });
  return { entrenamiento: tanda(12), validacion: tanda(40) }; // en este orden: comparten el generador
}

/** Polinomios de Legendre P0…Pgrado evaluados en x. */
function legendre(x: number, grado: number) {
  const p = [1, x];
  for (let n = 1; n < grado; n++) p.push(((2 * n + 1) * x * p[n]! - n * p[n - 1]!) / (n + 1));
  return p.slice(0, grado + 1);
}

/** Mínimos cuadrados por QR (Gram-Schmidt modificado): estable hasta con 12 coeficientes y 12 puntos. */
export function ajustar(puntos: Punto[], grado: number): number[] {
  const filas = puntos.map(([x]) => legendre(x, grado));
  const q = Array.from({ length: grado + 1 }, (_, j) => filas.map((f) => f[j]!));
  const R = q.map(() => Array<number>(grado + 1).fill(0));
  const prod = (a: number[], b: number[]) => a.reduce((s, v, i) => s + v * b[i]!, 0);
  for (let j = 0; j <= grado; j++) {
    R[j]![j] = Math.sqrt(prod(q[j]!, q[j]!));
    q[j] = q[j]!.map((v) => v / R[j]![j]!);
    for (let k = j + 1; k <= grado; k++) {
      R[j]![k] = prod(q[j]!, q[k]!);
      q[k] = q[k]!.map((v, i) => v - R[j]![k]! * q[j]![i]!);
    }
  }
  const y = puntos.map((p) => p[1]);
  const c = Array<number>(grado + 1).fill(0);
  for (let j = grado; j >= 0; j--) {
    let s = prod(q[j]!, y);
    for (let k = j + 1; k <= grado; k++) s -= R[j]![k]! * c[k]!;
    c[j] = s / R[j]![j]!;
  }
  return c;
}
export const evaluar = (coef: number[], x: number) => legendre(x, coef.length - 1).reduce((s, v, i) => s + v * coef[i]!, 0);
export const rmse = (coef: number[], puntos: Punto[]) => Math.sqrt(puntos.reduce((s, [x, y]) => s + (evaluar(coef, x) - y) ** 2, 0) / puntos.length);

// ───── árbol de decisión ─────
export type Criterio = 'entropia' | 'gini';
export const ATRIBUTOS = ['cielo', 'temperatura', 'humedad', 'viento'] as const;
export type Atributo = (typeof ATRIBUTOS)[number];

export function impureza(dias: Dia[], criterio: Criterio): number {
  const p = dias.filter((d) => d.juega).length / dias.length;
  if (criterio === 'gini') return 2 * p * (1 - p);
  return [p, 1 - p].reduce((s, q) => (q > 0 ? s - q * Math.log2(q) : s), 0);
}

const ramas = (dias: Dia[], a: Atributo) => [...new Set(dias.map((d) => d[a]))].map((valor) => ({ valor, dias: dias.filter((d) => d[a] === valor) }));

export const ganancias = (dias: Dia[], criterio: Criterio, atributos: readonly Atributo[] = ATRIBUTOS) =>
  atributos.map((atributo) => ({
    atributo,
    ganancia: impureza(dias, criterio) - ramas(dias, atributo).reduce((s, r) => s + (r.dias.length / dias.length) * impureza(r.dias, criterio), 0),
  }));

export interface NodoArbol { si: number; no: number; atributo?: Atributo; ramas?: { valor: string; nodo: NodoArbol }[] }

export function arbol(dias: Dia[], criterio: Criterio, profundidadMax: number) {
  let aciertos = 0;
  const crecer = (ds: Dia[], libres: readonly Atributo[], nivel: number): NodoArbol => {
    const si = ds.filter((d) => d.juega).length, no = ds.length - si;
    const mejor = si && no && nivel < profundidadMax
      ? ganancias(ds, criterio, libres).reduce((a, b) => (b.ganancia > a.ganancia + 1e-12 ? b : a), { atributo: libres[0]!, ganancia: 0 })
      : null;
    if (!mejor || mejor.ganancia <= 1e-12) {
      aciertos += Math.max(si, no);
      return { si, no };
    }
    return {
      si, no, atributo: mejor.atributo,
      ramas: ramas(ds, mejor.atributo).map((r) => ({ valor: r.valor, nodo: crecer(r.dias, libres.filter((a) => a !== mejor.atributo), nivel + 1) })),
    };
  };
  return { raiz: crecer(dias, ATRIBUTOS, 0), aciertos };
}

// ───── red neuronal 2-n-1 ─────
export interface Red { oculta: number[][]; salida: number[] } // cada neurona: [w1, w2, sesgo]; salida: [v1…vn, sesgo]
export interface Caso { x: [number, number]; t: number }
const tabla = (f: (a: number, b: number) => number): Caso[] => ([[0, 0], [0, 1], [1, 0], [1, 1]] as [number, number][]).map((x) => ({ x, t: f(...x) }));
export const PROBLEMAS = { and: tabla((a, b) => a & b), or: tabla((a, b) => a | b), xor: tabla((a, b) => a ^ b) };

const sigmoide = (z: number) => 1 / (1 + Math.exp(-z));

export function redNueva(neuronas: number, semilla: number): Red {
  const r = mulberry32(semilla);
  const w = () => r() * 2 - 1;
  return { oculta: Array.from({ length: neuronas }, () => [w(), w(), w()]), salida: Array.from({ length: neuronas + 1 }, w) };
}

export function adelante(red: Red, [a, b]: [number, number]) {
  const ocultas = red.oculta.map(([w1, w2, s]) => sigmoide(w1! * a + w2! * b + s!));
  const salida = sigmoide(ocultas.reduce((z, h, i) => z + h * red.salida[i]!, red.salida.at(-1)!));
  return { ocultas, salida };
}

export const error = (red: Red, casos: Caso[]) => casos.reduce((s, c) => s + (adelante(red, c.x).salida - c.t) ** 2, 0) / casos.length;
export const aciertos = (red: Red, casos: Caso[]) => casos.filter((c) => (adelante(red, c.x).salida >= 0.5 ? 1 : 0) === c.t).length;

export function gradientes(red: Red, casos: Caso[]): Red {
  const g: Red = { oculta: red.oculta.map(() => [0, 0, 0]), salida: red.salida.map(() => 0) };
  const n = red.oculta.length;
  for (const c of casos) {
    const { ocultas, salida } = adelante(red, c.x);
    const delta = ((2 * (salida - c.t)) / casos.length) * salida * (1 - salida);
    g.salida[n]! += delta;
    for (let i = 0; i < n; i++) {
      g.salida[i]! += delta * ocultas[i]!;
      const d = delta * red.salida[i]! * ocultas[i]! * (1 - ocultas[i]!);
      g.oculta[i]![0]! += d * c.x[0];
      g.oculta[i]![1]! += d * c.x[1];
      g.oculta[i]![2]! += d;
    }
  }
  return g;
}

export function entrenar(red: Red, casos: Caso[], tasa: number, epocas: number): Red {
  let actual = red;
  for (let e = 0; e < epocas; e++) {
    const g = gradientes(actual, casos);
    actual = {
      oculta: actual.oculta.map((f, k) => f.map((w, i) => w - tasa * g.oculta[k]![i]!)),
      salida: actual.salida.map((w, i) => w - tasa * g.salida[i]!),
    };
  }
  return actual;
}

// ───── algoritmo genético ─────
export interface Genetico { poblacion: number; largo: number; mutacion: number; elitismo: boolean; semilla: number }
const aptitud = (x: number[]) => x.reduce((a, b) => a + b, 0);

export function evolucionar(p: Genetico, generaciones: number) {
  const r = mulberry32(p.semilla);
  let individuos: number[][] = Array.from({ length: p.poblacion }, () => Array.from({ length: p.largo }, () => (r() < 0.5 ? 1 : 0)));
  const medir = () => {
    const a = individuos.map(aptitud);
    return { mejor: Math.max(...a), promedio: a.reduce((s, v) => s + v, 0) / a.length };
  };
  const historia = [medir()];
  const torneo = () => {
    const a = individuos[Math.floor(r() * p.poblacion)]!, b = individuos[Math.floor(r() * p.poblacion)]!;
    return aptitud(a) >= aptitud(b) ? a : b;
  };
  for (let g = 0; g < generaciones; g++) {
    const nueva: number[][] = [];
    if (p.elitismo) nueva.push(individuos.reduce((a, b) => (aptitud(b) > aptitud(a) ? b : a)));
    while (nueva.length < p.poblacion) {
      const a = torneo(), b = torneo();
      const corte = 1 + Math.floor(r() * (p.largo - 1));
      nueva.push([...a.slice(0, corte), ...b.slice(corte)].map((bit) => (r() < p.mutacion ? 1 - bit : bit)));
    }
    individuos = nueva;
    historia.push(medir());
  }
  return { individuos, historia };
}

// ───── temperatura ─────
export function temperatura(puntajes: number[], t: number, topP: number) {
  const max = Math.max(...puntajes);
  const exp = puntajes.map((z) => Math.exp((z - max) / t));
  const total = exp.reduce((a, b) => a + b, 0);
  const sinCorte = exp.map((v) => v / total);
  const orden = sinCorte.map((_, i) => i).sort((a, b) => sinCorte[b]! - sinCorte[a]!);
  const elegidas = new Set<number>();
  let suma = 0;
  for (const i of orden) {
    elegidas.add(i);
    suma += sinCorte[i]!;
    if (suma >= topP - 1e-12) break;
  }
  return { sinCorte, candidatas: elegidas.size, probabilidades: sinCorte.map((v, i) => (elegidas.has(i) ? v / suma : 0)) };
}
export const entropiaBits = (ps: number[]) => ps.reduce((s, p) => (p > 0 ? s - p * Math.log2(p) : s), 0);
