// /proyectos/inventar/: los 6 pasos (CONTRATO-V3 §6). El borrador se guarda en cada tecla; con ?id= edita uno guardado.
import { useEffect, useRef, useState } from 'react';
import { guardarBorrador, leerBorrador, leerNumero, num } from '../lib/cuaderno';
import { aDatos, borradorVacio, costoAComprar, desdePropio, falta, menciones, PASOS, primerPasoIncompleto, RIESGOS, sanear, type Borrador } from '../lib/inventar';
import { url } from '../lib/url';
import { CLAVE_INVENTAR } from '../progreso/importar';
import * as acciones from '../progreso/acciones';
import { TOPES, type Propio } from '../progreso/esquema';
import { nuevoIdPropio } from '../progreso/ids';
import { mutar, useProgreso } from '../progreso/store';
import AvisoGuardado from './AvisoGuardado';
import { Campo, textoError } from './cuaderno-campos';

export default function Inventar() {
  const p = useProgreso();
  const [id, setId] = useState<string | null>(null);
  useEffect(() => setId(new URLSearchParams(location.search).get('id') ?? ''), []);

  if (id === null || !p) return <><h1>Inventá tu proyecto</h1><p className="meta">Cargando…</p></>;
  if (id === '') return <Guia key="nuevo" />;
  const propio = Object.hasOwn(p.propios, id) ? p.propios[id] : undefined;
  if (!propio) {
    return (
      <>
        <h1>Ese proyecto no está</h1>
        <AvisoGuardado />
        <p>No encontré un proyecto con ese identificador en este navegador.</p>
        <p><a className="btn" href={url('proyectos/')}>Ver la lista de proyectos</a></p>
      </>
    );
  }
  return <Guia key={id} editando={id} propio={propio} />;
}

function Guia({ editando, propio }: { editando?: string; propio?: Propio }) {
  const casillero = editando ? `editar:${editando}` : 'nuevo';
  /** de qué versión del proyecto salió el borrador: si cambió, el borrador ya no vale */
  const base = useRef(propio?.actualizadoEn ?? '');
  const cargar = (): Borrador => {
    const x = leerBorrador(casillero) as { base?: unknown; b?: unknown } | null;
    if (x && x.base === base.current) return sanear(x.b);
    return propio ? desdePropio(propio) : borradorVacio();
  };
  const [b, setB] = useState(cargar);
  const [error, setError] = useState('');
  const [pregunta, setPregunta] = useState<string[] | null>(null);
  const [reiniciando, setReiniciando] = useState(false);
  const [sinBorrador, setSinBorrador] = useState(false);
  /** con el borrador sin escribir, lo de la pantalla es la única copia: nada de afuera la reemplaza */
  const soloAca = useRef(false);
  const [guardando, setGuardando] = useState(false);
  const [mover, setMover] = useState(0);
  const titulo = useRef<HTMLHeadingElement>(null);
  const cuadro = useRef<HTMLDivElement>(null);

  const poner = (cambio: Partial<Borrador>) => {
    const nuevo = { ...b, ...cambio };
    setB(nuevo);
    setError('');
    soloAca.current = !guardarBorrador(casillero, { base: base.current, b: nuevo });
    setSinBorrador(soloAca.current);
  };
  const irA = (paso: number, cambio: Partial<Borrador> = {}) => { poner({ ...cambio, paso }); setPregunta(null); setMover((n) => n + 1); };
  useEffect(() => { if (mover) titulo.current?.focus(); }, [mover]);
  useEffect(() => { cuadro.current?.focus(); }, [pregunta]);
  // otra pestaña con la misma guía, o volver con "atrás": se muestra lo último que quedó, no una copia vieja
  useEffect(() => {
    const releer = () => { if (!soloAca.current) setB(cargar()); };
    const otraPestana = (e: StorageEvent) => { if (e.key === CLAVE_INVENTAR) releer(); };
    // "atrás" puede traer la página tal como quedó al irse, con «guardando» puesto
    const volver = (e: PageTransitionEvent) => { if (e.persisted) { setGuardando(false); releer(); } };
    window.addEventListener('storage', otraPestana);
    window.addEventListener('pageshow', volver);
    return () => { window.removeEventListener('storage', otraPestana); window.removeEventListener('pageshow', volver); };
  }, []);

  async function terminar(x: Borrador) {
    const incompleto = primerPasoIncompleto(x);
    if (incompleto !== null) { irA(incompleto, x); setError(falta(x, incompleto)); return; }
    setGuardando(true);
    const id = editando ?? nuevoIdPropio();
    const renglon = id.slice(4); // el renglón del criterio en "qué esperás"
    try {
      const datos = aDatos(x);
      const { que, valor, unidad } = datos.criterio;
      // ficha y criterio en una sola escritura: o quedan los dos o ninguno
      await mutar((pr) => {
        const t = new Date();
        if (editando && !pr.propios[id]) throw new acciones.ErrorDatoInvalido('este proyecto ya no existe: se borró en otra pestaña.');
        const otra = pr.propios[id]?.actualizadoEn;
        if (editando && otra !== base.current) {
          base.current = otra!;
          throw new acciones.ErrorDatoInvalido('este proyecto cambió en otra pestaña. Si tocás «Terminar» de nuevo, queda lo que ves acá.');
        }
        const antes = pr.propios[id]?.criterio;
        let nuevo = acciones.guardarPropio(pr, id, datos, t);
        if (antes && antes.que === que && antes.valor === valor && antes.unidad === unidad) return nuevo;
        const esperado = nuevo.cuadernos[id]?.esperado ?? [];
        const esta = esperado.some((e) => e.id === renglon);
        if (!esta && esperado.length >= TOPES.esperado) return nuevo;
        nuevo = acciones.cambiarCuaderno(nuevo, id, { tipo: esta ? 'editar-esperado' : 'agregar-esperado', renglon: { id: renglon, que, valor, unidad } }, t);
        return nuevo;
      });
    } catch (e) {
      setError(textoError(e));
      setGuardando(false);
      return;
    }
    guardarBorrador(casillero, null);
    location.assign(`${url('proyectos/mio/')}?id=${id}`);
  }

  const seguir = (x: Borrador) => (x.paso < PASOS.length - 1 ? irA(x.paso + 1, x) : void terminar(x));

  function avanzar(e: { preventDefault(): void }) {
    e.preventDefault();
    if (guardando) return;
    const f = falta(b, b.paso);
    if (f) { setError(f); return; }
    const nuevas = menciones(b).filter((t) => !b.confirmadas.includes(t));
    if (nuevas.length) { setPregunta(nuevas); return; }
    seguir(b);
  }

  function agregarMaterial() {
    const nombre = b.otro.nombre.trim();
    if (!nombre) { setError('Escribí el nombre del material.'); return; }
    const precio = b.otro.precio.trim() === '' ? { ok: true as const, valor: 0 } : leerNumero(b.otro.precio);
    if (!precio.ok) { setError(precio.error); return; }
    if (precio.valor < 0) { setError('El precio no puede ser menos que 0.'); return; }
    if (b.materiales.length >= TOPES.materiales) { setError(`Llegaste al máximo de ${TOPES.materiales} materiales.`); return; }
    poner({ materiales: [...b.materiales, { nombre, usd: precio.valor, tengo: false }], otro: { nombre: '', precio: '' } });
  }

  const idea = (i: number) => (t: string) => poner({ ideas: b.ideas.map((x, j) => (j === i ? t : x)) as Borrador['ideas'] });
  const frenado = b.riesgos.length > 0;
  const ultimo = b.paso === PASOS.length - 1;

  return (
    <>
      <h1>{editando ? 'Editar tu proyecto' : 'Inventá tu proyecto'}</h1>
      <AvisoGuardado />
      <p className="meta">Lo que escribís queda guardado solo en este navegador, aunque recargues.</p>
      {sinBorrador && <p className="aviso mal" role="alert">El navegador no me deja guardar el borrador: si salís o recargás, se pierde.</p>}
      <p className="meta" role="status" data-testid="avance-guia">Paso {b.paso + 1} de {PASOS.length}</p>
      <span className="medidor cua-medidor" aria-hidden="true"><i style={{ ['--valor' as string]: `${((b.paso + 1) / PASOS.length) * 100}%` }} /></span>

      <form onSubmit={avanzar} noValidate>
        <div className="cua-carta">
          <h2 ref={titulo} tabIndex={-1}>{PASOS[b.paso]}</h2>
          {b.paso === 0 && <Campo etiqueta="¿Qué te molesta o te cuesta plata?" largo tope={TOPES.texto} valor={b.problema} onCambio={(problema) => poner({ problema })} />}
          {b.paso === 1 && (
            <>
              <Campo etiqueta="Qué ya sabés" largo tope={TOPES.texto} valor={b.sabe} onCambio={(sabe) => poner({ sabe })} />
              <Campo etiqueta="Qué medirías" largo tope={TOPES.texto} valor={b.medir} onCambio={(medir) => poner({ medir })} />
            </>
          )}
          {b.paso === 2 && (
            <>
              {b.ideas.map((t, i) => <Campo key={i} etiqueta={`Idea ${i + 1}`} tope={TOPES.texto} valor={t} onCambio={idea(i)} />)}
              <div className="cua-campo">
                <label>
                  <span>¿Con cuál vas?</span>
                  <select value={b.elegida} onChange={(e) => poner({ elegida: Number(e.target.value) as 0 | 1 | 2 })}>
                    {[0, 1, 2].map((i) => <option key={i} value={i}>Idea {i + 1}</option>)}
                  </select>
                </label>
              </div>
            </>
          )}
          {b.paso === 3 && (
            <>
              <p className="meta">Anotá lo que hace falta y marcá lo que ya tenés.</p>
              <ul className="cua-lista">
                {b.materiales.map((m, i) => (
                  <li key={i}>
                    <label className="cua-casilla">
                      <input type="checkbox" checked={m.tengo} onChange={(e) => poner({ materiales: b.materiales.map((y, j) => (j === i ? { ...y, tengo: e.target.checked } : y)) })} />
                      <span>{m.nombre} · US$ {num(m.usd, 2)}</span>
                    </label>
                    <button type="button" className="cua-accion" aria-label={`Quitar: ${m.nombre}`} onClick={() => { poner({ materiales: b.materiales.filter((_, j) => j !== i) }); titulo.current?.focus(); }}>Quitar</button>
                  </li>
                ))}
              </ul>
              <div className="cua-cols">
                <Campo etiqueta="Otro material" tope={TOPES.nombre} valor={b.otro.nombre} onCambio={(nombre) => poner({ otro: { ...b.otro, nombre } })} onEnter={agregarMaterial} />
                <Campo etiqueta="Precio (US$)" decimal valor={b.otro.precio} onCambio={(precio) => poner({ otro: { ...b.otro, precio } })} onEnter={agregarMaterial} />
              </div>
              <button type="button" className="btn" onClick={agregarMaterial}>Agregar material</button>
              <p role="status" data-testid="a-comprar"><strong>A comprar: US$ {num(costoAComprar(b.materiales), 2)}</strong> (lo que ya tenés no suma).</p>
            </>
          )}
          {b.paso === 4 && (
            <>
              <Campo etiqueta="Qué vas a medir" tope={TOPES.que} valor={b.criterio.que} onCambio={(que) => poner({ criterio: { ...b.criterio, que } })} />
              <div className="cua-cols">
                <Campo etiqueta="Número que querés lograr" valor={b.criterio.valor} onCambio={(valor) => poner({ criterio: { ...b.criterio, valor } })} />
                <Campo etiqueta="Unidad" tope={TOPES.unidad} valor={b.criterio.unidad} onCambio={(unidad) => poner({ criterio: { ...b.criterio, unidad } })} />
              </div>
            </>
          )}
          {ultimo && (
            <fieldset className="cua-riesgos">
              <legend>¿Tu idea usa algo de esto?</legend>
              {RIESGOS.map((r) => (
                <label key={r.id} className="cua-casilla">
                  <input type="checkbox" checked={b.riesgos.includes(r.id)} onChange={(e) => poner({
                    riesgos: e.target.checked ? [...b.riesgos, r.id] : b.riesgos.filter((x) => x !== r.id),
                    ...(e.target.checked ? { seguro: false } : {}),
                  })} />
                  <span>{r.texto}</span>
                </label>
              ))}
              <label className="cua-casilla">
                <input type="checkbox" checked={b.seguro} disabled={frenado} onChange={(e) => poner({ seguro: e.target.checked })} />
                <span>Nada de eso: anda con USB, pilas o hasta 12 V</span>
              </label>
              <div role="alert">
                {frenado && (
                  <div className="aviso mal" data-testid="freno">
                    <p><strong>Frená acá.</strong> Así no se arma.</p>
                    {RIESGOS.filter((r) => b.riesgos.includes(r.id)).map((r) => <p key={r.id}>{r.alternativa}</p>)}
                  </div>
                )}
              </div>
            </fieldset>
          )}
        </div>

        {pregunta && (
          <div className="aviso info" role="alertdialog" aria-label="Pregunta de seguridad" tabIndex={-1} ref={cuadro}>
            <p>Escribiste: {pregunta.map((t) => `«${t.length > 120 ? `${t.slice(0, 120)}…` : t}»`).join(' y ')}</p>
            <p><strong>¿Tu idea usa 220 V, baterías de litio sueltas o más de 12 V?</strong> Si es así, cambiá la idea: desde afuera, con un medidor comprado armado, o con USB o pilas.</p>
            <div className="fila-acciones">
              <button type="button" className="btn" onClick={() => { const x = { ...b, confirmadas: [...b.confirmadas, ...pregunta] }; setPregunta(null); poner(x); seguir(x); }}>No usa nada de eso: seguir</button>
              <button type="button" className="btn" onClick={() => { setPregunta(null); titulo.current?.focus(); }}>Volver a revisar</button>
            </div>
          </div>
        )}
        {error && <p className="aviso mal" role="alert">{error}</p>}

        <div className="fila-acciones">
          <button type="button" className="btn" disabled={b.paso === 0} onClick={() => irA(b.paso - 1)}>← Atrás</button>
          <button type="submit" className="btn btn-marca" disabled={guardando || (ultimo && frenado)}>{ultimo ? 'Terminar' : 'Siguiente →'}</button>
        </div>
      </form>

      <div className="fila-acciones cua-salida">
        {reiniciando ? (
          <div className="aviso info" role="alertdialog" aria-label="Confirmar">
            <p>{editando ? 'Se descartan los cambios de esta edición. El proyecto queda como estaba.' : 'Se borra todo lo que escribiste en esta guía.'}</p>
            <div className="fila-acciones">
              <button type="button" className="btn btn-peligro" onClick={() => {
                guardarBorrador(casillero, null);
                if (editando) { location.assign(`${url('proyectos/mio/')}?id=${editando}`); return; }
                setB(borradorVacio()); setReiniciando(false); setPregunta(null); setError(''); setMover((n) => n + 1);
              }}>{editando ? 'Sí, descartar' : 'Sí, borrar'}</button>
              <button type="button" className="btn" onClick={() => setReiniciando(false)} autoFocus>Cancelar</button>
            </div>
          </div>
        ) : (
          <button type="button" className="btn" onClick={() => setReiniciando(true)}>{editando ? 'Descartar cambios' : 'Empezar de nuevo'}</button>
        )}
      </div>
    </>
  );
}
