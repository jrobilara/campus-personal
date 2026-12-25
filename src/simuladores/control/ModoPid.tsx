// PID sobre una planta con retardo: un escalón de 0 a 1 durante 60 segundos.
import { useDeferredValue, useMemo, useState } from 'react';
import { Interruptor, Leyenda, Lecturas, Slider } from '../ui';
import { num } from '../formato';
import { corto } from '../circuito/formato';
import Grafica, { marcasLineales } from '../circuito/grafica';
import { DT, gananciaCritica, pid, recortar, type DatosPid } from './calculo';

const ejeT = { min: 0, max: 60, marcas: [0, 15, 30, 45, 60], formato: (v: number) => String(v), titulo: 'tiempo (s)' };

export default function ModoPid(props: DatosPid) {
  const [kp, setKp] = useState(props.kp);
  const [ki, setKi] = useState(props.ki);
  const [kd, setKd] = useState(props.kd);
  const [K, setK] = useState(props.gananciaPlanta);
  const [tau, setTau] = useState(props.tauS);
  const [L, setL] = useState(props.retardoS);
  const [limite, setLimite] = useState(props.limite);
  const [antiWindup, setAntiWindup] = useState(props.antiWindup);
  const datos = useMemo(() => ({ kp, ki, kd, gananciaPlanta: K, tauS: tau, retardoS: L, limite, antiWindup }), [kp, ki, kd, K, tau, L, limite, antiWindup]);
  // La simulación (6000 pasos) va una vez por cambio y sin trabar el control que se está moviendo.
  const diferidos = useDeferredValue(datos);
  const s = useMemo(() => {
    const r = pid(diferidos);
    const salida = recortar(r.salida, DT), accion = recortar(r.accion, DT);
    const de = (ps: [number, number][]) => ps.map((p) => p[1]);
    return { ...r, salida, accion, yMin: Math.min(0, ...de(salida)), yMax: Math.max(1, ...de(salida)), uMin: Math.min(0, ...de(accion)), uTope: Math.max(0, ...de(accion)) };
  }, [diferidos]);
  const critico = gananciaCritica(K, tau, L);
  const aire = (s.uTope - s.uMin || 1) * 0.12;
  const asento = s.asentamientoS === null ? null : num(s.asentamientoS, 2);

  return (
    <div className="sim-cuerpo" data-modo="pid">
      <div className="sim-lienzo sim-control-par">
        <div>
          <p className="sim-circuito-titulo">Salida frente a un escalón de 0 a 1</p>
          <Grafica
            etiqueta={s.descontrolado
              ? 'El lazo se descontrola: la salida va de un extremo al otro y no se asienta.'
              : `La salida termina en ${num(s.final, 3)} con un sobrepico de ${num(s.sobrepicoPct, 1)} por ciento: ${s.estado}.`}
            x={ejeT} y={{ min: s.yMin * 1.1, max: Math.max(1.3, s.yMax * 1.2), marcas: marcasLineales(s.yMin, Math.max(1, s.yMax), 4), formato: (v) => corto(v, 2), titulo: 'salida' }}
            series={[{ puntos: [[0, 1], [60, 1]], color: 'var(--sf-naranja)', guiones: true, grosor: 1.5 }, { puntos: s.salida, color: 'var(--color-area)' }]}
            guias={s.asentamientoS === null ? [] : [{ x: s.asentamientoS, texto: 'se asentó' }]}
          />
          <Leyenda items={[{ color: 'var(--sf-naranja)', texto: 'referencia', trazo: 'guiones' }, { color: 'var(--color-area)', texto: 'salida', trazo: 'continuo' }]} />
        </div>
        <div>
          <p className="sim-circuito-titulo">Lo que hace el controlador (acción u)</p>
          <Grafica
            etiqueta={`Acción de control: llega como máximo a ${num(s.uMax, 2)}, con un límite de ${corto(limite)}.`}
            x={ejeT} y={{ min: s.uMin - aire, max: s.uTope + aire, marcas: marcasLineales(s.uMin, s.uTope || 1, 4), formato: (v) => corto(v, 2), titulo: 'acción' }}
            series={[{ puntos: s.accion, color: 'var(--color-area)', grosor: 1.5 }]}
          />
        </div>
      </div>
      <div className="sim-controles sim-circuito-controles">
        <Slider etiqueta="Proporcional Kp" clave="kp" valor={kp} min={0} max={20} paso={0.1} formato={(v) => num(v, 1)} onChange={setKp} />
        <Slider etiqueta="Integral Ki" clave="ki" valor={ki} min={0} max={5} paso={0.05} formato={(v) => num(v, 2)} onChange={setKi} />
        <Slider etiqueta="Derivativa Kd" clave="kd" valor={kd} min={0} max={10} paso={0.1} formato={(v) => num(v, 1)} onChange={setKd} />
        <Slider etiqueta="Ganancia de la planta K" clave="gananciaPlanta" valor={K} min={0.1} max={10} paso={0.1} formato={(v) => num(v, 1)} onChange={setK} />
        <Slider etiqueta="Constante de tiempo τ" clave="tauS" valor={tau} min={1} max={20} paso={0.5} formato={(v) => `${corto(v)} s`} onChange={setTau} />
        <Slider etiqueta="Retardo" clave="retardoS" valor={L} min={0} max={5} paso={0.1} formato={(v) => `${num(v, 1)} s`} onChange={setL} />
        <Slider etiqueta="Límite de la acción (±)" clave="limite" valor={limite} min={1} max={20} paso={0.5} formato={(v) => corto(v)} onChange={setLimite} />
        <Interruptor etiqueta="Anti-windup" clave="antiWindup" activo={antiWindup} onChange={setAntiWindup} />
      </div>
      <Lecturas items={[
        { clave: 'estado', etiqueta: 'Estado al final', valor: s.estado, tono: s.estado === 'se asienta' ? 'buena' : 'alerta' },
        { clave: 'sobrepico-pct', etiqueta: 'Sobrepico', valor: s.descontrolado ? '—' : num(s.sobrepicoPct, 1), unidad: s.descontrolado ? undefined : '%' },
        { clave: 'asentamiento-s', etiqueta: 'Tiempo de asentamiento (2 %)', valor: asento ?? '—', unidad: asento === null ? undefined : 's' },
        { clave: 'final', etiqueta: 'Salida a los 60 s', valor: num(s.final, 3) },
        { clave: 'u-max', etiqueta: 'Acción máxima', valor: num(s.uMax, 2) },
        { clave: 'kp-critico', etiqueta: 'Kp crítico (solo proporcional)', valor: critico === null ? '—' : num(critico, 2) },
      ]} />
      {s.descontrolado && <p className="sim-nota">El lazo se descontrola: la salida va de un extremo al otro y solo la frena el límite de la acción. Ahí un sobrepico no quiere decir nada: bajá las ganancias.</p>}
      <p className="sim-nota">
        El anti-windup deja de acumular la integral mientras la acción está recortada. El Kp crítico es el que, sin integral ni derivada, deja al lazo oscilando sin parar. El estado mira solo los últimos 10 s: una respuesta muy lenta puede figurar con error o sin asentarse aunque siga acercándose.
      </p>
    </div>
  );
}
