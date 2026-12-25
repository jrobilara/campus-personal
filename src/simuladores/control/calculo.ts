// SimControl (PLAN-spec2, parte d): lazo de primer orden y PID sobre una planta con retardo. Sin redondear.

export interface DatosLazo {
  lazo: 'abierto' | 'cerrado'; kp: number; gananciaPlanta: number; tauS: number; referencia: number; perturbacion: number;
}

/** Planta τ·dy/dt = −y + K·(u + d/K): la perturbación `d` se suma en unidades de la salida. */
export function lazo(p: DatosLazo) {
  const { referencia: r, perturbacion: d } = p;
  const G = p.kp * p.gananciaPlanta;
  // Abierto: u = r/K. Cerrado: u = Kp·(r − y), que además acorta la constante de tiempo.
  const final = p.lazo === 'abierto' ? r + d : (G * r + d) / (1 + G);
  const tauS = p.lazo === 'abierto' ? p.tauS : p.tauS / (1 + G);
  return { final, error: r - final, tauS, salida: (t: number) => final * (1 - Math.exp(-t / tauS)) };
}

export interface DatosPid {
  kp: number; ki: number; kd: number; gananciaPlanta: number; tauS: number; retardoS: number; limite: number; antiWindup: boolean;
}
export const DT = 0.01, PASOS = 6000;
export type Estado = 'se asienta' | 'queda con error' | 'no se asienta';

/** Escalón de 0 a 1 durante 60 s, integrado con Euler (explícito con retardo, implícito sin él). */
export function pid(p: DatosPid) {
  const salida: number[] = [0];
  const accion: number[] = [];
  const atraso = Math.round(p.retardoS / DT), K = p.gananciaPlanta;
  let y = 0, integral = 0, anterior = 0;
  for (let i = 0; i < PASOS; i++) {
    const e = 1 - y;
    const nueva = integral + p.ki * e * DT;
    // Sin retardo, la acción depende de la salida del mismo paso: se despeja (Euler implícito).
    // Con el explícito, Kp o Kd altos hacen explotar un lazo que es estable.
    const despejada = atraso ? y : (p.tauS * y + DT * K * (p.kp + nueva) + K * p.kd * y) / (p.tauS + DT + DT * K * p.kp + K * p.kd);
    const medida = atraso ? e : 1 - despejada;
    // La derivada mira la salida (y no el error): así el escalón no da un golpe.
    const v = p.kp * medida + nueva - (p.kd * (atraso ? y - anterior : despejada - y)) / DT;
    const u = Math.max(-p.limite, Math.min(p.limite, v));
    // Anti-windup: con la acción recortada, no se sigue acumulando hacia el mismo lado.
    if (!(p.antiWindup && u !== v && (v - u) * e >= 0)) integral = nueva;
    accion.push(u);
    anterior = y;
    const entra = K * (i >= atraso ? accion[i - atraso]! : 0);
    y = atraso ? y + (DT * (entra - y)) / p.tauS : (p.tauS * y + DT * entra) / (p.tauS + DT);
    salida.push(y);
  }
  let maximo = 0, uMax = 0, ultimoAfuera = -1;
  salida.forEach((v, i) => {
    maximo = Math.max(maximo, v);
    if (Math.abs(v - 1) > 0.02) ultimoAfuera = i;
  });
  for (const u of accion) uMax = Math.max(uMax, Math.abs(u));
  const cola = salida.slice(-1000);
  const estado: Estado = cola.every((v) => Math.abs(v - 1) < 0.02) ? 'se asienta'
    : Math.max(...cola) - Math.min(...cola) < 0.02 ? 'queda con error' : 'no se asienta';
  return {
    salida,
    accion,
    estado,
    // Se pasa en más del 200 % y no se asienta: la salida solo la frena el límite, y el sobrepico no dice nada.
    descontrolado: estado === 'no se asienta' && maximo > 3,
    sobrepicoPct: Math.max(0, maximo - 1) * 100,
    asentamientoS: ultimoAfuera === PASOS ? null : (ultimoAfuera + 1) * DT,
    final: y,
    uMax,
  };
}

/** Kp que deja al lazo (solo proporcional) oscilando sin parar; sin retardo no existe. */
export function gananciaCritica(K: number, tauS: number, retardoS: number): number | null {
  if (retardoS <= 0) return null;
  // ω con arctan(ω·τ) + ω·L = π, por bisección: el lado izquierdo crece con ω.
  let abajo = 0, arriba = Math.PI / retardoS;
  for (let i = 0; i < 80; i++) {
    const w = (abajo + arriba) / 2;
    if (Math.atan(w * tauS) + w * retardoS < Math.PI) abajo = w;
    else arriba = w;
  }
  return Math.hypot(1, abajo * tauS) / K;
}

/** Para dibujar miles de muestras: de cada tramo quedan el mínimo y el máximo, en orden. */
export function recortar(xs: number[], dt: number, tramos = 600): [number, number][] {
  const paso = Math.max(1, Math.ceil(xs.length / tramos));
  const puntos: [number, number][] = [];
  for (let i = 0; i < xs.length; i += paso) {
    let a = i, b = i;
    for (let j = i + 1; j < Math.min(xs.length, i + paso); j++) {
      if (xs[j]! < xs[a]!) a = j;
      if (xs[j]! > xs[b]!) b = j;
    }
    for (const k of a === b ? [a] : [Math.min(a, b), Math.max(a, b)]) puntos.push([k * dt, xs[k]!]);
  }
  return puntos;
}
