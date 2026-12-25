// SimRedElectrica (CONTRATO-V2 §9.8): balance generación-demanda, pérdidas en el transporte y solar con batería.
import { useState } from 'react';
import { Interruptor, Lecturas, Leyenda, Selector, Slider } from './ui';
import { num } from './formato';
import type { PropsSimRedElectrica } from './props';
import { balance, solarBateria, TENSIONES, transporte } from './red-electrica/calculo';
import { camino, corto, Grafico, redondearLog } from './muestreo/comun';
import './muestreo/muestreo.css';
import './red-electrica/red.css';

type De<M> = Extract<PropsSimRedElectrica, { modo: M }>;

export default function SimRedElectrica(props: PropsSimRedElectrica) {
  if (props.modo === 'balance') return <Balance {...props} />;
  if (props.modo === 'transporte') return <Transporte {...props} />;
  return <Solar {...props} />;
}

const mw = (v: number) => `${corto(v, 0)} MW`;

function Balance(p: De<'balance'>) {
  const [base, setBase] = useState(p.baseMw);
  const [h, setH] = useState(p.inerciaS);
  const [escalon, setEscalon] = useState(p.escalonMw);
  const [estatismo, setEstatismo] = useState(p.estatismo);
  const [turbina, setTurbina] = useState(p.constanteTurbinaS);
  const [corte, setCorte] = useState(p.corteAutomatico);
  const [umbral, setUmbral] = useState(p.umbralCorteHz);
  const [porcentaje, setPorcentaje] = useState(p.porcentajeCorte);
  const r = balance({ baseMw: base, inerciaS: h, escalonMw: escalon, estatismo, constanteTurbinaS: turbina, corteAutomatico: corte, umbralCorteHz: umbral, porcentajeCorte: porcentaje });
  const sube = escalon < 0;
  const fs = r.curva.map(([, f]) => f);
  const min = Math.max(45, Math.floor(Math.min(...fs, corte ? umbral : 49.5) * 2) / 2);
  const max = Math.min(55, Math.ceil(Math.max(...fs, 50.2) * 2) / 2);
  const derrumbe = r.extrema < 47 || r.extrema > 53;
  const resumen = escalon === 0
    ? 'Sin cambios, la frecuencia se queda en 50 Hz: se genera justo lo que se consume.'
    : derrumbe
      ? 'Con un golpe tan grande la frecuencia se escapa de todo margen: un sistema real se apagaría.'
      : `${sube ? 'Sobra' : 'Falta'} generación: la frecuencia ${sube ? 'sube' : 'cae'} hasta ${num(r.extrema, 2)} Hz y las turbinas la frenan en ${num(r.final, 2)} Hz${r.cortadaMw ? `, con ${mw(r.cortadaMw)} de demanda cortada` : ''}.`;
  return (
    <div className="sim-cuerpo">
      <Grafico
        titulo={`La frecuencia en los 60 s después de ${sube ? `perder ${mw(-escalon)} de demanda` : `perder ${mw(escalon)} de generación`}`}
        etiqueta={resumen} dx={[0, 60]} dy={[min, max]} alto={210}
        marcasX={[0, 20, 40, 60].map((v) => ({ v, t: `${v} s` }))}
        marcasY={[...new Set([min, 50, max])].map((v) => ({ v, t: `${num(v, 1)} Hz` }))}
      >
        {(c) => (
          <>
            <path className="sim-muestreo-ideal" d={camino(c, [[0, 50], [60, 50]])} />
            {corte && !sube && umbral >= min && <path className="sim-muestreo-otra" d={camino(c, [[0, umbral], [60, umbral]])} />}
            <path className="sim-muestreo-real" d={camino(c, r.curva.map(([t, f]): [number, number] => [t, Math.min(max, Math.max(min, f))]))} />
          </>
        )}
      </Grafico>
      <Leyenda items={[
        { color: 'var(--color-area)', texto: 'Frecuencia', trazo: 'continuo' },
        { color: 'var(--suave)', texto: '50 Hz', trazo: 'puntos' },
        ...(corte && !sube ? [{ color: 'var(--mal)', texto: 'Umbral de corte', trazo: 'guiones' as const }] : []),
      ]} />
      <p className="sim-nota">Modelo simplificado: una sola máquina equivalente. Los valores no son los de ningún sistema real.</p>
      <Lecturas items={[
        { clave: 'rocof', etiqueta: 'Velocidad inicial de cambio (ROCOF)', valor: num(r.rocof, 3), unidad: 'Hz/s' },
        { clave: 'minima-hz', etiqueta: sube ? 'Frecuencia máxima' : 'Frecuencia mínima', valor: num(r.extrema, 2), unidad: 'Hz', tono: derrumbe ? 'alerta' : undefined },
        { clave: 't-minima-s', etiqueta: 'Se alcanza a los', valor: num(r.tExtrema, 1), unidad: 's' },
        { clave: 'final-hz', etiqueta: 'A los 60 s', valor: num(r.final, 2), unidad: 'Hz' },
        { clave: 'cortada-mw', etiqueta: 'Demanda cortada', valor: r.cortadaMw, unidad: 'MW', tono: r.cortadaMw > 0 ? 'alerta' : undefined },
      ]} />
      <p className="sim-red-electrica-resumen">{resumen}</p>
      <div className="sim-controles">
        <Slider clave="escalonMw" etiqueta="Generación perdida" valor={escalon} min={-5000} max={5000} paso={100} formato={mw} onChange={setEscalon} />
        <Slider clave="inerciaS" etiqueta="Inercia (H)" valor={h} min={1} max={10} paso={0.5} formato={(v) => `${num(v, 1)} s`} onChange={setH} />
        <Slider clave="baseMw" etiqueta="Tamaño del sistema" valor={base} min={100} max={50000} log formato={mw} onChange={(v) => setBase(redondearLog(base, v, 100, 50000, 100))} />
        <Slider clave="estatismo" etiqueta="Estatismo" valor={estatismo} min={0.02} max={0.1} paso={0.005} formato={(v) => `${num(v * 100, 1)} %`} onChange={setEstatismo} />
        <Slider clave="constanteTurbinaS" etiqueta="Demora de las turbinas" valor={turbina} min={1} max={20} paso={1} formato={(v) => `${v} s`} onChange={setTurbina} />
        <Interruptor clave="corteAutomatico" etiqueta="Corte automático de demanda" activo={corte} onChange={setCorte} />
        {corte && <>
          <Slider clave="umbralCorteHz" etiqueta="Cortar al bajar de" valor={umbral} min={47} max={49.8} paso={0.1} formato={(v) => `${num(v, 1)} Hz`} onChange={setUmbral} />
          <Slider clave="porcentajeCorte" etiqueta="Cuánto cortar cada vez" valor={porcentaje} min={1} max={20} paso={1} formato={(v) => `${v} %`} onChange={setPorcentaje} />
        </>}
      </div>
    </div>
  );
}

const pct = (v: number) => (v >= 100 ? 'más de 100' : num(v, 2));

function Transporte(p: De<'transporte'>) {
  const [potencia, setPotencia] = useState(p.potenciaMw);
  const [tension, setTension] = useState(p.tensionKv);
  const [ohm, setOhm] = useState(p.resistenciaOhm);
  const [fp, setFp] = useState(p.factorPotencia);
  const r = transporte(potencia, tension, ohm, fp);
  const resumen = r.viable
    ? `A ${corto(tension, 1)} kV pasan ${num(r.corrienteA, 0)} A y el cable se queda con el ${pct(r.perdidasPct)} % como calor.`
    : `A ${corto(tension, 1)} kV la línea se comería más potencia de la que tiene que llevar: no se puede.`;
  return (
    <div className="sim-cuerpo">
      <div role="img" aria-label={`Pérdidas según la tensión de la línea. ${resumen}`} style={{ display: 'grid', gap: 4 }}>
        <p className="sim-muestreo-titulo">Cuánto se pierde en el cable según la tensión (misma potencia y mismo cable)</p>
        {TENSIONES.map((v) => {
          const x = transporte(potencia, v, ohm, fp);
          return (
            <div key={v} className={`sim-red-electrica-barra${v === tension ? ' elegida' : ''}`} aria-hidden="true">
              <span>{corto(v, 1)} kV{v === tension ? ' ◀︎' : ''}</span>
              <span className="sim-red-electrica-riel"><i className="sim-red-electrica-relleno" style={{ width: `${Math.min(100, x.perdidasPct)}%` }} /></span>
              <span>{x.viable ? `${num(x.perdidasPct, x.perdidasPct < 10 ? 2 : 0)} %` : 'no va'}</span>
            </div>
          );
        })}
      </div>
      <Lecturas items={[
        { clave: 'corriente-a', etiqueta: 'Corriente por cable', valor: num(r.corrienteA, 1), unidad: 'A' },
        { clave: 'perdidas-mw', etiqueta: 'Se pierde como calor', valor: num(r.perdidasMw, 2), unidad: 'MW' },
        { clave: 'perdidas-pct', etiqueta: 'Pérdida sobre lo enviado', valor: num(r.perdidasPct, 2), unidad: '%', tono: r.viable ? undefined : 'alerta' },
        { clave: 'viable', etiqueta: '¿Es viable?', valor: r.viable ? 'sí' : 'no', tono: r.viable ? 'buena' : 'alerta' },
      ]} />
      <p className="sim-red-electrica-resumen">{resumen}</p>
      <div className="sim-controles">
        <Selector clave="tensionKv" etiqueta="Tensión de la línea" valor={tension} opciones={TENSIONES.map((v) => ({ valor: v, texto: `${corto(v, 1)} kV` }))} onChange={setTension} />
        <Slider clave="potenciaMw" etiqueta="Potencia a llevar" valor={potencia} min={1} max={2000} log formato={mw} onChange={(v) => setPotencia(redondearLog(potencia, v, 1, 2000))} />
        <Slider clave="resistenciaOhm" etiqueta="Resistencia de cada cable" valor={ohm} min={0.1} max={100} log formato={(v) => `${corto(v, 1)} Ω`} onChange={(v) => setOhm(redondearLog(ohm, v, 0.1, 100, 0.1))} />
        <Slider clave="factorPotencia" etiqueta="Factor de potencia" valor={fp} min={0.7} max={1} paso={0.01} formato={(v) => num(v, 2)} onChange={setFp} />
      </div>
    </div>
  );
}

function Solar(p: De<'solar-bateria'>) {
  const [paneles, setPaneles] = useState(p.panelesKwp);
  const [bateria, setBateria] = useState(p.bateriaKwh);
  const [rend, setRend] = useState(p.rendimientoSistema);
  const [ef, setEf] = useState(p.eficienciaBateria);
  const r = solarBateria(paneles, bateria, rend, ef);
  const tope = Math.max(1.5, ...r.horas.map((x) => x.sol));
  const resumen = `La casa cubre sola el ${num(r.autonomiaPct, 1)} % de lo que consume; el resto lo pone la red.`;
  return (
    <div className="sim-cuerpo">
      <div className="sim-red-electrica-grafico">
        <Grafico
          titulo="Un día, hora por hora (kWh en cada hora)" etiqueta={`Generación solar, consumo y compra a la red durante un día. ${resumen}`}
          dx={[0, 24]} dy={[0, tope * 1.1]} alto={190}
          marcasX={[0, 6, 12, 18, 24].map((v) => ({ v, t: `${v} h` }))}
          marcasY={[0, tope / 2, tope].map((v) => ({ v, t: num(v, 1) }))}
        >
          {(c) => (
            <>
              {r.horas.map((x) => x.red > 1e-9 && <rect key={x.h} className="red" x={c.x(x.h) + 1} width={Math.max(1, c.x(1) - c.x(0) - 2)} y={c.y(x.red)} height={c.y(0) - c.y(x.red)} />)}
              <path className="sim-red-electrica-consumo" d={camino(c, r.horas.map((x) => [x.h + 0.5, x.consumo]))} />
              <path className="sim-red-electrica-sol" d={camino(c, r.horas.map((x) => [x.h + 0.5, x.sol]))} />
            </>
          )}
        </Grafico>
      </div>
      <Leyenda items={[
        { color: 'var(--aviso)', texto: 'Sol', trazo: 'guiones' },
        { color: 'var(--tinta)', texto: 'Consumo', trazo: 'continuo' },
        { color: 'var(--mal)', texto: 'Comprado a la red' },
      ]} />
      {bateria > 0 && (
        <Grafico
          titulo="Carga de la batería (kWh)" etiqueta={`La batería de ${corto(bateria, 1)} kWh a lo largo del día.`}
          dx={[0, 24]} dy={[0, bateria]} alto={110}
          marcasX={[0, 6, 12, 18, 24].map((v) => ({ v, t: `${v} h` }))}
          marcasY={[0, bateria].map((v) => ({ v, t: corto(v, 1) }))}
        >
          {(c) => <path className="sim-muestreo-real" d={camino(c, r.horas.map((x) => [x.h + 1, x.bateria]))} />}
        </Grafico>
      )}
      <Lecturas items={[
        { clave: 'generado-kwh', etiqueta: 'Generó el techo', valor: num(r.generado, 2), unidad: 'kWh' },
        { clave: 'consumido-kwh', etiqueta: 'Consumió la casa', valor: num(r.consumido, 2), unidad: 'kWh' },
        { clave: 'de-la-red-kwh', etiqueta: 'Comprado a la red', valor: num(r.deLaRed, 2), unidad: 'kWh' },
        { clave: 'inyectado-kwh', etiqueta: 'Sobró y salió a la red', valor: num(r.inyectado, 2), unidad: 'kWh' },
        { clave: 'autonomia-pct', etiqueta: 'Autonomía', valor: num(r.autonomiaPct, 1), unidad: '%' },
      ]} />
      <p className="sim-red-electrica-resumen">{resumen}</p>
      <div className="sim-controles">
        <Slider clave="panelesKwp" etiqueta="Paneles" valor={paneles} min={0} max={10} paso={0.5} formato={(v) => `${num(v, 1)} kWp`} onChange={setPaneles} />
        <Slider clave="bateriaKwh" etiqueta="Batería" valor={bateria} min={0} max={20} paso={0.5} formato={(v) => `${num(v, 1)} kWh`} onChange={setBateria} />
        <Slider clave="rendimientoSistema" etiqueta="Rendimiento de la instalación" valor={rend} min={0.5} max={1} paso={0.01} formato={(v) => `${num(v * 100, 0)} %`} onChange={setRend} />
        <Slider clave="eficienciaBateria" etiqueta="Eficiencia de la batería" valor={ef} min={0.6} max={1} paso={0.01} formato={(v) => `${num(v * 100, 0)} %`} onChange={setEf} />
      </div>
    </div>
  );
}
