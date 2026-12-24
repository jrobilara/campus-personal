// Los pasos de un proyecto con casillas: el avance se guarda en el progreso (marcarPaso).
import { useState } from 'react';
import { marcarPaso, useEstadoGuardado, useProgreso } from '../progreso/store';

export interface PasoVista { id: string; tituloHtml: string; detalleHtml: string; fuente?: string }

export default function PasosProyecto({ proyecto, pasos }: { proyecto: string; pasos: PasoVista[] }) {
  const p = useProgreso();
  const guardado = useEstadoGuardado();
  // lo tocado y todavía no guardado, para que la casilla responda en el acto
  const [pendiente, setPendiente] = useState<Record<string, boolean>>({});
  const [fallo, setFallo] = useState(false);
  const guardados = new Set(p?.proyectos[proyecto]?.hechos ?? []);
  const hecho = (id: string) => pendiente[id] ?? guardados.has(id);
  const n = pasos.filter((s) => hecho(s.id)).length;

  async function marcar(id: string, valor: boolean) {
    setPendiente((x) => ({ ...x, [id]: valor }));
    setFallo(false);
    try {
      await marcarPaso(proyecto, id, valor);
    } catch (e) {
      console.warn('[progreso] no pude guardar el paso', e);
      setFallo(true);
    }
    setPendiente(({ [id]: _, ...resto }) => resto);
  }

  return (
    <div className="pasos">
      <p className="pasos-avance" role="status" data-testid="avance-pasos">
        {p ? `${n} de ${pasos.length} pasos` : `${pasos.length} pasos`}
        {p && n === pasos.length && '. Revisá «Está listo cuando».'}
      </p>
      <span className="medidor" aria-hidden="true"><i style={{ ['--valor' as string]: `${(n / pasos.length) * 100}%` }} /></span>
      {guardado === 'futuro' && <p className="aviso mal" role="alert">Tu progreso es de una versión más nueva de la app: recargá la página para poder marcar pasos.</p>}
      {fallo && <p className="aviso mal" role="alert">No pude guardar este paso en el navegador, así que no va a quedar marcado.</p>}
      <ol>
        {pasos.map((s) => (
          <li key={s.id} className={hecho(s.id) ? 'hecho' : undefined}>
            <label>
              <input type="checkbox" checked={hecho(s.id)} disabled={!p || guardado === 'futuro'} onChange={(e) => void marcar(s.id, e.target.checked)} />
              <span dangerouslySetInnerHTML={{ __html: s.tituloHtml }} />
            </label>
            <div className="paso-detalle" dangerouslySetInnerHTML={{ __html: s.detalleHtml }} />
            {s.fuente && <p className="meta">Fuente: <a href={`#fuente-${s.fuente}`}>{s.fuente}</a></p>}
          </li>
        ))}
      </ol>
      <noscript><p className="meta">Para marcar los pasos hace falta JavaScript.</p></noscript>
    </div>
  );
}
