// Corriente alterna (CONTRATO-V2 §9.4): RLC serie, corrección del factor de potencia y trifásica en estrella.
const rad = Math.PI / 180;

export function rlc(tensionEficaz: number, r: number, inductanciaMh: number, capacidadUf: number, f: number) {
  const L = inductanciaMh * 1e-3, C = capacidadUf * 1e-6;
  const xl = 2 * Math.PI * f * L;
  const xc = 1 / (2 * Math.PI * f * C);
  const z = Math.hypot(r, xl - xc);
  return { xl, xc, z, i: tensionEficaz / z, fase: Math.atan((xl - xc) / r) / rad, f0: 1 / (2 * Math.PI * Math.sqrt(L * C)) };
}

export const FP_OBJETIVO = 0.95;
/** Carga inductiva de potencia activa fija con un capacitor en paralelo. */
export function potencia(tensionEficaz: number, f: number, potenciaKw: number, factorPotencia: number, capacitorUf: number) {
  const p = potenciaKw * 1000;
  const q0 = p * Math.tan(Math.acos(factorPotencia));
  const porFaradio = 2 * Math.PI * f * tensionEficaz ** 2;
  const qc = porFaradio * capacitorUf * 1e-6;
  const q = q0 - qc;
  const s = Math.hypot(p, q);
  const capacitorIdealUf = Math.max(0, (q0 - p * Math.tan(Math.acos(FP_OBJETIVO))) / porFaradio) * 1e6;
  return { p, q0, qc, q, s, fp: p / s, i: s / tensionEficaz, capacitorIdealUf };
}

export function trifasica(tensionFase: number, resistencias: (number | null)[]) {
  const corrientes = resistencias.map((r) => (r === null ? 0 : tensionFase / r));
  const re = corrientes.reduce((s, i, k) => s + i * Math.cos(-120 * k * rad), 0);
  const im = corrientes.reduce((s, i, k) => s + i * Math.sin(-120 * k * rad), 0);
  return {
    vLinea: Math.sqrt(3) * tensionFase,
    corrientes,
    neutro: Math.hypot(re, im),
    neutroFase: Math.atan2(im, re) / rad,
    potencia: resistencias.reduce<number>((s, r) => s + (r === null ? 0 : tensionFase ** 2 / r), 0),
  };
}
