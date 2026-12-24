// SimEscala (CONTRATO-V2 §9.15): órdenes de magnitud sobre un eje logarítmico. Los datos los pone el tema.
import { useState } from 'react';
import { Boton, Botones, Lecturas, Selector } from './ui';
import { num } from './formato';
import type { PropsSimEscala } from './props';
import { acercar, cientifica, comparar, potencia, rango, textoCociente, ubicar } from './escala/calculo';
import './escala/escala.css';

export default function SimEscala({ unidad, items }: PropsSimEscala) {
  const orden = [...items].sort((x, y) => x.valor - y.valor);
  const [a, setA] = useState(0);
  const [b, setB] = useState(orden.length - 1);
  const completo = rango(orden.map((i) => i.valor));
  const [vista, setVista] = useState<[number, number] | null>(null);
  const eje = vista ?? completo;
  const ia = orden[a]!, ib = orden[b]!;
  const r = comparar(ia.valor, ib.valor);
  const mayor = ia.valor >= ib.valor ? ia : ib, menor = mayor === ia ? ib : ia;
  const resumen = r.cociente === 1
    ? 'Los dos valen lo mismo.'
    : `${mayor.nombre} es ${textoCociente(r.cociente)} veces ${menor.nombre}.`;
  const paso = Math.max(1, Math.ceil((eje[1] - eje[0]) / 4));
  const marcas: number[] = [];
  for (let e = Math.ceil(eje[0]); e <= eje[1]; e += paso) marcas.push(e);
  const opciones = orden.map((x, i) => ({ valor: i, texto: x.nombre }));
  return (
    <div className="sim-cuerpo">
      <div>
        <p className="sim-nota">Eje logarítmico: cada marca multiplica por {potencia(paso)}. Ordenados de menor a mayor.</p>
        <div className="sim-escala-eje" aria-hidden="true">
          {marcas.map((e) => <span key={e} style={{ left: `${((e - eje[0]) / (eje[1] - eje[0])) * 100}%` }}>{potencia(e)}</span>)}
        </div>
        <ol className="sim-escala-lista">
          {orden.map((x, i) => {
            const pos = ubicar(x.valor, eje);
            return (
              <li key={x.nombre} className={i === a || i === b ? 'elegido' : undefined}>
                <div className="sim-escala-cab">
                  <span>{x.nombre}{i === a ? ' (comparar)' : ''}{i === b ? ' (con)' : ''}</span>
                  <b>{cientifica(x.valor)} {unidad}</b>
                </div>
                <div className="sim-escala-riel">
                  {pos >= 0 && pos <= 1
                    ? <i style={{ left: `${pos * 100}%` }} />
                    : <span className="sim-escala-fuera" style={pos > 1 ? { float: 'right' } : undefined}>{pos < 0 ? '◀ a la izquierda' : 'a la derecha ▶'}</span>}
                </div>
                {x.nota && <p className="sim-escala-nota">{x.nota}</p>}
                <a className="sim-escala-fuente" href={`#fuente-${x.f}`} aria-label={`Fuente del dato: ${x.nombre}`}>ver fuente</a>
              </li>
            );
          })}
        </ol>
      </div>
      <Botones>
        <Boton clave="acercar" onClick={() => setVista(acercar(eje, ia.valor, ib.valor))} deshabilitado={false}>Acercar a los comparados</Boton>
        <Boton clave="alejar" onClick={() => setVista(null)}>Ver todo</Boton>
      </Botones>
      <Lecturas items={[
        { clave: 'cociente', etiqueta: 'Cociente (mayor / menor)', valor: textoCociente(r.cociente) },
        { clave: 'ordenes', etiqueta: 'Órdenes de magnitud', valor: num(r.ordenes, 1) },
      ]} />
      <p className="sim-escala-resumen" role="status">{resumen}</p>
      <div className="sim-controles sim-escala-controles">
        <Selector clave="a" etiqueta="Comparar" valor={a} opciones={opciones} onChange={setA} />
        <Selector clave="b" etiqueta="con" valor={b} opciones={opciones} onChange={setB} />
      </div>
    </div>
  );
}
