// La lista de /problemas/: viene entera en el HTML del servidor; acá se le pone el estado de cada uno y los filtros solo esconden.
import { useState } from 'react';
import { ETIQUETA_ESTADO, estadoDe, filtrarProblemas, type EstadoVisto, type FichaProblema, type FiltrosProblemas } from '../lib/problemas';
import { useProgreso } from '../progreso/store';
import { url } from '../lib/url';
import AvisoGuardado from './AvisoGuardado';

export interface ProblemaEnLista extends FichaProblema { areaNombre: string; color: string; colorOscuro: string }
const SIN_FILTROS: FiltrosProblemas = { area: '', estado: '' };
const contar = (n: number) => `${n} ${n === 1 ? 'problema' : 'problemas'}`;

export default function ListaProblemas({ problemas, areas }: { problemas: ProblemaEnLista[]; areas: { id: string; nombre: string }[] }) {
  const p = useProgreso();
  const [f, setF] = useState<FiltrosProblemas>(SIN_FILTROS);
  const estados: Record<string, EstadoVisto> = Object.fromEntries(problemas.map((x) => [x.id, estadoDe(p?.problemas[x.id])]));
  const visibles = new Set(filtrarProblemas(problemas, f, estados));

  return (
    <>
      <AvisoGuardado />
      <form className="filtros" onSubmit={(e) => e.preventDefault()} aria-label="Filtrar problemas">
        <div className="filtros-campos">
          <label>
            <span>Área</span>
            <select name="area" value={f.area} disabled={!p} onChange={(e) => setF({ ...f, area: e.target.value })}>
              <option value="">Todas</option>
              {areas.map((a) => <option key={a.id} value={a.id}>{a.nombre}</option>)}
            </select>
          </label>
          <label>
            <span>Estado</span>
            <select name="estado" value={f.estado} disabled={!p} onChange={(e) => setF({ ...f, estado: e.target.value as FiltrosProblemas['estado'] })}>
              <option value="">Todos</option>
              {Object.entries(ETIQUETA_ESTADO).map(([v, t]) => <option key={v} value={v}>{t}</option>)}
            </select>
          </label>
        </div>
        <p className="meta" role="status" data-testid="cuantos-problemas">{contar(visibles.size)}</p>
        {visibles.size === 0 && (
          <div className="aviso info">
            <p>No hay problemas con esos filtros.</p>
            <p><button type="button" className="btn" onClick={() => setF(SIN_FILTROS)}>Sacar los filtros</button></p>
          </div>
        )}
      </form>

      <ul className="prob-lista">
        {problemas.map((x) => {
          const estado = estados[x.id]!;
          return (
            <li key={x.id} hidden={!visibles.has(x.id)} data-problema={x.id}>
              <a className="prob-tarjeta" href={url(`problemas/${x.id}/`)} style={{ ['--area-claro' as string]: x.color, ['--area-oscuro' as string]: x.colorOscuro }}>
                <span className="prob-area">{x.areaNombre}</span>
                <h2>{x.titulo}</h2>
                <span className="prob-etiquetas">
                  <span className="prob-etq">{x.minutos} minutos</span>
                  {p && <span className={`prob-etq prob-etq-${estado}`} data-testid="estado">{ETIQUETA_ESTADO[estado]}</span>}
                </span>
              </a>
            </li>
          );
        })}
      </ul>
    </>
  );
}
