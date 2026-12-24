// Una ronda que corrige después de cada pregunta: la usan el desafío del día y la trivia.
import { useEffect, useRef, useState } from 'react';
import { SEGUNDOS_POR_PREGUNTA, restante } from '../../desafio/reloj';
import { CANTIDAD_DESAFIO, type Filtro } from '../../desafio/seleccion';
import { registrarDesafio, registrarPregunta, registrarRonda } from '../../progreso/store';
import type { ModoTrivia } from '../../progreso/esquema';
import type { PreguntaBanco } from '../../desafio/tipos';
import { areaDeLaPregunta, Enlace, Fuente, Html, Opciones, Titulo, type Datos } from './comun';

export type Partida =
  | { tipo: 'desafio'; dia: string; preguntas: PreguntaBanco[]; semilla: number; cuenta: boolean }
  | { tipo: 'trivia'; preguntas: PreguntaBanco[]; semilla: number; conReloj: boolean; modo: ModoTrivia | null; pedidas: number; filtro: Filtro };

interface Props { datos: Datos; partida: Partida; otra: () => void; volver: () => void }

export default function Ronda({ datos, partida, otra, volver }: Props) {
  const { preguntas, semilla } = partida;
  const conReloj = partida.tipo === 'trivia' && partida.conReloj;
  const [i, setI] = useState(0);
  const [elegida, setElegida] = useState<number | null>(null);
  /** null = sin responder; `tiempo` = venció el reloj */
  const [respuesta, setRespuesta] = useState<null | { ok: boolean; tiempo: boolean }>(null);
  const [marcador, setMarcador] = useState({ bien: 0, racha: 0, mejor: 0, falladas: [] as PreguntaBanco[] });
  const [fin, setFin] = useState(false);
  const [segundos, setSegundos] = useState(SEGUNDOS_POR_PREGUNTA);
  const [errorGuardar, setErrorGuardar] = useState(false);
  const venceEn = useRef(0);
  const respondida = useRef(false);
  const siguiente = useRef<HTMLButtonElement>(null);
  const q = preguntas[i]!;

  const guardar = (promesa: Promise<unknown>) =>
    promesa.catch((e) => { console.warn('[desafío] no pude guardar el resultado', e); setErrorGuardar(true); });

  function responder(opcion: number | null) {
    if (respondida.current) return; // el botón y el reloj pueden coincidir
    respondida.current = true;
    const ok = opcion === q.c;
    setRespuesta({ ok, tiempo: opcion === null });
    const racha = ok ? marcador.racha + 1 : 0;
    const nuevo = { bien: marcador.bien + (ok ? 1 : 0), racha, mejor: Math.max(marcador.mejor, racha), falladas: ok ? marcador.falladas : [...marcador.falladas, q] };
    setMarcador(nuevo);
    void guardar(registrarPregunta(q.id, ok));
    // la ronda termina con la última respuesta: irse sin mirar el resultado no la pierde
    const total = preguntas.length;
    if (i + 1 < total) return;
    if (partida.tipo === 'trivia') void guardar(registrarRonda({ modo: partida.modo, aciertos: nuevo.bien, total, racha: nuevo.mejor }));
    else if (partida.cuenta) void guardar(registrarDesafio(partida.dia, { aciertos: nuevo.bien, total: CANTIDAD_DESAFIO }));
  }

  useEffect(() => {
    if (!conReloj || fin || respuesta) return;
    const mirar = () => {
      const s = restante(venceEn.current, Date.now());
      setSegundos(s);
      if (s === 0) responder(null);
    };
    const t = setInterval(mirar, 200);
    return () => clearInterval(t);
  });
  // cada pregunta nueva arranca su propio vencimiento
  useEffect(() => {
    venceEn.current = Date.now() + SEGUNDOS_POR_PREGUNTA * 1000;
    respondida.current = false;
    setSegundos(SEGUNDOS_POR_PREGUNTA);
  }, [i]);
  // los radios quedan deshabilitados y se va el botón: el foco pasa a "Siguiente"
  useEffect(() => { if (respuesta) siguiente.current?.focus(); }, [respuesta]);

  function seguir() {
    if (i + 1 < preguntas.length) { setI(i + 1); setElegida(null); setRespuesta(null); return; }
    setFin(true);
  }

  const nombre = partida.tipo === 'desafio' ? 'Desafío del día' : 'Trivia';
  const aviso = errorGuardar && <p className="error-campo" role="alert">No pude guardar tu resultado en este navegador. Podés seguir jugando.</p>;

  if (fin) {
    return (
      <div className="angosto" data-testid="resultado-ronda">
        <Titulo clave="fin">Resultado</Titulo>
        <p className="des-grande" role="status">{marcador.bien}/{preguntas.length}</p>
        <p>Mejor racha: <strong>{marcador.mejor}</strong>{partida.tipo === 'desafio' && !partida.cuenta ? ' · Este intento no cuenta.' : ''}</p>
        {aviso}
        {marcador.falladas.length > 0 ? (
          <>
            <h2>Para repasar</h2>
            <ul>{marcador.falladas.map((f) => <li key={f.id}><Html clase="des-linea" html={f.p} /> <Enlace datos={datos} id={f.id} /></li>)}</ul>
          </>
        ) : <p className="aviso ok">Ninguna fallada.</p>}
        <div className="fila-acciones">
          <button type="button" className="btn btn-marca" onClick={otra}>{partida.tipo === 'desafio' ? 'Repetir sin que cuente' : 'Otra ronda'}</button>
          <button type="button" className="btn" onClick={volver}>Volver</button>
        </div>
      </div>
    );
  }

  return (
    <div className="angosto" data-testid="ronda">
      <div className="des-barra">
        <h1 className="des-nombre">{nombre} · {i + 1} de {preguntas.length}</h1>
        <span>Racha: <strong data-testid="racha-viva">{marcador.racha}</strong></span>
        {conReloj && <span className="des-reloj" data-testid="reloj">Quedan {segundos} s</span>}
      </div>
      <span className="medidor des-avance" aria-hidden="true"><i style={{ ['--valor' as string]: `${(i / preguntas.length) * 100}%` }} /></span>
      {partida.tipo === 'trivia' && preguntas.length < partida.pedidas && (
        <p className="meta">Pediste {partida.pedidas} y con ese filtro hay {preguntas.length}: jugás con las que hay.</p>
      )}
      <p className="meta">{areaDeLaPregunta(datos, q)}</p>
      <Titulo clave={q.id} nivel={2}><span dangerouslySetInnerHTML={{ __html: q.p }} /></Titulo>
      <form onSubmit={(e: { preventDefault(): void }) => { e.preventDefault(); if (elegida !== null) responder(elegida); }}>
        <Opciones key={q.id} q={q} semilla={semilla} elegida={elegida} corregida={!!respuesta} elegir={setElegida} nombre={`r-${i}`} />
        {!respuesta && <button type="submit" className="btn btn-marca" disabled={elegida === null}>Responder</button>}
      </form>
      <div role="status">
        {respuesta && (
          <div className={`resultado ${respuesta.ok ? 'ok' : 'mal'}`}>
            <strong className="veredicto">{respuesta.ok ? 'Bien' : respuesta.tiempo ? 'Se acabó el tiempo' : 'No era esa'}</strong>
            <Html html={q.x} />
            <Fuente datos={datos} q={q} />
          </div>
        )}
      </div>
      {aviso}
      <div className="fila-acciones">
        {respuesta && <button ref={siguiente} type="button" className="btn btn-marca" onClick={seguir}>{i + 1 < preguntas.length ? 'Siguiente' : 'Ver el resultado'}</button>}
        <button type="button" className="btn btn-chico" onClick={volver}>Salir</button>
      </div>
    </div>
  );
}
