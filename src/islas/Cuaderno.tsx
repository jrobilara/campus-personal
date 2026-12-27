// El cuaderno de un proyecto (CONTRATO-V3 §5): qué esperás, qué mediste y qué aprendiste.
// Nada de lo escrito se pierde: cada campo tiene su borrador hasta que queda guardado.
import { useEffect, useRef, useState, type ReactNode } from 'react';
import { aCsv, casilleros, casillerosBorrados, comparar, contraPrevisto, guardarBorrador, leerBorrador, leerNumero, normalizar, num, textoDiferencia, textoNumero, type Comparacion } from '../lib/cuaderno';
import * as acciones from '../progreso/acciones';
import { TOPES, type Cuaderno as DatosCuaderno, type Esperado, type Medicion, type Nota } from '../progreso/esquema';
import { diaLocal } from '../progreso/fechas';
import { nuevoIdRenglon } from '../progreso/ids';
import { CLAVE_INVENTAR, exportarProgreso, leerParaExportar, ErrorProgresoDanado } from '../progreso/importar';
import { almacenIdb, cambiarCuaderno, mutar, useProgreso } from '../progreso/store';
import AvisoGuardado from './AvisoGuardado';
import { bajar, Campo, textoError, useBorrador, useUnaVez } from './cuaderno-campos';

export interface Previsto { horas: { min: number; max: number }; usd: { min: number; max: number } }
interface Props { clave: string; previsto?: Previsto }

const fechaCorta = (f: string) => f.split('-').reverse().join('/');
type Valores = Record<string, string>;
type Armado<T> = { renglon: Omit<T, 'id'> } | { error: string };
/** Lo que cada parte del cuaderno sabe de sí antes de exportar: guardar lo que pueda y decir qué queda afuera. */
interface Parte { guardar?: () => Promise<void>; falta: () => string[] }
const CAMPO = { esperado: 'esperado', medicion: 'mediciones', nota: 'notas' } as const;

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
  /** el que ya dice lo mismo (en "qué esperás", el mismo "Qué"): reemplazarlo se pregunta */
  repetido?: (r: Omit<T, 'id'>, filas: T[]) => T | undefined;
  /** cómo se muestra el valor en esa pregunta */
  valor?: (r: Omit<T, 'id'>) => string;
  /** el título de la lista: ahí va el foco después de borrar */
  tituloId: string;
  /** cómo se nombra un alta a medio escribir */
  aMedias: string;
  partes: Set<Parte>;
}

// ---------- La corrección de un renglón: cada uno con su borrador y con lo que había al abrirla ----------
interface Abierta { base: Valores; v: Valores }
const iguales = (a: Valores, b: Valores) => Object.keys(a).every((k) => a[k] === b[k]);
class Cambiado extends Error { constructor(readonly fila: { id: string }) { super('cambiado'); } }
class Borrado extends Error {}

interface PropsCorreccion<T> {
  x: PropsRenglones<T>;
  id: string;
  borrador: Abierta;
  /** la fila como está guardada ahora; sin ella, se borró */
  actual: T | undefined;
  enfocar: boolean;
  onCambio: (b: Abierta) => void;
  /** `foco`: a qué renglón vuelve el foco, si no es este */
  onCerrar: (id: string, foco?: string) => void;
  formulario: (v: Valores, poner: (v: Valores) => void) => ReactNode;
}

function Correccion<T extends { id: string }>({ x, id, borrador, actual, enfocar, onCambio, onCerrar, formulario }: PropsCorreccion<T>) {
  const [error, setError] = useState('');
  const [otro, setOtro] = useState<T | null>(null);
  const [borrado, setBorrado] = useState(false);
  const [ocupado, unaVez] = useUnaVez();
  const form = useRef<HTMLFormElement>(null);
  useEffect(() => { if (enfocar) form.current?.querySelector<HTMLElement>('input, textarea')?.focus(); }, []);
  const falta = !actual || borrado;
  const mio = x.armar(borrador.v);

  async function guardar(base = borrador.base) {
    setError('');
    if (iguales(borrador.v, base)) { onCerrar(id); return; } // no se tocó nada: no se escribe
    const r = x.armar(borrador.v);
    if ('error' in r) { setError(r.error); return; }
    try {
      await mutar((pr) => {
        const fila = (pr.cuadernos[x.clave]?.[CAMPO[x.tipo]] as unknown as T[] | undefined)?.find((y) => y.id === id);
        if (!fila) throw new Borrado();
        const ahora = x.aValores(fila);
        if (!iguales(ahora, base) && !iguales(ahora, x.aValores({ ...r.renglon, id } as T))) throw new Cambiado(fila);
        return acciones.cambiarCuaderno(pr, x.clave, { tipo: `editar-${x.tipo}`, renglon: { ...r.renglon, id } } as unknown as acciones.CambioCuaderno, new Date());
      });
      onCerrar(id);
    } catch (e) {
      onCambio({ base, v: borrador.v }); // la otra pestaña pudo vaciar el borrador al guardar lo suyo
      if (e instanceof Cambiado) setOtro(e.fila as T);
      else if (e instanceof Borrado) setBorrado(true);
      else setError(textoError(e));
    }
  }

  async function agregarComoNuevo() {
    const r = x.armar(borrador.v);
    if ('error' in r) { setError(r.error); return; }
    if (x.repetido?.(r.renglon, x.renglones)) { setError('Ya hay uno con ese «qué»: corregí ese.'); return; }
    if (x.renglones.length >= x.max) { setError(`Llegaste al máximo de ${x.max}. Borrá alguno para agregar otro.`); return; }
    const nuevo = nuevoIdRenglon();
    try {
      await cambiarCuaderno(x.clave, { tipo: `agregar-${x.tipo}`, renglon: { ...r.renglon, id: nuevo } } as unknown as acciones.CambioCuaderno);
      onCerrar(id, nuevo);
    } catch (e) {
      setError(textoError(e));
    }
  }

  return (
    <form className="cua-edicion" ref={form} onSubmit={(e) => { e.preventDefault(); if (!falta) void unaVez(() => guardar()); }} noValidate aria-label={`Corregir: ${actual ? x.nombre(actual) : 'renglón borrado'}`}>
      {formulario(borrador.v, (v) => onCambio({ base: borrador.base, v }))}
      {error && <p className="cua-error" role="alert">{error}</p>}
      {falta && <p className="aviso mal" role="alert">Este renglón se borró en otra pestaña. Lo que escribiste sigue acá.</p>}
      {!falta && otro && (
        <div className="aviso info" role="alert">
          <p>En otra pestaña quedó así:</p>
          <p className="cua-version">{x.ver(otro)}</p>
          <p>Lo tuyo:</p>
          <p className="cua-version">{'error' in mio ? mio.error : x.ver({ ...mio.renglon, id } as T)}</p>
          <div className="fila-acciones">
            <button type="button" className="btn" disabled={ocupado} onClick={() => void unaVez(() => guardar(x.aValores(otro)))}>Guardar lo mío</button>
            <button type="button" className="btn" onClick={() => onCerrar(id)}>Quedarme con lo otro</button>
          </div>
        </div>
      )}
      <div className="fila-acciones">
        {falta
          ? <button type="button" className="btn btn-marca" disabled={ocupado} onClick={() => void unaVez(agregarComoNuevo)}>Agregarlo como nuevo</button>
          : !otro && <button type="submit" className="btn btn-marca" disabled={ocupado}>Guardar cambio</button>}
        <button type="button" className="btn" onClick={() => onCerrar(id)}>Cancelar</button>
      </div>
    </form>
  );
}

function Renglones<T extends { id: string }>(x: PropsRenglones<T>) {
  const alta = useBorrador(`c:${x.clave}:${x.tipo}`, x.inicial);
  const prefijo = `c:${x.clave}:${x.tipo}:editar:`;
  const leer = (id: string): Abierta | null => {
    const b = leerBorrador(prefijo + id) as Partial<Abierta> | null;
    return b && typeof b.base === 'object' && typeof b.v === 'object' ? (b as Abierta) : null;
  };
  const [abiertas, setAbiertas] = useState<Record<string, Abierta>>(() =>
    Object.fromEntries(casilleros(prefijo).map((k) => [k.slice(prefijo.length), leer(k.slice(prefijo.length))]).filter(([, b]) => b)));
  /**
   * Las correcciones que son de esta pestaña: las escritas acá o las recuperadas al cargar la página.
   * Las que se abren con "Editar" y no se tocan pueden ser de otra pestaña.
   */
  const mias = useRef<Set<string> | null>(null);
  mias.current ??= new Set(Object.keys(abiertas));
  const vivas = useRef(abiertas);
  vivas.current = abiertas;
  // otra pestaña borró el borrador de algo que acá sigue sin guardar: se vuelve a escribir (solo ante un borrado, así no hay ida y vuelta)
  useEffect(() => {
    const reponer = (e: StorageEvent) => {
      if (e.key !== CLAVE_INVENTAR) return;
      for (const casillero of casillerosBorrados(e.oldValue, e.newValue)) {
        const id = casillero.startsWith(prefijo) ? casillero.slice(prefijo.length) : '';
        const b = vivas.current[id];
        if (b && mias.current!.has(id) && !iguales(b.v, b.base)) guardarBorrador(casillero, b);
      }
    };
    window.addEventListener('storage', reponer);
    return () => window.removeEventListener('storage', reponer);
  }, [prefijo]);
  const [error, setError] = useState('');
  const [aviso, setAviso] = useState('');
  const [borrando, setBorrando] = useState('');
  const [ocupado, unaVez] = useUnaVez();
  const [pregunta, setPregunta] = useState<{ fila: T; nuevo: Omit<T, 'id'> } | null>(null);
  const cuadro = useRef<HTMLDivElement>(null);
  useEffect(() => { cuadro.current?.focus(); }, [pregunta]);
  const [foco, setFoco] = useState<{ selector: string } | null>(null);
  const recien = useRef('');
  const actual = useRef(alta.v);
  actual.current = alta.v;
  const caja = useRef<HTMLDivElement>(null);
  const titulo = () => document.getElementById(x.tituloId);

  useEffect(() => {
    if (foco) (caja.current?.querySelector<HTMLElement>(foco.selector) ?? titulo())?.focus();
  }, [foco]);

  const falta = useRef<() => string[]>(() => []);
  falta.current = () => [
    ...(Object.entries(actual.current).some(([k, v]) => k !== 'fecha' && v !== '') ? [x.aMedias] : []),
    ...Object.entries(abiertas).filter(([, b]) => !iguales(b.v, b.base)).map(([id]) => {
      const fila = x.renglones.find((r) => r.id === id);
      return `la corrección de ${fila ? x.nombre(fila) : 'un renglón borrado'}`;
    }),
  ];
  useEffect(() => {
    const parte: Parte = { falta: () => falta.current() };
    x.partes.add(parte);
    return () => { x.partes.delete(parte); };
  }, [x.partes]);

  /** El borrador se escribe solo si difiere de lo que había: abrir y mirar no pisa el de otra pestaña. */
  const cambiar = (id: string, b: Abierta) => {
    mias.current!.add(id);
    if (iguales(b.v, b.base)) soltar(id);
    else guardarBorrador(prefijo + id, b);
    setAbiertas((a) => ({ ...a, [id]: b }));
  };
  /** Borra el borrador guardado solo si es de esta pestaña y dice lo mismo que ella. */
  const soltar = (id: string) => {
    const guardado = leer(id);
    const mio = abiertas[id];
    if (guardado && mio && mias.current!.has(id) && iguales(guardado.v, mio.v)) guardarBorrador(prefijo + id, null);
  };
  const cerrar = (id: string, volverA = id) => {
    soltar(id);
    mias.current!.delete(id);
    setAbiertas(({ [id]: _, ...resto }) => resto);
    setFoco({ selector: `[data-editar="${volverA}"]` });
  };
  const abrir = (r: T) => {
    const valores = x.aValores(r);
    recien.current = r.id;
    mias.current!.delete(r.id);
    setAbiertas((a) => ({ ...a, [r.id]: leer(r.id) ?? { base: valores, v: valores } }));
  };

  /** `visto`: el renglón que ya se aceptó reemplazar. Se mira lo guardado en ese momento, no lo de la pantalla. */
  async function guardarAlta(visto?: T) {
    setAviso('');
    setPregunta(null);
    const enviado = alta.v;
    const r = x.armar(enviado);
    if ('error' in r) { setError(r.error); return; }
    setError('');
    const id = nuevoIdRenglon();
    try {
      await mutar((pr) => {
        const filas = (pr.cuadernos[x.clave]?.[CAMPO[x.tipo]] ?? []) as unknown as T[];
        const igual = x.repetido?.(r.renglon, filas);
        if (igual) {
          const hay = x.aValores(igual);
          if (iguales(hay, x.aValores({ ...r.renglon, id: igual.id } as T))) return pr; // ya está así
          if (!visto || !iguales(hay, x.aValores(visto))) throw new Cambiado(igual);
        } else if (filas.length >= x.max) {
          throw new acciones.ErrorDatoInvalido(`llegaste al máximo de ${x.max}. Borrá alguno para agregar otro.`);
        }
        return acciones.cambiarCuaderno(pr, x.clave, { tipo: `${igual ? 'editar' : 'agregar'}-${x.tipo}`, renglon: { ...r.renglon, id: igual?.id ?? id } } as unknown as acciones.CambioCuaderno, new Date());
      });
      // si mientras guardaba se siguió escribiendo, eso no se borra
      if (actual.current === enviado) alta.poner(x.inicial());
      setAviso('Guardado.');
    } catch (err) {
      if (err instanceof Cambiado) setPregunta({ fila: err.fila as T, nuevo: r.renglon });
      else setError(textoError(err));
    }
  }
  const volverAlCampo = () => setFoco({ selector: '.cua-alta input, .cua-alta textarea' });

  async function borrar(id: string) {
    setError('');
    try {
      await cambiarCuaderno(x.clave, { tipo: `borrar-${x.tipo}`, id });
      setBorrando('');
      setAviso('Borrado.');
      titulo()?.focus();
    } catch (err) {
      setError(textoError(err));
    }
  }

  const formulario = (v: Valores, poner: (v: Valores) => void, etiquetas?: PropsRenglones<T>['alta']) => (
    <div className="cua-cols">
      {x.campos.map((c) => <Campo key={c.k} etiqueta={etiquetas?.[c.k] ?? c.etiqueta} valor={v[c.k] ?? ''} onCambio={(t) => poner({ ...v, [c.k]: t })} tope={c.tope} largo={c.largo} tipo={c.tipo} decimal={c.decimal} lista={c.lista} />)}
    </div>
  );
  const correccion = (id: string, fila: T | undefined) => (
    <Correccion x={x} id={id} borrador={abiertas[id]!} actual={fila} enfocar={recien.current === id} onCambio={(b) => cambiar(id, b)} onCerrar={(c, volverA) => { recien.current = ''; cerrar(c, volverA); }} formulario={formulario} />
  );
  // una corrección de un renglón que ya no está se muestra igual, para no perder lo escrito
  const huerfanas = Object.keys(abiertas).filter((id) => !x.renglones.some((r) => r.id === id));

  return (
    <div ref={caja}>
      <ul className="cua-lista" data-testid={`lista-${x.tipo}`}>
        {x.renglones.length === 0 && <li className="meta">Todavía nada.</li>}
        {x.renglones.map((r) => (
          <li key={r.id}>
            {abiertas[r.id] ? correccion(r.id, r) : (
              <>
                <div className="cua-renglon">{x.ver(r)}</div>
                {borrando === r.id ? (
                  <div className="cua-botones">
                    <span>¿Borrar?</span>
                    <button type="button" className="btn btn-peligro" disabled={ocupado} onClick={() => void unaVez(() => borrar(r.id))}>Sí, borrar</button>
                    <button type="button" className="btn" onClick={() => { setBorrando(''); setFoco({ selector: `[data-borrar="${r.id}"]` }); }} autoFocus>Cancelar</button>
                  </div>
                ) : (
                  <div className="cua-botones">
                    <button type="button" className="cua-accion" data-editar={r.id} aria-label={`Editar: ${x.nombre(r)}`} onClick={() => abrir(r)}>Editar</button>
                    <button type="button" className="cua-accion" data-borrar={r.id} aria-label={`Borrar: ${x.nombre(r)}`} onClick={() => setBorrando(r.id)}>Borrar</button>
                  </div>
                )}
              </>
            )}
          </li>
        ))}
      </ul>
      {huerfanas.map((id) => <div key={id}>{correccion(id, undefined)}</div>)}
      <form className="cua-alta" onSubmit={(e) => { e.preventDefault(); void unaVez(() => guardarAlta()); }} noValidate>
        {/* si se sigue escribiendo, la pregunta ya no es sobre lo que hay en pantalla */}
        {formulario(alta.v, (v) => { setPregunta(null); alta.poner(v); }, x.alta)}
        {pregunta && x.valor && (() => {
          const texto = `¿Reemplazar ${x.valor(pregunta.fila)} por ${x.valor(pregunta.nuevo)}?`;
          return (
            <div className="aviso info" role="alertdialog" aria-label={texto} tabIndex={-1} ref={cuadro}>
              <p><strong>{texto}</strong></p>
              <p>Ya anotaste «{x.nombre(pregunta.fila)}».</p>
              <div className="fila-acciones">
                <button type="button" className="btn btn-marca" disabled={ocupado} onClick={() => { volverAlCampo(); void unaVez(() => guardarAlta(pregunta.fila)); }}>Reemplazar</button>
                <button type="button" className="btn" onClick={() => { setPregunta(null); volverAlCampo(); }}>Cancelar</button>
              </div>
            </div>
          );
        })()}
        {error && <p className="cua-error" role="alert">{error}</p>}
        {alta.sinBorrador && <p className="cua-error" role="alert">El navegador no me deja guardar el borrador: agregalo antes de salir.</p>}
        <button type="submit" className="btn" disabled={ocupado}>{x.boton}</button>
        <p className="cua-estado" role="status">{aviso}</p>
      </form>
    </div>
  );
}

// ---------- Los cuatro campos del cierre: se guardan al salir del campo y al ocultarse la página ----------
type CampoCierre = 'horas' | 'usd' | 'distinto' | 'cambiaria';
interface Pendiente { texto: string; base: string }
class Conflicto extends Error { constructor(readonly actual: string) { super('conflicto'); } }
const comoTexto = (v: number | string | null | undefined) => (typeof v === 'string' ? v : textoNumero(v ?? null));

function Cierre({ clave, campo, etiqueta, guardado, partes }: { clave: string; campo: CampoCierre; etiqueta: string; guardado: string; partes: Set<Parte> }) {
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
    const parte: Parte = { guardar: flujo, falta: () => (ref.current ? [etiqueta] : []) };
    partes.add(parte);
    document.addEventListener('visibilitychange', ocultar);
    window.addEventListener('pagehide', salir);
    void flujo(); // quedó algo escrito de la vez pasada
    return () => { partes.delete(parte); document.removeEventListener('visibilitychange', ocultar); window.removeEventListener('pagehide', salir); };
  }, [partes]);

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
      <strong>Diferencia: {textoDiferencia(e, c)}</strong>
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
  const [copia, setCopia] = useState<{ tipo: 'ok' | 'mal'; texto: string; afuera?: string[] } | null>(null);
  const partes = useRef(new Set<Parte>()).current;
  const c = p?.cuadernos[clave];

  async function exportar() {
    try {
      setCopia(null);
      await Promise.all([...partes].map((x) => x.guardar?.())); // lo recién escrito va en la copia
      const afuera = [...partes].flatMap((x) => x.falta());
      const { nombre, texto } = exportarProgreso(await leerParaExportar(almacenIdb), new Date());
      bajar(nombre, texto, 'application/json');
      setCopia({ tipo: 'ok', texto: `Exportaste tu progreso en ${nombre}.`, afuera });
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
        {!!copia?.afuera?.length && <p className="cua-error" role="alert" data-testid="afuera">Ojo, no entró en la copia porque no está guardado: {copia.afuera.join(', ')}.</p>}
        <p className="cua-estado" role="status">{copia?.tipo === 'ok' ? copia.texto : ''}</p>
        {copia?.tipo === 'mal' && <p className="cua-error" role="alert">{copia.texto}</p>}
      </div>
      {!p ? <p className="meta">Cargando tu cuaderno…</p> : (
        <>
          <section className="cua-carta" aria-label="Qué esperás">
            <h3 id={`cua-esp-${clave}`} tabIndex={-1}>Antes de empezar: qué esperás</h3>
            <Renglones<Esperado>
              clave={clave} tipo="esperado" renglones={c?.esperado ?? []} max={TOPES.esperado} boton="Agregar lo que espero"
              tituloId={`cua-esp-${clave}`} aMedias="lo que ibas a agregar en «qué esperás»" partes={partes}
              campos={[{ k: 'que', etiqueta: 'Qué', tope: TOPES.que }, { k: 'valor', etiqueta: 'Número' }, unidad]}
              inicial={() => ({ que: '', valor: '', unidad: '' })}
              armar={(v) => { const n = numeroYUnidad(v); return 'error' in n ? n : { renglon: { que: que(v), ...n } }; }}
              repetido={(r, filas) => filas.find((e) => normalizar(e.que) === normalizar(r.que))}
              valor={(r) => `${num(r.valor)} ${r.unidad}`}
              aValores={(r) => ({ que: r.que, valor: textoNumero(r.valor), unidad: r.unidad })}
              nombre={(r) => r.que}
              ver={(r) => <><span>{r.que}</span><strong>{num(r.valor)} {r.unidad}</strong></>}
            />
          </section>

          <section className="cua-carta" aria-label="Mediciones y anotaciones">
            <h3 id={`cua-med-${clave}`} tabIndex={-1}>Durante: anotaciones y mediciones</h3>
            <Renglones<Medicion>
              clave={clave} tipo="medicion" renglones={c?.mediciones ?? []} max={TOPES.mediciones} boton="Agregar medición"
              tituloId={`cua-med-${clave}`} aMedias="la medición a medio escribir" partes={partes}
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

            <h4 id={`cua-not-${clave}`} tabIndex={-1}>Anotaciones</h4>
            <Renglones<Nota>
              clave={clave} tipo="nota" renglones={c?.notas ?? []} max={TOPES.notas} boton="Guardar anotación"
              tituloId={`cua-not-${clave}`} aMedias="la anotación a medio escribir" partes={partes}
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
              <Cierre clave={clave} campo="horas" etiqueta="Horas reales" guardado={comoTexto(c?.horas)} partes={partes} />
              <Cierre clave={clave} campo="usd" etiqueta="Plata real (US$)" guardado={comoTexto(c?.usd)} partes={partes} />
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
            <Cierre clave={clave} campo="distinto" etiqueta="Qué salió distinto" guardado={c?.distinto ?? ''} partes={partes} />
            <Cierre clave={clave} campo="cambiaria" etiqueta="Qué cambiarías" guardado={c?.cambiaria ?? ''} partes={partes} />
          </section>
        </>
      )}
      <noscript><p className="meta">Para usar el cuaderno hace falta JavaScript.</p></noscript>
    </div>
  );
}
