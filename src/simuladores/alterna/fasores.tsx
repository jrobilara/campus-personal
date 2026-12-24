// Fasores: flechas desde el centro. El ángulo va en grados, antihorario (como en los libros).
import { px2 } from '../circuito/formato';

export interface Fasor { modulo: number; angulo: number; color: string; nombre: string; guiones?: boolean }

export default function Fasores({ fasores, etiqueta }: { fasores: Fasor[]; etiqueta: string }) {
  const C = 90, R = 68;
  return (
    <svg viewBox="0 0 180 180" className="sim-circuito-svg sim-alterna-fasores" role="img" aria-label={etiqueta}>
      <circle cx={C} cy={C} r={R} className="sim-circuito-guia" />
      <path className="sim-circuito-grilla" d={`M${C - R} ${C}H${C + R}M${C} ${C - R}V${C + R}`} />
      {fasores.map((f) => {
        const a = (f.angulo * Math.PI) / 180;
        const x = px2(C + R * f.modulo * Math.cos(a)), y = px2(C - R * f.modulo * Math.sin(a));
        const punta = (d: number) => `${px2(x - 8 * Math.cos(a + d))},${px2(y + 8 * Math.sin(a + d))}`;
        return (
          <g key={f.nombre} stroke={f.color}>
            <line x1={C} y1={C} x2={x} y2={y} strokeWidth={2.5} strokeDasharray={f.guiones ? '5 3' : undefined} />
            {f.modulo > 0.08 && <polyline fill="none" strokeWidth={2} points={`${punta(0.45)} ${x},${y} ${punta(-0.45)}`} />}
            {f.modulo > 0.02 && <text stroke="none" x={px2(C + (R * f.modulo + 12) * Math.cos(a))} y={px2(C - (R * f.modulo + 12) * Math.sin(a) + 4)} textAnchor="middle">{f.nombre}</text>}
          </g>
        );
      })}
    </svg>
  );
}
