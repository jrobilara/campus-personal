// Cuentas de SimMovimiento (CONTRATO-V2 §9.14). Ángulos en grados.
const rad = (g: number) => (g * Math.PI) / 180;

export function enVacio(v: number, angulo: number, g: number) {
  const a = rad(angulo);
  return { alcance: (v * v * Math.sin(2 * a)) / g, altura: (v * Math.sin(a)) ** 2 / (2 * g), tiempo: (2 * v * Math.sin(a)) / g };
}
export const posicionVacio = (v: number, angulo: number, g: number, t: number) => {
  const a = rad(angulo);
  return { x: v * Math.cos(a) * t, y: v * Math.sin(a) * t - (g * t * t) / 2, vx: v * Math.cos(a), vy: v * Math.sin(a) - g * t };
};

const ARRASTRE = 0.02;
type Estado = [number, number, number, number]; // x, y, vx, vy

/** Rozamiento con el aire proporcional a la velocidad al cuadrado, integrado con RK4 (dt = 0,005 s). */
export function conAire(v: number, angulo: number, g: number) {
  const DT = 0.005;
  const f = ([, , vx, vy]: Estado): Estado => {
    const r = ARRASTRE * Math.hypot(vx, vy);
    return [vx, vy, -r * vx, -g - r * vy];
  };
  const mas = (s: Estado, k: Estado, h: number) => s.map((x, i) => x + h * k[i]!) as Estado;
  let s: Estado = [0, 0, v * Math.cos(rad(angulo)), v * Math.sin(rad(angulo))];
  // cada punto: [t, x, y, vx, vy]
  const puntos: [number, number, number, number, number][] = [[0, ...s]];
  let altura = 0;
  for (let i = 1; i < 100000; i++) {
    const k1 = f(s), k2 = f(mas(s, k1, DT / 2)), k3 = f(mas(s, k2, DT / 2)), k4 = f(mas(s, k3, DT));
    const n = s.map((x, j) => x + (DT / 6) * (k1[j]! + 2 * k2[j]! + 2 * k3[j]! + k4[j]!)) as Estado;
    if (n[1] < 0) {
      const p = s[1] / (s[1] - n[1]); // interpola el instante en que toca el piso
      const fin = s.map((x, j) => x + p * (n[j]! - x)) as Estado;
      puntos.push([(i - 1 + p) * DT, fin[0], 0, fin[2], fin[3]]);
      break;
    }
    s = n;
    altura = Math.max(altura, s[1]);
    puntos.push([i * DT, ...s]);
  }
  const fin = puntos.at(-1)!;
  return { puntos, alcance: fin[1], altura, tiempo: fin[0] };
}

export const G = 9.81;
export function plano(angulo: number, mu: number, masa: number, largo: number) {
  const t = rad(angulo);
  const normalN = masa * G * Math.cos(t);
  const seMueve = Math.tan(t) > mu + 1e-12;
  const aceleracion = seMueve ? G * (Math.sin(t) - mu * Math.cos(t)) : 0;
  return {
    seMueve, aceleracion, normal: normalN,
    rozamiento: seMueve ? mu * normalN : masa * G * Math.sin(t),
    pesoParalelo: masa * G * Math.sin(t),
    velocidadFinal: Math.sqrt(2 * aceleracion * largo),
    tiempo: seMueve ? Math.sqrt((2 * largo) / aceleracion) : null,
    anguloLimite: (Math.atan(mu) * 180) / Math.PI,
  };
}
export const posicionPlano = (a: number, largo: number, t: number) => Math.min(largo, (a * t * t) / 2);

export type Regimen = 'sin amortiguamiento' | 'subamortiguado' | 'crítico' | 'sobreamortiguado';

/** Masa y resorte que parten del reposo en `amplitud`. */
export function oscilador(masa: number, rigidez: number, c: number, amplitud: number) {
  const omega0 = Math.sqrt(rigidez / masa);
  const zeta = c / (2 * Math.sqrt(rigidez * masa));
  const g = zeta * omega0;
  const regimen: Regimen = c === 0 ? 'sin amortiguamiento' : Math.abs(zeta - 1) < 1e-9 ? 'crítico' : zeta < 1 ? 'subamortiguado' : 'sobreamortiguado';
  const omegaD = regimen === 'crítico' || regimen === 'sobreamortiguado' ? null : omega0 * Math.sqrt(1 - zeta * zeta);
  let x: (t: number) => number;
  if (omegaD !== null) x = (t) => amplitud * Math.exp(-g * t) * (Math.cos(omegaD * t) + (g / omegaD) * Math.sin(omegaD * t));
  else if (regimen === 'crítico') x = (t) => amplitud * (1 + omega0 * t) * Math.exp(-omega0 * t);
  else {
    const s = omega0 * Math.sqrt(zeta * zeta - 1), r1 = -g + s, r2 = -g - s;
    x = (t) => (amplitud / (r1 - r2)) * (r1 * Math.exp(r2 * t) - r2 * Math.exp(r1 * t));
  }
  const envolvente = omegaD === null ? null : (t: number) => amplitud * (omega0 / omegaD) * Math.exp(-g * t);
  return { omega0, zeta, omegaD, periodo: omegaD === null ? null : (2 * Math.PI) / omegaD, regimen, x, envolvente };
}
