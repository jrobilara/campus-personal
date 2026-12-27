// /proyectos/mio/?id=…: la ficha de un proyecto propio, editar, borrar y su cuaderno.
import { useEffect, useRef, useState } from 'react';
import { borrarBorradores, num } from '../lib/cuaderno';
import { costoAComprar } from '../lib/inventar';
import { url } from '../lib/url';
import type { Propio } from '../progreso/esquema';
import { borrarPropio, useEstadoGuardado, useProgreso } from '../progreso/store';
import AvisoGuardado from './AvisoGuardado';
import Cuaderno from './Cuaderno';
import { textoError, useUnaVez } from './cuaderno-campos';

export default function ProyectoPropio() {
  const p = useProgreso();
  const estado = useEstadoGuardado();
  const [id, setId] = useState<string | null>(null);
  const [confirmando, setConfirmando] = useState(false);
  const [error, setError] = useState('');
  const [ocupado, unaVez] = useUnaVez();
  useEffect(() => setId(new URLSearchParams(location.search).get('id') ?? ''), []);
  const guardado = id !== null && p && Object.hasOwn(p.propios, id) ? p.propios[id] : undefined;
  // si se borra en otra pestaña, lo que está a la vista (y lo que se esté escribiendo) no desaparece
  const visto = useRef<Propio | undefined>(undefined);
  if (guardado) visto.current = guardado;
  const x = guardado ?? visto.current;
  useEffect(() => { if (x) document.title = `${x.titulo} · Campus personal`; }, [x]);

  if (id === null || !p) return <p className="meta">Cargando…</p>;
  if (!x) {
    return (
      <>
        <AvisoGuardado />
        <h1>{estado === 'ok' ? 'Ese proyecto no está' : 'No pude abrir ese proyecto'}</h1>
        <p>{estado === 'ok' ? 'No encontré un proyecto con ese identificador en este navegador. Los proyectos propios se guardan solo donde los creaste.' : 'Puede que esté guardado y ahora no se pueda leer.'}</p>
        <p><a className="btn" href={url('proyectos/')}>Ver la lista de proyectos</a></p>
      </>
    );
  }

  async function borrar() {
    setError('');
    try {
      await borrarPropio(id!);
    } catch (e) {
      setError(textoError(e));
      return;
    }
    borrarBorradores(`c:${id}:`);
    borrarBorradores(`editar:${id}`);
    location.assign(url('proyectos/'));
  }

  const comprar = x.materiales.filter((m) => !m.tengo);
  return (
    <>
      <p className="migas"><a href={url('proyectos/')}>Proyectos</a> · Tuyo</p>
      <h1>{x.titulo}</h1>
      {!guardado && <p className="aviso mal" role="alert">Este proyecto se borró en otra pestaña. Copiá lo que necesites antes de salir.</p>}
      <section className="cua-carta cua-ficha" aria-label="Ficha de tu proyecto" data-testid="ficha-propia">
        <h2>Ficha de tu proyecto</h2>
        <p><strong>La idea:</strong> {x.ideas[x.elegida]}</p>
        <p><strong>Problema:</strong> {x.problema}</p>
        <p><strong>Qué sabés:</strong> {x.sabe}</p>
        <p><strong>Vas a medir:</strong> {x.medir}</p>
        <p><strong>Las otras ideas:</strong> {x.ideas.filter((_, i) => i !== x.elegida).join(' · ')}</p>
        <p><strong>Comprás:</strong> {comprar.map((m) => m.nombre).join(', ') || 'nada'} (US$ {num(costoAComprar(x.materiales), 2)})</p>
        {x.materiales.some((m) => m.tengo) && <p><strong>Ya tenés:</strong> {x.materiales.filter((m) => m.tengo).map((m) => m.nombre).join(', ')}</p>}
        <p><strong>Funcionó si:</strong> {x.criterio.que} llega a {num(x.criterio.valor)} {x.criterio.unidad}</p>
        <p><strong>Seguridad:</strong> USB, pilas o hasta 12 V.</p>
        {guardado && (confirmando ? (
          <div className="aviso info" role="alertdialog" aria-label="Confirmar que se borra el proyecto">
            <p>Se borra este proyecto y también su cuaderno: lo que esperabas, las mediciones y las anotaciones. No se puede deshacer.</p>
            <div className="fila-acciones">
              <button type="button" className="btn btn-peligro" disabled={ocupado} onClick={() => void unaVez(borrar)}>Sí, borrar todo</button>
              <button type="button" className="btn" onClick={() => setConfirmando(false)} autoFocus>Cancelar</button>
            </div>
          </div>
        ) : (
          <div className="fila-acciones">
            <a className="btn" href={`${url('proyectos/inventar/')}?id=${id}`}>Editar</a>
            <button type="button" className="btn btn-peligro" onClick={() => setConfirmando(true)}>Borrar proyecto</button>
          </div>
        ))}
        {error && <p className="cua-error" role="alert">{error}</p>}
      </section>
      <p className="meta">Proyecto tuyo: acá no hay pasos cargados, solo el cuaderno.</p>
      <Cuaderno key={id} clave={id} />
    </>
  );
}
