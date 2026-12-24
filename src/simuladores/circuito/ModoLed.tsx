import { useState } from 'react';
import { Lecturas, Slider } from '../ui';
import { calcularLed } from './calculo';
import { Aviso, SliderLog } from './comun';
import { Cable, Fuente, Led, Resistencia } from './dibujo';
import { corto, fijo, prefijo } from './formato';

export default function ModoLed(props: { tension: number; caida: number; corrienteMa: number; resistencia: number }) {
  const [v, setV] = useState(props.tension);
  const [caida, setCaida] = useState(props.caida);
  const [max, setMax] = useState(props.corrienteMa);
  const [r, setR] = useState(props.resistencia);
  const l = calcularLed(v, caida, max, r);
  const sePasa = l.estado === 'se pasa';
  const pasa = prefijo(l.corriente, 'A');

  return (
    <div className="sim-cuerpo" data-modo="led">
      <div className="sim-lienzo">
        <svg viewBox="0 0 320 180" className="sim-circuito-svg" role="img"
          aria-label={`Fuente de ${corto(v)} volts, resistencia de ${prefijo(r, 'ohms')} y un LED en serie. ${l.estado === 'apagado' ? 'El LED está apagado.' : sePasa ? 'El LED se pasa de corriente y se quema.' : 'El LED está encendido.'}`}>
          <Cable d="M50 90V30H260V160H50Z" />
          <Fuente x={50} y={90} />
          <Resistencia x={155} y={30} />
          <Led x={260} y={95} brillo={l.brillo} quemado={sePasa} />
          <text x={72} y={94}>{prefijo(v, 'V')}</text>
          <text x={155} y={18} textAnchor="middle">{prefijo(r, 'Ω')}</text>
          <text x={226} y={99} textAnchor="end">LED {corto(caida)} V</text>
          <text x={155} y={150} textAnchor="middle">I = {pasa}</text>
        </svg>
      </div>
      <div className="sim-controles sim-circuito-controles">
        <SliderLog etiqueta="Resistencia" clave="resistencia" valor={r} min={10} max={10000} formato={(x) => prefijo(x, 'Ω')} onChange={setR} />
        <Slider etiqueta="Tensión de la fuente" clave="tension" valor={v} min={3} max={12} paso={0.5} formato={(x) => `${corto(x)} V`} onChange={setV} />
        <Slider etiqueta="Caída del LED" clave="caida" valor={caida} min={1.6} max={3.6} paso={0.1} formato={(x) => `${corto(x)} V`} onChange={setCaida} />
        <Slider etiqueta="Corriente máxima del LED" clave="corrienteMa" valor={max} min={1} max={30} paso={1} formato={(x) => `${corto(x)} mA`} onChange={setMax} />
      </div>
      <Lecturas items={[
        { clave: 'estado', etiqueta: 'LED', valor: l.estado, tono: sePasa ? 'alerta' : l.estado === 'bien' ? 'buena' : undefined },
        { clave: 'corriente-ma', etiqueta: 'Corriente', valor: fijo(l.corriente * 1000, 2), unidad: 'mA' },
        { clave: 'r-minima', etiqueta: 'Resistencia mínima', valor: l.rMinima === null ? '—' : corto(l.rMinima, 1), unidad: 'Ω' },
        { clave: 'potencia-resistencia-mw', etiqueta: 'Potencia en la resistencia', valor: fijo(l.potencia * 1000, 1), unidad: 'mW' },
      ]} />
      <Aviso>{sePasa && `El LED se quema: pasan ${pasa} y aguanta ${corto(max)} mA. Hace falta al menos ${corto(l.rMinima!, 1)} Ω.`}</Aviso>
      <Aviso tono="aviso">{l.estado === 'apagado' && `No prende: la fuente (${corto(v)} V) no supera la caída del LED (${corto(caida)} V).`}</Aviso>
      <Aviso>{l.potencia > 0.25 && `La resistencia disipa ${prefijo(l.potencia, 'W')}: una común de 1/4 W se quema.`}</Aviso>
    </div>
  );
}
