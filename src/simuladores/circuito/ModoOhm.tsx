import { useRef, useState } from 'react';
import { Boton, Botones, Lecturas, Slider, useBucle, useVisible } from '../ui';
import { useMenosMovimiento } from '../../lib/tema';
import { calcularOhm } from './calculo';
import { Aviso, SliderLog } from './comun';
import { Cable, Fuente, Resistencia } from './dibujo';
import { corto, fijo, prefijo } from './formato';

const PERIMETRO = 2 * (220 + 110);
/** Punto del rectángulo del circuito a `s` unidades de la esquina de abajo a la izquierda, en sentido horario. */
function punto(s: number): [number, number] {
  const p = ((s % PERIMETRO) + PERIMETRO) % PERIMETRO;
  if (p < 110) return [50, 140 - p];
  if (p < 330) return [50 + p - 110, 30];
  if (p < 440) return [270, 30 + p - 330];
  return [270 - (p - 440), 140];
}

export default function ModoOhm(props: { tension: number; resistencia: number }) {
  const [v, setV] = useState(props.tension);
  const [r, setR] = useState(props.resistencia);
  const [fase, setFase] = useState(0);
  const [pref, setPref] = useState<boolean | null>(null);
  const menos = useMenosMovimiento();
  const anda = pref ?? !menos;
  const ref = useRef<HTMLDivElement>(null);
  const visible = useVisible(ref);
  const { corriente, potencia } = calcularOhm(v, r);
  // Escala logarítmica: de 1 µA a 24 A, la velocidad tiene que verse distinta sin volverse ilegible.
  const velocidad = 8 + 22 * Math.max(0, Math.log10(corriente / 1e-6));
  useBucle((dt) => setFase((f) => (f + velocidad * dt) % PERIMETRO), { pausado: !anda, visible });

  return (
    <div className="sim-cuerpo" data-modo="ohm" ref={ref}>
      <div className="sim-lienzo">
        <svg viewBox="0 0 320 170" className="sim-circuito-svg" role="img"
          aria-label={`Circuito de una fuente de ${corto(v)} volts y una resistencia de ${prefijo(r, 'ohms')}: circulan ${prefijo(corriente, 'amperes')}.`}>
          <Cable d="M50 30H270V140H50Z" />
          {Array.from({ length: 16 }, (_, i) => {
            const [x, y] = punto(fase + (i * PERIMETRO) / 16);
            // Pasan por adentro de la fuente y de la resistencia: ahí no se dibujan.
            const tapado = y > 62 && y < 108 && (x === 50 || x === 270);
            return <circle key={i} className="sim-circuito-punto" data-punto cx={x} cy={y} r={3.2} visibility={tapado ? 'hidden' : undefined} />;
          })}
          <Fuente x={50} y={85} />
          <Resistencia x={270} y={85} vertical />
          <text x={72} y={89}>{prefijo(v, 'V')}</text>
          <text x={254} y={89} textAnchor="end">{prefijo(r, 'Ω')}</text>
          <text x={160} y={22} textAnchor="middle">I = {prefijo(corriente, 'A')}</text>
          <text x={160} y={160} textAnchor="middle" className="sim-circuito-chico">los puntos van más rápido con más corriente</text>
        </svg>
      </div>
      <Botones>
        <Boton clave="animar" onClick={() => setPref(!anda)}>{anda ? '⏸︎ Pausar' : '▶︎ Animar'}</Boton>
        {!anda && <Boton clave="paso" onClick={() => setFase((f) => (f + velocidad * 0.3) % PERIMETRO)}>Paso</Boton>}
      </Botones>
      <div className="sim-controles sim-circuito-controles">
        <Slider etiqueta="Tensión" clave="tension" valor={v} min={0.5} max={24} paso={0.5} formato={(x) => `${corto(x)} V`} onChange={setV} />
        <SliderLog etiqueta="Resistencia" clave="resistencia" valor={r} min={1} max={1e6} formato={(x) => prefijo(x, 'Ω')} onChange={setR} />
      </div>
      <Lecturas items={[
        { clave: 'corriente-ma', etiqueta: 'Corriente', valor: fijo(corriente * 1000, 2), unidad: 'mA' },
        { clave: 'potencia-mw', etiqueta: 'Potencia', valor: fijo(potencia * 1000, 1), unidad: 'mW', tono: potencia > 0.25 ? 'alerta' : undefined },
      ]} />
      <Aviso>{potencia > 0.25 && `La resistencia disipa ${prefijo(potencia, 'W')}: una común de 1/4 W se quema.`}</Aviso>
    </div>
  );
}
