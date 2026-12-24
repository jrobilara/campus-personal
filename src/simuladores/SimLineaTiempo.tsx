// SimLineaTiempo (CONTRATO-V2 §9.15): eventos en orden, con sus conexiones. Los datos los pone el tema.
import { useId, useRef, useState, type KeyboardEvent } from 'react';
import { Lecturas } from './ui';
import type { PropsSimLineaTiempo } from './props';
import { antecedentes, consecuencias, desdeAnterior, posiciones, textoAnio } from './linea-tiempo/calculo';
import './linea-tiempo/linea.css';

export default function SimLineaTiempo({ eventos }: PropsSimLineaTiempo) {
  const [i, setI] = useState(0);
  const lista = useRef<HTMLOListElement>(null);
  const idDetalle = useId();
  const e = eventos[i]!;
  const antes = antecedentes(eventos, i), despues = consecuencias(eventos, i);
  const pos = posiciones(eventos);
  const dif = desdeAnterior(eventos, i);
  const ir = (n: number) => setI(Math.min(eventos.length - 1, Math.max(0, n)));
  const teclas = (ev: KeyboardEvent, k: number) => {
    const destino = { ArrowDown: k + 1, ArrowRight: k + 1, ArrowUp: k - 1, ArrowLeft: k - 1, Home: 0, End: eventos.length - 1 }[ev.key];
    if (destino === undefined || destino < 0 || destino >= eventos.length) return;
    ev.preventDefault();
    ir(destino);
    lista.current?.querySelectorAll('button')[destino]?.focus();
  };
  return (
    <div className="sim-cuerpo sim-linea-tiempo-raiz">
      <div>
        <div className="sim-linea-tiempo-eje" aria-hidden="true">
          {eventos.map((x, k) => <i key={x.id} className={k === i ? 'activo' : antes.includes(x) ? 'antes' : undefined} style={{ left: `${pos[k]! * 100}%` }} />)}
          <span style={{ left: 0 }}>{textoAnio(eventos[0]!.anio)}</span>
          <span style={{ left: '100%' }}>{textoAnio(eventos.at(-1)!.anio)}</span>
        </div>
        <ol ref={lista} className="sim-linea-tiempo-lista" aria-label="Eventos en orden cronológico. Con las flechas se pasa de uno a otro.">
          {eventos.map((x, k) => (
            <li key={x.id}>
              <button type="button" data-evento={x.id} aria-current={k === i ? 'true' : undefined} aria-controls={idDetalle}
                className={antes.includes(x) ? 'antes' : undefined} onClick={() => ir(k)} onKeyDown={(ev) => teclas(ev, k)}>
                <b>{textoAnio(x.anio)}</b><span>{x.titulo}</span>
                {antes.includes(x) && <span className="sim-linea-tiempo-marca">antecedente del elegido</span>}
              </button>
            </li>
          ))}
        </ol>
      </div>
      <div id={idDetalle} className="sim-linea-tiempo-detalle" role="status">
        <h4>{e.fecha ?? textoAnio(e.anio)}: {e.titulo}</h4>
        <p>{e.detalle}</p>
        <p>{antes.length ? `Se apoya en: ${antes.map((x) => `${x.titulo} (${textoAnio(x.anio)})`).join('; ')}.` : 'Sin antecedentes marcados en esta línea.'}</p>
        {despues.length > 0 && <p>Después sirvió para: {despues.map((x) => `${x.titulo} (${textoAnio(x.anio)})`).join('; ')}.</p>}
        <a href={`#fuente-${e.f}`} aria-label={`Fuente del evento: ${e.titulo}`}>ver fuente</a>
      </div>
      <div className="sim-botones">
        {/* aria-disabled y no disabled: el foco no se pierde al llegar a una punta */}
        <button type="button" className="sim-btn" data-control="anterior" aria-disabled={i === 0} onClick={() => ir(i - 1)}>Anterior</button>
        <button type="button" className="sim-btn" data-control="siguiente" aria-disabled={i === eventos.length - 1} onClick={() => ir(i + 1)}>Siguiente</button>
      </div>
      <Lecturas items={[
        { clave: 'evento', etiqueta: 'Evento', valor: `${i + 1} de ${eventos.length}` },
        { clave: 'anio', etiqueta: 'Año', valor: textoAnio(e.anio) },
        { clave: 'anios-desde-anterior', etiqueta: 'Años desde el anterior', valor: dif ?? '—' },
      ]} />
    </div>
  );
}
