import { useState } from 'react';
import { Botones, Leyenda, Lecturas, Slider } from '../ui';
import { num } from '../formato';
import { Aviso, BotonSuave, SliderLog } from '../circuito/comun';
import { corto, fijo, prefijo } from '../circuito/formato';
import Grafica from '../circuito/grafica';
import { rlc } from './calculo';
import Fasores from './fasores';
import { onda } from './onda';

const F_MIN = 1, F_MAX = 10000;

export default function ModoRlc(props: { tensionEficaz: number; resistencia: number; inductanciaMh: number; capacidadUf: number; frecuencia: number }) {
  const [v, setV] = useState(props.tensionEficaz);
  const [r, setR] = useState(props.resistencia);
  const [l, setL] = useState(props.inductanciaMh);
  const [c, setC] = useState(props.capacidadUf);
  const [f, setF] = useState(props.frecuencia);
  const x = rlc(v, r, l, c, f);
  const f0EnRango = x.f0 >= F_MIN && x.f0 <= F_MAX;
  const resonancia = Math.abs(x.xl - x.xc) < r * 0.01;
  // La corriente se dibuja contra la máxima posible (V/R, en resonancia): así se ve cuánto crece.
  const rel = x.i / (v / r);
  const quien = resonancia ? 'en fase: resonancia' : x.fase > 0 ? 'la corriente atrasa (manda la bobina)' : 'la corriente adelanta (manda el capacitor)';

  return (
    <div className="sim-cuerpo" data-modo="rlc">
      <div className="sim-lienzo sim-alterna-par">
        <Grafica
          etiqueta={`Tensión y corriente en el tiempo: ${quien}, desfasaje de ${num(Math.abs(x.fase), 1)} grados.`}
          x={{ min: 0, max: 2, marcas: [0, 0.5, 1, 1.5, 2], formato: (t) => prefijo(t / f, 's', 2), titulo: 'tiempo' }}
          y={{ min: -1.15, max: 1.15, marcas: [-1, 0, 1], formato: () => '', titulo: 'v y i (escaladas)' }}
          series={[{ puntos: onda(1, 0), color: 'var(--color-area)' }, { puntos: onda(rel, -x.fase), color: 'var(--sf-naranja)', guiones: true }]}
        />
        <Fasores etiqueta={`Fasores de tensión y corriente: ${quien}.`} fasores={[
          { nombre: 'V', modulo: 1, angulo: 0, color: 'var(--color-area)' },
          { nombre: 'I', modulo: rel * 0.8, angulo: -x.fase, color: 'var(--sf-naranja)', guiones: true },
        ]} />
      </div>
      <Leyenda items={[
        { color: 'var(--color-area)', texto: 'tensión de la fuente', trazo: 'continuo' },
        { color: 'var(--sf-naranja)', texto: 'corriente (1 = V/R)', trazo: 'guiones' },
      ]} />
      <Botones>
        <BotonSuave clave="resonancia" apagado={!f0EnRango} onClick={() => setF(x.f0)}>Ir a resonancia</BotonSuave>
      </Botones>
      <div className="sim-controles sim-circuito-controles">
        <SliderLog etiqueta="Frecuencia" clave="frecuencia" valor={f} min={F_MIN} max={F_MAX} formato={(k) => prefijo(k, 'Hz', 4)} onChange={setF} />
        <SliderLog etiqueta="Resistencia" clave="resistencia" valor={r} min={1} max={10000} formato={(k) => prefijo(k, 'Ω')} onChange={setR} />
        <SliderLog etiqueta="Inductancia" clave="inductanciaMh" valor={l} min={0.1} max={10000} formato={(k) => prefijo(k * 1e-3, 'H')} onChange={setL} />
        <SliderLog etiqueta="Capacidad" clave="capacidadUf" valor={c} min={0.01} max={4700} formato={(k) => prefijo(k * 1e-6, 'F')} onChange={setC} />
        <Slider etiqueta="Tensión eficaz" clave="tensionEficaz" valor={v} min={1} max={24} paso={0.5} formato={(k) => `${corto(k)} V`} onChange={setV} />
      </div>
      <Lecturas items={[
        { clave: 'xl', etiqueta: 'Reactancia inductiva XL', valor: fijo(x.xl, 2), unidad: 'Ω' },
        { clave: 'xc', etiqueta: 'Reactancia capacitiva XC', valor: fijo(x.xc, 2), unidad: 'Ω' },
        { clave: 'z', etiqueta: 'Impedancia Z', valor: fijo(x.z, 2), unidad: 'Ω' },
        { clave: 'i-ma', etiqueta: 'Corriente eficaz', valor: fijo(x.i * 1000, 2), unidad: 'mA' },
        { clave: 'fase-grados', etiqueta: 'Fase (tensión respecto de corriente)', valor: num(x.fase, 1), unidad: '°' },
        { clave: 'f0-hz', etiqueta: 'Frecuencia de resonancia', valor: fijo(x.f0, 2), unidad: 'Hz' },
      ]} />
      <Aviso tono="ok">{resonancia && 'Resonancia: XL y XC se cancelan, Z queda igual a R y la corriente es la máxima.'}</Aviso>
      <Aviso tono="aviso">{!f0EnRango && `La resonancia (${prefijo(x.f0, 'Hz')}) queda fuera del rango de este control.`}</Aviso>
    </div>
  );
}
