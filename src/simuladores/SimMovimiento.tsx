// SimMovimiento (CONTRATO-V2 §9.14): proyectil, plano inclinado y oscilador amortiguado.
import { useMemo, useRef, useState } from 'react';
import { Interruptor, Lecturas, Leyenda, Slider } from './ui';
import { num } from './formato';
import type { PropsSimMovimiento } from './props';
import { conAire, enVacio, oscilador, plano, posicionPlano, posicionVacio } from './movimiento/calculo';
import { useReloj } from './movimiento/Reloj';
import { camino, corto, Grafico, redondearLog, useAnchoLienzo } from './muestreo/comun';
import './muestreo/muestreo.css';
import './movimiento/movimiento.css';

type De<M> = Extract<PropsSimMovimiento, { modo: M }>;

export default function SimMovimiento(props: PropsSimMovimiento) {
  if (props.modo === 'proyectil') return <Proyectil {...props} />;
  if (props.modo === 'plano') return <Plano {...props} />;
  return <Oscilador {...props} />;
}

function Proyectil(p: De<'proyectil'>) {
  const [v, setV] = useState(p.velocidad);
  const [ang, setAng] = useState(p.angulo);
  const [g, setG] = useState(p.gravedad);
  const [aire, setAire] = useState(p.rozamientoAire);
  const raiz = useRef<HTMLDivElement>(null);
  const vacio = enVacio(v, ang, g);
  const real = useMemo(() => conAire(v, ang, g), [v, ang, g]);
  const r = aire ? real : vacio;
  const { t, controles } = useReloj(r.tiempo, raiz);
  const curvaVacio = Array.from({ length: 101 }, (_, i): [number, number] => {
    const q = posicionVacio(v, ang, g, (vacio.tiempo * i) / 100);
    return [q.x, Math.max(0, q.y)];
  });
  const ahora = (() => {
    if (!aire) return posicionVacio(v, ang, g, t);
    const [, x, y, vx, vy] = real.puntos.find((q) => q[0] >= t - 1e-9) ?? real.puntos.at(-1)!;
    return { x, y, vx, vy };
  })();
  const xMax = vacio.alcance * 1.08;
  const yMax = vacio.altura * 1.25;
  const resumen = `Cae a ${num(r.alcance, 2)} m después de ${num(r.tiempo, 2)} s, con una altura máxima de ${num(r.altura, 2)} m.${aire ? ` Sin aire llegaría a ${num(vacio.alcance, 2)} m.` : ''}`;
  // el vector se dibuja en píxeles para que conserve la dirección aunque los ejes tengan distinta escala
  const largoVector = (s: number) => (s / v) * 40;
  return (
    <div className="sim-cuerpo" ref={raiz}>
      <div className="sim-movimiento-grafico">
        <Grafico titulo="La trayectoria (ojo: los dos ejes no tienen la misma escala)" etiqueta={resumen} dx={[0, xMax]} dy={[0, yMax]} alto={210}
          marcasX={[0, xMax / 2, xMax].map((x) => ({ v: x, t: `${corto(x, 0)} m` }))} marcasY={[0, yMax / 2, yMax].map((y) => ({ v: y, t: `${corto(y, y < 10 ? 1 : 0)} m` }))}>
          {(c) => (
            <>
              {aire && <path className="vacio" d={camino(c, curvaVacio)} />}
              <path className="sim-muestreo-real" d={camino(c, aire ? real.puntos.map((q) => [q[1], q[2]]) : curvaVacio)} />
              <line className="vector" x1={c.x(ahora.x)} y1={c.y(ahora.y)} x2={c.x(ahora.x) + largoVector(ahora.vx)} y2={c.y(ahora.y) - largoVector(ahora.vy)} />
              <circle className="sim-muestreo-punto" cx={c.x(ahora.x)} cy={c.y(ahora.y)} r={5} />
            </>
          )}
        </Grafico>
      </div>
      <Leyenda items={[
        { color: 'var(--color-area)', texto: aire ? 'Con aire' : 'Sin aire', trazo: 'continuo' },
        ...(aire ? [{ color: 'var(--suave)', texto: 'Sin aire', trazo: 'puntos' as const }] : []),
        { color: 'var(--mal)', texto: 'Velocidad', trazo: 'continuo' },
      ]} />
      {controles}
      <Lecturas items={[
        { clave: 'alcance-m', etiqueta: 'Alcance', valor: num(r.alcance, 2), unidad: 'm' },
        { clave: 'altura-m', etiqueta: 'Altura máxima', valor: num(r.altura, 2), unidad: 'm' },
        { clave: 'tiempo-s', etiqueta: 'Tiempo en el aire', valor: num(r.tiempo, 2), unidad: 's' },
      ]} />
      <p className="sim-movimiento-resumen">{resumen}</p>
      <div className="sim-controles">
        <Slider clave="velocidad" etiqueta="Velocidad inicial" valor={v} min={1} max={50} paso={1} formato={(x) => `${corto(x, 1)} m/s`} onChange={setV} />
        <Slider clave="angulo" etiqueta="Ángulo" valor={ang} min={5} max={85} paso={1} formato={(x) => `${corto(x, 0)}°`} onChange={setAng} />
        <Slider clave="gravedad" etiqueta="Gravedad" valor={g} min={1.6} max={25} paso={0.01} formato={(x) => `${num(x, 2)} m/s²`} onChange={setG} />
        <Interruptor clave="rozamientoAire" etiqueta="Rozamiento con el aire" activo={aire} onChange={setAire} />
      </div>
    </div>
  );
}

function Plano(p: De<'plano'>) {
  const [ang, setAng] = useState(p.angulo);
  const [mu, setMu] = useState(p.mu);
  const [masa, setMasa] = useState(p.masa);
  const [largo, setLargo] = useState(p.largo);
  const raiz = useRef<HTMLDivElement>(null);
  const r = plano(ang, mu, masa, largo);
  const { t, controles } = useReloj(r.tiempo ?? 1, raiz);
  const [lienzo, ancho] = useAnchoLienzo();
  const a = (ang * Math.PI) / 180;
  const alto = 230;
  const L = Math.min(ancho - 90, 140 / Math.max(Math.sin(a), 0.001));
  const x0 = (ancho - L * Math.cos(a)) / 2, y0 = alto - 40 - L * Math.sin(a); // extremo de arriba
  const avance = 0.12 + 0.76 * (posicionPlano(r.aceleracion, largo, t) / largo);
  const cx = x0 + L * Math.cos(a) * avance + 13 * Math.sin(a), cy = y0 + L * Math.sin(a) * avance - 13 * Math.cos(a);
  const flecha = (clase: string, dx: number, dy: number, texto: string) => (
    <g>
      <line className={clase} x1={cx} y1={cy} x2={cx + dx} y2={cy + dy} markerEnd="url(#sim-movimiento-punta)" />
      <text x={cx + dx * 1.18} y={cy + dy * 1.18 + 4} textAnchor="middle">{texto}</text>
    </g>
  );
  const resumen = r.seMueve
    ? `Baja acelerando a ${num(r.aceleracion, 3)} m/s² y llega al final a ${num(r.velocidadFinal, 2)} m/s. La masa no cambia la aceleración.`
    : `No se mueve: el rozamiento alcanza para sostenerlo. Recién resbala si el ángulo pasa de ${num(r.anguloLimite, 2)}°.`;
  return (
    <div className="sim-cuerpo" ref={raiz}>
      <div ref={lienzo} className="sim-lienzo">
        <p className="sim-muestreo-titulo">El bloque y sus fuerzas (las flechas no están a escala)</p>
        <svg className="sim-movimiento-dibujo" viewBox={`0 0 ${ancho} ${alto}`} role="img" aria-label={`Plano inclinado ${corto(ang, 0)} grados. Peso hacia abajo, normal perpendicular al plano y rozamiento hacia arriba del plano. ${resumen}`}>
          <defs><marker id="sim-movimiento-punta" viewBox="0 0 8 8" refX="6" refY="4" markerWidth="5" markerHeight="5" orient="auto"><path d="M0,0L8,4L0,8Z" style={{ fill: 'var(--tinta)', stroke: 'none' }} /></marker></defs>
          <path d={`M${x0},${y0}L${x0 + L * Math.cos(a)},${y0 + L * Math.sin(a)}H${x0}Z`} />
          <rect className="bloque" x={cx - 18} y={cy - 12} width={36} height={24} transform={`rotate(${ang} ${cx} ${cy})`} />
          {flecha('peso', 0, 48, 'peso')}
          {flecha('normal', 45 * Math.sin(a), -45 * Math.cos(a), 'N')}
          {r.rozamiento > 0 && flecha('roce', -48 * Math.cos(a), -48 * Math.sin(a), 'roce')}
        </svg>
      </div>
      {controles}
      <Lecturas items={[
        { clave: 'aceleracion', etiqueta: 'Aceleración', valor: num(r.aceleracion, 3), unidad: 'm/s²' },
        { clave: 'normal-n', etiqueta: 'Fuerza normal', valor: num(r.normal, 2), unidad: 'N' },
        { clave: 'rozamiento-n', etiqueta: 'Rozamiento', valor: num(r.rozamiento, 2), unidad: 'N' },
        { clave: 'v-final', etiqueta: 'Velocidad al final', valor: num(r.velocidadFinal, 2), unidad: 'm/s' },
        { clave: 'se-mueve', etiqueta: '¿Se mueve?', valor: r.seMueve ? 'sí' : 'no', tono: r.seMueve ? 'buena' : 'alerta' },
      ]} />
      <p className="sim-movimiento-resumen">{resumen}</p>
      <p className="sim-nota">Simplificación: el mismo μ vale para el rozamiento estático y el dinámico. En la realidad el estático suele ser mayor.</p>
      <div className="sim-controles">
        <Slider clave="angulo" etiqueta="Ángulo" valor={ang} min={0} max={60} paso={1} formato={(x) => `${corto(x, 0)}°`} onChange={setAng} />
        <Slider clave="mu" etiqueta="Rozamiento (μ)" valor={mu} min={0} max={1} paso={0.01} formato={(x) => num(x, 2)} onChange={setMu} />
        <Slider clave="masa" etiqueta="Masa" valor={masa} min={0.1} max={20} paso={0.1} formato={(x) => `${num(x, 1)} kg`} onChange={setMasa} />
        <Slider clave="largo" etiqueta="Largo del plano" valor={largo} min={1} max={20} paso={0.5} formato={(x) => `${num(x, 1)} m`} onChange={setLargo} />
      </div>
    </div>
  );
}

function Oscilador(p: De<'oscilador'>) {
  const [masa, setMasa] = useState(p.masa);
  const [k, setK] = useState(p.rigidez);
  const [c, setC] = useState(p.amortiguamiento);
  const [amp, setAmp] = useState(p.amplitud);
  const raiz = useRef<HTMLDivElement>(null);
  const r = oscilador(masa, k, c, amp);
  // unas seis oscilaciones, acotado para que se vea con cualquier combinación
  const T = Math.min(30, Math.max(2, (6 * 2 * Math.PI) / r.omega0));
  const { t, controles } = useReloj(T, raiz);
  const [lienzo, ancho] = useAnchoLienzo();
  const N = 600;
  const serie = (f: (t: number) => number) => Array.from({ length: N + 1 }, (_, i): [number, number] => [(T * i) / N, Math.max(-1.05 * amp, Math.min(1.05 * amp, f((T * i) / N)))]);
  const x = r.x(t);
  const bx = ancho / 2 + (x / amp) * (ancho / 2 - 60);
  const resorte = `M10,30${Array.from({ length: 12 }, (_, i) => `L${10 + ((bx - 28) * (i + 0.5)) / 12},${i % 2 ? 42 : 18}`).join('')}L${bx - 18},30`;
  const resumen = r.regimen === 'sobreamortiguado' ? 'Vuelve al centro sin pasarse, pero más lento que en el caso crítico.'
    : r.regimen === 'crítico' ? 'Amortiguamiento crítico: vuelve al centro lo más rápido posible sin pasarse.'
      : r.regimen === 'sin amortiguamiento' ? 'Sin rozamiento oscila para siempre con la misma amplitud.'
        : 'Oscila cada vez menos: la curva queda dentro de la envolvente.';
  return (
    <div className="sim-cuerpo" ref={raiz}>
      <div ref={lienzo} className="sim-lienzo">
        <svg className="sim-movimiento-dibujo" viewBox={`0 0 ${ancho} 60`} role="img" aria-label={`Masa con resorte, a ${num(x, 2)} metros del centro.`}>
          <line x1={10} x2={10} y1={8} y2={52} />
          <line x1={ancho / 2} x2={ancho / 2} y1={6} y2={54} strokeDasharray="3 4" />
          <path className="resorte" d={resorte} />
          <rect className="bloque" x={bx - 18} y={14} width={36} height={32} rx={4} />
        </svg>
      </div>
      <div className="sim-movimiento-grafico">
        <Grafico titulo="Posición en el tiempo" etiqueta={`Posición durante ${num(T, 1)} segundos, régimen ${r.regimen}. ${resumen}`} dx={[0, T]} dy={[-1.1 * amp, 1.1 * amp]}
          marcasX={[0, T / 2, T].map((v) => ({ v, t: `${corto(v, 1)} s` }))} marcasY={[-amp, 0, amp].map((v) => ({ v, t: `${num(v, 2)} m` }))}>
          {(g) => (
            <>
              {r.envolvente && <>
                <path className="envolvente" d={camino(g, serie(r.envolvente))} />
                <path className="envolvente" d={camino(g, serie((s) => -r.envolvente!(s)))} />
              </>}
              <path className="sim-muestreo-real" d={camino(g, serie(r.x))} />
              <circle className="sim-muestreo-punto" cx={g.x(t)} cy={g.y(x)} r={5} />
            </>
          )}
        </Grafico>
      </div>
      {controles}
      <Lecturas items={[
        { clave: 'periodo-s', etiqueta: 'Período', valor: r.periodo === null ? '—' : num(r.periodo, 3), unidad: r.periodo === null ? undefined : 's' },
        { clave: 'zeta', etiqueta: 'Factor de amortiguamiento ζ', valor: num(r.zeta, 3) },
        { clave: 'regimen', etiqueta: 'Régimen', valor: r.regimen },
        { clave: 'omega0', etiqueta: 'Frecuencia natural ω₀', valor: num(r.omega0, 3), unidad: 'rad/s' },
        { clave: 'omega-d', etiqueta: 'Frecuencia amortiguada', valor: r.omegaD === null ? '—' : num(r.omegaD, 3), unidad: r.omegaD === null ? undefined : 'rad/s' },
      ]} />
      <p className="sim-movimiento-resumen">{resumen}</p>
      <div className="sim-controles">
        <Slider clave="amortiguamiento" etiqueta="Amortiguamiento (c)" valor={c} min={0} max={40} paso={0.5} formato={(v) => `${num(v, 1)} N·s/m`} onChange={setC} />
        <Slider clave="masa" etiqueta="Masa" valor={masa} min={0.1} max={10} paso={0.1} formato={(v) => `${num(v, 1)} kg`} onChange={setMasa} />
        <Slider clave="rigidez" etiqueta="Rigidez del resorte (k)" valor={k} min={1} max={200} log formato={(v) => `${corto(v, 0)} N/m`} onChange={(v) => setK(redondearLog(k, v, 1, 200))} />
        <Slider clave="amplitud" etiqueta="Amplitud inicial" valor={amp} min={0.05} max={1} paso={0.05} formato={(v) => `${num(v, 2)} m`} onChange={setAmp} />
      </div>
    </div>
  );
}
