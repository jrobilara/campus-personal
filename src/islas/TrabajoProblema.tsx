// Lo que se hace en /problemas/<slug>/ después del caso: ideas, pistas de a una, pausa y salidas (CONTRATO-V3 §4).
// El HTML del servidor trae pistas y salidas dentro de <details> para que sin JavaScript se puedan abrir; con JavaScript
// no existen en pantalla (ni para el lector ni para Ctrl+F) hasta que se piden. Nada de esto entra a Pagefind.
import { useEffect, useId, useRef, useState } from 'react';
import { TOPES } from '../progreso/esquema';
import { anotarIdea, marcarIdea, pausarProblema, pedirPista, resolverProblema, useEstadoGuardado, useProgreso, verSalidas } from '../progreso/store';
import { pistasALaVista, textoMarcadas, tieneIdea, tituloSalidas } from '../lib/problemas';
import AvisoGuardado from './AvisoGuardado';

export interface SalidaVista { tituloHtml: string; detalleHtml: string; ganasHtml: string; cuestaHtml: string; fuente?: { id: string; autor: string } }
interface Props {
  slug: string;
  pistas: string[];
  salidas: SalidaVista[];
  ideaDeFondoHtml: string;
  otroCaso: { areaNombre: string; tituloHtml: string; detalleHtml: string };
  seguridad: string[];
}

const Html = ({ html }: { html: string }) => <span dangerouslySetInnerHTML={{ __html: html }} />;
const Bloque = ({ html }: { html: string }) => <div dangerouslySetInnerHTML={{ __html: html }} />;
const NO_GUARDO = 'No pude guardar en el navegador';

export default function TrabajoProblema({ slug, pistas, salidas, ideaDeFondoHtml, otroCaso, seguridad }: Props) {
  const p = useProgreso();
  const guardado = useEstadoGuardado();
  const uid = useId();
  const est = p?.problemas[slug];
  const ideas = est?.ideas ?? [];
  const habilitado = tieneIdea(ideas);
  const bloqueado = !p || guardado === 'futuro';

  const [listo, setListo] = useState(false);
  useEffect(() => setListo(true), []);
  const [texto, setTexto] = useState('');
  const [errorIdea, setErrorIdea] = useState('');
  const [error, setError] = useState('');
  const [voz, setVoz] = useState('');
  const [pedidas, setPedidas] = useState(0);
  const [pidio, setPidio] = useState(false);
  const [marcas, setMarcas] = useState<Record<number, boolean>>({});
  const anotando = useRef(false);
  const campo = useRef<HTMLTextAreaElement>(null);
  const nuevaPista = useRef<HTMLLIElement>(null);
  const tituloDeSalidas = useRef<HTMLHeadingElement>(null);
  const [foco, setFoco] = useState<null | 'pista' | 'salidas'>(null);

  const vistas = pistasALaVista(est?.pistas ?? 0, pedidas, pistas.length);
  const abiertas = pidio || !!est?.vioSalidas;

  // el foco va a lo nuevo recién cuando ya está en pantalla (al cargar no se mueve nada)
  useEffect(() => {
    if (!foco) return;
    (foco === 'pista' ? nuevaPista : tituloDeSalidas).current?.focus();
    setFoco(null);
  }, [foco, vistas, abiertas]);

  const fallo = (e: unknown, que: string) => {
    console.warn(`[problemas] ${que}`, e);
    setError(que);
  };

  async function anotar(e: { preventDefault(): void }) {
    e.preventDefault();
    if (anotando.current || bloqueado) return;
    const idea = texto.trim();
    if (!idea) {
      setErrorIdea('Escribí algo antes de anotarlo.');
      campo.current?.focus();
      return;
    }
    anotando.current = true;
    setErrorIdea('');
    try {
      await anotarIdea(slug, idea);
      // si siguió escribiendo mientras guardaba, eso no se toca
      setTexto((t) => (t.trim() === idea ? '' : t));
      setVoz('Idea anotada.');
    } catch (err) {
      console.warn('[problemas] no pude anotar la idea', err);
      setErrorIdea(`${NO_GUARDO} la idea. Lo que escribiste sigue en el campo: probá de nuevo o copialo.`);
    }
    anotando.current = false;
  }

  function verPista() {
    if (vistas >= pistas.length) return;
    const n = vistas + 1;
    setPedidas(n);
    setError('');
    setVoz(`Pista ${n} de ${pistas.length}.`);
    setFoco('pista');
    pedirPista(slug, n).catch((e) => fallo(e, `${NO_GUARDO} que pediste la pista: al recargar no va a estar abierta.`));
  }

  function mostrarSalidas() {
    setPidio(true);
    setError('');
    setVoz('Se abrieron las salidas.');
    setFoco('salidas');
    verSalidas(slug).catch((e) => fallo(e, `${NO_GUARDO} que viste las salidas.`));
  }

  function pausar() {
    setError('');
    pausarProblema(slug).catch((e) => fallo(e, `${NO_GUARDO} la pausa. Tus ideas anotadas antes siguen guardadas.`));
  }

  function resolver() {
    if (est?.estado === 'resuelto' || bloqueado) return;
    setError('');
    resolverProblema(slug).then(() => setVoz('Marcado como resuelto.'), (e) => fallo(e, `${NO_GUARDO} que lo resolviste.`));
  }

  async function marcar(i: number, valor: boolean) {
    setMarcas((m) => ({ ...m, [i]: valor }));
    setError('');
    try {
      await marcarIdea(slug, i, valor);
    } catch (e) {
      fallo(e, `${NO_GUARDO} la marca.`);
    }
    setMarcas(({ [i]: _, ...resto }) => resto);
  }

  const marcada = (i: number) => marcas[i] ?? ideas[i]!.noEstaba;
  const resuelto = est?.estado === 'resuelto';
  const lleno = ideas.length >= TOPES.ideas;

  return (
    <div className="prob-trabajo" data-pagefind-ignore="all">
      <AvisoGuardado />
      <p className="solo-lectores" role="status" data-testid="anuncio">{voz}</p>

      <section className="prob-carta prob-con-js" aria-labelledby={`${uid}-ideas`}>
        <h2 id={`${uid}-ideas`}>Tus ideas</h2>
        <p>Anotá al menos una antes de pedir pistas. Vale cualquiera.</p>
        <form onSubmit={anotar}>
          <label className="prob-campo" htmlFor={`${uid}-idea`}>Una idea</label>
          <textarea
            id={`${uid}-idea`} ref={campo} rows={3} value={texto} maxLength={TOPES.texto} disabled={!listo}
            aria-describedby={errorIdea ? `${uid}-error` : undefined}
            onChange={(e) => { setTexto(e.target.value); if (e.target.value.trim()) setErrorIdea(''); }}
          />
          {texto.length >= TOPES.texto && <p className="meta" role="status">Llegaste al tope de {TOPES.texto} letras: lo que pase de ahí no entra.</p>}
          {lleno && <p className="meta">Llegaste al tope de {TOPES.ideas} ideas en este problema.</p>}
          <p className="prob-error" id={`${uid}-error`} role="alert">{errorIdea}</p>
          <button type="submit" className="btn btn-marca" disabled={bloqueado || lleno}>Anotar idea</button>
        </form>
        {ideas.length > 0 && (
          <ul className="prob-ideas" data-testid="ideas">
            {ideas.map((x, i) => <li key={i}>{x.texto}</li>)}
          </ul>
        )}
      </section>

      <section className="prob-carta" aria-labelledby={`${uid}-traba`}>
        <h2 id={`${uid}-traba`}>Si te trabás</h2>
        {vistas > 0 && (
          <ol className="prob-pistas prob-con-js" data-testid="pistas">
            {pistas.slice(0, vistas).map((html, i) => (
              <li key={i} tabIndex={-1} ref={i === vistas - 1 ? nuevaPista : undefined}><Html html={html} /></li>
            ))}
          </ol>
        )}
        {!listo && (
          <div className="prob-sin-js">
            <p>Sin JavaScript no se guarda nada. Pensá tu idea en un papel y después abrí las pistas de a una.</p>
            {pistas.map((html, i) => (
              <details key={i}><summary>Pista {i + 1}</summary><p><Html html={html} /></p></details>
            ))}
          </div>
        )}
        <div className="prob-fila prob-con-js">
          <button type="button" className="btn" disabled={!habilitado} aria-disabled={vistas >= pistas.length || undefined} onClick={verPista}>
            {vistas >= pistas.length ? 'No hay más pistas' : 'Ver una pista'}
          </button>
          {!resuelto && <button type="button" className="btn" disabled={bloqueado} onClick={pausar}>Dejarlo para después</button>}
          <button type="button" className="btn btn-marca" disabled={!habilitado} aria-expanded={abiertas} onClick={() => (abiertas ? tituloDeSalidas.current?.focus() : mostrarSalidas())}>Ver salidas</button>
        </div>
        {p && !habilitado && <p className="meta prob-con-js">Las pistas y las salidas se habilitan con tu primera idea.</p>}
        <p className="prob-error" role="alert">{error}</p>
        <div role="status">
          {est?.estado === 'pausa' && (
            <p className="aviso info"><strong>Queda en pausa, con tus ideas.</strong> Cortar un rato suele ayudar, sobre todo si antes lo peleaste: al volver se ven caminos que no veías. No es garantía.</p>
          )}
        </div>
      </section>

      <details className="prob-salidas" open={abiertas || undefined} data-abierta={abiertas || undefined}>
        <summary>Ver salidas</summary>
        <h2 ref={tituloDeSalidas} tabIndex={-1}>{tituloSalidas(salidas.length)}</h2>
        {seguridad.length > 0 && (
          <div className="prob-seguridad">
            <h3>⚠ Seguridad</h3>
            <ul>{seguridad.map((html, i) => <li key={i}><Html html={html} /></li>)}</ul>
          </div>
        )}
        {salidas.map((s, i) => (
          <article className="prob-carta" key={i}>
            <h3>{i + 1}. <Html html={s.tituloHtml} /></h3>
            <Bloque html={s.detalleHtml} />
            <p><strong>Ganás:</strong> <Html html={s.ganasHtml} /></p>
            <p><strong>Cuesta:</strong> <Html html={s.cuestaHtml} /></p>
            {s.fuente && <p className="meta">Fuente: <a href={`#fuente-${s.fuente.id}`}>{s.fuente.autor}</a></p>}
          </article>
        ))}
        <div className="aviso ok"><p><strong>La idea de fondo:</strong> <Html html={ideaDeFondoHtml} /></p></div>
        <article className="prob-carta">
          <h3>Otro problema que se resuelve igual ({otroCaso.areaNombre.toLocaleLowerCase('es')})</h3>
          <p><strong><Html html={otroCaso.tituloHtml} /></strong></p>
          <Bloque html={otroCaso.detalleHtml} />
        </article>
        {ideas.length > 0 && (
          <fieldset className="prob-carta prob-mias prob-con-js">
            <legend>¿Qué idea tuya no estaba?</legend>
            {ideas.map((x, i) => (
              <label key={i}>
                <input type="checkbox" checked={marcada(i)} disabled={bloqueado} onChange={(e) => void marcar(i, e.target.checked)} />
                <span>{x.texto}</span>
              </label>
            ))}
            <p className="meta" role="status">{textoMarcadas(ideas.filter((_, i) => marcada(i)).length)}</p>
            <button type="button" className="btn btn-marca" disabled={bloqueado} aria-disabled={resuelto || undefined} onClick={resolver}>
              {resuelto ? '✓ Resuelto' : 'Marcar como resuelto'}
            </button>
          </fieldset>
        )}
      </details>
    </div>
  );
}
