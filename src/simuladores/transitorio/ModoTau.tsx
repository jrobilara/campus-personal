// Carga y descarga de primer orden. El eje de tiempo va en segundos (no en τ): al cambiar R, C o L
// la curva se estira o se achica contra la punteada, que son los valores con los que arrancó.
import { useState } from 'react';
import { Leyenda, Lecturas, Selector, Slider } from '../ui';
import { num } from '../formato';
import { SliderLog } from '../circuito/comun';
import { corto, fijo, prefijo } from '../circuito/formato';
import Grafica, { marcasLineales } from '../circuito/grafica';
import type { PropsSimTransitorio } from '../props';
import { respuesta, tau as constante, type Fase } from './calculo';

type Props = Extract<PropsSimTransitorio, { modo: 'rc' | 'rl' }>;

export default function ModoTau(props: Props) {
  const rc = props.modo === 'rc';
  const inicial = props.modo === 'rc' ? props.capacidadUf : props.inductanciaMh;
  const [v, setV] = useState(props.tension);
  const [r, setR] = useState(props.resistencia);
  const [x, setX] = useState(inicial);
  const [fase, setFase] = useState<Fase>(props.fase);
  const [t, setT] = useState(1);

  const t0 = constante[props.modo](props.resistencia, inicial);
  const tau = constante[props.modo](r, x);
  const final = rc ? v : v / r;
  const finalInicial = rc ? props.tension : props.tension / props.resistencia;
  const valor = respuesta(final, t, fase);
  const unidad = rc ? 'V' : 'A';
  const eje = 5 * Math.max(tau, t0);
  const tope = Math.max(final, finalInicial) * 1.12;
  const curva = (f: number, k: number): [number, number][] => Array.from({ length: 121 }, (_, i) => {
    const s = (eje * i) / 120;
    return [s, respuesta(f, s / k, fase)];
  });
  const cambio = tau !== t0 || final !== finalInicial;

  return (
    <div className="sim-cuerpo" data-modo={props.modo}>
      <div className="sim-lienzo">
        <p className="sim-circuito-titulo">{rc ? 'Tensión en el capacitor' : 'Corriente en la bobina'} ({fase})</p>
        <Grafica
          etiqueta={`${rc ? 'Tensión en el capacitor' : 'Corriente en la bobina'} en el tiempo: constante de tiempo ${prefijo(tau, 'segundos')}; a ${num(t, 1)} constantes vale ${prefijo(valor, rc ? 'volts' : 'amperes')}.`}
          x={{ min: 0, max: eje, marcas: marcasLineales(0, eje, 4), formato: (s) => prefijo(s, 's'), titulo: 'tiempo' }}
          y={{ min: 0, max: tope, marcas: marcasLineales(0, tope / 1.12, 4), formato: (y) => prefijo(y, unidad), titulo: rc ? 'tensión' : 'corriente' }}
          series={[
            ...(cambio ? [{ puntos: curva(finalInicial, t0), color: 'var(--suave)', guiones: true, grosor: 1.5 }] : []),
            { puntos: curva(final, tau), color: 'var(--color-area)' },
          ]}
          guias={[1, 2, 3, 4, 5].map((k) => ({ x: k * tau, texto: k === 1 || k === 5 ? `${k}τ` : undefined }))}
          marcas={[{ x: t * tau, y: valor }]}
        />
        {cambio && <Leyenda items={[
          { color: 'var(--color-area)', texto: 'ahora', trazo: 'continuo' },
          { color: 'var(--suave)', texto: 'con los valores del arranque', trazo: 'guiones' },
        ]} />}
      </div>
      <div className="sim-controles sim-circuito-controles">
        <Slider etiqueta="Tiempo del cursor" clave="tiempo" valor={t} min={0} max={6} paso={0.1} formato={(k) => `${corto(k, 1)} τ = ${prefijo(k * tau, 's')}`} onChange={setT} />
        <Selector etiqueta="Fase" clave="fase" valor={fase} onChange={setFase}
          opciones={[{ valor: 'carga', texto: 'Carga' }, { valor: 'descarga', texto: 'Descarga' }]} />
        <Slider etiqueta="Tensión de la fuente" clave="tension" valor={v} min={1} max={12} paso={0.5} formato={(k) => `${corto(k)} V`} onChange={setV} />
        <SliderLog etiqueta="Resistencia" clave="resistencia" valor={r} min={rc ? 100 : 1} max={rc ? 1e6 : 10000} formato={(k) => prefijo(k, 'Ω')} onChange={setR} />
        {rc
          ? <SliderLog etiqueta="Capacidad" clave="capacidadUf" valor={x} min={0.01} max={4700} formato={(k) => prefijo(k * 1e-6, 'F')} onChange={setX} />
          : <SliderLog etiqueta="Inductancia" clave="inductanciaMh" valor={x} min={0.1} max={10000} formato={(k) => prefijo(k * 1e-3, 'H')} onChange={setX} />}
      </div>
      <Lecturas items={[
        { clave: 'tau-ms', etiqueta: 'Constante de tiempo τ', valor: corto(Number((tau * 1000).toPrecision(4)), 6), unidad: 'ms' },
        rc
          ? { clave: 'v', etiqueta: 'Tensión en el cursor', valor: fijo(valor, 3), unidad: 'V' }
          : { clave: 'i-ma', etiqueta: 'Corriente en el cursor', valor: fijo(valor * 1000, 2), unidad: 'mA' },
        { clave: 'porcentaje', etiqueta: rc ? 'De la tensión de la fuente' : 'De la corriente final', valor: num((valor / final) * 100, 1), unidad: '%' },
      ]} />
      {!rc && <p className="sim-nota">Corriente final: {prefijo(final, 'A')} (la fija la resistencia, V/R).</p>}
    </div>
  );
}
