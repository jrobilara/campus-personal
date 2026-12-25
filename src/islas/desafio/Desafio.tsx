// "Ponete a prueba": pide el banco al entrar, arma el menú de los tres modos y abre la pantalla que toque.
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { url } from '../../lib/url';
import { fnv1a } from '../../lib/mezcla';
import { areaDe, congelar, elegirDesafio, elegirRonda, elegirSimulacro, filtrar, leerCongelado, temaDe, CANTIDAD_DESAFIO } from '../../desafio/seleccion';
import { borrarSimulacro, crearSimulacro, leerSimulacro, type EstadoSimulacro } from '../../desafio/simulacro';
import type { BancoTrivia } from '../../desafio/tipos';
import { cargarCatalogo } from '../../progreso/catalogo-cliente';
import { diaLocal } from '../../progreso/fechas';
import { useProgreso } from '../../progreso/store';
import type { Progreso } from '../../progreso/esquema';
import type { Catalogo } from '../../progreso/tipos';
import AvisoGuardado from '../AvisoGuardado';
import Ronda, { type Partida } from './Ronda';
import Simulacro from './Simulacro';
import { deposito } from './deposito';
import { nombreTema, Titulo, type Datos } from './comun';
import { useNoCortar } from '../../lib/recarga';
import { useAhora } from '../../progreso/hooks';

type Pantalla = { tipo: 'menu' } | { tipo: 'ronda'; partida: Partida } | { tipo: 'simulacro'; estado: EstadoSimulacro };

async function cargarDatos(): Promise<Datos> {
  const pedirBanco = async () => {
    const r = await fetch(url('trivia.json'));
    if (!r.ok) throw new Error(`trivia.json: ${r.status}`);
    return (await r.json()) as BancoTrivia;
  };
  const [banco, cat] = await Promise.all([pedirBanco(), cargarCatalogo()]);
  return { banco, cat, porId: new Map(banco.preguntas.map((q) => [q.id, q])) };
}

export default function Desafio() {
  const [datos, setDatos] = useState<Datos | null | 'error'>(null);
  const [pantalla, setPantalla] = useState<Pantalla>({ tipo: 'menu' });
  /** cambia en cada partida, para que la pantalla arranque de cero */
  const [vez, setVez] = useState(0);
  const cargar = useCallback(() => {
    setDatos(null);
    cargarDatos().then((d) => {
      // un simulacro sin entregar se retoma (o se entrega solo, si ya venció)
      const guardado = leerSimulacro(deposito());
      if (guardado?.ids.some((id) => d.porId.has(id))) setPantalla({ tipo: 'simulacro', estado: guardado });
      else if (guardado) borrarSimulacro(deposito());
      setDatos(d);
    }, (e) => { console.warn('[desafío] no pude cargar las preguntas', e); setDatos('error'); });
  }, []);
  useEffect(cargar, [cargar]);

  const progreso = useProgreso();
  useNoCortar(pantalla.tipo !== 'menu'); // ronda, simulacro o su resultado a la vista

  const abrir = (p: Pantalla) => { setVez((v) => v + 1); setPantalla(p); window.scrollTo(0, 0); };
  const volver = () => abrir({ tipo: 'menu' });

  return (
    <div className="desafio">
      <AvisoGuardado />
      {datos === 'error' ? (
        <>
          <h1>Ponete a prueba</h1>
          <div className="aviso mal" role="alert">
            <p>No pude cargar las preguntas. Si estás sin conexión, abrí el sitio una vez con internet para que queden guardadas.</p>
            <button type="button" className="btn" onClick={cargar}>Reintentar</button>
          </div>
        </>
      ) : !datos ? (
        <><h1>Ponete a prueba</h1><p className="meta" aria-busy="true">Cargando las preguntas…</p></>
      ) : pantalla.tipo === 'ronda' ? (
        <Ronda key={vez} datos={datos} partida={pantalla.partida} volver={volver}
          otra={() => abrir({ tipo: 'ronda', partida: otraPartida(datos, pantalla.partida, progreso?.trivia.preguntas ?? {}) })} />
      ) : pantalla.tipo === 'simulacro' ? (
        <Simulacro key={vez} datos={datos} inicial={pantalla.estado} otra={volver} volver={volver} />
      ) : (
        <Menu datos={datos} vez={vez} abrir={abrir} />
      )}
    </div>
  );
}

/** Repetir el desafío no cuenta; "otra ronda" sortea de nuevo con el mismo filtro. */
function otraPartida(datos: Datos, p: Partida, preguntas: Progreso['trivia']['preguntas']): Partida {
  if (p.tipo === 'desafio') return { ...p, cuenta: false };
  const semilla = Date.now();
  return { ...p, semilla, preguntas: elegirRonda(datos.banco.preguntas, { ...p.filtro, cantidad: p.pedidas, semilla }, preguntas) };
}

const MODOS = ['desafio', 'trivia', 'simulacro'] as const;
/** `?tema=`, `?area=` y `?modo=`. Lo desconocido se ignora y se avisa. */
function leerFiltro(datos: Datos) {
  const q = new URLSearchParams(location.search);
  const avisos: string[] = [];
  const tomar = (clave: string, vale: (v: string) => boolean, problema: (v: string) => string) => {
    const v = q.get(clave);
    if (v === null) return undefined;
    if (vale(v)) return v;
    avisos.push(`${problema(v)} Lo ignoré.`);
    return undefined;
  };
  return {
    tema: tomar('tema', (v) => datos.banco.preguntas.some((p) => temaDe(p.id) === v), (v) => `El enlace pide el tema «${v}», que no tiene preguntas.`),
    area: tomar('area', (v) => datos.banco.preguntas.some((p) => areaDe(p) === v), (v) => `El enlace pide el área «${v}», que no tiene preguntas.`),
    modo: tomar('modo', (v) => (MODOS as readonly string[]).includes(v), (v) => `El enlace pide el modo «${v}», que no existe.`),
    avisos,
  };
}

function Menu({ datos, vez, abrir }: { datos: Datos; vez: number; abrir: (p: Pantalla) => void }) {
  const progreso = useProgreso();
  const banco = datos.banco.preguntas;
  const [filtro] = useState(() => leerFiltro(datos));
  const [tema, setTema] = useState(filtro.tema);
  const areas = useMemo(() => [...datos.cat.areas].sort((a, b) => a.orden - b.orden).filter((a) => banco.some((q) => areaDe(q) === a.id)), [datos, banco]);
  const inicialAreas = filtro.area ? [filtro.area] : [];
  const [areasTrivia, setAreasTrivia] = useState<string[]>(inicialAreas);
  const [areasSimulacro, setAreasSimulacro] = useState<string[]>(inicialAreas);
  const [cantidad, setCantidad] = useState('10');
  const [conReloj, setConReloj] = useState('si');
  const [preguntasSim, setPreguntasSim] = useState('20');
  const [minutos, setMinutos] = useState('30');
  const trivia = useRef<HTMLElement>(null);
  const simulacro = useRef<HTMLElement>(null);
  const dia = diaLocal(useAhora()); // cambia solo al pasar la medianoche y al volver a la pestaña
  const hecho = progreso?.trivia.desafios[dia];

  useEffect(() => {
    // al entrar con un enlace, el foco va a la modalidad pedida
    const destino = filtro.modo === 'simulacro' ? simulacro : filtro.modo === 'trivia' || filtro.tema || filtro.area ? trivia : null;
    if (vez === 0 && destino) { destino.current?.querySelector('h2')?.focus(); destino.current?.scrollIntoView(); }
  }, [filtro, vez]);

  function jugarDesafio(cuenta: boolean) {
    const hoy = diaLocal(new Date());
    const preguntas = elegirDesafio(banco, hoy, leerCongelado(hoy));
    if (!preguntas.length) return;
    congelar(hoy, preguntas.map((q) => q.id));
    abrir({ tipo: 'ronda', partida: { tipo: 'desafio', dia: hoy, preguntas, semilla: fnv1a(hoy), cuenta } });
  }
  function jugarTrivia(e: { preventDefault(): void }) {
    e.preventDefault();
    if (!progreso) return;
    const semilla = Date.now();
    const pedidas = Number(cantidad);
    const preguntas = elegirRonda(banco, { areas: areasTrivia, tema, cantidad: pedidas, semilla }, progreso.trivia.preguntas);
    if (!preguntas.length) return;
    const completa = !tema && preguntas.length === pedidas;
    const modo = completa ? (`${cantidad as '10' | '20'}-${conReloj === 'si' ? 'reloj' : 'libre'}` as const) : null;
    abrir({ tipo: 'ronda', partida: { tipo: 'trivia', preguntas, semilla, conReloj: conReloj === 'si', modo, pedidas, filtro: { areas: areasTrivia, tema } } });
  }
  function jugarSimulacro(e: { preventDefault(): void }) {
    e.preventDefault();
    const ahora = Date.now();
    const preguntas = elegirSimulacro(banco, { areas: areasSimulacro, cantidad: Number(preguntasSim), semilla: ahora });
    if (preguntas.length) abrir({ tipo: 'simulacro', estado: crearSimulacro(preguntas, Number(minutos), ahora) });
  }

  const disponiblesTrivia = filtrar(banco, { areas: areasTrivia, tema }).length;
  const disponiblesSim = filtrar(banco, { areas: areasSimulacro }).length;

  return (
    <div className="angosto">
      {vez === 0 ? <h1>Ponete a prueba</h1> : <Titulo clave={vez}>Ponete a prueba</Titulo>}
      {filtro.avisos.map((a) => <p key={a} className="aviso info" role="status">{a}</p>)}
      {banco.length === 0 ? (
        <div className="vacio"><h2>Todavía no hay preguntas</h2><p>Se están escribiendo. Mientras tanto, el repaso tiene tus tarjetas.</p><a className="btn" href={url('repaso/')}>Ir al repaso</a></div>
      ) : (
        <>
          <section className="bloque des-bloque" aria-labelledby="dia-t">
            <h2 id="dia-t">Desafío del día</h2>
            {banco.length < CANTIDAD_DESAFIO ? (
              <p className="meta">Todavía no hay preguntas suficientes para armar el desafío.</p>
            ) : hecho ? (
              <>
                <p data-testid="desafio-hecho">Hoy ya lo hiciste: <strong>{hecho.aciertos} de {hecho.total}</strong>. Mañana hay otro.</p>
                <button type="button" className="btn" onClick={() => jugarDesafio(false)}>Repetir sin que cuente</button>
              </>
            ) : (
              <>
                <p className="meta">5 preguntas, las mismas durante todo el día. Sin configurar nada.</p>
                <button type="button" className="btn btn-marca" disabled={!progreso} onClick={() => jugarDesafio(true)}>Jugar el de hoy</button>
              </>
            )}
          </section>

          <section ref={trivia} className="bloque des-bloque" aria-labelledby="tri-t">
            <h2 id="tri-t" tabIndex={-1}>Trivia</h2>
            <form onSubmit={jugarTrivia}>
              {tema ? (
                <p>Solo del tema <strong>{nombreTema(datos.cat, tema)}</strong>. <button type="button" className="btn btn-chico" onClick={() => setTema(undefined)}>Jugar con todo</button></p>
              ) : (
                <Areas areas={areas} elegidas={areasTrivia} cambiar={setAreasTrivia} />
              )}
              <Segmentos titulo="Cantidad" nombre="cantidad" valor={cantidad} cambiar={setCantidad} opciones={[['10', '10 preguntas'], ['20', '20 preguntas']]} />
              <Segmentos titulo="Reloj" nombre="reloj" valor={conReloj} cambiar={setConReloj} opciones={[['si', 'Con reloj (20 s)'], ['no', 'Sin reloj']]} />
              {disponiblesTrivia < Number(cantidad) && <p className="meta">Con ese filtro hay {disponiblesTrivia}: jugás con las que hay.</p>}
              <button type="submit" className="btn btn-marca" disabled={!progreso}>Empezar trivia</button>
            </form>
          </section>

          <section ref={simulacro} className="bloque des-bloque" aria-labelledby="sim-t">
            <h2 id="sim-t" tabIndex={-1}>Simulacro de examen</h2>
            <form onSubmit={jugarSimulacro}>
              <Areas areas={areas} elegidas={areasSimulacro} cambiar={setAreasSimulacro} />
              <Segmentos titulo="Preguntas" nombre="preguntas" valor={preguntasSim} cambiar={setPreguntasSim} opciones={[['10', '10'], ['20', '20'], ['40', '40']]} />
              <Segmentos titulo="Tiempo" nombre="tiempo" valor={minutos} cambiar={setMinutos} opciones={[['15', '15 min'], ['30', '30 min'], ['60', '60 min']]} />
              <p className="meta">Sin corrección hasta entregar.{disponiblesSim < Number(preguntasSim) ? ` Con ese filtro hay ${disponiblesSim}: entran las que hay.` : ''}</p>
              <button type="submit" className="btn btn-marca">Empezar simulacro</button>
            </form>
          </section>
        </>
      )}
    </div>
  );
}

function Areas({ areas, elegidas, cambiar }: { areas: Catalogo['areas']; elegidas: string[]; cambiar: (x: string[]) => void }) {
  return (
    <fieldset className="des-campo">
      <legend>Áreas</legend>
      <div className="des-chips">
        <label className="des-chip"><input type="checkbox" checked={elegidas.length === 0} onChange={() => cambiar([])} /> Todas</label>
        {areas.map((a) => (
          <label key={a.id} className="des-chip">
            <input type="checkbox" checked={elegidas.includes(a.id)} onChange={(e) => cambiar(e.target.checked ? [...elegidas, a.id] : elegidas.filter((x) => x !== a.id))} /> {a.nombre}
          </label>
        ))}
      </div>
    </fieldset>
  );
}

function Segmentos({ titulo, nombre, valor, cambiar, opciones }: { titulo: string; nombre: string; valor: string; cambiar: (v: string) => void; opciones: [string, string][] }) {
  return (
    <fieldset className="des-campo">
      <legend>{titulo}</legend>
      <div className="des-chips">
        {opciones.map(([v, t]) => (
          <label key={v} className="des-chip"><input type="radio" name={nombre} value={v} checked={valor === v} onChange={() => cambiar(v)} /> {t}</label>
        ))}
      </div>
    </fieldset>
  );
}
