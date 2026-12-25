import { useState } from 'react';
import { Boton, Botones, Interruptor, Lecturas, Slider } from '../ui';
import { Aviso, BotonSuave } from '../circuito/comun';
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
  const pendiente = (i: number) => paso !== null && i >= paso;
  const clase = (i: number) => (paso !== null && i === paso - 1 ? 'sim-logica-activa' : pendiente(i) ? 'sim-logica-pendiente' : undefined);
  // El bit menos significativo va a la derecha.
  const columnas = x.etapas.map((e, i) => ({ e, i })).reverse();
  type Etapa = (typeof x.etapas)[number];
  const filas: { nombre: string; valor: (e: Etapa, i: number) => number | string }[] = [
    { nombre: 'A', valor: (e) => e.a },
    { nombre: 'B', valor: (e) => e.b },
    { nombre: 'entra', valor: (e, i) => (pendiente(i) && i > 0 ? '?' : e.entra) },
    { nombre: 'suma', valor: (e, i) => (pendiente(i) ? '?' : e.s) },
    { nombre: 'sale', valor: (e, i) => (pendiente(i) ? '?' : e.sale) },
  ];

  return (
    <div className="sim-cuerpo" data-modo="sumador">
      <div className="sim-lienzo">
        <p className="sim-circuito-titulo">Un sumador completo por bit; el acarreo viaja de derecha a izquierda</p>
        <table className="sim-logica-etapas" aria-label="Etapas del sumador, una columna por bit">
          <thead>
            <tr><th scope="row">bit</th>{columnas.map(({ i }) => <th key={i} scope="col" className={clase(i)}>{i}</th>)}</tr>
          </thead>
          <tbody>
            {filas.map(({ nombre, valor }) => (
              <tr key={nombre} className={nombre === 'suma' ? 'sim-logica-suma' : undefined}>
                <th scope="row">{nombre}</th>
                {columnas.map(({ e, i }) => <td key={i} className={clase(i)}>{valor(e, i)}</td>)}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div role="status">
        {actual && <p className="sim-nota">Bit {paso! - 1}: {actual.a} + {actual.b} + {actual.entra} da {actual.s} y acarrea {actual.sale}.</p>}
      </div>
      <Botones>
        <Boton clave="paso" onClick={() => setPaso(paso === null || paso >= bits ? 1 : paso + 1)}>Acarreo paso a paso</Boton>
        <BotonSuave clave="todo" apagado={paso === null} onClick={() => setPaso(null)}>Ver todo</BotonSuave>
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
