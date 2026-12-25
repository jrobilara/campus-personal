// SimAprendizaje (CONTRATO-V2 §9.12): sobreajuste, árbol de decisión, red mínima, algoritmo genético y temperatura.
import { useMemo, useRef, useState } from 'react';
import { Boton, Botones, Interruptor, Lecturas, Leyenda, Selector, Slider, type ItemLectura } from './ui';
import { num } from './formato';
import { mulberry32 } from './azar';
import type { PropsSimAprendizaje } from './props';
import {
  aciertos, adelante, ajustar, ATRIBUTOS, arbol, datosSobreajuste, entrenar, entropiaBits, error, evaluar, evolucionar, ganancias, impureza, PROBLEMAS,
  redNueva, rmse, temperatura, type NodoArbol, type Red,
} from './aprendizaje/calculo';
import { JUGAR } from './presets/quinlan';
import { camino, corto, Grafico } from './muestreo/comun';
import './muestreo/muestreo.css';
import './aprendizaje/aprendizaje.css';

type De<M> = Extract<PropsSimAprendizaje, { modo: M }>;

export default function SimAprendizaje(props: PropsSimAprendizaje) {
  if (props.modo === 'sobreajuste') return <Sobreajuste {...props} />;
  if (props.modo === 'arbol') return <Arbol {...props} />;
  if (props.modo === 'red') return <Neuronal {...props} />;
  if (props.modo === 'genetico') return <Genetico {...props} />;
  return <Temperatura {...props} />;
}

function Sobreajuste(p: De<'sobreajuste'>) {
  const [grado, setGrado] = useState(p.grado);
  const [ruido, setRuido] = useState(p.ruido);
  const d = useMemo(() => datosSobreajuste(ruido, p.semilla), [ruido, p.semilla]);
  const modelos = useMemo(() => Array.from({ length: 11 }, (_, i) => {
    const c = ajustar(d.entrenamiento, i + 1);
    return { c, e: rmse(c, d.entrenamiento), v: rmse(c, d.validacion) };
  }), [d]);
  const m = modelos[grado - 1]!;
  const mejor = modelos.reduce((a, x, i) => (x.v < modelos[a]!.v ? i : a), 0) + 1;
  const limite = (v: number) => Math.min(2.2, Math.max(-2.2, v));
  const curva = Array.from({ length: 201 }, (_, i): [number, number] => [-1 + i / 100, limite(evaluar(m.c, -1 + i / 100))]);
  const topeError = Math.min(1.5, Math.max(...modelos.map((x) => x.v)));
  const resumen = grado === mejor
    ? `Grado ${grado}: es el que menos se equivoca con datos que no vio.`
    : grado > mejor
      ? `Grado ${grado}: sigue el ruido. Por debajo de ${mejor} no llegaba; por encima, el error de validación vuelve a subir.`
      : `Grado ${grado}: la curva es demasiado rígida, se equivoca en los dos conjuntos.`;
  return (
    <div className="sim-cuerpo">
      <div className="sim-aprendizaje-grafico">
        <Grafico titulo="Los datos y la curva ajustada" etiqueta={`Polinomio de grado ${grado} ajustado a 12 puntos. ${resumen}`}
          dx={[-1, 1]} dy={[-2.2, 2.2]} alto={220}
          marcasX={[-1, 0, 1].map((v) => ({ v, t: String(v) }))} marcasY={[-2, -1, 0, 1, 2].map((v) => ({ v, t: String(v) }))}>
          {(c) => (
            <>
              <path className="sim-muestreo-real" d={camino(c, curva)} />
              {d.validacion.map(([x, y]) => <circle key={x} className="sim-aprendizaje-val" cx={c.x(x)} cy={c.y(limite(y))} r={2.5} />)}
              {d.entrenamiento.map(([x, y]) => <circle key={x} className="sim-muestreo-punto" cx={c.x(x)} cy={c.y(limite(y))} r={4} />)}
            </>
          )}
        </Grafico>
      </div>
      <Leyenda items={[{ color: 'var(--tinta)', texto: 'Entrenamiento (relleno)' }, { color: 'var(--mal)', texto: 'Validación (hueco)' }, { color: 'var(--color-area)', texto: 'Curva ajustada', trazo: 'continuo' }]} />
      <div className="sim-aprendizaje-grafico">
        <Grafico titulo="Error según el grado" etiqueta={`Error de entrenamiento y de validación para grados 1 a 11. El de validación es mínimo en ${mejor}.`}
          dx={[1, 11]} dy={[0, topeError]} alto={160}
          marcasX={[1, 3, 5, 7, 9, 11].map((v) => ({ v, t: String(v) }))} marcasY={[0, topeError / 2, topeError].map((v) => ({ v, t: num(v, 1) }))}>
          {(c) => (
            <>
              <path className="sim-muestreo-ideal" d={camino(c, [[grado, 0], [grado, topeError]])} />
              <path className="sim-muestreo-real" d={camino(c, modelos.map((x, i) => [i + 1, Math.min(topeError, x.e)]))} />
              <path className="val" d={camino(c, modelos.map((x, i) => [i + 1, Math.min(topeError, x.v)]))} />
            </>
          )}
        </Grafico>
      </div>
      <Leyenda items={[{ color: 'var(--color-area)', texto: 'Error de entrenamiento', trazo: 'continuo' }, { color: 'var(--mal)', texto: 'Error de validación (se corta arriba)', trazo: 'guiones' }]} />
      <Lecturas items={[
        { clave: 'error-entrenamiento', etiqueta: 'Error en entrenamiento (RMSE)', valor: num(m.e, 3) },
        { clave: 'error-validacion', etiqueta: 'Error en validación (RMSE)', valor: num(m.v, 3), tono: grado === mejor ? 'buena' : m.v > 2 * m.e ? 'alerta' : undefined },
      ]} />
      <p className="sim-aprendizaje-resumen">{resumen}</p>
      <div className="sim-controles">
        <Slider clave="grado" etiqueta="Grado del polinomio" valor={grado} min={1} max={11} paso={1} onChange={setGrado} />
        <Slider clave="ruido" etiqueta="Ruido de los datos" valor={ruido} min={0} max={1} paso={0.05} formato={(v) => num(v, 2)} onChange={setRuido} />
      </div>
    </div>
  );
}

function Rama({ nodo }: { nodo: NodoArbol }) {
  if (!nodo.ramas) {
    const juega = nodo.si >= nodo.no;
    return <span className={`sim-aprendizaje-hoja${juega ? '' : ' no'}`}>{juega ? 'Se juega' : 'No se juega'} ({nodo.si} sí, {nodo.no} no)</span>;
  }
  return (
    <>
      <span className="sim-aprendizaje-pregunta">¿{nodo.atributo}?</span> <span className="sim-nota">({nodo.si} sí, {nodo.no} no)</span>
      <ul>{nodo.ramas.map((r) => <li key={r.valor}>{r.valor} → <Rama nodo={r.nodo} /></li>)}</ul>
    </>
  );
}

function Arbol(p: De<'arbol'>) {
  const [criterio, setCriterio] = useState(p.criterio);
  const [prof, setProf] = useState(p.profundidadMax);
  const g = ganancias(JUGAR, criterio);
  const mejor = g.reduce((a, b) => (b.ganancia > a.ganancia ? b : a));
  const r = arbol(JUGAR, criterio, prof);
  return (
    <div className="sim-cuerpo">
      <div>
        <p className="sim-muestreo-titulo">¿Se juega al aire libre? El árbol que sale de 14 días observados</p>
        <ul className="sim-aprendizaje-arbol"><li><Rama nodo={r.raiz} /></li></ul>
      </div>
      <div className="sim-tabla">
        <table>
          <thead><tr><th scope="col">Atributo</th><th scope="col">Ganancia en la raíz</th></tr></thead>
          <tbody>
            {ATRIBUTOS.map((a, i) => <tr key={a}><th scope="row">{a}{a === mejor.atributo ? ' ◀︎ el mejor' : ''}</th><td>{num(g[i]!.ganancia, 3)}</td></tr>)}
          </tbody>
        </table>
      </div>
      <Lecturas items={[
        { clave: 'impureza-raiz', etiqueta: `Impureza inicial (${criterio === 'gini' ? 'Gini' : 'entropía'})`, valor: num(impureza(JUGAR, criterio), 3) },
        { clave: 'mejor-atributo', etiqueta: 'Mejor primera pregunta', valor: mejor.atributo },
        { clave: 'ganancia', etiqueta: 'Cuánto ordena', valor: num(mejor.ganancia, 3) },
        { clave: 'aciertos', etiqueta: 'Días bien clasificados (de 14)', valor: r.aciertos },
      ]} />
      <p className="sim-aprendizaje-resumen">
        {prof === 0 ? 'Sin ninguna pregunta, lo mejor es decir siempre la respuesta más común.' : `Con ${prof === 1 ? 'una sola pregunta' : `hasta ${prof} preguntas seguidas`} acierta ${r.aciertos} de 14 días.`}
      </p>
      <p className="sim-nota">Datos: tabla 1 de Quinlan, “Induction of Decision Trees” (1986).</p>
      <div className="sim-controles">
        <Selector clave="criterio" etiqueta="Criterio" valor={criterio} opciones={[{ valor: 'entropia', texto: 'Entropía (información)' }, { valor: 'gini', texto: 'Gini' }]} onChange={setCriterio} />
        <Slider clave="profundidadMax" etiqueta="Profundidad máxima" valor={prof} min={0} max={3} paso={1} onChange={setProf} />
      </div>
    </div>
  );
}

function Neuronal(p: De<'red'>) {
  const [problema, setProblema] = useState(p.problema);
  const [neuronas, setNeuronas] = useState(p.neuronas);
  const [tasa, setTasa] = useState(p.tasa);
  const inicial = () => ({ red: redNueva(neuronas, p.semilla), epoca: 0 });
  const [e, setE] = useState<{ red: Red; epoca: number }>(inicial);
  const casos = PROBLEMAS[problema];
  const reiniciar = (n = neuronas) => setE({ red: redNueva(n, p.semilla), epoca: 0 });
  const avanzar = (k: number) => setE((x) => ({ red: entrenar(x.red, casos, tasa, k), epoca: x.epoca + k }));
  const err = error(e.red, casos), ok = aciertos(e.red, casos);
  const G = 16, lado = 120;
  const yOculta = (i: number) => 14 + ((i + 0.5) * 112) / neuronas;
  const linea = (w: number, x1: number, y1: number, x2: number, y2: number, k: string) => (
    <line key={k} className={w >= 0 ? 'pos' : 'neg'} x1={x1} y1={y1} x2={x2} y2={y2} strokeWidth={Math.min(6, 0.6 + Math.abs(w) / 2)} />
  );
  return (
    <div className="sim-cuerpo">
      <div>
        <p className="sim-muestreo-titulo">La red: línea continua suma, línea cortada resta; más grueso, más peso</p>
        <svg className="sim-aprendizaje-red" viewBox="0 0 240 140" role="img" aria-label={`Red con 2 entradas, ${neuronas} neuronas ocultas y 1 salida, época ${e.epoca}.`}>
          {e.red.oculta.map((f, i) => [
            linea(f[0]!, 30, 45, 120, yOculta(i), `a${i}`), linea(f[1]!, 30, 95, 120, yOculta(i), `b${i}`),
            linea(e.red.salida[i]!, 120, yOculta(i), 210, 70, `s${i}`),
          ])}
          {[45, 95].map((y, i) => <g key={y}><circle cx={30} cy={y} r={11} /><text x={30} y={y + 4} textAnchor="middle">x{i + 1}</text></g>)}
          {e.red.oculta.map((_, i) => <circle key={i} cx={120} cy={yOculta(i)} r={8} />)}
          <circle cx={210} cy={70} r={11} /><text x={210} y={74} textAnchor="middle">y</text>
        </svg>
      </div>
      <div>
        <p className="sim-muestreo-titulo">Qué responde en cada punto: más color, más cerca de 1</p>
        <svg className="sim-aprendizaje-red" style={{ maxWidth: '14rem' }} viewBox="-22 -10 164 160" role="img"
          aria-label={casos.map((c) => `Con ${c.x[0]} y ${c.x[1]} responde ${num(adelante(e.red, c.x).salida, 2)}, se esperaba ${c.t}.`).join(' ')}>
          {Array.from({ length: G * G }, (_, k) => {
            const i = k % G, j = Math.floor(k / G);
            const s = adelante(e.red, [(i + 0.5) / G, 1 - (j + 0.5) / G]).salida;
            return <rect key={k} className="zona" x={(i * lado) / G} y={(j * lado) / G} width={lado / G + 0.5} height={lado / G + 0.5} opacity={0.06 + s * 0.6} />;
          })}
          {casos.map((c) => (
            <g key={c.x.join()}>
              <circle className={c.t ? 'caso1' : undefined} cx={c.x[0] * lado} cy={(1 - c.x[1]) * lado} r={7} />
              <text x={c.x[0] * lado + (c.x[0] ? 9 : -9)} y={(1 - c.x[1]) * lado + (c.x[1] ? 20 : -12)} textAnchor={c.x[0] ? 'end' : 'start'} style={{ fontSize: 10 }}>({c.x[0]},{c.x[1]}) → {num(adelante(e.red, c.x).salida, 2)}</text>
            </g>
          ))}
        </svg>
        <p className="sim-nota">Punto lleno: se espera 1. Punto hueco: se espera 0.</p>
      </div>
      <Botones>
        <Boton clave="una-epoca" onClick={() => avanzar(1)}>1 época</Boton>
        <Boton clave="cien-epocas" onClick={() => avanzar(100)}>100 épocas</Boton>
        <Boton clave="mil-epocas" onClick={() => avanzar(1000)}>1000 épocas</Boton>
        <Boton clave="reiniciar" onClick={() => reiniciar()}>Reiniciar</Boton>
      </Botones>
      <Lecturas items={[
        { clave: 'epoca', etiqueta: 'Época', valor: e.epoca },
        { clave: 'error', etiqueta: 'Error cuadrático medio', valor: num(err, 3), tono: err < 0.01 ? 'buena' : undefined },
        { clave: 'aciertos', etiqueta: 'Casos bien (de 4)', valor: ok },
      ]} />
      <p className="sim-aprendizaje-resumen">{e.epoca === 0 ? 'Arranca con pesos al azar: todavía no sabe nada.' : ok === 4 ? `Aprendió ${problema.toUpperCase()} en ${e.epoca} épocas.` : `Después de ${e.epoca} épocas acierta ${ok} de 4.`}</p>
      <div className="sim-controles">
        <Selector clave="problema" etiqueta="Qué tiene que aprender" valor={problema} opciones={(['and', 'or', 'xor'] as const).map((v) => ({ valor: v, texto: v.toUpperCase() }))} onChange={(v) => { setProblema(v); reiniciar(); }} />
        <Slider clave="neuronas" etiqueta="Neuronas ocultas" valor={neuronas} min={1} max={6} paso={1} onChange={(v) => { setNeuronas(v); reiniciar(v); }} />
        <Slider clave="tasa" etiqueta="Tasa de aprendizaje" valor={tasa} min={0.1} max={10} paso={0.1} formato={(v) => num(v, 1)} onChange={setTasa} />
      </div>
    </div>
  );
}

function Genetico(p: De<'genetico'>) {
  const [poblacion, setPoblacion] = useState(p.poblacion);
  const [largo, setLargo] = useState(p.largo);
  const [mutacion, setMutacion] = useState(p.mutacion);
  const [elitismo, setElitismo] = useState(p.elitismo);
  const [gen, setGen] = useState(0);
  const r = useMemo(() => evolucionar({ poblacion, largo, mutacion, elitismo, semilla: p.semilla }, gen), [poblacion, largo, mutacion, elitismo, p.semilla, gen]);
  const ahora = r.historia.at(-1)!;
  const tocar = <T,>(set: (v: T) => void) => (v: T) => { set(v); setGen(0); };
  const xMax = Math.max(20, gen);
  return (
    <div className="sim-cuerpo">
      <div className="sim-aprendizaje-grafico">
        <Grafico titulo="Mejor y promedio de cada generación (unos en la tira)" etiqueta={`Generación ${gen}: el mejor tiene ${ahora.mejor} unos de ${largo} y el promedio es ${num(ahora.promedio, 1)}.`}
          dx={[0, xMax]} dy={[0, largo]} alto={170}
          marcasX={[0, xMax / 2, xMax].map((v) => ({ v: Math.round(v), t: String(Math.round(v)) }))} marcasY={[0, largo / 2, largo].map((v) => ({ v, t: corto(v, 0) }))}>
          {(c) => (
            <>
              <path className="sim-muestreo-real" d={camino(c, r.historia.map((h, i) => [i, h.mejor]))} />
              <path className="val" d={camino(c, r.historia.map((h, i) => [i, h.promedio]))} />
              <circle className="sim-muestreo-punto" cx={c.x(gen)} cy={c.y(ahora.mejor)} r={4} />
            </>
          )}
        </Grafico>
      </div>
      <Leyenda items={[{ color: 'var(--color-area)', texto: 'Mejor', trazo: 'continuo' }, { color: 'var(--mal)', texto: 'Promedio', trazo: 'guiones' }]} />
      <ul className="sim-aprendizaje-poblacion" aria-label="Población actual" tabIndex={0}>
        {r.individuos.map((x, i) => <li key={i}>{x.join('')}</li>)}
      </ul>
      <Botones>
        <Boton clave="una-generacion" onClick={() => setGen((g) => Math.min(500, g + 1))}>1 generación</Boton>
        <Boton clave="veinte-generaciones" onClick={() => setGen((g) => Math.min(500, g + 20))}>20 generaciones</Boton>
        <Boton clave="reiniciar" onClick={() => setGen(0)}>Reiniciar</Boton>
      </Botones>
      <Lecturas items={[
        { clave: 'generacion', etiqueta: 'Generación', valor: gen },
        { clave: 'mejor', etiqueta: `Mejor (de ${largo})`, valor: ahora.mejor, tono: ahora.mejor === largo ? 'buena' : undefined },
        { clave: 'promedio', etiqueta: 'Promedio', valor: num(ahora.promedio, 2) },
      ]} />
      <p className="sim-aprendizaje-resumen">{ahora.mejor === largo ? `Llegó a la tira perfecta, todos unos, en la generación ${r.historia.findIndex((h) => h.mejor === largo)}.` : 'La meta es una tira de puros unos: nadie le dice cómo, solo cuáles sobreviven.'}</p>
      <div className="sim-controles">
        <Slider clave="poblacion" etiqueta="Tamaño de la población" valor={poblacion} min={4} max={50} paso={1} onChange={tocar(setPoblacion)} />
        <Slider clave="largo" etiqueta="Largo de la tira" valor={largo} min={8} max={32} paso={1} onChange={tocar(setLargo)} />
        <Slider clave="mutacion" etiqueta="Mutación por bit" valor={mutacion} min={0} max={0.5} paso={0.01} formato={(v) => `${num(v * 100, 0)} %`} onChange={tocar(setMutacion)} />
        <Interruptor clave="elitismo" etiqueta="Elitismo (el mejor pasa intacto)" activo={elitismo} onChange={tocar(setElitismo)} />
      </div>
    </div>
  );
}

function Temperatura(p: De<'temperatura'>) {
  const [t, setT] = useState(p.temperatura);
  const [topP, setTopP] = useState(p.topP);
  const azar = useRef(mulberry32(p.semilla));
  const [sorteos, setSorteos] = useState<string[]>([]);
  const r = temperatura(p.opciones.map((o) => o.puntaje), t, topP);
  const H = entropiaBits(r.probabilidades);
  const sortear = () => {
    let x = azar.current(), i = 0;
    while (i < r.probabilidades.length - 1 && x >= r.probabilidades[i]!) x -= r.probabilidades[i++]!;
    // por redondeo se podría caer en una descartada: se queda con la última candidata
    while (r.probabilidades[i] === 0 && i > 0) i--;
    setSorteos((s) => [...s.slice(-7), p.opciones[i]!.texto]);
  };
  const items: ItemLectura[] = [
    ...r.probabilidades.map((v, i) => ({ clave: `prob-${i + 1}`, etiqueta: p.opciones[i]!.texto, valor: num(v, 3) })),
    { clave: 'candidatas', etiqueta: 'Palabras candidatas', valor: r.candidatas },
    { clave: 'entropia-bits', etiqueta: 'Incertidumbre', valor: num(H, 3), unidad: 'bits' },
  ];
  return (
    <div className="sim-cuerpo">
      <div role="img" aria-label={`Probabilidad de cada palabra: ${p.opciones.map((o, i) => `${o.texto} ${num(r.probabilidades[i]! * 100, 1)} %`).join(', ')}.`} style={{ display: 'grid', gap: 4 }}>
        <p className="sim-muestreo-titulo">Con qué probabilidad sale cada palabra</p>
        {p.opciones.map((o, i) => {
          const fuera = r.probabilidades[i] === 0;
          const v = fuera ? r.sinCorte[i]! : r.probabilidades[i]!;
          return (
            <div key={i} className={`sim-aprendizaje-barra${fuera ? ' fuera' : ''}`} aria-hidden="true">
              <span>{o.texto}</span><span className="sim-aprendizaje-riel"><i style={{ width: `${v * 100}%` }} /></span>
              <span>{fuera ? 'afuera' : `${num(v * 100, 1)} %`}</span>
            </div>
          );
        })}
      </div>
      <Botones><Boton clave="sortear" onClick={sortear}>Sortear palabra</Boton></Botones>
      <p className="sim-aprendizaje-resumen" role="status">{sorteos.length ? `Salieron: ${sorteos.join(', ')}.` : 'Sorteá varias veces y mirá cuánto se repite.'}</p>
      <Lecturas items={items} />
      <p className="sim-aprendizaje-resumen">{t < 0.5 ? 'Temperatura baja: casi siempre gana la de más puntaje.' : t > 1.5 ? 'Temperatura alta: las probabilidades se emparejan y salen palabras raras.' : 'Temperatura media: gana seguido la favorita, pero no siempre.'}</p>
      <div className="sim-controles">
        <Slider clave="temperatura" etiqueta="Temperatura" valor={t} min={0.1} max={3} paso={0.1} formato={(v) => num(v, 1)} onChange={(v) => setT(Math.round(v * 10) / 10)} />
        <Slider clave="topP" etiqueta="Top-p" valor={topP} min={0.1} max={1} paso={0.05} formato={(v) => num(v, 2)} onChange={(v) => setTopP(Math.round(v * 100) / 100)} />
      </div>
    </div>
  );
}
