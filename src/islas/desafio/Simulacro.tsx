// El simulacro en curso y su corrección. No muestra nada de la respuesta correcta hasta entregar.
import { useEffect, useRef, useState } from 'react';
import { avisoDeTiempo, reloj, restante } from '../../desafio/reloj';
import { entregar, guardarSimulacro, borrarSimulacro, type Corregido, type Entrega, type EstadoSimulacro } from '../../desafio/simulacro';
import { ordenOpciones, temaDe } from '../../desafio/seleccion';
import { registrarSimulacro } from '../../progreso/store';
import { deposito } from './deposito';
import { areaDeLaPregunta, Enlace, Fuente, Html, LETRAS, nombreArea, Opciones, Titulo, type Datos } from './comun';

interface Props { datos: Datos; inicial: EstadoSimulacro; otra: () => void; volver: () => void }

export default function Simulacro({ datos, inicial, otra, volver }: Props) {
  const [s, setS] = useState(inicial);
  const [i, setI] = useState(0);
  const [segundos, setSegundos] = useState(() => restante(inicial.venceEn, Date.now()));
  const [anuncio, setAnuncio] = useState('');
  const [confirma, setConfirma] = useState<null | 'entregar' | 'abandonar'>(null);
  const [resultado, setResultado] = useState<Corregido | null>(null);
  const [errorGuardar, setErrorGuardar] = useState(false);
  const [sinDeposito, setSinDeposito] = useState(false);
  const antes = useRef(segundos);
  /** al cerrar una confirmación con "Seguir", el foco vuelve al botón que la abrió */
  const devolverFoco = useRef<'entregar' | 'abandonar' | null>(null);
  const botonQueAbrio = (cual: 'entregar' | 'abandonar') => (el: HTMLButtonElement | null) => {
    if (el && devolverFoco.current === cual) { devolverFoco.current = null; el.focus(); }
  };
  const seguir = () => { devolverFoco.current = confirma; setConfirma(null); };
  const actual = useRef(s);
  actual.current = s;
  const preguntas = s.ids.flatMap((id) => datos.porId.get(id) ?? []);
  const q = preguntas[Math.min(i, preguntas.length - 1)]!;

  const registrar = (c: Corregido) =>
    registrarSimulacro(c.resumen, c.respuestas).then(
      () => setErrorGuardar(false),
      (e) => { console.warn('[simulacro] no pude guardar el resultado', e); setErrorGuardar(true); },
    );

  function terminar(entrega: Entrega) {
    const c = entregar(deposito(), actual.current, datos.porId, Date.now(), entrega);
    if (!c) return;
    setResultado(c);
    void registrar(c);
  }

  useEffect(() => { if (!guardarSimulacro(deposito(), inicial)) setSinDeposito(true); }, [inicial]);
  useEffect(() => {
    if (resultado) return;
    const mirar = () => {
      const quedan = restante(actual.current.venceEn, Date.now());
      const dicho = avisoDeTiempo(antes.current, quedan);
      if (dicho) setAnuncio(dicho);
      antes.current = quedan;
      setSegundos(quedan);
      if (quedan === 0) terminar('tiempo');
    };
    mirar();
    const t = setInterval(mirar, 250);
    return () => clearInterval(t);
  }, [resultado]);

  /** Cada cambio se guarda en el momento: recargar la página no pierde nada. */
  const cambiar = (cambio: Partial<EstadoSimulacro>) => {
    const nuevo = { ...actual.current, ...cambio };
    actual.current = nuevo;
    setS(nuevo);
    setSinDeposito(!guardarSimulacro(deposito(), nuevo));
  };

  if (resultado) return <Correccion datos={datos} c={resultado} semilla={s.empezoEn} errorGuardar={errorGuardar} reintentar={() => void registrar(resultado)} otra={otra} volver={volver} />;

  const enBlanco = preguntas.filter((x) => s.respuestas[x.id] === undefined).length;
  const marcada = s.marcadas.includes(q.id);
  return (
    <div className="angosto" data-testid="simulacro">
      <div className="des-barra">
        <h1 className="des-nombre">Simulacro · {i + 1} de {preguntas.length}</h1>
        <span className="des-reloj" data-testid="reloj">Quedan {reloj(segundos)}</span>
      </div>
      <p className="solo-lectores" role="status">{anuncio}</p>
      {sinDeposito && <p className="error-campo" role="alert">Este navegador no me deja guardar el simulacro: si recargás la página, se pierde.</p>}
      <nav className="des-mapa" aria-label="Preguntas del simulacro">
        {preguntas.map((x, n) => {
          const hecha = s.respuestas[x.id] !== undefined;
          const revisar = s.marcadas.includes(x.id);
          return (
            <button key={x.id} type="button" aria-current={n === i ? 'step' : undefined} className={`${hecha ? 'hecha' : ''} ${revisar ? 'revisar' : ''}`}
              aria-label={`Pregunta ${n + 1}, ${hecha ? 'respondida' : 'sin responder'}${revisar ? ', marcada para revisar' : ''}`}
              onClick={() => { setI(n); setConfirma(null); }}>
              {n + 1}<span aria-hidden="true">{revisar ? '⚑' : hecha ? '✓' : ''}</span>
            </button>
          );
        })}
      </nav>
      <p className="meta">{areaDeLaPregunta(datos, q)}</p>
      <Titulo clave={q.id} nivel={2}><span dangerouslySetInnerHTML={{ __html: `${i + 1}. ${q.p}` }} /></Titulo>
      <form onSubmit={(e) => { e.preventDefault(); if (i + 1 < preguntas.length) setI(i + 1); else setConfirma('entregar'); }}>
        <Opciones key={q.id} q={q} semilla={s.empezoEn} nombre={`s-${q.id}`} elegida={s.respuestas[q.id] ?? null}
          elegir={(o) => cambiar({ respuestas: { ...actual.current.respuestas, [q.id]: o } })} />
        <label className="des-marcar">
          <input type="checkbox" checked={marcada} onChange={() => cambiar({ marcadas: marcada ? s.marcadas.filter((x) => x !== q.id) : [...s.marcadas, q.id] })} />
          Marcar para revisar
        </label>
        <div className="fila-acciones">
          <button type="button" className="btn" disabled={i === 0} onClick={() => setI(i - 1)}>Anterior</button>
          <button type="submit" className="btn">{i + 1 < preguntas.length ? 'Siguiente' : 'Terminar'}</button>
        </div>
      </form>
      {confirma === 'entregar' ? (
        <div className="aviso info" data-testid="confirmar-entrega">
          <Titulo clave="entregar" nivel={2}>¿Entregar el simulacro?</Titulo>
          <p>{enBlanco} sin responder y {s.marcadas.length} {s.marcadas.length === 1 ? 'marcada' : 'marcadas'} para revisar. Entregar no se puede deshacer.</p>
          <div className="fila-acciones">
            <button type="button" className="btn btn-marca" onClick={() => terminar('usuario')}>Sí, entregar</button>
            <button type="button" className="btn" onClick={seguir}>Seguir</button>
          </div>
        </div>
      ) : confirma === 'abandonar' ? (
        <div className="aviso info">
          <Titulo clave="abandonar" nivel={2}>¿Abandonar el simulacro?</Titulo>
          <p>Se descarta y no queda guardado.</p>
          <div className="fila-acciones">
            <button type="button" className="btn btn-peligro" onClick={() => { borrarSimulacro(deposito()); volver(); }}>Sí, abandonar</button>
            <button type="button" className="btn" onClick={seguir}>Seguir</button>
          </div>
        </div>
      ) : (
        <div className="fila-acciones des-entregar">
          <button ref={botonQueAbrio('entregar')} type="button" className="btn btn-marca" onClick={() => setConfirma('entregar')}>Entregar simulacro</button>
          <button ref={botonQueAbrio('abandonar')} type="button" className="btn btn-chico" onClick={() => setConfirma('abandonar')}>Abandonar</button>
        </div>
      )}
    </div>
  );
}

interface PropsCorreccion { datos: Datos; c: Corregido; semilla: number; errorGuardar: boolean; reintentar: () => void; otra: () => void; volver: () => void }

function Correccion({ datos, c, semilla, errorGuardar, reintentar, otra, volver }: PropsCorreccion) {
  const { resumen: r, detalle } = c;
  return (
    <div className="angosto" data-testid="resultado-simulacro">
      <Titulo clave="resultado">{r.entrega === 'tiempo' ? 'Se terminó el tiempo' : 'Simulacro entregado'}</Titulo>
      <div role="status">
        <p className="des-grande">{Math.round((r.aciertos / r.total) * 100)} %</p>
        <p>{r.aciertos} de {r.total} correctas · {r.sinResponder} sin responder · usaste {reloj(r.segundosUsados)}</p>
      </div>
      {errorGuardar && (
        <div className="aviso mal" role="alert">
          <p>No pude guardar este simulacro en tu progreso. La corrección la ves igual.</p>
          <button type="button" className="btn btn-chico" onClick={reintentar}>Reintentar guardar</button>
        </div>
      )}
      <h2>Por área</h2>
      <ul className="des-areas">
        {Object.entries(r.porArea).map(([id, x]) => (
          <li key={id}>
            <span>{nombreArea(datos.cat, id)}</span><strong>{x.aciertos}/{x.total}</strong>
            <span className="medidor" aria-hidden="true"><i style={{ ['--valor' as string]: `${(x.aciertos / x.total) * 100}%` }} /></span>
          </li>
        ))}
      </ul>
      <h2>Qué temas repasar</h2>
      {r.repasar.length > 0
        ? <ul>{r.repasar.map((t) => <li key={t}><Enlace datos={datos} id={`${t}#`} /></li>)}</ul>
        : <p className="aviso ok">Nada pendiente de este simulacro.</p>}
      <h2>Corrección</h2>
      {detalle.map(({ q, elegida, ok }, n) => {
        const orden = ordenOpciones(q.id, semilla);
        const texto = (o: number) => <><b>{LETRAS[orden.indexOf(o)]}.</b> <span dangerouslySetInnerHTML={{ __html: q.o[o]! }} /></>;
        return (
          <details key={q.id} className="des-detalle" data-tema={temaDe(q.id)}>
            <summary>
              <span className={ok ? 'des-bien' : 'des-mal'}>{ok ? '✓ Bien' : elegida === null ? '✗ En blanco' : '✗ Mal'}</span>{' '}
              {n + 1}. <span dangerouslySetInnerHTML={{ __html: q.p }} />
            </summary>
            <p>Tu respuesta: {elegida === null ? 'sin responder' : texto(elegida)}</p>
            <p>Correcta: {texto(q.c)}</p>
            <Html html={q.x} />
            <Fuente datos={datos} q={q} />
          </details>
        );
      })}
      <div className="fila-acciones">
        <button type="button" className="btn btn-marca" onClick={otra}>Hacer otro</button>
        <button type="button" className="btn" onClick={volver}>Volver</button>
      </div>
    </div>
  );
}
