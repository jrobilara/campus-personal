// Serie de Fourier: la onda ideal, la suma de los primeros armónicos y el tamaño de cada uno.
import { useMemo, useState } from 'react';
import { Leyenda, Lecturas, Selector, Slider } from '../ui';
import { num } from '../formato';
import { SliderLog } from '../circuito/comun';
import { fijo, prefijo } from '../circuito/formato';
import Grafica from '../circuito/grafica';
import { ARMONICOS_MAX, espectro, ondaIdeal, sumaArmonicos, type Onda } from './calculo';

const PUNTOS = 600;
const curva = (f: (u: number) => number): [number, number][] =>
  Array.from({ length: PUNTOS + 1 }, (_, i) => { const u = (2 * i) / PUNTOS; return [u, f(u)]; });

export default function ModoEspectro(props: { onda: Onda; armonicos: number; frecuencia: number }) {
  const [onda, setOnda] = useState(props.onda);
  const [n, setN] = useState(props.armonicos);
  const [f, setF] = useState(props.frecuencia);
  const e = useMemo(() => espectro(onda, n), [onda, n]);
  const ondas = useMemo(() => ({ ideal: curva((u) => ondaIdeal(onda, u)), suma: curva((u) => sumaArmonicos(onda, n, u)) }), [onda, n]);

  return (
    <div className="sim-cuerpo" data-modo="espectro">
      <div className="sim-lienzo sim-senal-par">
        <div>
          <p className="sim-circuito-titulo">En el tiempo: 2 períodos de {prefijo(1 / f, 's')}</p>
          <Grafica
            etiqueta={`Onda ${onda} ideal y la suma de los armónicos hasta el ${n}. El pico de la suma llega a ${num(e.pico, 2)}.`}
            x={{ min: 0, max: 2, marcas: [0, 0.5, 1, 1.5, 2], formato: (v) => num(v, v % 1 ? 1 : 0), titulo: 'períodos' }}
            y={{ min: -1.45, max: 1.45, marcas: [-1, 0, 1], formato: (v) => String(v), titulo: 'amplitud' }}
            series={[{ puntos: ondas.ideal, color: 'var(--suave)', guiones: true, grosor: 1.5 }, { puntos: ondas.suma, color: 'var(--color-area)' }]}
          />
          <Leyenda items={[{ color: 'var(--suave)', texto: 'onda ideal', trazo: 'guiones' }, { color: 'var(--color-area)', texto: 'suma de armónicos', trazo: 'continuo' }]} />
        </div>
        <div>
          <p className="sim-circuito-titulo">En frecuencia: cuánto pesa cada armónico</p>
          <Grafica
            etiqueta={`Espectro: ${e.componentes} componentes no nulas, separadas de a ${prefijo(f, 'hercios')} como mínimo.`}
            x={{ min: 0, max: ARMONICOS_MAX + 1, marcas: [0, 10, 20, 30, 40], formato: (k) => prefijo(k * f, 'Hz'), titulo: 'frecuencia' }}
            y={{ min: 0, max: 1.35, marcas: [0, 0.5, 1], formato: (v) => num(v, 1), titulo: 'amplitud' }}
            series={e.coeficientes.flatMap((b, i) => (b ? [{ puntos: [[i + 1, 0], [i + 1, Math.abs(b)]] as [number, number][], color: 'var(--color-area)', grosor: 3 }] : []))}
          />
        </div>
      </div>
      <div className="sim-controles sim-circuito-controles">
        <Selector etiqueta="Forma de onda" clave="onda" valor={onda} onChange={setOnda}
          opciones={[{ valor: 'cuadrada', texto: 'Cuadrada' }, { valor: 'triangular', texto: 'Triangular' }, { valor: 'diente', texto: 'Diente de sierra' }]} />
        <Slider etiqueta="Armónicos hasta el" clave="armonicos" valor={n} min={1} max={ARMONICOS_MAX} paso={1} onChange={setN} />
        <SliderLog etiqueta="Frecuencia" clave="frecuencia" valor={f} min={1} max={20000} formato={(v) => prefijo(v, 'Hz', 4)} onChange={setF} />
      </div>
      <Lecturas items={[
        { clave: 'componentes', etiqueta: 'Componentes no nulas', valor: e.componentes },
        { clave: 'potencia-pct', etiqueta: 'Potencia que juntan', valor: fijo(e.potenciaPct, 2), unidad: '%' },
        { clave: 'error-rms', etiqueta: 'Error eficaz (RMS)', valor: num(e.errorRms, 4) },
        { clave: 'pico', etiqueta: 'Pico de la suma', valor: num(e.pico, 4) },
        { clave: 'thd-pct', etiqueta: 'Distorsión (THD) de la onda ideal', valor: fijo(e.thdPct, 2), unidad: '%' },
      ]} />
      <p className="sim-nota">La THD compara todos los armónicos de la onda ideal con el primero: no cambia cuando sumás más o menos.</p>
    </div>
  );
}
