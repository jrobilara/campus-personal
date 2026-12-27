// "Tus proyectos" arriba de /proyectos/: los que salieron de la guía.
import { num } from '../lib/cuaderno';
import { costoAComprar } from '../lib/inventar';
import { url } from '../lib/url';
import { useProgreso } from '../progreso/store';
import AvisoGuardado from './AvisoGuardado';

export default function TusProyectos() {
  const p = useProgreso();
  const mios = Object.entries(p?.propios ?? {}).sort(([, a], [, b]) => b.creadoEn.localeCompare(a.creadoEn));
  return (
    <>
      <AvisoGuardado />
      {mios.length > 0 && (
        <section aria-labelledby="mios-t" className="cua-mios">
          <h2 id="mios-t">Tus proyectos</h2>
          <ul>
            {mios.map(([id, x]) => (
              <li key={id}>
                <a href={`${url('proyectos/mio/')}?id=${id}`}>{x.titulo}</a>
                <span className="meta">A comprar: US$ {num(costoAComprar(x.materiales), 2)}</span>
              </li>
            ))}
          </ul>
        </section>
      )}
    </>
  );
}
