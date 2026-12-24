// Cuentas de SimRedElectrica (CONTRATO-V2 §9.8).
export interface ParamBalance {
  baseMw: number; inerciaS: number; escalonMw: number; estatismo: number; constanteTurbinaS: number;
  corteAutomatico: boolean; umbralCorteHz: number; porcentajeCorte: number;
}

/** Frecuencia durante 60 s después de perder `escalonMw` de generación (una sola máquina equivalente). Euler, dt = 0,01 s. */
export function balance(p: ParamBalance) {
  const DT = 0.01, PASOS = 6000, S = p.baseMw;
  let f = 50, pm = 0, cortada = 0, cortes = 0, extrema = 50, tExtrema = 0;
  const curva: [number, number][] = [[0, 50]];
  const sube = p.escalonMw < 0;
  for (let i = 1; i <= PASOS; i++) {
    const po = (S * (50 - f)) / (p.estatismo * 50);
    pm += (DT * (po - pm)) / p.constanteTurbinaS;
    f += ((DT * 50) / (2 * p.inerciaS * S)) * (pm - p.escalonMw + cortada);
    // el corte actúa en el umbral y de nuevo cada 0,5 Hz más abajo
    while (p.corteAutomatico && cortada < S && f < p.umbralCorteHz - 0.5 * cortes) {
      cortada += (p.porcentajeCorte / 100) * S;
      cortes++;
    }
    if (sube ? f > extrema : f < extrema) { extrema = f; tExtrema = i * DT; }
    if (i % 20 === 0) curva.push([i * DT, f]);
  }
  return { rocof: (-p.escalonMw * 50) / (2 * p.inerciaS * S), extrema, tExtrema, final: f, cortadaMw: Math.round(cortada), curva };
}

export const TENSIONES = [13.2, 33, 66, 132, 220, 330, 500] as const;

/** Línea trifásica: corriente, y calor que pierde (3·I²·R). */
export function transporte(potenciaMw: number, tensionKv: number, resistenciaOhm: number, fp: number) {
  const corrienteA = (potenciaMw * 1e6) / (Math.sqrt(3) * tensionKv * 1e3 * fp);
  const perdidasMw = (3 * corrienteA ** 2 * resistenciaOhm) / 1e6;
  const perdidasPct = (perdidasMw / potenciaMw) * 100;
  return { corrienteA, perdidasMw, perdidasPct, viable: perdidasPct < 100 };
}

/** Consumo de una casa, kWh en cada hora. */
export const CONSUMO = [0.3, 0.25, 0.25, 0.25, 0.25, 0.3, 0.5, 0.6, 0.4, 0.3, 0.3, 0.4, 0.6, 0.5, 0.3, 0.3, 0.4, 0.6, 0.9, 1.2, 1.3, 1.1, 0.8, 0.5];

export interface Hora { h: number; sol: number; consumo: number; bateria: number; red: number; inyectado: number }

/** Simula tres días desde batería vacía y devuelve el tercero. */
export function solarBateria(panelesKwp: number, bateriaKwh: number, rendimiento: number, eficienciaBateria: number) {
  const eta = Math.sqrt(eficienciaBateria);
  let guardado = 0;
  let horas: Hora[] = [];
  for (let dia = 0; dia < 3; dia++) {
    horas = CONSUMO.map((consumo, h) => {
      const sol = h >= 6 && h < 18 ? panelesKwp * rendimiento * Math.sin((Math.PI * (h + 0.5 - 6)) / 12) : 0;
      let red = 0, inyectado = 0;
      if (sol >= consumo) {
        const sobra = sol - consumo;
        const entra = Math.min(sobra * eta, bateriaKwh - guardado);
        guardado += entra;
        inyectado = sobra - entra / eta;
      } else {
        const falta = consumo - sol;
        const entrega = Math.min(falta, guardado * eta);
        guardado -= entrega / eta;
        red = falta - entrega;
      }
      return { h, sol, consumo, bateria: guardado, red, inyectado };
    });
  }
  const suma = (k: 'sol' | 'consumo' | 'red' | 'inyectado') => horas.reduce((a, x) => a + x[k], 0);
  const consumido = suma('consumo'), deLaRed = suma('red');
  return { horas, generado: suma('sol'), consumido, deLaRed, inyectado: suma('inyectado'), autonomiaPct: (1 - deLaRed / consumido) * 100 };
}
