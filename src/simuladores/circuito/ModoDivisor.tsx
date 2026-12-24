import { useState } from 'react';
import { Interruptor, Lecturas, Slider } from '../ui';
import { calcularDivisor } from './calculo';
import { Aviso, SliderLog } from './comun';
import { Cable, Fuente, Resistencia } from './dibujo';
import { corto, fijo, prefijo } from './formato';

const CARGA_INICIAL = 10000;

export default function ModoDivisor(props: { tension: number; r1: number; r2: number; carga: number | null }) {
  const [v, setV] = useState(props.tension);
  const [r1, setR1] = useState(props.r1);
  const [r2, setR2] = useState(props.r2);
  const [conCarga, setConCarga] = useState(props.carga !== null);
  const [rl, setRl] = useState(props.carga ?? CARGA_INICIAL);
  const d = calcularDivisor(v, r1, r2, conCarga ? rl : null);
  const perdida = d.sinCarga > 0 ? 1 - d.salida / d.sinCarga : 0;
  const pMax = Math.max(d.corriente ** 2 * r1, d.salida ** 2 / r2, conCarga ? d.salida ** 2 / rl : 0);

  return (
    <div className="sim-cuerpo" data-modo="divisor">
      <div className="sim-lienzo">
        <svg viewBox="0 0 320 190" className="sim-circuito-svg" role="img"
          aria-label={`Divisor: ${prefijo(v, 'volts')} sobre ${prefijo(r1, 'ohms')} y ${prefijo(r2, 'ohms')}${conCarga ? `, con una carga de ${prefijo(rl, 'ohms')}` : ''}. Salida ${corto(d.salida)} volts.`}>
          <Cable d="M40 100V25H150V175H40V100M150 95H270" />
          {conCarga && <Cable d="M250 95V175H150" />}
          <Fuente x={40} y={100} />
          <Resistencia x={150} y={60} vertical />
          <Resistencia x={150} y={135} vertical />
          {conCarga && <Resistencia x={250} y={135} vertical />}
          <circle cx={150} cy={95} r={3.5} className="sim-circuito-punto" />
          <circle cx={270} cy={95} r={3.5} className="sim-circuito-pieza" />
          <text x={58} y={104}>{prefijo(v, 'V')}</text>
          <text x={164} y={64}>R1 {prefijo(r1, 'Ω')}</text>
          <text x={164} y={139}>R2 {prefijo(r2, 'Ω')}</text>
          {conCarga && <text x={264} y={139} className="sim-circuito-chico">carga</text>}
          {conCarga && <text x={250} y={168} textAnchor="start" dx={4}>{prefijo(rl, 'Ω')}</text>}
          <text x={272} y={82} textAnchor="end">Vs = {corto(d.salida)} V</text>
        </svg>
      </div>
      <div className="sim-controles sim-circuito-controles">
        <Slider etiqueta="Tensión" clave="tension" valor={v} min={0.5} max={24} paso={0.5} formato={(x) => `${corto(x)} V`} onChange={setV} />
        <SliderLog etiqueta="R1 (arriba)" clave="r1" valor={r1} min={1} max={1e6} formato={(x) => prefijo(x, 'Ω')} onChange={setR1} />
        <SliderLog etiqueta="R2 (abajo)" clave="r2" valor={r2} min={1} max={1e6} formato={(x) => prefijo(x, 'Ω')} onChange={setR2} />
        <Interruptor etiqueta="Conectar una carga" clave="con-carga" activo={conCarga} onChange={setConCarga} />
        <SliderLog etiqueta="Carga" clave="carga" valor={rl} min={10} max={1e6} formato={(x) => prefijo(x, 'Ω')} onChange={setRl} deshabilitado={!conCarga} />
      </div>
      <Lecturas items={[
        { clave: 'v-salida', etiqueta: 'Salida', valor: fijo(d.salida, 2), unidad: 'V' },
        { clave: 'v-sin-carga', etiqueta: 'Salida sin carga', valor: fijo(d.sinCarga, 2), unidad: 'V' },
        { clave: 'corriente-ma', etiqueta: 'Corriente de la fuente', valor: fijo(d.corriente * 1000, 2), unidad: 'mA' },
      ]} />
      <Aviso tono="aviso">{conCarga && perdida > 0.005 && `La carga le baja un ${corto(perdida * 100, 1)} % a la salida.`}</Aviso>
      <Aviso>{pMax > 0.25 && `Alguna resistencia disipa ${prefijo(pMax, 'W')}: una común de 1/4 W se quema.`}</Aviso>
    </div>
  );
}
