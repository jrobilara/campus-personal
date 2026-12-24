import { useState } from 'react';
import { Interruptor, Leyenda, Lecturas, Slider } from '../ui';
import { Aviso, SliderLog } from '../circuito/comun';
import { corto, fijo, prefijo } from '../circuito/formato';
import Grafica from '../circuito/grafica';
import { trifasica } from './calculo';
import Fasores from './fasores';
import { COLORES_FASE, onda } from './onda';

const NOMBRES = ['1', '2', '3'];
const INICIAL = 48.4;
type Cargas = [number | null, number | null, number | null];

export default function ModoTrifasica(props: { tensionFase: number; resistencias: Cargas }) {
  const [v, setV] = useState(props.tensionFase);
  const [ohms, setOhms] = useState(() => props.resistencias.map((r) => r ?? INICIAL));
  const [puesta, setPuesta] = useState(() => props.resistencias.map((r) => r !== null));
  const t = trifasica(v, ohms.map((r, k) => (puesta[k] ? r : null)));
  const iMax = Math.max(...t.corrientes, t.neutro, 1e-9);

  return (
    <div className="sim-cuerpo" data-modo="trifasica">
      <div className="sim-lienzo sim-alterna-par">
        <Grafica
          etiqueta={`Corrientes de las tres fases desfasadas 120 grados: ${t.corrientes.map((i, k) => `fase ${k + 1}, ${fijo(i, 2)} amperes`).join('; ')}. Neutro ${fijo(t.neutro, 2)} amperes.`}
          x={{ min: 0, max: 2, marcas: [0, 0.5, 1, 1.5, 2], formato: (p) => corto(p, 1), titulo: 'períodos' }}
          y={{ min: -iMax * 1.5, max: iMax * 1.5, marcas: [-iMax, 0, iMax], formato: (a) => corto(a, 1), titulo: 'corriente eficaz (A)' }}
          series={[
            ...t.corrientes.map((i, k) => ({ puntos: onda(i, -120 * k), color: COLORES_FASE[k]! })),
            { puntos: onda(t.neutro, t.neutroFase), color: 'var(--tinta)', guiones: true },
          ]}
        />
        <Fasores etiqueta="Fasores de las corrientes de fase y del neutro, separados 120 grados." fasores={[
          ...t.corrientes.map((i, k) => ({ nombre: `I${k + 1}`, modulo: (i / iMax) * 0.85, angulo: -120 * k, color: COLORES_FASE[k]! })),
          { nombre: 'IN', modulo: (t.neutro / iMax) * 0.85, angulo: t.neutroFase, color: 'var(--tinta)', guiones: true },
        ]} />
      </div>
      <Leyenda items={[
        ...NOMBRES.map((n, k) => ({ color: COLORES_FASE[k]!, texto: `fase ${n}`, trazo: 'continuo' as const })),
        { color: 'var(--tinta)', texto: 'neutro', trazo: 'guiones' },
      ]} />
      <div className="sim-alterna-cargas sim-circuito-controles">
        {NOMBRES.map((n, k) => (
          <fieldset key={n}>
            <legend>Carga de la fase {n}</legend>
            <Interruptor etiqueta="Conectada" clave={`conectada-${n}`} activo={puesta[k]!} onChange={(x) => setPuesta((a) => a.map((y, j) => (j === k ? x : y)))} />
            <SliderLog etiqueta="Resistencia" clave={`resistencias-${n}`} valor={ohms[k]!} min={5} max={1000} deshabilitado={!puesta[k]}
              formato={(r) => prefijo(r, 'Ω')} onChange={(x) => setOhms((a) => a.map((y, j) => (j === k ? x : y)))} />
          </fieldset>
        ))}
      </div>
      <div className="sim-controles sim-circuito-controles">
        <Slider etiqueta="Tensión de fase" clave="tensionFase" valor={v} min={100} max={400} paso={10} formato={(k) => `${corto(k)} V`} onChange={setV} />
      </div>
      <Lecturas items={[
        { clave: 'v-linea', etiqueta: 'Tensión entre fases', valor: fijo(t.vLinea, 2), unidad: 'V' },
        ...t.corrientes.map((i, k) => ({ clave: `i-${k + 1}`, etiqueta: `Corriente fase ${k + 1}`, valor: fijo(i, 3), unidad: 'A' })),
        { clave: 'i-neutro', etiqueta: 'Corriente de neutro', valor: fijo(t.neutro, 3), unidad: 'A' },
        { clave: 'potencia-w', etiqueta: 'Potencia total', valor: fijo(t.potencia, 0), unidad: 'W' },
      ]} />
      <Aviso tono="aviso">{t.neutro > 0.001 && 'Cargas desequilibradas: las tres corrientes ya no se cancelan y la diferencia vuelve por el neutro.'}</Aviso>
    </div>
  );
}
