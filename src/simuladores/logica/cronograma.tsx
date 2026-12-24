// Diagrama de tiempos: una fila por señal, un casillero por flanco de reloj. `null` = valor que no se puede saber.
import type { Bit } from './calculo';

export default function Cronograma({ filas, desde, etiqueta }: { filas: { nombre: string; valores: Bit[] }[]; desde: number; etiqueta: string }) {
  const IZQ = 34, PASO = 18, ALTO = 26, n = 16;
  const ancho = IZQ + n * PASO + 6;
  return (
    <svg viewBox={`0 0 ${ancho} ${(filas.length + 1) * ALTO + 20}`} className="sim-circuito-svg" role="img" aria-label={etiqueta}>
      <text x={4} y={18} className="sim-circuito-chico">CLK</text>
      <path className="sim-circuito-cable" fill="none" d={`M${IZQ} 22${Array.from({ length: n }, () => `v-14h${PASO / 2}v14h${PASO / 2}`).join('')}`} />
      {filas.map((f, k) => {
        const base = (k + 2) * ALTO - 4;
        const y = (v: Bit) => base - (v ? 14 : 0);
        let d = '';
        f.valores.forEach((v, i) => {
          if (v === null) return;
          const antes = f.valores[i - 1];
          d += antes === undefined || antes === null ? `M${IZQ + i * PASO} ${y(v)}h${PASO}` : `V${y(v)}h${PASO}`;
        });
        return (
          <g key={f.nombre}>
            <text x={4} y={base - 3}>{f.nombre}</text>
            <path className="sim-circuito-grilla" d={`M${IZQ} ${base}H${ancho - 6}`} />
            <path fill="none" stroke="var(--color-area)" strokeWidth={2.2} d={d} />
            {f.valores.map((v, i) => v === null && <text key={i} x={IZQ + i * PASO + PASO / 2} y={base - 3} textAnchor="middle">?</text>)}
          </g>
        );
      })}
      {filas[0]!.valores.map((_, i) => <text key={i} className="sim-circuito-chico" x={IZQ + i * PASO + PASO / 2} y={(filas.length + 1) * ALTO + 14} textAnchor="middle">{desde + i}</text>)}
    </svg>
  );
}
