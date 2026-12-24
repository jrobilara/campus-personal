// Piezas de esquema en SVG (símbolo de resistencia rectangular, fuente, LED).
export const Cable = ({ d }: { d: string }) => <path className="sim-circuito-cable" d={d} />;

export function Resistencia({ x, y, vertical }: { x: number; y: number; vertical?: boolean }) {
  return vertical
    ? <rect className="sim-circuito-pieza" x={x - 8} y={y - 18} width={16} height={36} rx={2} />
    : <rect className="sim-circuito-pieza" x={x - 18} y={y - 8} width={36} height={16} rx={2} />;
}

/** Fuente de continua sobre un cable vertical: el + va arriba. */
export function Fuente({ x, y }: { x: number; y: number }) {
  return (
    <g>
      <circle className="sim-circuito-pieza" cx={x} cy={y} r={14} />
      <path className="sim-circuito-cable" d={`M${x - 4} ${y - 5}h8M${x} ${y - 9}v8M${x - 4} ${y + 6}h8`} />
    </g>
  );
}

/** LED sobre un cable vertical, con la corriente hacia abajo. `brillo` 0-1; `quemado` lo tacha; `comun` es un diodo sin luz. */
export function Led({ x, y, brillo, quemado, comun }: { x: number; y: number; brillo: number; quemado: boolean; comun?: boolean }) {
  return (
    <g data-brillo={brillo.toFixed(2)}>
      <circle cx={x} cy={y} r={24} fill={quemado ? 'var(--mal)' : 'var(--marca)'} opacity={brillo === 0 ? 0 : 0.2 + 0.7 * brillo} />
      <path className="sim-circuito-pieza" d={`M${x - 10} ${y - 8}h20l-10 15z`} />
      <path className="sim-circuito-cable" d={`M${x - 10} ${y + 8}h20`} />
      {quemado
        ? <path d={`M${x - 16} ${y - 16}l32 32M${x + 16} ${y - 16}l-32 32`} stroke="var(--mal)" strokeWidth={3} />
        : !comun && <path className="sim-circuito-cable" d={`M${x + 14} ${y - 6}l9 -8m-6 0h6v6M${x + 16} ${y + 4}l9 -8m-6 0h6v6`} />}
    </g>
  );
}
