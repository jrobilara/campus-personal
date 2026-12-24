// Diodo, rectificador, MOSFET y amplificador operacional (CONTRATO-V2 §9.5). Unidades del SI salvo que se diga.
export const IS = 1e-12;
export const VT = 0.02585;
export const corrienteDiodo = (v: number) => IS * (Math.exp(v / VT) - 1);

/** Cruce de la exponencial del diodo con la recta de carga (fuente `vf` y resistencia `r`), por bisección. */
export function diodo(vf: number, r: number) {
  let lo = Math.min(0, vf), hi = Math.min(Math.max(0, vf), 1.5);
  for (let k = 0; k < 80; k++) {
    const m = (lo + hi) / 2;
    if (corrienteDiodo(m) - (vf - m) / r > 0) hi = m; else lo = m;
  }
  const v = (lo + hi) / 2;
  const i = corrienteDiodo(v);
  return { v, i, conduce: i > 1e-4 };
}

export type TipoRect = 'media-onda' | 'puente';
const CAIDA = 0.7;
export const F_RED = 50;

export function rectificador(tensionEficaz: number, tipo: TipoRect, capacidadUf: number, corrienteMa: number) {
  const vPico = Math.SQRT2 * tensionEficaz;
  const vPicoSalida = Math.max(0, vPico - CAIDA * (tipo === 'puente' ? 2 : 1));
  const f = tipo === 'puente' ? 2 * F_RED : F_RED;
  const ondulacion = capacidadUf === 0 ? vPicoSalida : Math.min(vPicoSalida, (corrienteMa / 1000) / (f * capacidadUf * 1e-6));
  return { vPico, vPicoSalida, ondulacion };
}

/** Dos períodos de red. El capacitor carga hasta la rectificada y se descarga a corriente constante. */
export function ondaRectificada(tensionEficaz: number, tipo: TipoRect, capacidadUf: number, corrienteMa: number) {
  const caida = CAIDA * (tipo === 'puente' ? 2 : 1);
  const vp = Math.SQRT2 * tensionEficaz;
  const N = 400, dt = 2 / F_RED / N;
  const baja = capacidadUf === 0 ? Infinity : ((corrienteMa / 1000) / (capacidadUf * 1e-6)) * dt;
  const puntos: { t: number; entrada: number; rectificada: number; salida: number }[] = [];
  let cap = 0;
  // Se corre dos veces la ventana: la primera sirve para que el capacitor arranque ya cargado.
  for (let k = 0; k <= 2 * N; k++) {
    const entrada = vp * Math.sin(2 * Math.PI * F_RED * k * dt);
    const rectificada = Math.max(0, (tipo === 'puente' ? Math.abs(entrada) : entrada) - caida);
    cap = capacidadUf === 0 ? rectificada : Math.max(rectificada, cap - baja, 0);
    if (k >= N) puntos.push({ t: ((k - N) * dt) * 1000, entrada, rectificada, salida: cap });
  }
  return puntos;
}

export type Region = 'corte' | 'saturación' | 'óhmica';
/** Corriente del MOSFET (ley cuadrática) con `ov` = VGS − VT. */
export function corrienteMosfet(ov: number, vds: number, k: number) {
  if (ov <= 0) return 0;
  return vds >= ov ? (k / 2) * ov * ov : k * (ov * vds - (vds * vds) / 2);
}

export function mosfet(vg: number, vt: number, k: number, vf: number, r: number) {
  const ov = vg - vt;
  if (ov <= 0) return { region: 'corte' as Region, i: 0, vds: vf, p: 0 };
  let i = (k / 2) * ov * ov, vds = vf - i * r;
  let region: Region = 'saturación';
  if (vds < ov) {
    region = 'óhmica';
    const b = k * ov + 1 / r;
    // Raíz chica de (k/2)x² − b·x + V/R = 0, escrita para no restar números parecidos.
    vds = (2 * vf / r) / (b + Math.sqrt(b * b - (2 * k * vf) / r));
    i = (vf - vds) / r;
  }
  return { region, i, vds, p: i * vds };
}

export type Config = 'inversor' | 'no-inversor' | 'seguidor' | 'comparador';
export function opamp(configuracion: Config, rEntrada: number, rRealimentacion: number, entrada: number, alimentacion: number) {
  if (configuracion === 'comparador') {
    const salida = Math.sign(entrada) * alimentacion;
    return { ganancia: null, ideal: salida, salida, saturado: entrada !== 0 };
  }
  const ganancia = configuracion === 'seguidor' ? 1
    : configuracion === 'inversor' ? -rRealimentacion / rEntrada : 1 + rRealimentacion / rEntrada;
  const ideal = ganancia * entrada;
  const salida = Math.max(-alimentacion, Math.min(alimentacion, ideal)) + 0;
  return { ganancia, ideal, salida, saturado: Math.abs(ideal) > alimentacion + 1e-9 };
}
