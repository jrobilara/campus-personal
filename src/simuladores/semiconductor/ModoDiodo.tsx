import { useState } from 'react';
import { Leyenda, Lecturas, Slider } from '../ui';
import { num } from '../formato';
import { Aviso, SliderLog } from '../circuito/comun';
import { Cable, Fuente, Led, Resistencia } from '../circuito/dibujo';
import { corto, fijo, prefijo } from '../circuito/formato';
import Grafica, { marcasLineales } from '../circuito/grafica';
import { corrienteDiodo, diodo, IS, VT } from './calculo';

export default function ModoDiodo(props: { tension: number; resistencia: number }) {
  const [vf, setVf] = useState(props.tension);
  const [r, setR] = useState(props.resistencia);
  const d = diodo(vf, r);
  const i = Math.abs(d.i) < 1e-9 ? 0 : d.i;
  // Ventana: en directa alcanza con 0 a 1 V; en inversa se abre hacia la izquierda.
  const xMin = Math.min(0, vf), xMax = 1;
  const yMax = Math.max(vf / r, 1e-3) * 1.15;
  const curva: [number, number][] = Array.from({ length: 241 }, (_, k) => {
    const v = xMin + ((xMax - xMin) * k) / 240;
    return [v, Math.min(corrienteDiodo(v), yMax * 2)];
  });
  const recta: [number, number][] = [[xMin, (vf - xMin) / r], [xMax, (vf - xMax) / r]];
  const pot = vf > 0 ? i * i * r : 0;

  return (
    <div className="sim-cuerpo" data-modo="diodo">
      <div className="sim-lienzo sim-semiconductor-par">
        <svg viewBox="0 0 320 170" className="sim-circuito-svg" role="img"
          aria-label={`Fuente de ${corto(vf)} volts, resistencia de ${prefijo(r, 'ohms')} y un diodo en serie. El diodo ${d.conduce ? 'conduce' : 'no conduce'}.`}>
          <Cable d="M50 85V30H260V150H50Z" />
          <Fuente x={50} y={85} />
          <Resistencia x={155} y={30} />
          <Led x={260} y={90} brillo={0} quemado={false} comun />
          <text x={72} y={89}>{prefijo(vf, 'V')}</text>
          <text x={155} y={18} textAnchor="middle">{prefijo(r, 'Ω')}</text>
          <text x={236} y={94} textAnchor="end">diodo {num(d.v, 2)} V</text>
          <text x={155} y={140} textAnchor="middle">I = {prefijo(i, 'A')}</text>
        </svg>
        <Grafica
          etiqueta={`Curva corriente contra tensión del diodo y recta de carga. Se cruzan en ${num(d.v, 3)} volts y ${prefijo(i, 'amperes')}.`}
          x={{ min: xMin, max: xMax, marcas: marcasLineales(xMin, xMax, 4), formato: (v) => corto(v), titulo: 'tensión en el diodo (V)' }}
          y={{ min: -yMax * 0.08, max: yMax, marcas: marcasLineales(0, yMax / 1.15, 4), formato: (v) => prefijo(v, 'A', 2), titulo: 'corriente' }}
          series={[{ puntos: curva, color: 'var(--color-area)' }, { puntos: recta, color: 'var(--sf-naranja)', guiones: true }]}
          marcas={[{ x: d.v, y: i }]}
        />
      </div>
      <Leyenda items={[
        { color: 'var(--color-area)', texto: 'diodo', trazo: 'continuo' },
        { color: 'var(--sf-naranja)', texto: 'recta de carga: (V − Vd) / R', trazo: 'guiones' },
      ]} />
      <div className="sim-controles sim-circuito-controles">
        <Slider etiqueta="Tensión de la fuente" clave="tension" valor={vf} min={-5} max={12} paso={0.5} formato={(k) => `${corto(k)} V`} onChange={setVf} />
        <SliderLog etiqueta="Resistencia" clave="resistencia" valor={r} min={10} max={10000} formato={(k) => prefijo(k, 'Ω')} onChange={setR} />
      </div>
      <Lecturas items={[
        { clave: 'v-diodo', etiqueta: 'Tensión en el diodo', valor: num(d.v, 3), unidad: 'V' },
        { clave: 'i-ma', etiqueta: 'Corriente', valor: num(i * 1000, 2), unidad: 'mA' },
        { clave: 'conduce', etiqueta: '¿Conduce?', valor: d.conduce ? 'sí' : 'no' },
      ]} />
      <Aviso tono="aviso">{vf < 0 && 'En inversa no conduce (salvo una corriente de fuga despreciable).'}</Aviso>
      <Aviso>{pot > 0.25 && `La resistencia disipa ${prefijo(pot, 'W')}: una común de 1/4 W se quema.`}</Aviso>
      <p className="sim-nota">Modelo: I = Is (e^(V/Vt) − 1), con Is = {fijo(IS * 1e12, 0)} pA y Vt = {num(VT * 1000, 2)} mV. No incluye la ruptura en inversa.</p>
    </div>
  );
}
