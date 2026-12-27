// El cuaderno de un proyecto (CONTRATO-V3 §5): qué esperás, qué mediste y qué aprendiste.
// Nada de lo escrito se pierde: cada campo tiene su borrador hasta que queda guardado.
import { useEffect, useRef, useState, type ReactNode } from 'react';
import { aCsv, comparar, contraPrevisto, guardarBorrador, leerBorrador, leerNumero, normalizar, num, textoNumero, type Comparacion } from '../lib/cuaderno';
import * as acciones from '../progreso/acciones';
import { TOPES, type Cuaderno as DatosCuaderno, type Esperado, type Medicion, type Nota } from '../progreso/esquema';
import { diaLocal } from '../progreso/fechas';
import { nuevoIdRenglon } from '../progreso/ids';
import { exportarProgreso, leerParaExportar, ErrorProgresoDanado } from '../progreso/importar';
import { almacenIdb, cambiarCuaderno, mutar, useProgreso } from '../progreso/store';
import AvisoGuardado from './AvisoGuardado';
import { bajar, Campo, textoError, useBorrador } from './cuaderno-campos';

export interface Previsto { horas: { min: number; max: number }; usd: { min: number; max: number } }
interface Props { clave: string; previsto?: Previsto }

const fechaCorta = (f: string) => f.split('-').reverse().join('/');
type Valores = Record<string, string>;
type Armado<T> = { renglon: Omit<T, 'id'> } | { error: string };

// ---------- Renglones: agregar, corregir y borrar ----------
interface Def { k: string; etiqueta: string; tipo?: 'date'; tope?: number; largo?: boolean; decimal?: boolean; lista?: string }
interface PropsRenglones<T> {
  clave: string;
  tipo: 'esperado' | 'medicion' | 'nota';
  renglones: T[];
  max: number;
  campos: Def[];
  /** etiqueta propia del formulario de alta */
  alta?: Partial<Record<string, string>>;
  inicial: () => Valores;
  boton: string;
  armar: (v: Valores) => Armado<T>;
  aValores: (r: T) => Valores;
  nombre: (r: T) => string;
  ver: (r: T) => ReactNode;
  /** un "qué esperás" repetido corrige el que ya está */
  repetido?: (r: Omit<T, 'id'>) => string | undefined;
}

function Renglones<T extends { id: string }>(x: PropsRenglones<T>) {
  const alta = useBorrador(`c:${x.clave}:${x.tipo}`, x.inicial);
  const edicion = useBorrador(`c:${x.clave}:${x.tipo}:editar`, () => ({ id: '', ...x.inicial() }));
  const [error, setError] = useState('');
  const [errorEdicion, setErrorEdicion] = useState('');
  const [aviso, setAviso] = useState('');
  const [borrando, setBorrando] = useState('');
  const [ocupado, setOcupado] = useState(false);
  const actual = useRef(alta.v);
  actual.current = alta.v;
  const lista = useRef<HTMLUListElement>(null);

  async function agregar(e: { preventDefault(): void }) {
    e.preventDefault();
    if (ocupado) return;
    setAviso('');
    const enviado = alta.v;
    const r = x.armar(enviado);
    if ('error' in r) { setError(r.error); return; }
    const igual = x.repetido?.(r.renglon);
    if (!igual && x.renglones.length >= x.max) { setError(`Llegaste al máximo de ${x.max}. Borrá alguno para agregar otro.`); return; }
    setError('');
    setOcupado(true);
    try {
      await cambiarCuaderno(x.clave, { tipo: `${igual ? 'editar' : 'agregar'}-${x.tipo}`, renglon: { ...r.renglon, id: igual ?? nuevoIdRenglon() } } as unknown as acciones.CambioCuaderno);
      // si mientras guardaba se siguió escribiendo, eso no se borra
      if (actual.current === enviado) alta.poner(x.inicial());
      setAviso('Guardado.');
    } catch (err) {
      setError(textoError(err));
    }
    setOcupado(false);
  }

  async function corregir(e: { preventDefault(): void }) {
    e.preventDefault();
    const r = x.armar(edicion.v);
    if ('error' in r) { setErrorEdicion(r.error); return; }
    try {
      if (!x.renglones.some((y) => y.id === edicion.v.id)) throw new acciones.ErrorDatoInvalido('este renglón se borró en otra pestaña. Copiá lo que escribiste antes de cancelar.');
      await cambiarCuaderno(x.clave, { tipo: `editar-${x.tipo}`, renglon: { ...r.renglon, id: edicion.v.id! } } as unknown as acciones.CambioCuaderno);
      cancelar();
      setAviso('Guardado.');
    } catch (err) {
      setErrorEdicion(textoError(err));
    }
  }
  const cancelar = () => { edicion.poner(Object.fromEntries(Object.keys(edicion.v).map((k) => [k, '']))); setErrorEdicion(''); };

  async function borrar(id: string) {
    setError('');
    try {
      await cambiarCuaderno(x.clave, { tipo: `borrar-${x.tipo}`, id });
      setBorrando('');
      setAviso('Borrado.');
      lista.current?.focus();
    } catch (err) {
      setError(textoError(err));
    }
  }

  const formulario = (v: Valores, poner: (v: Valores) => void, etiquetas?: PropsRenglones<T>['alta']) => (
    <div className="cua-cols">
      {x.campos.map((c) => <Campo key={c.k} etiqueta={etiquetas?.[c.k] ?? c.etiqueta} valor={v[c.k]!} onCambio={(t) => poner({ ...v, [c.k]: t })} tope={c.tope} largo={c.largo} tipo={c.tipo} decimal={c.decimal} lista={c.lista} />)}
    </div>
  );
  // una corrección de un renglón que ya no está igual se muestra, para poder copiar lo escrito
  const huerfana = edicion.v.id !== '' && !x.renglones.some((r) => r.id === edicion.v.id);
  const formEdicion = (
    <form className="cua-edicion" onSubmit={corregir} noValidate aria-label="Corregir">
      {formulario(edicion.v, edicion.poner)}
      {errorEdicion && <p className="cua-error" role="alert">{errorEdicion}</p>}
      <div className="fila-acciones">
        <button type="submit" className="btn btn-marca">Guardar cambio</button>
        <button type="button" className="btn" onClick={cancelar}>Cancelar</button>
      </div>
    </form>
  );

  return (
    <>
      <ul className="cua-lista" ref={lista} tabIndex={-1} data-testid={`lista-${x.tipo}`}>
        {x.renglones.length === 0 && <li className="meta">Todavía nada.</li>}
        {x.renglones.map((r) => (
          <li key={r.id}>
            {edicion.v.id === r.id ? formEdicion : (
              <>
                <div className="cua-renglon">{x.ver(r)}</div>
                {borrando === r.id ? (
                  <div className="cua-botones">
                    <span>¿Borrar?</span>
                    <button type="button" className="btn btn-peligro" onClick={() => void borrar(r.id)}>Sí, borrar</button>
                    <button type="button" className="btn" onClick={() => setBorrando('')} autoFocus>Cancelar</button>
                  </div>
                ) : (
                  <div className="cua-botones">
                    <button type="button" className="cua-accion" aria-label={`Editar: ${x.nombre(r)}`} onClick={() => { setErrorEdicion(''); edicion.poner({ id: r.id, ...x.aValores(r) }); }}>Editar</button>
                    <button type="button" className="cua-accion" aria-label={`Borrar: ${x.nombre(r)}`} onClick={() => setBorrando(r.id)}>Borrar</button>
                  </div>
                )}
              </>
            )}
          </li>
        ))}
      </ul>
      {huerfana && formEdicion}
      <form onSubmit={agregar} noValidate>
        {formulario(alta.v, alta.poner, x.alta)}
        {error && <p className="cua-error" role="alert">{error}</p>}
        {alta.sinBorrador && <p className="cua-error" role="alert">El navegador no me deja guardar el borrador: agregalo antes de salir.</p>}
        <button type="submit" className="btn" disabled={ocupado}>{x.boton}</button>
        <p className="cua-estado" role="status">{aviso}</p>
      </form>
    </>
  );
}

// ---------- Los cuatro campos del cierre: se guardan al salir del campo y al ocultarse la página ----------
type CampoCierre = 'horas' | 'usd' | 'distinto' | 'cambiaria';
interface Pendiente { texto: string; base: string }
class Conflicto extends Error { constructor(readonly actual: string) { super('conflicto'); } }
const comoTexto = (v: number | string | null | undefined) => (typeof v === 'string' ? v : textoNumero(v ?? null));

function Cierre({ clave, campo, etiqueta, guardado, flujos }: { clave: string; campo: CampoCierre; etiqueta: string; guardado: string; flujos: Set<() => Promise<void>> }) {
  const numerico = campo === 'horas' || campo === 'usd';
  const casillero = `c:${clave}:cierre:${campo}`;
  const [pendiente, setPendiente] = useState<Pendiente | null>(() => {
    const x = leerBorrador(casillero) as Partial<Pendiente> | null;
    return typeof x?.texto === 'string' && typeof x.base === 'string' ? { texto: x.texto, base: x.base } : null;
  });
  const ref = useRef(pendiente);
  const [estado, setEstado] = useState<{ ok?: true; error?: string; otro?: string }>({});
  const poner = (p: Pendiente | null) => { ref.current = p; setPendiente(p); guardarBorrador(casillero, p); };

  async function guardar() {
    const p = ref.current;
    if (!p) return;
    let valor: number | string | null = p.texto;
    if (numerico) {
      const n = p.texto.trim() === '' ? null : leerNumero(p.texto);
      if (n && !n.ok) { setEstado({ error: n.error }); return; }
      if (n && n.valor < 0) { setEstado({ error: 'No puede ser menos que 0.' }); return; }
      valor = n ? n.valor : null;
    }
    const nuevo = comoTexto(valor);
    try {
      await mutar((pr) => {
        const actual = comoTexto(pr.cuadernos[clave]?.[campo]);
        if (actual !== p.base && actual !== nuevo) throw new Conflicto(actual);
        return acciones.cambiarCuaderno(pr, clave, { tipo: 'cerrar', campos: { [campo]: valor } }, new Date());
      });
    } catch (e) {
      guardarBorrador(casillero, ref.current); // la otra pestaña pudo vaciar el casillero al guardar lo suyo
      setEstado(e instanceof Conflicto ? { otro: e.actual } : { error: textoError(e) });
      return;
    }
    if (ref.current?.texto === p.texto) { poner(null); setEstado({ ok: true }); }
    else if (ref.current) poner({ texto: ref.current.texto, base: nuevo });
  }
  const ultimo = useRef(guardar);
  ultimo.current = guardar;
  useEffect(() => {
    const flujo = () => ultimo.current();
    const ocultar = () => { if (document.visibilityState === 'hidden') void flujo(); };
    const salir = () => void flujo();
    flujos.add(flujo);
    document.addEventListener('visibilitychange', ocultar);
    window.addEventListener('pagehide', salir);
    void flujo(); // quedó algo escrito de la vez pasada
    return () => { flujos.delete(flujo); document.removeEventListener('visibilitychange', ocultar); window.removeEventListener('pagehide', salir); };
  }, [flujos]);

  return (
    <div>
      <Campo etiqueta={etiqueta} valor={pendiente?.texto ?? guardado} largo={!numerico} decimal={numerico} tope={numerico ? undefined : TOPES.texto}
        onCambio={(t) => { setEstado({}); poner({ texto: t, base: ref.current?.base ?? guardado }); }} onBlur={() => void guardar()} />
      <p className="cua-estado" role="status">{estado.ok ? 'Guardado.' : ''}</p>
      {estado.error && <p className="cua-error" role="alert">{estado.error}</p>}
      {estado.otro !== undefined && (
        <div className="aviso info" role="alert">
          <p>En otra pestaña este campo quedó así: «{estado.otro || 'vacío'}». Lo tuyo sigue arriba.</p>
          <div className="fila-acciones">
            <button type="button" className="btn" onClick={() => { poner({ texto: ref.current!.texto, base: estado.otro! }); setEstado({}); void guardar(); }}>Guardar lo mío</button>
            <button type="button" className="btn" onClick={() => { poner(null); setEstado({}); }}>Quedarme con lo otro</button>
          </div>
        </div>
      )}
    </div>
  );
}

// ---------- Previsto contra real y esperado contra medido ----------
function Previsto({ rotulo, real, min, max, unidad }: { rotulo: string; real: number | null; min: number; max: number; unidad: string }) {
  const r = contraPrevisto(real, min, max);
  const previsto = `${rotulo}: previsto ${min === max ? num(max, 2) : `${num(min, 2)} a ${num(max, 2)}`} ${unidad}`;
  if (real === null) return <li>{previsto}; falta el dato real.</li>;
  return (
    <li>
      {previsto}, real <strong>{num(real, 2)} {unidad}</strong>.{' '}
      {r.estado === 'pasado' ? (r.porcentaje === null ? 'Te pasaste de lo previsto.' : `Te pasaste un ${num(r.porcentaje, 0)} % del máximo.`)
        : r.estado === 'debajo' ? 'Quedó por debajo de lo previsto.' : 'Entró en lo previsto.'}
    </li>
  );
}

function textoComparacion(e: Esperado, c: Comparacion): ReactNode {
  if (c.estado === 'sin-medir') return 'todavía sin medir.';
  if (c.estado === 'unidades') return `esperabas en ${e.unidad} y mediste en ${c.unidad}: no se comparan.`;
  return (
    <>
      esperabas {num(e.valor)} {e.unidad}, mediste {num(c.medido)} {e.unidad}.{' '}
      <strong>{c.porcentaje === null ? 'Sin porcentaje, porque esperabas 0.' : `Diferencia: ${c.porcentaje > 0 ? '+' : ''}${num(c.porcentaje, 0)} %`}</strong>
    </>
  );
}

function Comparado({ cuaderno }: { cuaderno: DatosCuaderno | undefined }) {
  const filas = (cuaderno?.esperado ?? []).map((e) => ({ e, c: comparar(e, cuaderno!.mediciones) }));
  if (!filas.length) return <p className="meta">Anotá algo que esperás y medilo.</p>;
  const conNumero = filas.filter((f) => f.c.estado === 'ok');
  return (
    <>
      <ul data-testid="comparacion">{filas.map(({ e, c }) => <li key={e.id}>{e.que}: {textoComparacion(e, c)}</li>)}</ul>
      {conNumero.length > 0 && (
        <>
          {/* los números ya están en la lista de arriba: las barras son solo para la vista */}
          <div className="cua-barras" aria-hidden="true">
            {conNumero.map(({ e, c }) => {
              const medido = (c as { medido: number }).medido;
              const max = Math.max(Math.abs(e.valor), Math.abs(medido)) || 1;
              return (
                <div key={e.id} className="cua-grupo">
                  <p>{e.que} ({e.unidad})</p>
                  {([['Esperado', e.valor, 'esperado'], ['Medido', medido, 'medido']] as const).map(([r, v, cl]) => (
                    <div key={r} className="cua-barra">
                      <span>{r}</span>
                      <span className="cua-riel"><i className={cl} style={{ width: `${(Math.abs(v) / max) * 100}%` }} /></span>
                      <span>{num(v, 2)}</span>
                    </div>
                  ))}
                </div>
              );
            })}
          </div>
          <p className="meta">Cada grupo tiene su propia escala.</p>
        </>
      )}
    </>
  );
}

// ---------- El cuaderno ----------
export default function Cuaderno({ clave, previsto }: Props) {
  const p = useProgreso();
  const [copia, setCopia] = useState<{ tipo: 'ok' | 'mal'; texto: string } | null>(null);
  const flujos = useRef(new Set<() => Promise<void>>()).current;
  const c = p?.cuadernos[clave];

  async function exportar() {
    try {
      await Promise.all([...flujos].map((f) => f())); // lo recién escrito va en la copia
      const { nombre, texto } = exportarProgreso(await leerParaExportar(almacenIdb), new Date());
      bajar(nombre, texto, 'application/json');
      setCopia({ tipo: 'ok', texto: `Exportaste tu progreso en ${nombre}.` });
    } catch (e) {
      console.warn('[cuaderno] no pude exportar', e);
      setCopia({ tipo: 'mal', texto: e instanceof ErrorProgresoDanado ? 'No exporté nada: el progreso guardado está dañado y el archivo saldría vacío.' : 'No exporté nada: no pude leer tu progreso. Recargá la página y probá de nuevo.' });
    }
  }

  const que = (v: Valores) => v.que!.trim();
  const numeroYUnidad = (v: Valores): { error: string } | { valor: number; unidad: string } => {
    if (!que(v)) return { error: 'Escribí qué es.' };
    const n = leerNumero(v.valor!);
    if (!n.ok) return { error: n.error };
    return v.unidad!.trim() ? { valor: n.valor, unidad: v.unidad!.trim() } : { error: 'Falta la unidad (por ejemplo kWh, W o °C).' };
  };
  const unidad: Def = { k: 'unidad', etiqueta: 'Unidad', tope: TOPES.unidad };

  return (
    <div className="cuaderno">
      <h2>Mi cuaderno</h2>
      <AvisoGuardado />
      <div className="cua-nota">
        <p>Se guarda solo en este navegador. Si borrás los datos del navegador, se pierde.</p>
        <button type="button" className="btn" onClick={() => void exportar()} disabled={!p}>Exportar una copia</button>
        <p className="cua-estado" role="status">{copia?.tipo === 'ok' ? copia.texto : ''}</p>
        {copia?.tipo === 'mal' && <p className="cua-error" role="alert">{copia.texto}</p>}
      </div>
      {!p ? <p className="meta">Cargando tu cuaderno…</p> : (
        <>
          <section className="cua-carta" aria-label="Qué esperás">
            <h3>Antes de empezar: qué esperás</h3>
            <Renglones<Esperado>
              clave={clave} tipo="esperado" renglones={c?.esperado ?? []} max={TOPES.esperado} boton="Agregar lo que espero"
              campos={[{ k: 'que', etiqueta: 'Qué', tope: TOPES.que }, { k: 'valor', etiqueta: 'Número' }, unidad]}
              inicial={() => ({ que: '', valor: '', unidad: '' })}
              armar={(v) => { const n = numeroYUnidad(v); return 'error' in n ? n : { renglon: { que: que(v), ...n } }; }}
              repetido={(r) => c?.esperado.find((e) => normalizar(e.que) === normalizar(r.que))?.id}
              aValores={(r) => ({ que: r.que, valor: textoNumero(r.valor), unidad: r.unidad })}
              nombre={(r) => r.que}
              ver={(r) => <><span>{r.que}</span><strong>{num(r.valor)} {r.unidad}</strong></>}
            />
          </section>

          <section className="cua-carta" aria-label="Mediciones y anotaciones">
            <h3>Durante: anotaciones y mediciones</h3>
            <Renglones<Medicion>
              clave={clave} tipo="medicion" renglones={c?.mediciones ?? []} max={TOPES.mediciones} boton="Agregar medición"
              campos={[{ k: 'fecha', etiqueta: 'Fecha', tipo: 'date' }, { k: 'que', etiqueta: 'Qué mediste', tope: TOPES.que, lista: `cua-que-${clave}` }, { k: 'valor', etiqueta: 'Valor' }, unidad]}
              inicial={() => ({ fecha: diaLocal(new Date()), que: '', valor: '', unidad: '' })}
              armar={(v) => {
                if (!/^\d{4}-\d{2}-\d{2}$/.test(v.fecha!)) return { error: 'Elegí la fecha.' };
                const n = numeroYUnidad(v);
                return 'error' in n ? n : { renglon: { fecha: v.fecha!, que: que(v), ...n } };
              }}
              aValores={(r) => ({ fecha: r.fecha, que: r.que, valor: textoNumero(r.valor), unidad: r.unidad })}
              nombre={(r) => `${r.que}, ${fechaCorta(r.fecha)}`}
              ver={(r) => <><span><span className="meta">{fechaCorta(r.fecha)}</span> {r.que}</span><strong>{num(r.valor)} {r.unidad}</strong></>}
            />
            <datalist id={`cua-que-${clave}`}>{(c?.esperado ?? []).map((e) => <option key={e.id} value={e.que} />)}</datalist>
            <button type="button" className="btn" disabled={!c?.mediciones.length} onClick={() => bajar(`mediciones-${clave}.csv`, aCsv(c!.mediciones), 'text/csv;charset=utf-8')}>Descargar mediciones</button>

            <h4>Anotaciones</h4>
            <Renglones<Nota>
              clave={clave} tipo="nota" renglones={c?.notas ?? []} max={TOPES.notas} boton="Guardar anotación"
              campos={[{ k: 'texto', etiqueta: 'Anotación', largo: true, tope: TOPES.texto }]}
              alta={{ texto: 'Anotación de hoy' }}
              inicial={() => ({ fecha: '', texto: '' })}
              armar={(v) => (v.texto!.trim() ? { renglon: { fecha: v.fecha || diaLocal(new Date()), texto: v.texto!.trim() } } : { error: 'Escribí algo antes de guardarlo.' })}
              aValores={(r) => ({ fecha: r.fecha, texto: r.texto })}
              nombre={(r) => `anotación del ${fechaCorta(r.fecha)}`}
              ver={(r) => <span className="cua-texto"><span className="meta">{fechaCorta(r.fecha)}</span> {r.texto}</span>}
            />
          </section>

          <section className="cua-carta" aria-label="Cierre">
            <h3>Al cerrar: previsto contra real</h3>
            <div className="cua-cols">
              <Cierre clave={clave} campo="horas" etiqueta="Horas reales" guardado={comoTexto(c?.horas)} flujos={flujos} />
              <Cierre clave={clave} campo="usd" etiqueta="Plata real (US$)" guardado={comoTexto(c?.usd)} flujos={flujos} />
            </div>
            <div role="status"><ul data-testid="previsto">
              {previsto ? (
                <>
                  <Previsto rotulo="Horas" real={c?.horas ?? null} {...previsto.horas} unidad="h" />
                  <Previsto rotulo="Plata" real={c?.usd ?? null} {...previsto.usd} unidad="US$" />
                </>
              ) : (
                <>
                  <li>Horas reales: {c?.horas == null ? 'sin anotar' : `${num(c.horas, 2)} h`}.</li>
                  <li>Plata real: {c?.usd == null ? 'sin anotar' : `US$ ${num(c.usd, 2)}`}.</li>
                </>
              )}
            </ul></div>
            <h4>Esperado contra medido</h4>
            <Comparado cuaderno={c} />
            <Cierre clave={clave} campo="distinto" etiqueta="Qué salió distinto" guardado={c?.distinto ?? ''} flujos={flujos} />
            <Cierre clave={clave} campo="cambiaria" etiqueta="Qué cambiarías" guardado={c?.cambiaria ?? ''} flujos={flujos} />
          </section>
        </>
      )}
      <noscript><p className="meta">Para usar el cuaderno hace falta JavaScript.</p></noscript>
    </div>
  );
}
