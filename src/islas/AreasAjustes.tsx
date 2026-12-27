// "Áreas que te importan" (CONTRATO-V3 §1): Primero, Normal o Pausa por área, y qué sale mañana con eso. No escribe progreso.
import type { Areas, PreferenciaArea } from '../progreso/ajustes';
import type { Progreso } from '../progreso/esquema';
import { sumarDias } from '../progreso/fechas';
import { construirCola } from '../progreso/repaso';
import type { Catalogo } from '../progreso/tipos';

interface Props {
  catalogo: Catalogo | null | undefined;
  progreso: Progreso | null;
  areas: Areas;
  nuevasPorDia: number;
  onCambiar: (areas: Areas) => void;
}

const OPCIONES = [['primero', 'Primero'], ['normal', 'Normal'], ['pausa', 'Pausa']] as const;

export default function AreasAjustes({ catalogo, progreso, areas, nuevasPorDia, onCambiar }: Props) {
  const elegir = (id: string, v: PreferenciaArea | 'normal') => {
    const { [id]: _, ...resto } = areas;
    onCambiar(v === 'normal' ? resto : { ...resto, [id]: v });
  };
  return (
    <section className="bloque" aria-labelledby="areas-t">
      <h2 id="areas-t">Áreas que te importan</h2>
      <p className="meta">Las tarjetas nuevas salen primero de lo que marques en “Primero”, una de cada área por vez. Lo que ya venís repasando sigue saliendo, también lo de las áreas en pausa.</p>
      {catalogo === undefined && <p className="error-campo" role="alert">No pude cargar la lista de áreas. Si estás sin conexión, abrí el sitio una vez con internet.</p>}
      {catalogo === null && <p className="meta" aria-busy="true">Cargando las áreas…</p>}
      {catalogo && (
        <>
          {[...catalogo.areas].sort((a, b) => a.orden - b.orden).map((a) => (
            <fieldset key={a.id} className="area-pref" data-testid={`area-${a.id}`} style={{ ['--area-claro' as string]: a.color, ['--area-oscuro' as string]: a.colorOscuro }}>
              <legend className="solo-lectores">{a.nombre}</legend>
              <span className="area-pref-nombre" aria-hidden="true">{a.nombre}</span>
              <div className="segmentos">
                {OPCIONES.map(([v, t]) => (
                  <label key={v}><input type="radio" name={`area-${a.id}`} value={v} checked={(areas[a.id] ?? 'normal') === v} onChange={() => elegir(a.id, v)} /><span>{t}</span></label>
                ))}
              </div>
            </fieldset>
          ))}
          <div className="fila-acciones">
            <button type="button" className="btn" disabled={Object.keys(areas).length === 0} onClick={() => onCambiar({})}>Dejar todo en normal</button>
          </div>
          {progreso && <Manana catalogo={catalogo} progreso={progreso} areas={areas} nuevasPorDia={nuevasPorDia} />}
        </>
      )}
    </section>
  );
}

function Manana({ catalogo, progreso, areas, nuevasPorDia }: { catalogo: Catalogo; progreso: Progreso; areas: Areas; nuevasPorDia: number }) {
  const cola = construirCola(catalogo, progreso, sumarDias(new Date(), 1), nuevasPorDia, {}, areas);
  const porArea = [...catalogo.areas]
    .sort((a, b) => a.orden - b.orden)
    .map((a) => ({ a, n: cola.nuevas.filter((t) => t.area === a.id).length }))
    .filter((x) => x.n > 0)
    .sort((x, y) => Number(areas[y.a.id] === 'primero') - Number(areas[x.a.id] === 'primero'));
  return (
    <div className="aviso info" role="status" data-testid="manana">
      <h3>Con esto, mañana te tocan</h3>
      {porArea.length > 0 ? (
        <>
          <ul>{porArea.map(({ a, n }) => <li key={a.id}>{a.nombre}: {n} {n === 1 ? 'nueva' : 'nuevas'}</li>)}</ul>
          <p>Los repasos pendientes salen aparte.</p>
        </>
      ) : (
        <p>
          {nuevasPorDia === 0 ? 'Ninguna nueva: el límite por día está en 0.' : cola.nuevasEnPausa > 0 ? 'Ninguna nueva: lo que queda está en pausa.' : 'Ninguna nueva: ya viste todas.'} Los repasos siguen saliendo.
        </p>
      )}
    </div>
  );
}
