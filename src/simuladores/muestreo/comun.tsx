// Lienzo SVG y formatos que comparten los simuladores del paquete E.
import { useEffect, useRef, useState, type ReactNode } from 'react';
import { num } from '../formato';

/** Número con coma y sin ceros de más: 5 → "5", 2,50 → "2,5". */
export const corto = (n: number, dec = 2) => num(n, dec).replace(/,?0+$/, (m) => (m.startsWith(',') ? '' : m));
/**
 * Para sliders logarítmicos que redondean (ui.tsx los mueve en 1000 posiciones): el valor redondeado tiene que
 * caer en otra posición, en el sentido pedido. Si no, con las flechas del teclado el control se queda trabado.
 */
export function redondearLog(actual: number, nuevo: number, min: number, max: number, unidad = 1) {
  const fijar = (v: number) => limitar(Number(v.toFixed(6)), min, max);
  const posicion = (v: number) => Math.round((Math.log(v / min) / Math.log(max / min)) * 1000);
  // React puede avisar dos veces por una misma tecla, la segunda con la posición ya dibujada: eso no es un movimiento
  if (posicion(nuevo) === posicion(actual)) return actual;
  const dir = Math.sign(nuevo - actual);
  let r = fijar(Math.round(nuevo / unidad) * unidad);
  while (dir && (posicion(r) - posicion(actual)) * dir <= 0 && r !== (dir > 0 ? max : min)) r = fijar(r + unidad * dir);
  return r;
}
export const limitar = (v: number, min: number, max: number) => Math.min(max, Math.max(min, v));

/** Ancho real del contenedor: el SVG se dibuja 1 a 1 y el texto no se achica en el celular. */
export function useAnchoLienzo(inicial = 320) {
  const ref = useRef<HTMLDivElement>(null);
  const [ancho, setAncho] = useState(inicial);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const medir = () => setAncho(Math.max(220, Math.floor(el.clientWidth)));
    const ro = new ResizeObserver(medir);
    ro.observe(el);
    medir();
    return () => ro.disconnect();
  }, []);
  return [ref, ancho] as const;
}

export interface Caja { x: (v: number) => number; y: (v: number) => number; ancho: number; alto: number; izq: number; der: number; arriba: number; abajo: number }

/** Gráfico XY mínimo: marco, marcas en los ejes y los hijos dibujados en coordenadas de datos. */
export function Grafico({ titulo, etiqueta, dx, dy, marcasX, marcasY, alto = 190, children }: {
  titulo: string; etiqueta: string; dx: [number, number]; dy: [number, number];
  marcasX: { v: number; t: string }[]; marcasY: { v: number; t: string }[]; alto?: number;
  children: (c: Caja) => ReactNode;
}) {
  const [ref, ancho] = useAnchoLienzo();
  const izq = 48, der = ancho - 10, arriba = 8, abajo = alto - 22;
  const c: Caja = {
    ancho, alto, izq, der, arriba, abajo,
    x: (v) => izq + ((v - dx[0]) / (dx[1] - dx[0] || 1)) * (der - izq),
    y: (v) => abajo - ((v - dy[0]) / (dy[1] - dy[0] || 1)) * (abajo - arriba),
  };
  return (
    <div ref={ref} className="sim-lienzo">
      <p className="sim-muestreo-titulo">{titulo}</p>
      <svg className="sim-muestreo-grafico" viewBox={`0 0 ${ancho} ${alto}`} role="img" aria-label={etiqueta}>
        {marcasY.map((m) => (
          <g key={`y${m.v}`}>
            <line className="sim-muestreo-guia" x1={izq} x2={der} y1={c.y(m.v)} y2={c.y(m.v)} />
            <text x={izq - 5} y={c.y(m.v) + 4} textAnchor="end">{m.t}</text>
          </g>
        ))}
        {marcasX.map((m, i) => (
          <g key={`x${m.v}`}>
            <line className="sim-muestreo-eje" x1={c.x(m.v)} x2={c.x(m.v)} y1={abajo} y2={abajo + 4} />
            <text x={c.x(m.v)} y={alto - 6} textAnchor={i === 0 ? 'start' : i === marcasX.length - 1 ? 'end' : 'middle'}>{m.t}</text>
          </g>
        ))}
        <path className="sim-muestreo-eje" d={`M${izq},${arriba}V${abajo}H${der}`} />
        {children(c)}
      </svg>
    </div>
  );
}

/** Camino SVG a partir de puntos en coordenadas de datos. */
export const camino = (c: Caja, puntos: [number, number][]) =>
  puntos.map(([x, y], i) => `${i ? 'L' : 'M'}${c.x(x).toFixed(1)},${c.y(y).toFixed(1)}`).join('');
