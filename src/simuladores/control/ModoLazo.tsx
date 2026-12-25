// Diagrama de bloques y respuesta de una planta de primer orden, con el lazo abierto o cerrado.
import { useState } from 'react';
import { Leyenda, Lecturas, Selector, Slider } from '../ui';
import { num } from '../formato';
import { SliderLog } from '../circuito/comun';
import { Cable } from '../circuito/dibujo';
import { corto, fijo } from '../circuito/formato';
import Grafica, { marcasLineales } from '../circuito/grafica';
import { lazo, type DatosLazo } from './calculo';

/** Punta de flecha que mira a la derecha, hacia arriba o hacia abajo. */
const Punta = ({ x, y, hacia = 'der' }: { x: number; y: number; hacia?: 'der' | 'arriba' | 'abajo' }) => (
  <path fill="var(--tinta)" d={hacia === 'der' ? `M${x} ${y}l-7 -4v8z` : hacia === 'arriba' ? `M${x} ${y}l-4 7h8z` : `M${x} ${y}l-4 -7h8z`} />
);

export default function ModoLazo(props: DatosLazo) {
  const [modo, setModo] = useState(props.lazo);
  const [kp, setKp] = useState(props.kp);
  const [K, setK] = useState(props.gananciaPlanta);
  const [tau, setTau] = useState(props.tauS);
  const [r, setR] = useState(props.referencia);
  const [d, setD] = useState(props.perturbacion);
  const cerrado = modo === 'cerrado';
  const s = lazo({ lazo: modo, kp, gananciaPlanta: K, tauS: tau, referencia: r, perturbacion: d });
  const eje = 5 * tau;
  const curva: [number, number][] = Array.from({ length: 201 }, (_, i) => {
    // Más puntos cerca del arranque: con mucha ganancia el lazo cerrado sube muy rápido.
    const t = eje * (i / 200) ** 2;
    return [t, s.salida(t)];
  });
  const abajo = Math.min(0, s.final, r), arriba = Math.max(0, s.final, r), aire = (arriba - abajo || 1) * 0.12;
  const corrida = Math.abs(cerrado ? d / (1 + kp * K) : d);

  return (
    <div className="sim-cuerpo" data-modo="lazo">
      <div className="sim-lienzo">
        <svg viewBox="0 0 320 128" className="sim-circuito-svg" role="img"
          aria-label={cerrado
            ? 'Diagrama de lazo cerrado: la referencia menos la salida medida da el error, que se multiplica por Kp y entra a la planta. La perturbación también entra a la planta.'
            : 'Diagrama de lazo abierto: la referencia se divide por la ganancia de la planta y entra a la planta. La salida no vuelve.'}>
          {cerrado ? (
            <>
              <Cable d="M8 58H36M56 58H80M132 58H176M268 58H314M290 58V104H46V68M222 22V40" />
              <circle cx={46} cy={58} r={10} className="sim-circuito-pieza" />
              <text x={46} y={62} textAnchor="middle">Σ</text>
              <Punta x={36} y={58} /><Punta x={46} y={68} hacia="arriba" /><Punta x={80} y={58} />
              <text x={29} y={74} textAnchor="middle">+</text>
              <text x={56} y={79}>−</text>
              <text x={68} y={52} textAnchor="middle">e</text>
              <rect x={80} y={42} width={52} height={32} rx={4} className="sim-circuito-pieza" />
              <text x={106} y={62} textAnchor="middle">Kp</text>
              <text x={160} y={118} textAnchor="middle" className="sim-circuito-chico">la salida medida vuelve y se compara</text>
            </>
          ) : (
            <>
              <Cable d="M8 58H80M132 58H176M268 58H314M222 22V40" />
              <Punta x={80} y={58} />
              <rect x={80} y={42} width={52} height={32} rx={4} className="sim-circuito-pieza" />
              <text x={106} y={62} textAnchor="middle">1/K</text>
              <text x={160} y={118} textAnchor="middle" className="sim-circuito-chico">nadie mira la salida</text>
            </>
          )}
          <Punta x={176} y={58} /><Punta x={222} y={42} hacia="abajo" /><Punta x={314} y={58} />
          <rect x={176} y={42} width={92} height={32} rx={4} className="sim-circuito-pieza" />
          <text x={222} y={56} textAnchor="middle">planta</text>
          <text x={222} y={69} textAnchor="middle" className="sim-circuito-chico">K {corto(K)} · τ {corto(tau)} s</text>
          <text x={10} y={50}>r</text>
          <text x={154} y={52} textAnchor="middle">u</text>
          <text x={308} y={50} textAnchor="middle">y</text>
          <text x={222} y={16} textAnchor="middle">perturbación d</text>
        </svg>
      </div>
      <div className="sim-lienzo">
        <p className="sim-circuito-titulo">Respuesta de la salida</p>
        <Grafica
          etiqueta={`La salida arranca en cero y llega a ${num(s.final, 1)}, con una constante de tiempo de ${num(s.tauS, 3)} segundos. La referencia es ${corto(r)}.`}
          x={{ min: 0, max: eje, marcas: marcasLineales(0, eje, 4), formato: (v) => corto(v, 1), titulo: 'tiempo (s)' }}
          y={{ min: abajo - (abajo < 0 ? aire : 0), max: arriba + aire, marcas: marcasLineales(abajo, arriba > abajo ? arriba : abajo + 1, 4), formato: (v) => corto(v, 2), titulo: 'salida' }}
          series={[{ puntos: [[0, r], [eje, r]], color: 'var(--sf-naranja)', guiones: true, grosor: 1.5 }, { puntos: curva, color: 'var(--color-area)' }]}
        />
        <Leyenda items={[{ color: 'var(--sf-naranja)', texto: 'referencia (lo que querés)', trazo: 'guiones' }, { color: 'var(--color-area)', texto: 'salida (lo que sale)', trazo: 'continuo' }]} />
      </div>
      <div className="sim-controles sim-circuito-controles">
        <Selector etiqueta="Lazo" clave="lazo" valor={modo} onChange={setModo} opciones={[{ valor: 'abierto', texto: 'Abierto' }, { valor: 'cerrado', texto: 'Cerrado' }]} />
        {cerrado && <SliderLog etiqueta="Ganancia Kp" clave="kp" valor={kp} min={0.1} max={50} formato={(v) => corto(v)} onChange={setKp} />}
        <Slider etiqueta="Ganancia de la planta K" clave="gananciaPlanta" valor={K} min={0.1} max={10} paso={0.1} formato={(v) => num(v, 1)} onChange={setK} />
        <Slider etiqueta="Constante de tiempo τ" clave="tauS" valor={tau} min={1} max={60} paso={0.5} formato={(v) => `${corto(v)} s`} onChange={setTau} />
        <Slider etiqueta="Referencia" clave="referencia" valor={r} min={0} max={100} paso={1} formato={(v) => corto(v)} onChange={setR} />
        <Slider etiqueta="Perturbación" clave="perturbacion" valor={d} min={-20} max={20} paso={0.5} formato={(v) => corto(v)} onChange={setD} />
      </div>
      <Lecturas items={[
        { clave: 'final', etiqueta: 'Salida final', valor: fijo(s.final, 1) },
        { clave: 'error', etiqueta: 'Error que queda (referencia − salida)', valor: fijo(s.error, 1) },
        { clave: 'tau-s', etiqueta: 'Constante de tiempo resultante', valor: num(s.tauS, 3), unidad: 's' },
      ]} />
      <p className="sim-nota">
        {d !== 0 && `La perturbación es de ${corto(Math.abs(d))} y la salida se corre ${corto(corrida)}. `}
        {cerrado
          ? 'La realimentación achica el efecto de la perturbación y apura la respuesta, pero con acción proporcional sola siempre queda error.'
          : 'Sin realimentación nada corrige: la perturbación pasa entera a la salida.'}
      </p>
    </div>
  );
}
