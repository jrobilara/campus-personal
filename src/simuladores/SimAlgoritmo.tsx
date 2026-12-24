// SimAlgoritmo (CONTRATO-V2 §9.10): ordenar, buscar, crecimiento de costos y estructuras de datos.
import { useMemo, useRef, useState } from 'react';
import { Boton, Botones, Lecturas, Leyenda, Selector, Slider, useBucle, useVisible, type ItemLectura } from './ui';
import { num } from './formato';
import { useMenosMovimiento } from '../lib/tema';
import type { PropsSimAlgoritmo } from './props';
import {
  altura, buscar, buscarArbol, buscarHash, cadenaMasLarga, CLAVES, contar, costo, duracion, FUNCIONES, insertarArbol, insertarHash,
  numeroLargo, ordenar, peorCaso, sacarArbol, sacarHash, type Nodo,
} from './algoritmo/calculo';
import { camino, Grafico, useAnchoLienzo } from './muestreo/comun';
import './muestreo/muestreo.css';
import './algoritmo/algoritmo.css';

type De<M> = Extract<PropsSimAlgoritmo, { modo: M }>;

export default function SimAlgoritmo(props: PropsSimAlgoritmo) {
  if (props.modo === 'ordenar') return <Ordenar {...props} />;
  if (props.modo === 'buscar') return <Buscar {...props} />;
  if (props.modo === 'crecimiento') return <Crecimiento {...props} />;
  return <Estructura {...props} />;
}

const NOMBRES = { burbuja: 'Burbuja', insercion: 'Inserción', mezcla: 'Mezcla (merge sort)', rapido: 'Rápido (quicksort)' } as const;

function Ordenar(p: De<'ordenar'>) {
  const [algoritmo, setAlgoritmo] = useState(p.algoritmo);
  const [orden, setOrden] = useState<'dados' | 'ordenados' | 'reves'>('dados');
  const [i, setI] = useState(0);
  const [andando, setAndando] = useState(false);
  const menos = useMenosMovimiento();
  const raiz = useRef<HTMLDivElement>(null);
  const visible = useVisible(raiz);
  const pasos = useMemo(() => {
    const d = orden === 'dados' ? p.datos : [...p.datos].sort((a, b) => (orden === 'ordenados' ? a - b : b - a));
    return ordenar(algoritmo, d);
  }, [algoritmo, orden, p.datos]);
  const ultimo = pasos.length - 1;
  const paso = pasos[Math.min(i, ultimo)]!;
  const corre = andando && !menos && i < ultimo;
  useBucle(() => setI((x) => Math.min(ultimo, x + 1)), { pausado: !corre, pasoMs: 500, visible });
  const reiniciar = () => { setI(0); setAndando(false); };
  const max = Math.max(...p.datos);
  const estado = i === 0 ? 'sin empezar' : i >= ultimo ? 'ordenado' : 'ordenando';
  return (
    <div className="sim-cuerpo" ref={raiz}>
      <div className="sim-algoritmo-barras" role="img" aria-label={`Barras: ${paso.datos.join(', ')}.`}>
        {paso.datos.map((v, k) => (
          <div key={k} className={`sim-algoritmo-barra${paso.marcados.includes(k) ? ' marcada' : ''}`} aria-hidden="true">
            <i style={{ height: `${(v / max) * 82}%` }} /><span>{v}</span>
          </div>
        ))}
      </div>
      <p className="sim-algoritmo-resumen" role="status">{paso.texto}</p>
      <Botones>
        <Boton clave="paso" onClick={() => { setAndando(false); setI((x) => Math.min(ultimo, x + 1)); }} deshabilitado={i >= ultimo}>Paso</Boton>
        {!menos && <Boton clave="auto" activo={corre} onClick={() => { if (i >= ultimo) setI(0); setAndando(!corre); }}>Auto</Boton>}
        <Boton clave="final" onClick={() => { setAndando(false); setI(ultimo); }}>Al final</Boton>
        <Boton clave="reiniciar" onClick={reiniciar}>Reiniciar</Boton>
      </Botones>
      <Lecturas items={[
        { clave: 'comparaciones', etiqueta: 'Comparaciones', valor: paso.comparaciones },
        { clave: 'movimientos', etiqueta: algoritmo === 'mezcla' ? 'Escrituras' : algoritmo === 'rapido' ? 'Elementos repartidos' : 'Intercambios', valor: paso.movimientos },
        { clave: 'estado', etiqueta: 'Estado', valor: estado },
      ]} />
      <div className="sim-controles">
        <Selector clave="algoritmo" etiqueta="Algoritmo" valor={algoritmo} opciones={(Object.keys(NOMBRES) as (keyof typeof NOMBRES)[]).map((v) => ({ valor: v, texto: NOMBRES[v] }))} onChange={(v) => { setAlgoritmo(v); reiniciar(); }} />
        <Selector clave="orden" etiqueta="Cómo llegan los datos" valor={orden} opciones={[{ valor: 'dados', texto: 'Mezclados' }, { valor: 'ordenados', texto: 'Ya ordenados' }, { valor: 'reves', texto: 'Al revés' }]} onChange={(v) => { setOrden(v); reiniciar(); }} />
      </div>
    </div>
  );
}

function Buscar(p: De<'buscar'>) {
  const [metodo, setMetodo] = useState(p.metodo);
  const [n, setN] = useState(p.n);
  const [objetivo, setObjetivo] = useState(p.objetivo);
  const r = buscar(metodo, n, objetivo);
  const pos = (v: number) => `${((v - 0.5) / n) * 100}%`;
  // en la lineal una fila por mirada no entra: se muestra una sola con todo lo recorrido
  const filas = metodo === 'binaria'
    ? r.tramos.map((t, i) => ({ rotulo: `${i + 1}: ${t.mira}`, a: t.a, b: t.b, mira: t.mira }))
    : [{ rotulo: `1 a ${r.tramos.at(-1)!.mira}`, a: 1, b: r.tramos.at(-1)!.mira, mira: r.tramos.at(-1)!.mira }];
  const resumen = `${r.encontrado ? `Encontró el ${objetivo}` : `El ${objetivo} no está en la lista`} después de mirar ${r.comparaciones} ${r.comparaciones === 1 ? 'elemento' : 'elementos'} de ${n}.`;
  return (
    <div className="sim-cuerpo">
      <div role="img" aria-label={resumen} style={{ display: 'grid', gap: 4 }}>
        <p className="sim-muestreo-titulo">{metodo === 'binaria' ? `Lista ordenada de 1 a ${n}. Cada fila: qué rango queda vivo y qué número mira.` : `Lista de 1 a ${n}. Sombreado: lo que tuvo que recorrer.`}</p>
        {filas.map((t) => (
          <div className="sim-algoritmo-tramo" key={t.rotulo} aria-hidden="true">
            <span>{t.rotulo}</span>
            <span className="sim-algoritmo-riel">
              <i className="sim-algoritmo-vivo" style={{ left: `${((t.a - 1) / n) * 100}%`, width: `${((t.b - t.a + 1) / n) * 100}%` }} />
              <i className="sim-algoritmo-mira" style={{ left: pos(t.mira) }} />
            </span>
          </div>
        ))}
      </div>
      <Lecturas items={[
        { clave: 'comparaciones', etiqueta: 'Elementos mirados', valor: r.comparaciones },
        { clave: 'encontrado', etiqueta: '¿Encontrado?', valor: r.encontrado ? 'sí' : 'no', tono: r.encontrado ? 'buena' : 'alerta' },
        { clave: 'peor-caso', etiqueta: 'Peor caso posible', valor: peorCaso(metodo, n) },
      ]} />
      <p className="sim-algoritmo-resumen">{resumen}</p>
      <div className="sim-controles">
        <Selector clave="metodo" etiqueta="Método" valor={metodo} opciones={[{ valor: 'binaria', texto: 'Binaria' }, { valor: 'lineal', texto: 'Lineal' }]} onChange={setMetodo} />
        <Slider clave="n" etiqueta="Tamaño de la lista (n)" valor={n} min={8} max={1000} paso={1} onChange={setN} />
        <Slider clave="objetivo" etiqueta="Número buscado" valor={objetivo} min={1} max={1000} paso={1} onChange={setObjetivo} />
      </div>
    </div>
  );
}

function Crecimiento(p: De<'crecimiento'>) {
  const [n, setN] = useState(p.n);
  const [elegidas, setElegidas] = useState<string[]>(p.funciones);
  const funciones = FUNCIONES.filter((f) => elegidas.includes(f));
  // eje vertical: potencias de 10, con tope para que 2ⁿ no aplaste al resto
  const tope = Math.min(12, Math.max(2, Math.ceil(Math.log10(Math.max(...funciones.filter((f) => f !== '2ⁿ').map((f) => costo(f, n)), 100)))));
  const nMax = Math.max(n, 10);
  const items: ItemLectura[] = funciones.flatMap((f) => [
    { clave: `ops-${CLAVES[f]}`, etiqueta: `${f}: operaciones`, valor: numeroLargo(costo(f, n)) },
    { clave: `tiempo-${CLAVES[f]}`, etiqueta: `${f}: tiempo`, valor: duracion(costo(f, n) / 1e9) },
  ]);
  return (
    <div className="sim-cuerpo">
      <div className="sim-algoritmo-grafico">
        <Grafico
          titulo="Operaciones según n (escala logarítmica: cada raya multiplica)" etiqueta={`Crecimiento de ${funciones.join(', ')} hasta n = ${nMax}.`}
          dx={[1, nMax]} dy={[0, tope]} alto={220}
          marcasX={[1, Math.round(nMax / 2), nMax].map((v) => ({ v, t: `n = ${v}` }))}
          marcasY={[0, tope / 2, tope].map((v) => ({ v: Math.round(v), t: `10^${Math.round(v)}` }))}
        >
          {(c) => funciones.map((f) => (
            <path key={f} className={`f${FUNCIONES.indexOf(f) % 5}`} d={camino(c, Array.from({ length: 120 }, (_, i): [number, number] => {
              const x = 1 + ((nMax - 1) * i) / 119;
              return [x, Math.min(tope, Math.max(0, Math.log10(Math.max(1, costo(f, x)))))];
            }))} />
          ))}
        </Grafico>
      </div>
      <Leyenda items={funciones.map((f) => {
        const k = FUNCIONES.indexOf(f) % 5;
        return { color: ['var(--suave)', 'var(--ok)', 'var(--color-area)', 'var(--aviso)', 'var(--mal)'][k]!, texto: f, trazo: k === 3 ? 'guiones' as const : k === 4 ? 'puntos' as const : 'continuo' as const };
      })} />
      <p className="sim-nota">Tiempos suponiendo mil millones de operaciones por segundo.</p>
      <Lecturas items={items} />
      <p className="sim-algoritmo-resumen">Con n = {n}, lo más caro de la lista es {funciones.at(-1)}: tarda {duracion(costo(funciones.at(-1)!, n) / 1e9)}.</p>
      <div className="sim-controles">
        <Slider clave="n" etiqueta="Tamaño de la entrada (n)" valor={n} min={1} max={1000} log formato={(v) => String(v)} onChange={(v) => setN(Math.round(v))} />
        <fieldset className="sim-algoritmo-marcas">
          <legend>Funciones a comparar</legend>
          {FUNCIONES.map((f) => (
            <label className="sim-toggle" key={f}>
              <input type="checkbox" checked={elegidas.includes(f)} disabled={elegidas.length === 1 && elegidas.includes(f)}
                onChange={(e) => setElegidas((x) => (e.target.checked ? [...x, f] : x.filter((y) => y !== f)))} />
              <span>{f}</span>
            </label>
          ))}
        </fieldset>
      </div>
    </div>
  );
}

const NOMBRE_ESTRUCTURA = { pila: 'Pila (stack)', cola: 'Cola (queue)', 'arbol-binario': 'Árbol binario de búsqueda', 'tabla-hash': 'Tabla hash' } as const;
const TOPE = 15;

interface Estado { lista: number[]; arbol: Nodo | null; tabla: number[][] }

function Estructura(p: De<'estructura'>) {
  const [tipo, setTipo] = useState(p.estructura);
  const [cubetas, setCubetas] = useState(p.cubetas);
  const armar = (xs: readonly number[], k: number): Estado => ({
    lista: [...xs],
    arbol: xs.reduce<Nodo | null>((a, x) => insertarArbol(a, x).raiz, null),
    tabla: xs.reduce((t, x) => insertarHash(t, x), Array.from({ length: k }, () => [] as number[])),
  });
  const [e, setE] = useState<Estado>(() => armar(p.datos, p.cubetas));
  const [valor, setValor] = useState(p.datos.at(-2) ?? 50);
  const [ultima, setUltima] = useState<{ pasos: number; texto: string } | null>(null);
  const esArbol = tipo === 'arbol-binario', esHash = tipo === 'tabla-hash';
  const tamano = esArbol ? contar(e.arbol) : esHash ? e.tabla.reduce((a, c) => a + c.length, 0) : e.lista.length;

  const agregar = () => {
    if (tamano >= TOPE) return setUltima({ pasos: 0, texto: `El dibujo admite hasta ${TOPE} elementos: sacá alguno.` });
    if (esArbol) {
      const r = insertarArbol(e.arbol, valor);
      setE({ ...e, arbol: r.raiz });
      setUltima({ pasos: r.pasos, texto: contar(r.raiz) === tamano ? `El ${valor} ya estaba: no se repite.` : `Agregó el ${valor} bajando ${r.pasos} niveles.` });
    } else if (esHash) {
      const cadena = e.tabla[valor % cubetas]!;
      setE({ ...e, tabla: insertarHash(e.tabla, valor) });
      setUltima({ pasos: cadena.length + 1, texto: cadena.includes(valor) ? `El ${valor} ya estaba: no se repite.` : `${valor} mod ${cubetas} = ${valor % cubetas}: va a esa cubeta.` });
    } else {
      setE({ ...e, lista: [...e.lista, valor] });
      setUltima({ pasos: 1, texto: `Agregó el ${valor} ${tipo === 'pila' ? 'arriba de todo' : 'al final de la fila'}.` });
    }
  };
  const sacar = () => {
    if (esArbol) {
      const r = sacarArbol(e.arbol, valor);
      setE({ ...e, arbol: r.raiz });
      setUltima({ pasos: r.pasos, texto: r.estaba ? `Sacó el ${valor}.` : `El ${valor} no está.` });
    } else if (esHash) {
      const r = buscarHash(e.tabla, valor);
      setE({ ...e, tabla: sacarHash(e.tabla, valor) });
      setUltima({ pasos: r.pasos, texto: r.esta ? `Sacó el ${valor}.` : `El ${valor} no está.` });
    } else {
      const x = tipo === 'pila' ? e.lista.at(-1) : e.lista[0];
      if (x === undefined) return setUltima({ pasos: 0, texto: 'No hay nada para sacar.' });
      setE({ ...e, lista: tipo === 'pila' ? e.lista.slice(0, -1) : e.lista.slice(1) });
      setUltima({ pasos: 1, texto: `Sacó el ${x}: ${tipo === 'pila' ? 'el último que entró' : 'el primero que entró'}.` });
    }
  };
  const buscarlo = () => {
    let r: { pasos: number; esta: boolean };
    if (esArbol) r = buscarArbol(e.arbol, valor);
    else if (esHash) r = buscarHash(e.tabla, valor);
    else {
      const xs = tipo === 'pila' ? [...e.lista].reverse() : e.lista;
      const i = xs.indexOf(valor);
      r = { pasos: i >= 0 ? i + 1 : xs.length, esta: i >= 0 };
    }
    setUltima({ pasos: r.pasos, texto: `${r.esta ? `Encontró el ${valor}` : `El ${valor} no está`}: ${r.pasos} ${r.pasos === 1 ? 'paso' : 'pasos'}.` });
  };

  const items: ItemLectura[] = [
    { clave: 'tamano', etiqueta: 'Elementos', valor: tamano },
    { clave: 'pasos-ultima', etiqueta: 'Pasos de la última operación', valor: ultima?.pasos ?? '—' },
    ...(esArbol ? [{ clave: 'altura', etiqueta: 'Altura (niveles)', valor: altura(e.arbol) }] : []),
    ...(esHash ? [{ clave: 'cadena-mas-larga', etiqueta: 'Cadena más larga', valor: cadenaMasLarga(e.tabla) }] : []),
  ];
  return (
    <div className="sim-cuerpo">
      {esArbol ? <Arbol raiz={e.arbol} />
        : esHash ? (
          <ul className="sim-algoritmo-cubetas" aria-label="Cubetas de la tabla hash">
            {e.tabla.map((c, i) => (
              <li key={i}><span className="sim-algoritmo-etiqueta">{i}:</span>{c.length ? c.map((x) => <span key={x} className="sim-algoritmo-caja">{x}</span>) : <span className="sim-algoritmo-etiqueta">vacía</span>}</li>
            ))}
          </ul>
        ) : (
          <div className="sim-algoritmo-fila">
            <span className="sim-algoritmo-etiqueta">{tipo === 'pila' ? 'fondo' : 'sale por acá →'}</span>
            {e.lista.map((x, i) => <span key={i} className="sim-algoritmo-caja">{x}</span>)}
            <span className="sim-algoritmo-etiqueta">{tipo === 'pila' ? '← tope: entra y sale' : '← entra'}</span>
          </div>
        )}
      <p className="sim-algoritmo-resumen" role="status">{ultima?.texto ?? 'Elegí un número y agregalo, sacalo o buscalo.'}</p>
      <Lecturas items={items} />
      <div className="sim-controles">
        <Selector clave="estructura" etiqueta="Estructura" valor={tipo} opciones={(Object.keys(NOMBRE_ESTRUCTURA) as (keyof typeof NOMBRE_ESTRUCTURA)[]).map((v) => ({ valor: v, texto: NOMBRE_ESTRUCTURA[v] }))}
          onChange={(v) => { setTipo(v); setE(armar(p.datos, cubetas)); setUltima(null); }} />
        <Slider clave="valor" etiqueta="Número" valor={valor} min={1} max={99} paso={1} onChange={setValor} />
        {esHash && <Slider clave="cubetas" etiqueta="Cubetas" valor={cubetas} min={3} max={13} paso={1} onChange={(k) => { setCubetas(k); setE({ ...e, tabla: armar(e.tabla.flat(), k).tabla }); }} />}
      </div>
      <Botones>
        <Boton clave="agregar" onClick={agregar}>Agregar</Boton>
        <Boton clave="sacar" onClick={sacar}>{tipo === 'pila' || tipo === 'cola' ? 'Sacar' : `Sacar el ${num(valor, 0)}`}</Boton>
        <Boton clave="buscar" onClick={buscarlo}>Buscar</Boton>
        <Boton clave="vaciar" onClick={() => { setE(armar([], cubetas)); setUltima(null); }}>Vaciar</Boton>
        <Boton clave="reiniciar" onClick={() => { setE(armar(p.datos, cubetas)); setUltima(null); }}>Reiniciar</Boton>
      </Botones>
    </div>
  );
}

/** Árbol en orden: cada nodo ocupa una columna y su nivel da la altura. */
function Arbol({ raiz }: { raiz: Nodo | null }) {
  const [ref, ancho] = useAnchoLienzo();
  const nodos: { v: number; col: number; nivel: number; padre?: number }[] = [];
  let col = 0;
  const recorrer = (n: Nodo | null, nivel: number, padre?: number) => {
    if (!n) return;
    recorrer(n.izq, nivel + 1, n.v);
    nodos.push({ v: n.v, col: col++, nivel, padre });
    recorrer(n.der, nivel + 1, n.v);
  };
  recorrer(raiz, 0);
  const paso = (ancho - 12) / Math.max(1, nodos.length);
  const r = Math.min(14, Math.max(8, paso / 2));
  const x = (c: number) => 6 + paso * (c + 0.5);
  const y = (n: number) => 18 + n * 34;
  const porValor = new Map(nodos.map((n) => [n.v, n]));
  return (
    <div ref={ref} className="sim-lienzo">
      <svg className="sim-algoritmo-dibujo" viewBox={`0 0 ${ancho} ${y(Math.max(0, altura(raiz) - 1)) + 20}`} role="img"
        aria-label={raiz ? `Árbol de ${nodos.length} nodos y ${altura(raiz)} niveles, con raíz ${raiz.v}. En orden: ${nodos.map((n) => n.v).join(', ')}.` : 'Árbol vacío.'}>
        {nodos.map((n) => {
          const p = n.padre === undefined ? undefined : porValor.get(n.padre);
          return p && <line key={`l${n.v}`} x1={x(p.col)} y1={y(p.nivel)} x2={x(n.col)} y2={y(n.nivel)} />;
        })}
        {nodos.map((n) => (
          <g key={n.v}>
            <circle cx={x(n.col)} cy={y(n.nivel)} r={r} />
            <text x={x(n.col)} y={y(n.nivel) + 4} textAnchor="middle" style={r < 11 ? { fontSize: 10 } : undefined}>{n.v}</text>
          </g>
        ))}
      </svg>
    </div>
  );
}
