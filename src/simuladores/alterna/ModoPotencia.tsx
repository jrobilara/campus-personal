import { useState } from 'react';
import { Boton, Botones, Lecturas, Selector, Slider } from '../ui';
import { num } from '../formato';
import { Aviso, SliderLog } from '../circuito/comun';
import { corto, fijo, prefijo, px2 } from '../circuito/formato';
import { potencia, FP_OBJETIVO } from './calculo';

export default function ModoPotencia(props: { tensionEficaz: number; frecuencia: 50 | 60; potenciaKw: number; factorPotencia: number; capacitorUf: number }) {
  const [v, setV] = useState(props.tensionEficaz);
  const [f, setF] = useState(props.frecuencia);
  const [kw, setKw] = useState(props.potenciaKw);
  const [fp, setFp] = useState(props.factorPotencia);
  const [c, setC] = useState(props.capacitorUf);
  const x = potencia(v, f, kw, fp, c);
  const pasado = x.q < -1;

  // Triángulo: P horizontal, Q vertical (hacia arriba si es inductiva). Escala común para que no se deforme.
  const esc = Math.min(230 / x.p, 80 / Math.max(x.q0, Math.abs(x.q), 1));
  const X0 = 30, Y0 = 100, xp = px2(X0 + x.p * esc), yq = px2(Y0 - x.q * esc), y0 = px2(Y0 - x.q0 * esc);

  return (
    <div className="sim-cuerpo" data-modo="potencia">
      <div className="sim-lienzo">
        <svg viewBox="0 0 320 200" className="sim-circuito-svg" role="img"
          aria-label={`Triángulo de potencias: activa ${corto(x.p, 0)} watts, reactiva ${corto(x.q, 0)} var, aparente ${corto(x.s, 0)} voltamperes.${c > 0 ? ' Con punteado, el triángulo sin capacitor.' : ''}`}>
          {c > 0 && <path className="sim-circuito-guia" fill="none" d={`M${X0} ${Y0}L${xp} ${y0}V${Y0}`} />}
          <path d={`M${X0} ${Y0}H${xp}`} stroke="var(--tinta)" strokeWidth={3} />
          <path d={`M${xp} ${Y0}V${yq}`} stroke="var(--sf-naranja)" strokeWidth={3} />
          <path d={`M${X0} ${Y0}L${xp} ${yq}`} stroke="var(--color-area)" strokeWidth={3} />
          <text x={(X0 + xp) / 2} y={x.q >= 0 ? Y0 + 15 : Y0 - 6} textAnchor="middle">P = {prefijo(x.p, 'W')}</text>
          <text x={xp + 5} y={(Y0 + yq) / 2 + 4}>Q</text>
          <text x={X0 + 4} y={14}>S = {prefijo(x.s, 'VA')} · Q = {prefijo(x.q, 'var')}</text>
          <text x={X0} y={193} className="sim-circuito-chico">{c > 0 ? 'punteado: sin capacitor' : 'sumá capacitor y Q se achica'}</text>
        </svg>
      </div>
      <Botones>
        <Boton clave="capacitor-ideal" onClick={() => setC(Math.min(1000, x.capacitorIdealUf))}>Poner el capacitor para fp {num(FP_OBJETIVO, 2)}</Boton>
      </Botones>
      <div className="sim-controles sim-circuito-controles">
        <Slider etiqueta="Capacitor en paralelo" clave="capacitorUf" valor={c} min={0} max={1000} paso={1} formato={(k) => `${corto(k)} µF`} onChange={setC} />
        <SliderLog etiqueta="Potencia activa" clave="potenciaKw" valor={kw} min={0.1} max={20} formato={(k) => `${corto(k)} kW`} onChange={setKw} />
        <Slider etiqueta="Factor de potencia de la carga" clave="factorPotencia" valor={fp} min={0.3} max={1} paso={0.01} formato={(k) => num(k, 2)} onChange={setFp} />
        <Slider etiqueta="Tensión eficaz" clave="tensionEficaz" valor={v} min={100} max={400} paso={10} formato={(k) => `${corto(k)} V`} onChange={setV} />
        <Selector etiqueta="Frecuencia de red" clave="frecuencia" valor={f} onChange={setF}
          opciones={[{ valor: 50, texto: '50 Hz' }, { valor: 60, texto: '60 Hz' }]} />
      </div>
      <Lecturas items={[
        { clave: 'corriente-a', etiqueta: 'Corriente de línea', valor: fijo(x.i, 2), unidad: 'A' },
        { clave: 's-va', etiqueta: 'Potencia aparente S', valor: fijo(x.s, 1), unidad: 'VA' },
        { clave: 'q-var', etiqueta: 'Potencia reactiva Q', valor: fijo(x.q, 1), unidad: 'var' },
        { clave: 'fp', etiqueta: 'Factor de potencia', valor: num(x.fp, 3), tono: x.fp >= FP_OBJETIVO ? 'buena' : undefined },
        { clave: 'capacitor-ideal-uf', etiqueta: `Capacitor para fp ${num(FP_OBJETIVO, 2)}`, valor: fijo(x.capacitorIdealUf, 2), unidad: 'µF' },
      ]} />
      <Aviso tono="aviso">{pasado && `Te pasaste: ahora la carga se ve capacitiva (Q negativa) y la corriente vuelve a subir.`}</Aviso>
    </div>
  );
}
