// Gráfico de líneas en SVG para los simuladores del paquete D: ejes con unidades, escalas lineal o logarítmica y marcas.
import { useId } from 'react';
import { px2 } from './formato';

export interface Escala { min: number; max: number; marcas: number[]; formato: (v: number) => string; log?: boolean; titulo: string }
export interface Serie { puntos: [number, number][]; color: string; guiones?: boolean; grosor?: number }
export interface Guia { x?: number; y?: number; texto?: string; abajo?: boolean; alFinal?: boolean }
export interface Marca { x: number; y: number; texto?: string }

const ANCHO = 340, IZQ = 46, DER = 10, ARR = 18, ABA = 34;

/** Marcas en números redondos (1, 2, 2,5 o 5 por una potencia de diez), unas `n` entre min y max. */
export function marcasLineales(min: number, max: number, n = 4): number[] {
  const crudo = (max - min) / n;
  if (!(crudo > 0)) return [min];
  const base = 10 ** Math.floor(Math.log10(crudo));
  const paso = [1, 2, 2.5, 5, 10].map((m) => m * base).find((p) => p >= crudo * 0.8)!;
  const marcas: number[] = [];
  for (let k = Math.ceil(min / paso - 1e-6); k * paso <= max + paso * 1e-6; k++) marcas.push(Number((k * paso).toPrecision(12)));
  return marcas;
}

export default function Grafica({ x, y, series, guias = [], marcas = [], alto = 200, etiqueta }: {
  x: Escala; y: Escala; series: Serie[]; guias?: Guia[]; marcas?: Marca[]; alto?: number; etiqueta: string;
}) {
  const recorte = useId();
  const pos = (e: Escala, v: number) => (e.log ? Math.log(v / e.min) / Math.log(e.max / e.min) : (v - e.min) / (e.max - e.min));
  const px = (v: number) => px2(IZQ + pos(x, v) * (ANCHO - IZQ - DER));
  const py = (v: number) => px2(alto - ABA - pos(y, v) * (alto - ABA - ARR));
  return (
    <svg viewBox={`0 0 ${ANCHO} ${alto}`} className="sim-circuito-svg sim-circuito-grafica" role="img" aria-label={etiqueta}>
      <clipPath id={recorte}><rect x={IZQ} y={ARR - 3} width={ANCHO - IZQ - DER} height={alto - ABA - ARR + 6} /></clipPath>
      {x.marcas.map((v) => (
        <g key={`x${v}`}>
          <path className="sim-circuito-grilla" d={`M${px(v)} ${ARR}V${alto - ABA}`} />
          <text className="sim-circuito-chico" x={px(v)} y={alto - ABA + 13} textAnchor={px(v) > ANCHO - 30 ? 'end' : 'middle'}>{x.formato(v)}</text>
        </g>
      ))}
      {y.marcas.map((v) => (
        <g key={`y${v}`}>
          <path className="sim-circuito-grilla" d={`M${IZQ} ${py(v)}H${ANCHO - DER}`} />
          <text className="sim-circuito-chico" x={IZQ - 4} y={py(v) + 3} textAnchor="end">{y.formato(v)}</text>
        </g>
      ))}
      <text className="sim-circuito-chico" x={ANCHO - DER} y={alto - 5} textAnchor="end">{x.titulo}</text>
      <text className="sim-circuito-chico" x={4} y={10}>{y.titulo}</text>
      <g clipPath={`url(#${recorte})`}>
        {guias.map((g, i) => (
          <path key={i} className="sim-circuito-guia" d={g.x !== undefined ? `M${px(g.x)} ${ARR}V${alto - ABA}` : `M${IZQ} ${py(g.y!)}H${ANCHO - DER}`} />
        ))}
        {series.map((s, i) => (
          <polyline key={i} fill="none" stroke={s.color} strokeWidth={s.grosor ?? 2} strokeDasharray={s.guiones ? '5 4' : undefined} strokeLinejoin="round"
            points={s.puntos.map(([a, b]) => `${px(a)},${py(Math.max(Math.min(b, 1e12), -1e12))}`).join(' ')} />
        ))}
        {marcas.map((m, i) => <circle key={i} cx={px(m.x)} cy={py(m.y)} r={4} className="sim-circuito-punto" />)}
      </g>
      {guias.map((g, i) => g.texto && (
        <text key={i} className="sim-circuito-chico" textAnchor={(g.x !== undefined ? px(g.x) > ANCHO - 70 : g.alFinal) ? 'end' : 'start'}
          x={g.x !== undefined ? px(g.x) + (px(g.x) > ANCHO - 70 ? -3 : 3) : g.alFinal ? ANCHO - DER - 3 : IZQ + 3}
          y={g.x !== undefined ? ARR + 9 : py(g.y!) + (g.abajo ? 11 : -3)}>{g.texto}</text>
      ))}
    </svg>
  );
}
