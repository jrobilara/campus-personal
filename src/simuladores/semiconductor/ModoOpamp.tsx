import { useState } from 'react';
import { Lecturas, Selector, Slider } from '../ui';
import { num } from '../formato';
import { Aviso, SliderLog } from '../circuito/comun';
import { Cable, Resistencia } from '../circuito/dibujo';
import { corto, fijo, prefijo } from '../circuito/formato';
import Grafica, { marcasLineales } from '../circuito/grafica';
import { opamp, type Config } from './calculo';

export default function ModoOpamp(props: { configuracion: Config; rEntrada: number; rRealimentacion: number; entrada: number; alimentacion: number }) {
  const [conf, setConf] = useState(props.configuracion);
  const [re, setRe] = useState(props.rEntrada);
  const [rf, setRf] = useState(props.rRealimentacion);
  const [vin, setVin] = useState(props.entrada);
  const [va, setVa] = useState(props.alimentacion);
  const o = opamp(conf, re, rf, vin, va);
  const conR = conf === 'inversor' || conf === 'no-inversor';
  const recta: [number, number][] = Array.from({ length: 201 }, (_, n) => {
    const x = -5 + n / 20;
    return [x, opamp(conf, re, rf, x, va).salida];
  });
  const inversor = conf === 'inversor';
  // Entradas del triángulo: en el inversor la señal va a la resta (−); en los demás, a la suma (+).
  const yMenos = 70, yMas = 120;

  return (
    <div className="sim-cuerpo" data-modo="opamp">
      <div className="sim-lienzo sim-semiconductor-par">
        <svg viewBox="0 0 320 190" className="sim-circuito-svg" role="img"
          aria-label={`Amplificador operacional en configuración ${conf}: entra ${num(vin, 2)} volts y sale ${num(o.salida, 2)} volts.`}>
          <path className="sim-circuito-pieza" d="M150 50v90l80-45z" />
          <text x={156} y={yMenos + 4}>−</text>
          <text x={156} y={yMas + 4}>+</text>
          <text x={175} y={99} className="sim-circuito-chico">±{corto(va)} V</text>
          <Cable d="M230 95H290" />
          <circle cx={290} cy={95} r={3.5} className="sim-circuito-pieza" />
          <text x={296} y={112} textAnchor="end">{num(o.salida, 2)} V</text>
          {inversor && <><Cable d={`M30 ${yMenos}H150M150 ${yMas}H125V150M115 150h20`} /><Resistencia x={80} y={yMenos} /></>}
          {conf === 'no-inversor' && <><Cable d={`M30 ${yMas}H150M150 ${yMenos}H60V160M50 160h20`} /><Resistencia x={60} y={115} vertical /></>}
          {conf === 'seguidor' && <Cable d={`M30 ${yMas}H150M150 ${yMenos}H130V30H260V95`} />}
          {conf === 'comparador' && <><Cable d={`M30 ${yMas}H150M150 ${yMenos}H125V150M115 150h20`} /><text x={118} y={165} textAnchor="end" className="sim-circuito-chico">0 V</text></>}
          {conR && <><Cable d={`M125 ${yMenos}V30H260V95`} /><Resistencia x={192} y={30} /><text x={192} y={17} textAnchor="middle">Rf {prefijo(rf, 'Ω')}</text></>}
          {inversor && <text x={80} y={yMenos - 14} textAnchor="middle">Re {prefijo(re, 'Ω')}</text>}
          {conf === 'no-inversor' && <text x={74} y={140}>Re {prefijo(re, 'Ω')}</text>}
          <circle cx={30} cy={inversor ? yMenos : yMas} r={3.5} className="sim-circuito-pieza" />
          <text x={12} y={(inversor ? yMenos : yMas) + 20}>{num(vin, 2)} V</text>
        </svg>
        <Grafica
          etiqueta={`Salida contra entrada, recortada entre menos ${corto(va)} y ${corto(va)} volts. Punto actual: ${num(vin, 2)} volts de entrada, ${num(o.salida, 2)} de salida.`}
          x={{ min: -5, max: 5, marcas: [-5, -2.5, 0, 2.5, 5], formato: (v) => corto(v, 1), titulo: 'entrada (V)' }}
          y={{ min: -va * 1.2, max: va * 1.2, marcas: marcasLineales(-va, va, 4), formato: (v) => corto(v, 1), titulo: 'salida (V)' }}
          series={[{ puntos: recta, color: 'var(--color-area)' }]}
          guias={[{ y: va, texto: '+V' }, { y: -va, texto: '−V' }]}
          marcas={[{ x: vin, y: o.salida }]}
        />
      </div>
      <div className="sim-controles sim-circuito-controles">
        <Selector etiqueta="Configuración" clave="configuracion" valor={conf} onChange={setConf} opciones={[
          { valor: 'inversor', texto: 'Inversor' }, { valor: 'no-inversor', texto: 'No inversor' },
          { valor: 'seguidor', texto: 'Seguidor' }, { valor: 'comparador', texto: 'Comparador' },
        ]} />
        <Slider etiqueta="Entrada" clave="entrada" valor={vin} min={-5} max={5} paso={0.1} formato={(x) => `${num(x, 1)} V`} onChange={setVin} />
        <SliderLog etiqueta="R de entrada (Re)" clave="rEntrada" valor={re} min={100} max={1e6} formato={(x) => prefijo(x, 'Ω')} onChange={setRe} deshabilitado={!conR} />
        <SliderLog etiqueta="R de realimentación (Rf)" clave="rRealimentacion" valor={rf} min={100} max={1e6} formato={(x) => prefijo(x, 'Ω')} onChange={setRf} deshabilitado={!conR} />
        <Slider etiqueta="Alimentación (±)" clave="alimentacion" valor={va} min={3} max={12} paso={0.5} formato={(x) => `±${corto(x)} V`} onChange={setVa} />
      </div>
      <Lecturas items={[
        { clave: 'ganancia', etiqueta: 'Ganancia', valor: o.ganancia === null ? '—' : corto(o.ganancia, 2) },
        { clave: 'salida-v', etiqueta: 'Salida', valor: fijo(o.salida, 2), unidad: 'V' },
        { clave: 'saturado', etiqueta: '¿Saturado?', valor: o.saturado ? 'sí' : 'no', tono: o.saturado && conf !== 'comparador' ? 'alerta' : undefined },
      ]} />
      <Aviso>{o.saturado && conf !== 'comparador' && `Debería salir ${num(o.ideal, 2)} V, pero no puede pasarse de la alimentación: se recorta en ${num(o.salida, 2)} V.`}</Aviso>
      <p className="sim-nota">Operacional ideal: un chip real se recorta un poco antes de la alimentación.</p>
    </div>
  );
}
