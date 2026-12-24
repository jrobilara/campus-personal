// Circuitos de continua (CONTRATO-V2 §9.2). Unidades del SI: volts, ohms, amperes, watts.
export function calcularOhm(tension: number, resistencia: number) {
  const corriente = tension / resistencia;
  return { corriente, potencia: tension * corriente };
}

export const enParalelo = (rs: number[]) => 1 / rs.reduce((s, r) => s + 1 / r, 0);

export function calcularDivisor(tension: number, r1: number, r2: number, carga: number | null) {
  const abajo = carga === null ? r2 : enParalelo([r2, carga]);
  const salida = (tension * abajo) / (r1 + abajo);
  return { salida, sinCarga: (tension * r2) / (r1 + r2), corriente: tension / (r1 + abajo) };
}

export function calcularSerieParalelo(tension: number, rs: number[], conexion: 'serie' | 'paralelo') {
  const equivalente = conexion === 'serie' ? rs.reduce((s, r) => s + r, 0) : enParalelo(rs);
  const corriente = tension / equivalente;
  const corrientes = rs.map((r) => (conexion === 'serie' ? corriente : tension / r));
  const tensiones = rs.map((r) => (conexion === 'serie' ? corriente * r : tension));
  return { equivalente, corriente, corrientes, tensiones };
}

export type EstadoLed = 'apagado' | 'bien' | 'se pasa';
export function calcularLed(tension: number, caida: number, corrienteMaxMa: number, resistencia: number) {
  const sobra = Math.max(0, tension - caida);
  const corriente = sobra / resistencia;
  const max = corrienteMaxMa / 1000;
  const estado: EstadoLed = corriente === 0 ? 'apagado' : corriente > max * (1 + 1e-9) ? 'se pasa' : 'bien';
  return {
    corriente, estado,
    rMinima: sobra > 0 ? sobra / max : null,
    potencia: corriente * corriente * resistencia,
    brillo: Math.min(1, corriente / max),
  };
}
