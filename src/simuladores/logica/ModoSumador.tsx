import { useState } from 'react';
import { Boton, Botones, Interruptor, Lecturas, Slider } from '../ui';
import { Aviso } from '../circuito/comun';
import { binario, sumar } from './calculo';

export default function ModoSumador(props: { bits: number; a: number; b: number; acarreoInicial: boolean }) {
  const [bits, setBits] = useState(props.bits);
  const [a, setA] = useState(props.a);
  const [b, setB] = useState(props.b);
  const [c0, setC0] = useState(props.acarreoInicial);
  // null = se ve todo; si no, cuántas etapas ya calculó (arranca por el bit de la derecha).
  const [paso, setPaso] = useState<number | null>(null);
  const x = sumar(a, b, bits, c0);
  const max = 2 ** bits - 1;
  const real = a + b + (c0 ? 1 : 0);

  const cambiarBits = (n: number) => { setBits(n); setA((v) => Math.min(v, 2 ** n - 1)); setB((v) => Math.min(v, 2 ** n - 1)); setPaso(null); };
  const con = (f: (v: number) => void) => (v: number) => { f(v); setPaso(null); };
  const actual = paso === null ? null : x.etapas[paso - 1];

  return (
    <div className="sim-cuerpo" data-modo="sumador">
      <div className="sim-lienzo">
        <p className="sim-circuito-titulo">Un sumador completo por bit; el acarreo viaja de derecha a izquierda</p>
        <ol className="sim-logica-etapas" aria-label="Etapas del sumador, desde el bit menos significativo">
          {x.etapas.map((e, i) => {
            const pendiente = paso !== null && i >= paso;
            return (
              <li key={i} className={paso !== null && i === paso - 1 ? 'sim-logica-activa' : pendiente ? 'sim-logica-pendiente' : undefined}>
                <span>bit {i}</span><br />
                <span>{e.a} + {e.b}</span><br />
                <span>entra {pendiente && i > 0 ? '?' : e.entra}</span>
                <b>{pendiente ? '?' : e.s}</b>
                <span>sale {pendiente ? '?' : e.sale}</span>
              </li>
            );
          })}
        </ol>
      </div>
      <div role="status">
        {actual && <p className="sim-nota">Bit {paso! - 1}: {actual.a} + {actual.b} + {actual.entra} da {actual.s} y acarrea {actual.sale}.</p>}
      </div>
      <Botones>
        <Boton clave="paso" onClick={() => setPaso(paso === null || paso >= bits ? 1 : paso + 1)}>Acarreo paso a paso</Boton>
        <Boton clave="todo" deshabilitado={paso === null} onClick={() => setPaso(null)}>Ver todo</Boton>
      </Botones>
      <div className="sim-controles sim-circuito-controles">
        <Slider etiqueta="Bits" clave="bits" valor={bits} min={1} max={8} paso={1} onChange={cambiarBits} />
        <Slider etiqueta="Número A" clave="a" valor={a} min={0} max={max} paso={1} formato={(v) => `${v} = ${binario(v, bits)}`} onChange={con(setA)} />
        <Slider etiqueta="Número B" clave="b" valor={b} min={0} max={max} paso={1} formato={(v) => `${v} = ${binario(v, bits)}`} onChange={con(setB)} />
        <Interruptor etiqueta="Acarreo inicial" clave="acarreoInicial" activo={c0} onChange={(v) => { setC0(v); setPaso(null); }} />
      </div>
      <Lecturas items={[
        { clave: 'suma-binario', etiqueta: 'Suma en binario', valor: binario(x.suma, bits) },
        { clave: 'suma-decimal', etiqueta: 'Suma en decimal', valor: x.suma },
        { clave: 'acarreo-final', etiqueta: 'Acarreo final', valor: x.acarreoFinal ? 1 : 0, tono: x.acarreoFinal ? 'alerta' : undefined },
      ]} />
      <Aviso tono="aviso">{x.acarreoFinal && `Desborde: el resultado (${real}) no entra en ${bits} bits, que llegan hasta ${max}. El acarreo final vale ${max + 1}.`}</Aviso>
    </div>
  );
}
