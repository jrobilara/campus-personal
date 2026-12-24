import { useState } from 'react';
import { Boton, Botones, Interruptor, Lecturas, Selector } from '../ui';
import { Aviso } from '../circuito/comun';
import { ffInicial, flanco, type Bit, type EstadoFF, type TipoFF } from './calculo';
import Cronograma from './cronograma';

const ENTRADAS: Record<TipoFF, string[]> = { sr: ['S', 'R'], d: ['D'], jk: ['J', 'K'], t: ['T'] };
interface Paso { n: number; a: boolean; b: boolean; e: EstadoFF }
const txt = (v: Bit) => (v === null ? '?' : String(v));

export default function ModoFlipFlop(props: { tipo: TipoFF }) {
  const [tipo, setTipo] = useState(props.tipo);
  const [a, setA] = useState(false);
  const [b, setB] = useState(false);
  const [hist, setHist] = useState<Paso[]>([]);
  const ultimo = hist.at(-1);
  const e = ultimo?.e ?? ffInicial;
  const flancos = ultimo?.n ?? 0;
  const nombres = ENTRADAS[tipo];

  const reiniciar = () => { setHist([]); setA(false); setB(false); };
  const reloj = () => setHist((h) => {
    const u = h.at(-1);
    return [...h, { n: (u?.n ?? 0) + 1, a, b, e: flanco(tipo, u?.e ?? ffInicial, a, b) }].slice(-16);
  });
  const filas = [
    ...nombres.map((nombre, k) => ({ nombre, valores: hist.map((p): Bit => ((k === 0 ? p.a : p.b) ? 1 : 0)) })),
    { nombre: 'Q', valores: hist.map((p) => p.e.q) },
    { nombre: '/Q', valores: hist.map((p) => p.e.qn) },
  ];

  return (
    <div className="sim-cuerpo" data-modo="flip-flop">
      <div className="sim-lienzo">
        <ul className="sim-logica-leds" aria-label="Salidas">
          {([['Q', e.q], ['/Q', e.qn]] as const).map(([n, v]) => (
            <li key={n}><span className={`sim-logica-led${v ? ' sim-logica-prendido' : ''}`}>{txt(v)}</span>{n}</li>
          ))}
        </ul>
      </div>
      <Botones>
        <Boton clave="flanco" onClick={reloj}>⎍ Flanco de reloj</Boton>
        <Boton clave="reiniciar" onClick={reiniciar}>Reiniciar</Boton>
      </Botones>
      <div className="sim-controles sim-circuito-controles">
        <Selector etiqueta="Tipo" clave="tipo" valor={tipo} onChange={(t) => { setTipo(t); reiniciar(); }}
          opciones={[{ valor: 'd', texto: 'D' }, { valor: 'sr', texto: 'SR' }, { valor: 'jk', texto: 'JK' }, { valor: 't', texto: 'T' }]} />
        <Interruptor etiqueta={`Entrada ${nombres[0]} en 1`} clave={nombres[0]!.toLowerCase()} activo={a} onChange={setA} />
        {nombres[1] && <Interruptor etiqueta={`Entrada ${nombres[1]} en 1`} clave={nombres[1].toLowerCase()} activo={b} onChange={setB} />}
      </div>
      {hist.length > 0
        ? <div className="sim-lienzo">
          <Cronograma filas={filas} desde={hist[0]!.n}
            etiqueta={`Diagrama de tiempos de los últimos ${hist.length} flancos. ${filas.map((f) => `${f.nombre}: ${f.valores.map(txt).join(' ')}`).join('; ')}.`} />
        </div>
        : <p className="sim-nota">Todavía no hubo flancos: Q arranca en 0 y las entradas no cambian nada hasta que llegue uno.</p>}
      <Lecturas items={[
        { clave: 'q', etiqueta: 'Q', valor: txt(e.q) },
        { clave: 'q-negada', etiqueta: '/Q', valor: txt(e.qn) },
        { clave: 'flancos', etiqueta: 'Flancos', valor: flancos },
        { clave: 'estado', etiqueta: 'Estado', valor: e.estado, tono: e.estado === 'normal' ? undefined : 'alerta' },
      ]} />
      <Aviso tono="aviso">{tipo === 'sr' && a && b && e.estado !== 'no válido' && 'S y R están las dos en 1: dale un flanco de reloj para ver qué pasa.'}</Aviso>
      <Aviso>{e.estado === 'no válido' && 'No válido: S y R a la vez piden poner y borrar. Con compuertas NOR, Q y /Q quedan las dos en 0.'}</Aviso>
      <Aviso>{e.estado === 'impredecible' && 'Impredecible: al soltar S y R juntas después del caso no válido, no se puede saber en qué queda. Poné o borrá para recuperarlo.'}</Aviso>
    </div>
  );
}
