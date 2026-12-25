import { useState } from 'react';
import { Interruptor, Lecturas, Selector } from '../ui';
import { compuerta, tabla, type Compuerta } from './calculo';

const NOMBRES: Compuerta[] = ['and', 'or', 'not', 'nand', 'nor', 'xor', 'xnor'];
const bit = (x: boolean) => (x ? 1 : 0);

function Simbolo({ tipo, a, b, salida }: { tipo: Compuerta; a: boolean; b: boolean; salida: boolean }) {
  const negada = tipo === 'not' || tipo === 'nand' || tipo === 'nor' || tipo === 'xnor';
  const familia = tipo === 'and' || tipo === 'nand' ? 'and' : tipo === 'not' ? 'not' : 'or';
  const cuerpo = familia === 'and' ? 'M100 25h40a35 35 0 0 1 0 70h-40z'
    : familia === 'not' ? 'M100 25l70 35l-70 35z'
      : 'M95 25q20 35 0 70q55 0 85 -35q-30 -35 -85 -35z';
  const fin = familia === 'and' ? 175 : familia === 'not' ? 170 : 180;
  const cable = (x: boolean) => ({ stroke: x ? 'var(--color-area)' : 'var(--linea-fuerte)', strokeWidth: x ? 3.5 : 2, fill: 'none' });
  return (
    <svg viewBox="0 0 260 120" className="sim-circuito-svg" role="img"
      aria-label={`Compuerta ${tipo.toUpperCase()} con ${tipo === 'not' ? `entrada ${bit(a)}` : `entradas ${bit(a)} y ${bit(b)}`}: salida ${bit(salida)}.`}>
      {tipo === 'not' ? <path d="M30 60H100" style={cable(a)} /> : <><path d="M30 42H105" style={cable(a)} /><path d="M30 78H105" style={cable(b)} /></>}
      <path className="sim-circuito-pieza" d={cuerpo} />
      {(tipo === 'xor' || tipo === 'xnor') && <path className="sim-circuito-cable" d="M84 25q20 35 0 70" />}
      <path d={`M${fin + (negada ? 10 : 0)} 60H230`} style={cable(salida)} />
      {negada && <circle className="sim-circuito-pieza" cx={fin + 5} cy={60} r={5} />}
      {tipo === 'not' ? <text x={20} y={64}>A={bit(a)}</text> : <><text x={2} y={46}>A={bit(a)}</text><text x={2} y={82}>B={bit(b)}</text></>}
      <text x={234} y={64}>{bit(salida)}</text>
      <text x={130} y={114} textAnchor="middle">{tipo.toUpperCase()}</text>
    </svg>
  );
}

export default function ModoCompuertas(props: { compuerta: Compuerta; a: boolean; b: boolean }) {
  const [tipo, setTipo] = useState(props.compuerta);
  const [a, setA] = useState(props.a);
  const [b, setB] = useState(props.b);
  const s = compuerta(tipo, a, b);
  const una = tipo === 'not';

  return (
    <div className="sim-cuerpo" data-modo="compuertas">
      <div className="sim-lienzo sim-logica-par">
        <Simbolo tipo={tipo} a={a} b={b} salida={s} />
        <div className="sim-tabla sim-logica-tabla">
          <table>
            <caption className="sim-circuito-titulo">Tabla de verdad (la fila marcada es la actual)</caption>
            <thead><tr><th scope="col">A</th>{!una && <th scope="col">B</th>}<th scope="col">Salida</th></tr></thead>
            <tbody>
              {tabla(tipo).map((f) => {
                const actual = f.a === a && (una || f.b === b);
                return (
                  <tr key={`${f.a}${f.b}`} className={actual ? 'sim-logica-actual' : undefined} aria-current={actual ? 'true' : undefined}>
                    <td>{bit(f.a)}</td>{!una && <td>{bit(f.b)}</td>}<td>{actual ? `${bit(f.salida)} ◀︎` : bit(f.salida)}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
      <div className="sim-controles sim-circuito-controles">
        <Selector etiqueta="Compuerta" clave="compuerta" valor={tipo} onChange={setTipo} opciones={NOMBRES.map((n) => ({ valor: n, texto: n.toUpperCase() }))} />
        <Interruptor etiqueta="Entrada A en 1" clave="a" activo={a} onChange={setA} />
        {!una && <Interruptor etiqueta="Entrada B en 1" clave="b" activo={b} onChange={setB} />}
      </div>
      <Lecturas items={[{ clave: 'salida', etiqueta: 'Salida', valor: bit(s) }]} />
    </div>
  );
}
