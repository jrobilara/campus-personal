// Filtros de /proyectos/: las tarjetas vienen en el HTML del servidor y esto solo las esconde.
import { useEffect, useState } from 'react';
import { CLAVES_FILTRO, filtrar, filtroQueSacar, SIN_FILTROS, type ClaveFiltro, type FichaFiltrable, type Filtros } from '../lib/proyectos';

export interface OpcionFiltro { valor: string; texto: string }
interface Props { fichas: FichaFiltrable[]; opciones: Record<ClaveFiltro, OpcionFiltro[]> }

const ETIQUETA: Record<ClaveFiltro, string> = { area: 'Área', magnitud: 'Tamaño', dificultad: 'Dificultad', tipo: 'Tipo' };

export default function FiltroProyectos({ fichas, opciones }: Props) {
  const [f, setF] = useState<Filtros>(SIN_FILTROS);
  const visibles = filtrar(fichas, f);
  const sacar = filtroQueSacar(fichas, f);
  const textoDe = (k: ClaveFiltro) => opciones[k].find((o) => o.valor === f[k])?.texto ?? f[k];

  // /proyectos/?area=<id> (desde la página de un área); un valor que no está en la lista se ignora.
  useEffect(() => {
    const area = new URLSearchParams(location.search).get('area');
    if (area && opciones.area.some((o) => o.valor === area)) setF((x) => ({ ...x, area }));
  }, [opciones]);

  useEffect(() => {
    const ver = new Set(visibles);
    document.querySelectorAll<HTMLElement>('[data-proyecto]').forEach((el) => { el.hidden = !ver.has(el.dataset.proyecto!); });
  }, [visibles]);

  return (
    <form className="filtros" onSubmit={(e) => e.preventDefault()} aria-label="Filtrar proyectos">
      <div className="filtros-campos">
        {CLAVES_FILTRO.map((k) => (
          <label key={k}>
            <span>{ETIQUETA[k]}</span>
            <select name={k} value={f[k]} onChange={(e) => setF({ ...f, [k]: e.target.value })}>
              <option value="">Todos</option>
              {opciones[k].map((o) => <option key={o.valor} value={o.valor}>{o.texto}</option>)}
            </select>
          </label>
        ))}
      </div>
      <p className="meta" role="status" data-testid="cuantos">{visibles.length} {visibles.length === 1 ? 'proyecto' : 'proyectos'}</p>
      {visibles.length === 0 && (
        <div className="aviso info" data-testid="sin-resultados">
          <p>
            Nada cumple todos esos filtros a la vez.{' '}
            {sacar ? <>Probá sacando «{ETIQUETA[sacar]}: {textoDe(sacar)}».</> : 'Probá sacando más de uno.'}
          </p>
          <p>
            <button type="button" className="btn btn-chico" onClick={() => setF(sacar ? { ...f, [sacar]: '' } : SIN_FILTROS)}>
              {sacar ? `Sacar «${ETIQUETA[sacar]}»` : 'Sacar todos los filtros'}
            </button>
          </p>
        </div>
      )}
    </form>
  );
}
