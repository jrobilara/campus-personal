// SimMemoria (CONTRATO-V2 §9.11): caché, reemplazo de páginas y planificador de procesos.
import { useMemo, useRef, useState } from 'react';
import { Boton, Botones, Lecturas, Leyenda, Selector, Slider, useBucle, useVisible } from './ui';
import { num } from './formato';
import { useMenosMovimiento } from '../lib/tema';
import type { PropsSimMemoria } from './props';
import { cache, paginas, planificar, type AlgoritmoPaginas, type Planificacion } from './memoria/calculo';
import { useAnchoLienzo } from './muestreo/comun';
import './muestreo/muestreo.css';
import './memoria/memoria.css';

type De<M> = Extract<PropsSimMemoria, { modo: M }>;

export default function SimMemoria(props: PropsSimMemoria) {
  if (props.modo === 'cache') return <Cache {...props} />;
  if (props.modo === 'paginas') return <Paginas {...props} />;
  return <Planificador {...props} />;
}

const opciones = <T extends number>(xs: readonly T[], unidad = '') => xs.map((v) => ({ valor: v, texto: `${v}${unidad}` }));

function Cache(p: De<'cache'>) {
  const [lado, setLado] = useState(p.lado);
  const [lineas, setLineas] = useState(p.lineas);
  const [bytes, setBytes] = useState(p.bytesPorLinea);
  const [vias, setVias] = useState(p.vias);
  const [recorrido, setRecorrido] = useState(p.recorrido);
  // null = recorrido completo, que es como arranca
  const [paso, setPaso] = useState<number | null>(null);
  const [andando, setAndando] = useState(false);
  const menos = useMenosMovimiento();
  const raiz = useRef<HTMLDivElement>(null);
  const visible = useVisible(raiz);
  const r = useMemo(() => cache(lado, lineas, bytes, vias, recorrido), [lado, lineas, bytes, vias, recorrido]);
  const total = r.accesos.length;
  const n = paso === null ? total : Math.min(paso, total);
  const corre = andando && !menos && n < total;
  const salto = Math.max(1, Math.round(total / 256));
  useBucle(() => setPaso((x) => Math.min(total, (x ?? 0) + salto)), { pausado: !corre, pasoMs: 80, visible });
  const hechos = r.accesos.slice(0, n);
  const ultimo = hechos.at(-1);
  const aciertos = hechos.filter((a) => a.acierto).length;
  const cambiar = <T,>(set: (v: T) => void) => (v: T) => { set(v); setPaso(null); setAndando(false); };
  const C = 10;
  const porLinea = bytes / 4;
  const resumen = ultimo
    ? `Acceso ${n} de ${total}: elemento [${ultimo.i}][${ultimo.j}], bloque ${ultimo.bloque}: ${ultimo.acierto ? 'acierto, ya estaba en la caché' : 'fallo, hubo que traer el bloque de memoria'}.`
    : 'Sin accesos todavía.';
  return (
    <div className="sim-cuerpo" ref={raiz}>
      <div>
        <p className="sim-muestreo-titulo">La matriz de {lado} × {lado}: cada cuadrito es un número de 4 bytes</p>
        <svg className="sim-memoria-matriz" viewBox={`0 0 ${lado * C} ${lado * C}`} role="img" aria-label={`Recorrida por ${recorrido}: ${aciertos} aciertos y ${n - aciertos} fallos.`}>
          {Array.from({ length: lado * lado }, (_, k) => <rect key={k} x={(k % lado) * C} y={Math.floor(k / lado) * C} width={C} height={C} />)}
          {hechos.map((a) => (
            <g key={`${a.i}-${a.j}`}>
              <rect className={a.acierto ? 'acierto' : 'fallo'} x={a.j * C} y={a.i * C} width={C} height={C} />
              {!a.acierto && <circle cx={a.j * C + C / 2} cy={a.i * C + C / 2} r={C / 5} />}
            </g>
          ))}
          {ultimo && n < total && <rect className="actual" x={ultimo.j * C} y={ultimo.i * C} width={C} height={C} />}
        </svg>
      </div>
      <Leyenda items={[{ color: 'var(--ok)', texto: 'Acierto' }, { color: 'var(--mal)', texto: 'Fallo (con punto)' }]} />
      <p className="sim-memoria-resumen">{resumen}</p>
      <ul className="sim-memoria-lineas" aria-label="Líneas de la caché">
        {Array.from({ length: r.conjuntos }, (_, c) => Array.from({ length: vias }, (_, v) => {
          const b = ultimo?.lineas[c]?.[v];
          return (
            <li key={`${c}-${v}`} className={ultimo && b === ultimo.bloque ? 'actual' : undefined}>
              {vias > 1 ? `conj. ${c}` : `línea ${c}`}: {b === undefined ? 'vacía' : `bloque ${b}`}
            </li>
          );
        }))}
      </ul>
      <Botones>
        <Boton clave="paso" onClick={() => { setAndando(false); setPaso(n >= total ? 1 : n + 1); }}>Paso</Boton>
        {!menos && <Boton clave="auto" activo={corre} onClick={() => { if (n >= total) setPaso(0); setAndando(!corre); }}>Auto</Boton>}
        <Boton clave="final" onClick={() => { setAndando(false); setPaso(null); }}>Al final</Boton>
        <Boton clave="reiniciar" onClick={() => { setAndando(false); setPaso(0); }}>Reiniciar</Boton>
      </Botones>
      <Lecturas items={[
        { clave: 'aciertos', etiqueta: 'Aciertos', valor: aciertos },
        { clave: 'fallos', etiqueta: 'Fallos', valor: n - aciertos },
        { clave: 'tasa-aciertos', etiqueta: 'Tasa de aciertos', valor: num(n ? (aciertos / n) * 100 : 0, 1), unidad: '%' },
      ]} />
      <p className="sim-nota">Cada línea guarda {bytes} bytes, o sea {porLinea} números vecinos de una fila. Si el bloque no está, se trae entero.</p>
      <div className="sim-controles sim-memoria-controles">
        <Selector clave="recorrido" etiqueta="Recorrido" valor={recorrido} opciones={[{ valor: 'filas', texto: 'Por filas' }, { valor: 'columnas', texto: 'Por columnas' }]} onChange={cambiar(setRecorrido)} />
        <Selector clave="lado" etiqueta="Lado de la matriz" valor={lado} opciones={opciones([8, 16, 32] as const)} onChange={cambiar(setLado)} />
        <Selector clave="lineas" etiqueta="Líneas de la caché" valor={lineas} opciones={opciones([4, 8, 16, 32] as const)} onChange={cambiar(setLineas)} />
        <Selector clave="bytesPorLinea" etiqueta="Bytes por línea" valor={bytes} opciones={opciones([8, 16, 32, 64] as const, ' B')} onChange={cambiar(setBytes)} />
        <Selector clave="vias" etiqueta="Vías" valor={vias} opciones={[{ valor: 1 as const, texto: '1 (mapeo directo)' }, { valor: 2 as const, texto: '2' }, { valor: 4 as const, texto: '4' }]} onChange={cambiar(setVias)} />
      </div>
    </div>
  );
}

const ALGORITMOS_PAGINAS: { valor: AlgoritmoPaginas; texto: string }[] = [
  { valor: 'fifo', texto: 'FIFO (sale la más vieja)' }, { valor: 'lru', texto: 'LRU (la que hace más que no se usa)' }, { valor: 'optimo', texto: 'Óptimo (adivina el futuro)' },
];

function Paginas(p: De<'paginas'>) {
  const [algoritmo, setAlgoritmo] = useState<AlgoritmoPaginas>(p.algoritmo);
  const [marcos, setMarcos] = useState(p.marcos);
  const r = paginas(algoritmo, marcos, p.secuencia);
  const n = p.secuencia.length;
  const comparar = ALGORITMOS_PAGINAS.map((a) => `${a.texto.split(' (')[0]} ${paginas(a.valor, marcos, p.secuencia).fallos}`).join(', ');
  return (
    <div className="sim-cuerpo">
      <div className="sim-tabla sim-memoria-tabla" tabIndex={0} role="region" aria-label="Contenido de los marcos referencia por referencia">
        <table>
          <thead><tr><th scope="row">Pide</th>{r.columnas.map((c, t) => <th key={t} scope="col">{c.pagina}</th>)}</tr></thead>
          <tbody>
            {Array.from({ length: marcos }, (_, m) => (
              <tr key={m}>
                <th scope="row">Marco {m + 1}</th>
                {r.columnas.map((c, t) => <td key={t} className={c.fallo && c.marcos[m] === c.pagina ? 'fallo entro' : undefined}>{c.marcos[m] ?? '·'}</td>)}
              </tr>
            ))}
            <tr><th scope="row">¿Fallo?</th>{r.columnas.map((c, t) => <td key={t} className={c.fallo ? 'fallo' : undefined}>{c.fallo ? 'F' : '·'}</td>)}</tr>
          </tbody>
        </table>
      </div>
      <p className="sim-nota">F marca un fallo de página. En este modelo siempre va a buscarla al disco; en un sistema real, el fallo menor no. La tabla se desliza si no entra.</p>
      <Lecturas items={[
        { clave: 'fallos', etiqueta: 'Fallos de página', valor: r.fallos },
        { clave: 'aciertos', etiqueta: 'Aciertos', valor: r.aciertos },
        { clave: 'tasa-fallos', etiqueta: 'Tasa de fallos', valor: num((r.fallos / n) * 100, 1), unidad: '%' },
      ]} />
      <p className="sim-memoria-resumen" role="status">Con {marcos} {marcos === 1 ? 'marco' : 'marcos'}, fallos en {n} pedidos: {comparar}.</p>
      <div className="sim-controles sim-memoria-controles">
        <Selector clave="algoritmo" etiqueta="Algoritmo" valor={algoritmo} opciones={ALGORITMOS_PAGINAS} onChange={setAlgoritmo} />
        <Slider clave="marcos" etiqueta="Marcos de memoria" valor={marcos} min={1} max={7} paso={1} onChange={setMarcos} />
      </div>
    </div>
  );
}

const PLANIFICADORES: { valor: Planificacion; texto: string }[] = [
  { valor: 'fcfs', texto: 'FCFS (por orden de llegada)' }, { valor: 'sjf', texto: 'SJF (el más corto primero)' },
  { valor: 'srtf', texto: 'SRTF (al que menos le falta)' }, { valor: 'round-robin', texto: 'Round-robin (turnos)' },
];

function Planificador(p: De<'planificador'>) {
  const [algoritmo, setAlgoritmo] = useState<Planificacion>(p.algoritmo);
  const [quantum, setQuantum] = useState(p.quantum);
  const r = planificar(algoritmo, p.procesos, quantum);
  const [ref, ancho] = useAnchoLienzo();
  const x = (t: number) => 8 + (t / r.total) * (ancho - 16);
  const lectura = r.tramos.map((t) => `${t.nombre ?? 'libre'} de ${t.desde} a ${t.hasta}`).join(', ');
  return (
    <div className="sim-cuerpo">
      <div ref={ref} className="sim-lienzo">
        <p className="sim-muestreo-titulo">Diagrama de Gantt: quién usa el procesador y cuándo</p>
        <svg className="sim-memoria-gantt" viewBox={`0 0 ${ancho} 62`} role="img" aria-label={lectura}>
          {r.tramos.map((t) => (
            <g key={t.desde}>
              <rect className={t.nombre === null ? 'libre' : undefined} x={x(t.desde)} y={8} width={x(t.hasta) - x(t.desde)} height={32} />
              {x(t.hasta) - x(t.desde) > 17 && <text x={(x(t.desde) + x(t.hasta)) / 2} y={29} textAnchor="middle">{t.nombre}</text>}
              {x(t.hasta) - x(t.desde) > 14 && <text x={x(t.desde)} y={55} textAnchor={t.desde === 0 ? 'start' : 'middle'}>{t.desde}</text>}
            </g>
          ))}
          <text x={ancho - 8} y={55} textAnchor="end">{r.total}</text>
        </svg>
      </div>
      <div className="sim-tabla sim-memoria-tabla" tabIndex={0} role="region" aria-label="Tiempos por proceso">
        <table>
          <thead><tr><th scope="col">Proceso</th><th scope="col">Llega</th><th scope="col">Ráfaga</th><th scope="col">Termina</th><th scope="col">Espera</th><th scope="col">Retorno</th></tr></thead>
          <tbody>
            {r.tabla.map((f) => <tr key={f.nombre}><th scope="row">{f.nombre}</th><td>{f.llegada}</td><td>{f.rafaga}</td><td>{f.fin}</td><td>{f.espera}</td><td>{f.retorno}</td></tr>)}
          </tbody>
        </table>
      </div>
      <Lecturas items={[
        { clave: 'espera-media', etiqueta: 'Espera media', valor: num(r.esperaMedia, 2), unidad: 'unidades' },
        { clave: 'retorno-medio', etiqueta: 'Retorno medio', valor: num(r.retornoMedio, 2), unidad: 'unidades' },
        { clave: 'cambios', etiqueta: 'Cambios de proceso', valor: r.cambios },
      ]} />
      <p className="sim-memoria-resumen" role="status">En promedio cada proceso espera {num(r.esperaMedia, 2)} unidades, con {r.cambios} cambios de contexto.</p>
      <div className="sim-controles sim-memoria-controles">
        <Selector clave="algoritmo" etiqueta="Algoritmo" valor={algoritmo} opciones={PLANIFICADORES} onChange={setAlgoritmo} />
        <Slider clave="quantum" etiqueta="Quantum (solo round-robin)" valor={quantum} min={1} max={10} paso={1} onChange={setQuantum} deshabilitado={algoritmo !== 'round-robin'} />
      </div>
    </div>
  );
}
