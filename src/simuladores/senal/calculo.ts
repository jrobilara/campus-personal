// SimSenal (PLAN-spec2, parte d): convolución, series de Fourier, AM/FM y línea de transmisión. Sin redondear.
const { PI, sin, cos } = Math;

// ---- Convolución ----
export type Entrada = 'impulso' | 'pulso' | 'escalon';
export type Respuesta = 'promedio' | 'exponencial';
export interface DatosConvolucion { entrada: Entrada; largoPulso: number; respuesta: Respuesta; largoRespuesta: number; a: number }
export const MUESTRAS = 32;

export function x(p: DatosConvolucion, n: number): number {
  if (n < 0) return 0;
  if (p.entrada === 'impulso') return n === 0 ? 1 : 0;
  return p.entrada === 'escalon' || n < p.largoPulso ? 1 : 0;
}

export function h(p: DatosConvolucion, n: number): number {
  if (n < 0) return 0;
  if (p.respuesta === 'exponencial') return (1 - p.a) * p.a ** n;
  return n < p.largoRespuesta ? 1 / p.largoRespuesta : 0;
}

export function convolucion(p: DatosConvolucion) {
  const y = Array.from({ length: MUESTRAS }, (_, n) => {
    let suma = 0;
    for (let k = 0; k <= n; k++) suma += x(p, k) * h(p, n - k);
    return suma;
  });
  // Largo de la salida: L + M − 1. Con escalón o exponencial no termina nunca.
  const largo = p.entrada === 'escalon' || p.respuesta === 'exponencial' ? null
    : (p.entrada === 'impulso' ? 1 : p.largoPulso) + p.largoRespuesta - 1;
  return { y, largo };
}

// ---- Espectro (amplitud 1) ----
export type Onda = 'cuadrada' | 'triangular' | 'diente';
export const ARMONICOS_MAX = 49;

export function coeficiente(onda: Onda, k: number): number {
  if (onda === 'diente') return (2 / (PI * k)) * (k % 2 ? 1 : -1);
  if (k % 2 === 0) return 0;
  return onda === 'cuadrada' ? 4 / (PI * k) : (8 / (PI * PI * k * k)) * ((k - 1) % 4 === 0 ? 1 : -1);
}

/** Onda ideal; `u` en períodos. */
export function ondaIdeal(onda: Onda, u: number): number {
  const f = u - Math.floor(u);
  if (onda === 'cuadrada') return f < 0.5 ? 1 : -1;
  if (onda === 'diente') return f < 0.5 ? 2 * f : 2 * f - 2;
  return f < 0.25 ? 4 * f : f < 0.75 ? 2 - 4 * f : 4 * f - 4;
}

export function sumaArmonicos(onda: Onda, n: number, u: number): number {
  let s = 0;
  for (let k = 1; k <= n; k++) {
    const b = coeficiente(onda, k);
    if (b) s += b * sin(2 * PI * k * u);
  }
  return s;
}

const PUNTOS_PICO = 4096;

export function espectro(onda: Onda, armonicos: number) {
  const coeficientes = Array.from({ length: armonicos }, (_, i) => coeficiente(onda, i + 1));
  const total = onda === 'cuadrada' ? 1 : 1 / 3;
  const parcial = coeficientes.reduce((s, b) => s + (b * b) / 2, 0);
  let pico = 0;
  for (let i = 0; i <= PUNTOS_PICO / 2; i++) pico = Math.max(pico, Math.abs(sumaArmonicos(onda, armonicos, i / PUNTOS_PICO))); // impar: con medio período alcanza
  return {
    coeficientes,
    componentes: coeficientes.filter((b) => b !== 0).length,
    potenciaPct: (100 * parcial) / total,
    errorRms: Math.sqrt(Math.max(0, total - parcial)),
    pico,
    thdPct: 100 * Math.sqrt(total / (coeficiente(onda, 1) ** 2 / 2) - 1),
  };
}

// ---- Modulación ----
/** Función de Bessel de primera especie J_n(β), por la integral de Bessel con trapecios. */
export function besselJ(n: number, beta: number): number {
  const N = 200;
  const f = (t: number) => cos(n * t - beta * sin(t));
  let s = (f(0) + f(PI)) / 2;
  for (let i = 1; i < N; i++) s += f((PI * i) / N);
  return s / N;
}

/** Línea del espectro: está en fp + k·fm y su amplitud es respecto de la portadora sin modular. */
export interface Linea { k: number; amplitud: number }

export function modulacion(p: { tipo: 'am' | 'fm'; indice: number; moduladoraKhz: number }) {
  const { indice: m, moduladoraKhz: fm } = p;
  if (p.tipo === 'am') {
    return {
      tipo: 'am' as const,
      bandaKhz: 2 * fm,
      lateral: m / 2,
      eficienciaPct: (100 * m * m) / (2 + m * m),
      sobremodula: m > 1,
      lineas: [{ k: -1, amplitud: m / 2 }, { k: 0, amplitud: 1 }, { k: 1, amplitud: m / 2 }] as Linea[],
    };
  }
  const K = Math.ceil(m) + 4;
  return {
    tipo: 'fm' as const,
    bandaKhz: 2 * (m + 1) * fm,
    desviacionKhz: m * fm,
    j0: besselJ(0, m),
    j1: besselJ(1, m),
    lineas: Array.from({ length: 2 * K + 1 }, (_, i): Linea => ({ k: i - K, amplitud: Math.abs(besselJ(Math.abs(i - K), m)) })),
  };
}

/** Onda modulada; `u` en períodos de la moduladora y `ciclos` de portadora por cada uno. */
export function modulada(tipo: 'am' | 'fm', indice: number, u: number, ciclos: number): number {
  const wm = 2 * PI * u, wc = wm * ciclos;
  return tipo === 'am' ? (1 + indice * cos(wm)) * cos(wc) : cos(wc + indice * sin(wm));
}

// ---- Línea de transmisión sin pérdidas, con carga resistiva ----
const C = 299_792_458;

export function linea(p: { z0: number; cargaOhm: number | null; frecuenciaMhz: number; largoM: number; factorVelocidad: number }) {
  const { z0, cargaOhm: zl, largoM } = p;
  const velocidad = p.factorVelocidad * C;
  const lambdaM = velocidad / (p.frecuenciaMhz * 1e6);
  const beta = (2 * PI) / lambdaM;
  const gamma = zl === null ? 1 : (zl - z0) / (zl + z0);
  const g = Math.abs(gamma);
  // Z_in = Z0 (ZL cos + j Z0 sen) / (Z0 cos + j ZL sen): con seno y coseno no hay que dividir por cero en λ/4.
  const c = cos(beta * largoM), s = sin(beta * largoM);
  const num = zl === null ? Math.abs(c) : Math.hypot(zl * c, z0 * s);
  const den = zl === null ? Math.abs(s) : Math.hypot(z0 * c, zl * s);
  let zEntrada = zl === z0 ? z0 : (z0 * num) / den;
  if (zEntrada > 1e9) zEntrada = Infinity;
  else if (zEntrada < 1e-9) zEntrada = 0;
  return {
    gamma,
    roe: g < 1 ? (1 + g) / (1 - g) : Infinity,
    entregadaPct: 100 * (1 - gamma * gamma),
    retornoDb: g === 0 ? Infinity : -20 * Math.log10(g) || 0,
    lambdaM,
    retardoNs: (largoM / velocidad) * 1e9,
    zEntrada,
    /** Amplitud de la tensión a `d` metros de la carga, respecto de la onda que va (que vale 1). */
    envolvente: (d: number) => Math.sqrt(Math.max(0, 1 + gamma * gamma + 2 * gamma * cos(2 * beta * d))),
  };
}
