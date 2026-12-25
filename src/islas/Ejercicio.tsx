import { useEffect, useId, useRef, useState } from 'react';
import { corregirNumerico, type Tolerancia } from '../lib/correccion';
import { useEjercicio } from '../progreso/uso';
import { mezclaEstable } from '../lib/mezcla';

interface Comun { id: string; enunciadoHtml: string }
export type PropsEjercicio = Comun &
  (
    | { tipo: 'numerico'; respuesta: number; tolerancia: Tolerancia; unidad: string; explicacionHtml: string; erroresComunes: { valor: number; explicacionHtml: string }[] }
    | { tipo: 'opcion-multiple'; opciones: { textoHtml: string; correcta: boolean; explicacionHtml: string }[] }
    | { tipo: 'verdadero-falso'; respuesta: boolean; justificacionHtml: string }
    /** `pasos` llegan en el orden correcto: la isla los mezcla. `texto` es el paso sin formato, para nombrar los botones. */
    | { tipo: 'ordenar'; pasos: { html: string; texto: string }[]; explicacionHtml: string }
    | { tipo: 'emparejar'; pares: { izquierdaHtml: string; derecha: string }[]; distractores: string[]; explicacionHtml: string }
  );

const Html = ({ html, bloque = true }: { html: string; bloque?: boolean }) =>
  bloque ? <div dangerouslySetInnerHTML={{ __html: html }} /> : <span dangerouslySetInnerHTML={{ __html: html }} />;

const ETIQUETA = { numerico: 'Numérico', 'opcion-multiple': 'Opción múltiple', 'verdadero-falso': 'Verdadero o falso', ordenar: 'Ordenar pasos', emparejar: 'Emparejar' } as const;
const VEREDICTO_MAL = { numerico: 'No da', 'opcion-multiple': 'No era esa', 'verdadero-falso': 'No era esa', ordenar: 'Quedó desordenado', emparejar: 'Hay pares cruzados' } as const;

export default function Ejercicio(props: PropsEjercicio) {
  const { id, enunciadoHtml } = props;
  const { intentos, aciertos, registrar } = useEjercicio(id);
  const uid = useId();
  const [entrada, setEntrada] = useState('');
  const [elegida, setElegida] = useState<number | null>(null);
  const [hecho, setHecho] = useState<null | { ok: boolean; html: string; extra?: string }>(null);
  const [error, setError] = useState('');
  const [errorGuardar, setErrorGuardar] = useState(false);
  // Hasta hidratar, todo deshabilitado: un envío nativo del formulario recargaba la página y borraba lo escrito.
  const [listo, setListo] = useState(false);
  useEffect(() => setListo(true), []);
  const inputRef = useRef<HTMLInputElement>(null);
  // ordenar: posiciones originales en el orden en que se ven. La mezcla es estable (mismo HTML en servidor y cliente).
  const mezclado = () => (props.tipo === 'ordenar' ? mezclaEstable(id, props.pasos.length) : []);
  const [orden, setOrden] = useState<number[]>(mezclado);
  const [movido, setMovido] = useState<{ paso: number; hacia: -1 | 1; vez: number } | null>(null);
  const filas = useRef(new Map<number, HTMLLIElement>());
  // emparejar: texto elegido por cada fila de la izquierda
  const [elecciones, setElecciones] = useState<string[]>([]);
  const selects = useRef<(HTMLSelectElement | null)[]>([]);
  const derechas = props.tipo === 'emparejar' ? [...props.pares.map((x) => x.derecha), ...props.distractores] : [];
  const opcionesDerecha = mezclaEstable(`${id}#derecha`, derechas.length).map((i) => derechas[i]!);
  // al mover, el foco sigue al paso: el mismo botón, o el otro si quedó en una punta
  useEffect(() => {
    if (!movido) return;
    const botones = filas.current.get(movido.paso)?.querySelectorAll('button');
    if (!botones) return;
    const mismo = botones[movido.hacia === -1 ? 0 : 1]!;
    (mismo.disabled ? botones[movido.hacia === -1 ? 1 : 0]! : mismo).focus();
  }, [movido]);
  const resultadoRef = useRef<HTMLDivElement>(null);
  // al corregir se van el botón (o el campo se deshabilita) con el foco puesto: se lleva el foco al resultado para no dejar al teclado en el aire
  useEffect(() => { if (hecho) resultadoRef.current?.focus(); }, [hecho]);

  const reiniciar = () => {
    setHecho(null); setEntrada(''); setElegida(null); setError(''); setErrorGuardar(false);
    setOrden(mezclado()); setMovido(null); setElecciones([]);
    setTimeout(() => (inputRef.current ?? filas.current.get(mezclado()[0]!)?.querySelector<HTMLButtonElement>('button:not(:disabled)') ?? selects.current[0] ?? document.getElementById(id.split('#')[1]!)?.querySelector<HTMLElement>('input, .vf button'))?.focus(), 0);
  };

  // el resultado se muestra siempre; si no se pudo guardar, un aviso discreto (como en Repaso) en vez de perderlo en silencio
  const guardar = (ok: boolean) => {
    registrar(ok).then(
      () => setErrorGuardar(false),
      (e) => { console.warn('[ejercicio] no pude guardar el resultado', e); setErrorGuardar(true); },
    );
  };

  function corregirNum(e: { preventDefault(): void }) {
    e.preventDefault();
    if (props.tipo !== 'numerico') return;
    const r = corregirNumerico(entrada, props);
    if (r.estado === 'invalido') { setError('Escribí un número, con coma o con punto (por ejemplo 12,5).'); return; }
    setError('');
    const ok = r.estado === 'ok';
    guardar(ok);
    const especifica = r.estado === 'error' && r.errorComun !== undefined ? props.erroresComunes[r.errorComun]!.explicacionHtml : null;
    setHecho({ ok, html: especifica ?? props.explicacionHtml, extra: especifica ? props.explicacionHtml : undefined });
  }
  function corregirOM(e: { preventDefault(): void }) {
    e.preventDefault();
    if (props.tipo !== 'opcion-multiple' || elegida === null) return;
    const o = props.opciones[elegida]!;
    guardar(o.correcta);
    const correcta = props.opciones.find((x) => x.correcta)!;
    setHecho({ ok: o.correcta, html: o.explicacionHtml, extra: o.correcta ? undefined : correcta.explicacionHtml });
  }
  function responderVF(v: boolean) {
    if (props.tipo !== 'verdadero-falso') return;
    const ok = v === props.respuesta;
    guardar(ok);
    setHecho({ ok, html: props.justificacionHtml });
  }

  function mover(posicion: number, hacia: -1 | 1) {
    const nuevo = [...orden];
    const paso = nuevo[posicion]!;
    nuevo[posicion] = nuevo[posicion + hacia]!;
    nuevo[posicion + hacia] = paso;
    setOrden(nuevo);
    setMovido((m) => ({ paso, hacia, vez: (m?.vez ?? 0) + 1 }));
  }
  function corregirOrden() {
    if (props.tipo !== 'ordenar') return;
    const ok = orden.every((original, i) => original === i);
    guardar(ok);
    setHecho({ ok, html: props.explicacionHtml });
  }
  function corregirPares(e: { preventDefault(): void }) {
    e.preventDefault();
    if (props.tipo !== 'emparejar') return;
    const vacio = props.pares.findIndex((_, i) => !elecciones[i]);
    if (vacio !== -1) {
      setError('Te falta elegir en alguno: completá todos antes de corregir.');
      selects.current[vacio]?.focus();
      return;
    }
    setError('');
    const ok = props.pares.every((x, i) => elecciones[i] === x.derecha);
    guardar(ok);
    setHecho({ ok, html: props.explicacionHtml });
  }

  return (
    <article className="ejercicio" data-tipo={props.tipo} id={id.split('#')[1]}>
      <div className="ejercicio-tipo"><span>Ejercicio · {ETIQUETA[props.tipo]}</span></div>
      <div className="enunciado"><Html html={enunciadoHtml} /></div>

      {props.tipo === 'numerico' && (
        <form onSubmit={corregirNum} noValidate>
          <div className="entrada-num">
            <label htmlFor={`${uid}-n`}>Tu respuesta</label>
            <span className="campo">
              <input ref={inputRef} id={`${uid}-n`} inputMode="decimal" autoComplete="off" value={entrada} disabled={!listo || !!hecho}
                onChange={(e) => { setEntrada(e.target.value); setError(''); }} aria-invalid={!!error} aria-describedby={error ? `${uid}-e` : undefined} />
              {props.unidad && <span className="unidad">{props.unidad}</span>}
            </span>
            {!hecho && <button className="btn btn-marca" type="submit" disabled={!listo}>Corregir</button>}
            {error && <p id={`${uid}-e`} className="error-campo" role="alert">{error}</p>}
          </div>
        </form>
      )}

      {props.tipo === 'opcion-multiple' && (
        <form onSubmit={corregirOM}>
          <fieldset style={{ border: 0, padding: 0, margin: 0 }}>
            <legend className="solo-lectores">Elegí una opción</legend>
            <div className="opciones">
              {props.opciones.map((o, i) => {
                const marca = hecho ? (o.correcta ? 'correcta' : elegida === i ? 'incorrecta' : '') : '';
                return (
                  <label key={i} className={`opcion ${marca}`}>
                    <input type="radio" name={uid} checked={elegida === i} disabled={!listo || !!hecho} onChange={() => setElegida(i)} />
                    <Html html={o.textoHtml} />
                  </label>
                );
              })}
            </div>
          </fieldset>
          {!hecho && <button className="btn btn-marca" type="submit" disabled={elegida === null}>Corregir</button>}
        </form>
      )}

      {props.tipo === 'verdadero-falso' && !hecho && (
        <div className="vf">
          <button type="button" className="btn" disabled={!listo} onClick={() => responderVF(true)}>Verdadero</button>
          <button type="button" className="btn" disabled={!listo} onClick={() => responderVF(false)}>Falso</button>
        </div>
      )}

      {props.tipo === 'ordenar' && (
        <>
          <ol className="orden">
            {orden.map((original, i) => {
              const paso = props.pasos[original]!;
              const bien = original === i;
              return (
                <li key={original} ref={(el) => { if (el) filas.current.set(original, el); }} className={hecho ? (bien ? 'correcta' : 'incorrecta') : undefined}>
                  <div className="orden-texto">
                    <Html html={paso.html} />
                    {hecho && <span className="marca">{bien ? 'Bien' : `Iba en el lugar ${original + 1}`}</span>}
                  </div>
                  {!hecho && (
                    <div className="orden-botones">
                      <button type="button" className="btn btn-chico" aria-label={`Subir: ${paso.texto}`} disabled={!listo || i === 0} onClick={() => mover(i, -1)}>Subir</button>
                      <button type="button" className="btn btn-chico" aria-label={`Bajar: ${paso.texto}`} disabled={!listo || i === orden.length - 1} onClick={() => mover(i, 1)}>Bajar</button>
                    </div>
                  )}
                </li>
              );
            })}
          </ol>
          <p className="meta orden-aviso" role="status">{!hecho && movido ? `Quedó en el lugar ${orden.indexOf(movido.paso) + 1} de ${orden.length}` : ''}</p>
          {!hecho && <button type="button" className="btn btn-marca" disabled={!listo} onClick={corregirOrden}>Corregir</button>}
        </>
      )}

      {props.tipo === 'emparejar' && (
        <form onSubmit={corregirPares} noValidate>
          <div className="pares">
            {props.pares.map((x, i) => {
              const bien = elecciones[i] === x.derecha;
              return (
                <div key={i} className={`par${hecho ? (bien ? ' correcta' : ' incorrecta') : ''}`}>
                  <label htmlFor={`${uid}-p${i}`}><Html html={x.izquierdaHtml} bloque={false} /></label>
                  <select id={`${uid}-p${i}`} ref={(el) => { selects.current[i] = el; }} value={elecciones[i] ?? ''} disabled={!listo || !!hecho}
                    aria-invalid={!!error && !elecciones[i]}
                    onChange={(e) => { const nuevo = [...elecciones]; nuevo[i] = e.target.value; setElecciones(nuevo); setError(''); }}>
                    <option value="">Elegí…</option>
                    {opcionesDerecha.map((o) => <option key={o} value={o}>{o}</option>)}
                  </select>
                  {hecho && <span className="marca">{bien ? 'Bien' : `Iba con: ${x.derecha}`}</span>}
                </div>
              );
            })}
          </div>
          {error && <p className="error-campo" role="alert">{error}</p>}
          {!hecho && <button className="btn btn-marca" type="submit" disabled={!listo}>Corregir</button>}
        </form>
      )}

      <div role="status" aria-live="polite">
        {hecho && (
          <div ref={resultadoRef} tabIndex={-1} className={`resultado ${hecho.ok ? 'ok' : 'mal'}`} data-testid="resultado-ejercicio" data-ok={hecho.ok}>
            <strong className="veredicto">{hecho.ok ? 'Bien' : VEREDICTO_MAL[props.tipo]}</strong>
            <Html html={hecho.html} />
            {hecho.extra && <div className="por-opcion"><strong>La cuenta correcta</strong><Html html={hecho.extra} /></div>}
          </div>
        )}
      </div>

      {errorGuardar && <p className="error-campo" role="alert">No pude guardar este resultado en el navegador, así que no va a contar en tu progreso.</p>}

      <div className="ejercicio-pie">
        <span data-testid="intentos">Intentos: {intentos} · Aciertos: {aciertos}</span>
        {hecho && <button type="button" className="btn btn-chico" onClick={reiniciar}>Probar de nuevo</button>}
      </div>
    </article>
  );
}
