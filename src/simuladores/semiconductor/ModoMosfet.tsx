import { useState } from 'react';
import { Leyenda, Lecturas, Slider } from '../ui';
import { num } from '../formato';
import { Aviso, SliderLog } from '../circuito/comun';
import { Cable, Resistencia } from '../circuito/dibujo';
import { corto, fijo, prefijo } from '../circuito/formato';
import Grafica, { marcasLineales } from '../circuito/grafica';
import { corrienteMosfet, mosfet } from './calculo';

export default function ModoMosfet(props: { tensionPuerta: number; tensionUmbral: number; k: number; tensionFuente: number; resistencia: number }) {
  const [vg, setVg] = useState(props.tensionPuerta);
  const [vt, setVt] = useState(props.tensionUmbral);
  const [k, setK] = useState(props.k);
  const [vf, setVf] = useState(props.tensionFuente);
  const [r, setR] = useState(props.resistencia);
  const m = mosfet(vg, vt, k, vf, r);
  const iMax = vf / r;
  const ov = vg - vt;
  const curva: [number, number][] = Array.from({ length: 121 }, (_, n) => {
    const vds = (vf * n) / 120;
    return [vds, corrienteMosfet(ov, vds, k)];
  });
  const potencia: [number, number][] = Array.from({ length: 241 }, (_, n) => {
    const x = (12 * n) / 240;
    return [x, mosfet(x, vt, k, vf, r).p];
  });
  const pTope = Math.max((vf * vf) / (4 * r), 1e-3) * 1.15;
  const vCarga = vf - m.vds;

  return (
    <div className="sim-cuerpo" data-modo="mosfet">
      <div className="sim-lienzo">
        <svg viewBox="0 0 320 190" className="sim-circuito-svg" role="img"
          aria-label={`Llave de lado bajo: fuente de ${corto(vf)} volts, carga de ${prefijo(r, 'ohms')} y MOSFET con ${corto(vg)} volts en la puerta. Región ${m.region}, circulan ${prefijo(m.i, 'amperes')}.`}>
          <Cable d="M200 20V36M200 72V95M200 135V165" />
          <Cable d="M185 99V108M185 111V119M185 122V131M200 95V104H185M200 135V126H185M185 115H200V126" />
          <path d="M186 115l7 -4v8z" fill="var(--tinta)" />
          <Cable d="M175 100V130M175 115H90" />
          <path className="sim-circuito-cable" d="M178 20h44M188 165h24M193 170h14M197 175h6" />
          <Resistencia x={200} y={54} vertical />
          <circle cx={200} cy={115} r={30} fill="none" className="sim-circuito-guia" />
          <text x={200} y={13} textAnchor="middle">+{corto(vf)} V</text>
          <text x={214} y={52}>carga {prefijo(r, 'Ω')}</text>
          <text x={214} y={66} className="sim-circuito-chico">le llegan {num(vCarga, 2)} V</text>
          <text x={82} y={119} textAnchor="end">puerta {num(vg, 1)} V</text>
          <text x={238} y={111}>I {prefijo(m.i, 'A')}</text>
          <text x={238} y={126} className="sim-circuito-chico">Vds {corto(m.vds, 2)} V</text>
          <text x={160} y={186} textAnchor="middle">{m.region === 'corte' ? 'llave abierta' : m.region === 'óhmica' ? 'llave cerrada' : 'a medio abrir'}</text>
        </svg>
      </div>
      <div className="sim-lienzo sim-semiconductor-par">
        <div>
          <p className="sim-circuito-titulo">Curva del MOSFET y recta de la carga</p>
          <Grafica
            etiqueta={`Corriente contra tensión drenador-fuente. El punto de trabajo está en ${corto(m.vds, 3)} volts y ${prefijo(m.i, 'amperes')}.`}
            x={{ min: 0, max: vf, marcas: marcasLineales(0, vf, 4), formato: (v) => corto(v, 1), titulo: 'Vds (V)' }}
            y={{ min: -iMax * 0.04, max: iMax * 1.2, marcas: marcasLineales(0, iMax, 4), formato: (v) => prefijo(v, 'A'), titulo: 'corriente' }}
            series={[{ puntos: curva, color: 'var(--color-area)' }, { puntos: [[0, iMax], [vf, 0]], color: 'var(--sf-naranja)', guiones: true }]}
            marcas={[{ x: m.vds, y: m.i }]}
          />
          <Leyenda items={[
            { color: 'var(--color-area)', texto: 'MOSFET con esta puerta', trazo: 'continuo' },
            { color: 'var(--sf-naranja)', texto: 'recta de la carga', trazo: 'guiones' },
          ]} />
        </div>
        <div>
          <p className="sim-circuito-titulo">Cuánto se calienta según la puerta</p>
          <Grafica
            etiqueta={`Potencia que disipa el MOSFET según la tensión de puerta. Con ${corto(vg)} volts disipa ${prefijo(m.p, 'watts')}.`}
            x={{ min: 0, max: 12, marcas: [0, 2, 4, 6, 8, 10, 12], formato: (v) => String(v), titulo: 'tensión de puerta (V)' }}
            y={{ min: -pTope * 0.04, max: pTope, marcas: marcasLineales(0, pTope / 1.15, 4), formato: (v) => prefijo(v, 'W'), titulo: 'potencia en el MOSFET' }}
            series={[{ puntos: potencia, color: 'var(--mal)' }]}
            marcas={[{ x: vg, y: m.p }]}
          />
        </div>
      </div>
      <div className="sim-controles sim-circuito-controles">
        <Slider etiqueta="Tensión de puerta" clave="tensionPuerta" valor={vg} min={0} max={12} paso={0.1} formato={(x) => `${num(x, 1)} V`} onChange={setVg} />
        <Slider etiqueta="Tensión de umbral" clave="tensionUmbral" valor={vt} min={0.5} max={4} paso={0.1} formato={(x) => `${num(x, 1)} V`} onChange={setVt} />
        <SliderLog etiqueta="Constante k" clave="k" valor={k} min={0.01} max={5} formato={(x) => `${corto(x)} A/V²`} onChange={setK} />
        <Slider etiqueta="Tensión de la fuente" clave="tensionFuente" valor={vf} min={3} max={12} paso={0.5} formato={(x) => `${corto(x)} V`} onChange={setVf} />
        <SliderLog etiqueta="Resistencia de la carga" clave="resistencia" valor={r} min={1} max={10000} formato={(x) => prefijo(x, 'Ω')} onChange={setR} />
      </div>
      <Lecturas items={[
        { clave: 'region', etiqueta: 'Región', valor: m.region, tono: m.region === 'saturación' ? 'alerta' : undefined },
        { clave: 'i-ma', etiqueta: 'Corriente', valor: fijo(m.i * 1000, 2), unidad: 'mA' },
        { clave: 'v-ds', etiqueta: 'Vds', valor: corto(m.vds, 3), unidad: 'V' },
        { clave: 'p-mosfet-mw', etiqueta: 'Calor en el MOSFET', valor: fijo(m.p * 1000, 1), unidad: 'mW' },
      ]} />
      <Aviso tono="aviso">{m.region === 'corte' && `No llega a conducir: la puerta (${num(vg, 1)} V) no supera el umbral (${num(vt, 1)} V).`}</Aviso>
      <Aviso>{m.region === 'saturación' && 'Conduce a medias: le queda bastante tensión encima y se calienta. Como llave, acá no hay que quedarse.'}</Aviso>
      <Aviso tono="ok">{m.region === 'óhmica' && 'Conduce como llave cerrada: casi toda la tensión va a la carga.'}</Aviso>
    </div>
  );
}
