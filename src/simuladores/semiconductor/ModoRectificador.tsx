import { useState } from 'react';
import { Leyenda, Lecturas, Selector, Slider } from '../ui';
import { Aviso, SliderLog } from '../circuito/comun';
import { corto, fijo, prefijo } from '../circuito/formato';
import Grafica, { marcasLineales } from '../circuito/grafica';
import { ondaRectificada, rectificador, type TipoRect } from './calculo';

export default function ModoRectificador(props: { tensionEficaz: number; tipo: TipoRect; capacidadUf: number; corrienteMa: number }) {
  const [v, setV] = useState(props.tensionEficaz);
  const [tipo, setTipo] = useState(props.tipo);
  const [c, setC] = useState(props.capacidadUf);
  const [ma, setMa] = useState(props.corrienteMa);
  const x = rectificador(v, tipo, c, ma);
  const w = ondaRectificada(v, tipo, c, ma);
  const pts = (k: 'entrada' | 'rectificada' | 'salida'): [number, number][] => w.map((p) => [p.t, p[k]]);
  const excesivo = x.ondulacion > x.vPicoSalida * 0.5;

  return (
    <div className="sim-cuerpo" data-modo="rectificador">
      <div className="sim-lienzo">
        <Grafica
          alto={220}
          etiqueta={`Rectificador ${tipo}: entrada senoidal de ${corto(x.vPico)} volts de pico, salida con pico de ${corto(x.vPicoSalida)} volts y ondulación de ${corto(x.ondulacion)} volts.`}
          x={{ min: 0, max: 40, marcas: [0, 10, 20, 30, 40], formato: (t) => String(t), titulo: 'tiempo (ms), red de 50 Hz' }}
          y={{ min: -x.vPico * 1.1, max: x.vPico * 1.15, marcas: marcasLineales(-x.vPico, x.vPico, 4), formato: (y) => corto(y, 0), titulo: 'tensión (V)' }}
          series={[
            { puntos: pts('entrada'), color: 'var(--suave)', guiones: true, grosor: 1.2 },
            { puntos: pts('rectificada'), color: 'var(--sf-naranja)', grosor: 1.5 },
            { puntos: pts('salida'), color: 'var(--color-area)', grosor: 2.5 },
          ]}
        />
      </div>
      <Leyenda items={[
        { color: 'var(--suave)', texto: 'entrada alterna', trazo: 'guiones' },
        { color: 'var(--sf-naranja)', texto: 'rectificada', trazo: 'continuo' },
        { color: 'var(--color-area)', texto: 'salida con capacitor', trazo: 'continuo' },
      ]} />
      <div className="sim-controles sim-circuito-controles">
        <Selector etiqueta="Tipo" clave="tipo" valor={tipo} onChange={setTipo}
          opciones={[{ valor: 'puente', texto: 'Puente (4 diodos)' }, { valor: 'media-onda', texto: 'Media onda (1 diodo)' }]} />
        <Slider etiqueta="Capacidad del filtro" clave="capacidadUf" valor={c} min={0} max={4700} paso={10} formato={(k) => `${corto(k)} µF`} onChange={setC} />
        <SliderLog etiqueta="Corriente de la carga" clave="corrienteMa" valor={ma} min={1} max={1000} formato={(k) => prefijo(k / 1000, 'A')} onChange={setMa} />
        <Slider etiqueta="Tensión eficaz de entrada" clave="tensionEficaz" valor={v} min={3} max={12} paso={0.5} formato={(k) => `${corto(k)} V`} onChange={setV} />
      </div>
      <Lecturas items={[
        { clave: 'v-pico', etiqueta: 'Pico de entrada', valor: fijo(x.vPico, 2), unidad: 'V' },
        { clave: 'v-pico-salida', etiqueta: 'Pico de salida', valor: fijo(x.vPicoSalida, 2), unidad: 'V' },
        { clave: 'ondulacion-v', etiqueta: 'Ondulación (rizado)', valor: fijo(x.ondulacion, 2), unidad: 'V', tono: excesivo ? 'alerta' : undefined },
      ]} />
      <Aviso tono="aviso">{excesivo && (c === 0 ? 'Sin capacitor la salida cae hasta cero en cada ciclo: la ondulación es el pico entero.' : 'Rizado enorme: con esta corriente el capacitor se vacía casi del todo entre pico y pico.')}</Aviso>
      <p className="sim-nota">Modelo: cada diodo cae 0,7 V y la ondulación se estima con ΔV ≈ I / (f · C).</p>
    </div>
  );
}
