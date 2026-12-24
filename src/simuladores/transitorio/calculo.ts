// Transitorios de primer orden y filtros RC (CONTRATO-V2 §9.3).
export const tau = {
  /** segundos, con R en ohms y C en µF */
  rc: (resistencia: number, capacidadUf: number) => resistencia * capacidadUf * 1e-6,
  /** segundos, con R en ohms y L en mH */
  rl: (resistencia: number, inductanciaMh: number) => (inductanciaMh * 1e-3) / resistencia,
};

export type Fase = 'carga' | 'descarga';
/** Valor a `t` constantes de tiempo, partiendo de cero (carga) o de `final` (descarga). */
export const respuesta = (final: number, t: number, fase: Fase) => final * (fase === 'carga' ? 1 - Math.exp(-t) : Math.exp(-t));

/** Hz, con R en ohms y C en nF. */
export const frecuenciaCorte = (resistencia: number, capacidadNf: number) => 1 / (2 * Math.PI * resistencia * capacidadNf * 1e-9);

export type TipoFiltro = 'pasa-bajos' | 'pasa-altos';
export function filtro(tipo: TipoFiltro, frecuencia: number, fc: number) {
  const x = frecuencia / fc;
  const ganancia = (tipo === 'pasa-bajos' ? 1 : x) / Math.sqrt(1 + x * x);
  const fase = (Math.atan(x) * -180) / Math.PI + (tipo === 'pasa-bajos' ? 0 : 90);
  return { ganancia, db: 20 * Math.log10(ganancia), fase };
}
