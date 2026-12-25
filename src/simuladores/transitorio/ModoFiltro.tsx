import { useState } from 'react';
import { Boton, Botones, Leyenda, Lecturas, Selector } from '../ui';
import { num } from '../formato';
import { BotonSuave, SliderLog } from '../circuito/comun';
import { corto, fijo, prefijo } from '../circuito/formato';
import Grafica from '../circuito/grafica';
import { filtro, frecuenciaCorte, type TipoFiltro } from './calculo';

const F_MIN = 1, F_MAX = 1e6, DB_MIN = -60;
/** "1 vez", "10 veces", "0,63 veces": sin ceros de relleno, que "1,000" se lee como mil. */
const veces = (x: number) => {
  const t = corto(x, x < 10 ? 2 : 1);
  return `${t} ${t === '1' ? 'vez' : 'veces'}`;
};

export default function ModoFiltro(props: { tipo: TipoFiltro; resistencia: number; capacidadNf: number; frecuencia: number }) {
  const [tipo, setTipo] = useState(props.tipo);
  const [r, setR] = useState(props.resistencia);
  const [c, setC] = useState(props.capacidadNf);
  const [f, setF] = useState(props.frecuencia);
  const fc = frecuenciaCorte(r, c);
  const g = filtro(tipo, f, fc);
  const acotar = (v: number) => Math.min(F_MAX, Math.max(F_MIN, v));

  const bode: [number, number][] = Array.from({ length: 181 }, (_, i) => {
    const x = F_MIN * (F_MAX / F_MIN) ** (i / 180);
    return [x, Math.max(DB_MIN - 5, filtro(tipo, x, fc).db)];
  });
  // Dos períodos de la señal de entrada (amplitud 1) y de la salida, con su desfasaje.
  const onda = (a: number, fase: number): [number, number][] => Array.from({ length: 121 }, (_, i) => {
    const t = (2 * i) / 120;
    return [t, a * Math.sin(2 * Math.PI * t + (fase * Math.PI) / 180)];
  });

  return (
    <div className="sim-cuerpo" data-modo="filtro">
      <div className="sim-lienzo sim-transitorio-par">
        <div>
          <p className="sim-circuito-titulo">Cuánto pasa en cada frecuencia</p>
          <Grafica
            etiqueta={`Respuesta en frecuencia de un filtro ${tipo} con corte en ${prefijo(fc, 'hercios')}. En ${prefijo(f, 'hercios')} la ganancia es ${num(g.db, 2)} decibeles.`}
            x={{ min: F_MIN, max: F_MAX, log: true, marcas: [1, 10, 100, 1000, 1e4, 1e5, 1e6], formato: (v) => prefijo(v, '', 1).trim(), titulo: 'frecuencia (Hz)' }}
            y={{ min: DB_MIN, max: 5, marcas: [0, -20, -40, -60], formato: (v) => String(v), titulo: 'ganancia (dB)' }}
            series={[{ puntos: bode, color: 'var(--color-area)' }]}
            guias={[...(fc >= F_MIN && fc <= F_MAX ? [{ x: fc, texto: 'fc' }] : []), { y: -3.01, texto: '−3 dB', abajo: true, alFinal: tipo === 'pasa-altos' }]}
            marcas={[{ x: f, y: Math.max(DB_MIN, g.db) }]}
          />
        </div>
        <div>
          <p className="sim-circuito-titulo">Entrada y salida (2 períodos de {prefijo(1 / f, 's')})</p>
          <Grafica
            etiqueta={`La salida tiene ${num(g.ganancia * 100, 1)} por ciento de la amplitud de la entrada y un desfasaje de ${num(g.fase, 1)} grados.`}
            x={{ min: 0, max: 2, marcas: [0, 0.5, 1, 1.5, 2], formato: (v) => num(v, v % 1 ? 1 : 0), titulo: 'períodos' }}
            y={{ min: -1.15, max: 1.15, marcas: [-1, 0, 1], formato: (v) => String(v), titulo: 'amplitud (entrada = 1)' }}
            series={[{ puntos: onda(1, 0), color: 'var(--suave)', guiones: true, grosor: 1.5 }, { puntos: onda(g.ganancia, g.fase), color: 'var(--color-area)' }]}
          />
          <Leyenda items={[{ color: 'var(--suave)', texto: 'entrada', trazo: 'guiones' }, { color: 'var(--color-area)', texto: 'salida', trazo: 'continuo' }]} />
        </div>
      </div>
      <Botones>
        <Boton clave="ir-a-fc" onClick={() => setF(acotar(fc))}>Ir a la frecuencia de corte</Boton>
        <BotonSuave clave="por-diez" onClick={() => setF(acotar(f * 10))} apagado={f >= F_MAX}>× 10</BotonSuave>
        <BotonSuave clave="sobre-diez" onClick={() => setF(acotar(f / 10))} apagado={f <= F_MIN}>÷ 10</BotonSuave>
      </Botones>
      <div className="sim-controles sim-circuito-controles">
        <Selector etiqueta="Tipo" clave="tipo" valor={tipo} onChange={setTipo}
          opciones={[{ valor: 'pasa-bajos', texto: 'Pasa-bajos' }, { valor: 'pasa-altos', texto: 'Pasa-altos' }]} />
        <SliderLog etiqueta="Frecuencia" clave="frecuencia" valor={f} min={F_MIN} max={F_MAX} formato={(v) => prefijo(v, 'Hz', 4)} onChange={setF} />
        <SliderLog etiqueta="Resistencia" clave="resistencia" valor={r} min={10} max={1e6} formato={(v) => prefijo(v, 'Ω')} onChange={setR} />
        <SliderLog etiqueta="Capacidad" clave="capacidadNf" valor={c} min={0.1} max={1e5} formato={(v) => prefijo(v * 1e-9, 'F')} onChange={setC} />
      </div>
      <Lecturas items={[
        { clave: 'fc-hz', etiqueta: 'Frecuencia de corte', valor: fijo(fc, 2), unidad: 'Hz' },
        { clave: 'ganancia', etiqueta: 'Ganancia', valor: fijo(g.ganancia, 3) },
        { clave: 'ganancia-db', etiqueta: 'Ganancia en dB', valor: num(g.db, 2), unidad: 'dB' },
        { clave: 'fase-grados', etiqueta: 'Desfasaje', valor: num(g.fase, 1), unidad: '°' },
      ]} />
      <p className="sim-nota">Frecuencia actual: {veces(f / fc)} la de corte.</p>
    </div>
  );
}
