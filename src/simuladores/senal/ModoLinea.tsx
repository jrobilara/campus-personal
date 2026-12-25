// Línea sin pérdidas con carga resistiva: el cable, la onda estacionaria de tensión y lo que ve el generador.
import { useId, useState } from 'react';
import { Boton, Botones, Interruptor, Lecturas, Slider } from '../ui';
import { num } from '../formato';
import { SliderLog } from '../circuito/comun';
import { corto, escalaLog, fijo, indiceEn, prefijo } from '../circuito/formato';
import Grafica, { marcasLineales } from '../circuito/grafica';
import { linea } from './calculo';

/** La carga puede valer 0 (cortocircuito), que una escala logarítmica no tiene. */
const CARGAS = [0, ...escalaLog(1, 10000)];
const PUNTOS = 400, ONDAS_A_LA_VISTA = 4;

export default function ModoLinea(props: { z0: number; cargaOhm: number | null; frecuenciaMhz: number; largoM: number; factorVelocidad: number }) {
  const [z0, setZ0] = useState(props.z0);
  const [carga, setCarga] = useState(props.cargaOhm ?? 100);
  const [abierta, setAbierta] = useState(props.cargaOhm === null);
  const [f, setF] = useState(props.frecuenciaMhz);
  const [largo, setLargo] = useState(props.largoM);
  const [vf, setVf] = useState(props.factorVelocidad);
  const id = useId();
  const l = linea({ z0, cargaOhm: abierta ? null : carga, frecuenciaMhz: f, largoM: largo, factorVelocidad: vf });
  const vista = Math.min(largo, ONDAS_A_LA_VISTA * l.lambdaM);
  // x negativa: la carga (distancia 0) queda a la derecha, como en el dibujo del cable.
  const envolvente: [number, number][] = Array.from({ length: PUNTOS + 1 }, (_, i) => {
    const x = -vista + (vista * i) / PUNTOS;
    return [x, l.envolvente(-x)];
  });
  const textoCarga = abierta ? 'punta abierta' : `carga ${prefijo(carga, 'Ω')}`;
  const infinito = (v: number, dec: number) => (v === Infinity ? '∞' : fijo(v, dec));

  return (
    <div className="sim-cuerpo" data-modo="linea">
      <div className="sim-lienzo">
        <svg viewBox="0 0 320 92" className="sim-circuito-svg" role="img" aria-label={`Generador, cable de ${prefijo(largo, 'metros')} e impedancia ${prefijo(z0, 'ohms')}, y al final ${textoCarga}.`}>
          <circle cx={30} cy={46} r={14} className="sim-circuito-pieza" />
          <path className="sim-circuito-cable" d="M22 46q4 -9 8 0t8 0" />
          <path className="sim-circuito-cable" d="M30 32V26H280V36M30 60V66H280V56" />
          {abierta
            ? <><circle cx={280} cy={38} r={3} className="sim-circuito-pieza" /><circle cx={280} cy={54} r={3} className="sim-circuito-pieza" /></>
            : <rect x={272} y={36} width={16} height={20} className="sim-circuito-pieza" />}
          <text x={4} y={84} className="sim-circuito-chico">generador</text>
          <text x={155} y={17} textAnchor="middle">cable de {prefijo(z0, 'Ω')}</text>
          <text x={155} y={50} textAnchor="middle" className="sim-circuito-chico">largo {prefijo(largo, 'm')}</text>
          <text x={314} y={84} textAnchor="end">{textoCarga}</text>
        </svg>
      </div>
      <div className="sim-lienzo">
        <p className="sim-circuito-titulo">Tensión máxima en cada punto del cable</p>
        <Grafica
          etiqueta={`Onda estacionaria: la amplitud va de ${num(1 - Math.abs(l.gamma), 2)} a ${num(1 + Math.abs(l.gamma), 2)} veces la de la onda que va.`}
          x={{ min: -vista, max: 0, marcas: marcasLineales(-vista, 0, 4), formato: (v) => corto(Math.abs(v), 3), titulo: 'distancia hasta la carga (m)' }}
          y={{ min: 0, max: 2.3, marcas: [0, 1, 2], formato: (v) => String(v), titulo: 'tensión (onda que va = 1)' }}
          series={[{ puntos: envolvente, color: 'var(--color-area)' }]}
        />
        {vista < largo && <p className="sim-nota">Se ven los últimos {prefijo(vista, 'm')} antes de la carga ({ONDAS_A_LA_VISTA} longitudes de onda): para atrás se repite igual.</p>}
      </div>
      <Botones><Boton clave="cuarto-onda" onClick={() => setLargo(Math.min(100, Math.max(0.01, l.lambdaM / 4)))}>Poner el largo en λ/4</Boton></Botones>
      <div className="sim-controles sim-circuito-controles">
        <Slider etiqueta="Impedancia del cable Z₀" clave="z0" valor={z0} min={10} max={600} paso={1} formato={(v) => `${corto(v)} Ω`} onChange={setZ0} />
        <div className="sim-control">
          <label htmlFor={id}><span>Carga</span><output htmlFor={id}>{abierta ? 'abierta' : prefijo(carga, 'Ω')}</output></label>
          <input id={id} type="range" data-control="cargaOhm" min={0} max={CARGAS.length - 1} step={1} disabled={abierta}
            value={indiceEn(CARGAS, carga)} aria-valuetext={prefijo(carga, 'Ω')} onChange={(e) => setCarga(CARGAS[Number(e.target.value)]!)} />
        </div>
        <Interruptor etiqueta="Punta abierta (sin carga)" clave="abierta" activo={abierta} onChange={setAbierta} />
        <SliderLog etiqueta="Frecuencia" clave="frecuenciaMhz" valor={f} min={1} max={3000} formato={(v) => `${corto(v)} MHz`} onChange={setF} />
        <SliderLog etiqueta="Largo del cable" clave="largoM" valor={largo} min={0.01} max={100} formato={(v) => prefijo(v, 'm', 4)} onChange={setLargo} />
        <Slider etiqueta="Factor de velocidad" clave="factorVelocidad" valor={vf} min={0.5} max={1} paso={0.01} formato={(v) => num(v, 2)} onChange={setVf} />
      </div>
      <Lecturas items={[
        { clave: 'gamma', etiqueta: 'Coeficiente de reflexión Γ', valor: num(l.gamma, 3) },
        { clave: 'roe', etiqueta: 'Onda estacionaria (ROE)', valor: infinito(l.roe, 2) },
        { clave: 'entregada-pct', etiqueta: 'Potencia que llega a la carga', valor: num(l.entregadaPct, 2), unidad: '%' },
        { clave: 'retorno-db', etiqueta: 'Pérdida de retorno', valor: l.retornoDb === Infinity ? '∞' : num(l.retornoDb, 2), unidad: 'dB' },
        { clave: 'lambda-m', etiqueta: 'Longitud de onda en el cable', valor: fijo(l.lambdaM, 3), unidad: 'm' },
        { clave: 'retardo-ns', etiqueta: 'Retardo', valor: fijo(l.retardoNs, 2), unidad: 'ns' },
        { clave: 'z-entrada', etiqueta: 'Impedancia que ve el generador', valor: infinito(l.zEntrada, 2), unidad: 'Ω' },
      ]} />
      <p className="sim-nota">Modelo simplificado: cable sin pérdidas y carga resistiva pura. La impedancia de entrada se muestra en módulo.</p>
    </div>
  );
}
