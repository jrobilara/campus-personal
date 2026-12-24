/** Dos períodos de una senoidal; `fase` en grados. El eje va en períodos. */
export const onda = (amplitud: number, fase: number): [number, number][] => Array.from({ length: 121 }, (_, i) => {
  const t = (2 * i) / 120;
  return [t, amplitud * Math.sin(2 * Math.PI * t + (fase * Math.PI) / 180)];
});
export const COLORES_FASE = ['var(--color-area)', 'var(--sf-naranja)', 'var(--sf-violeta)'];
