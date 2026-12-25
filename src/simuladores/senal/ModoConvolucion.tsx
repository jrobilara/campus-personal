// Tres gráficos con el mismo eje: la entrada, la respuesta dada vuelta y corrida hasta n, y la salida hasta n.
import { useState } from 'react';
import { Lecturas, Selector, Slider } from '../ui';
import { num } from '../formato';
import { corto, fijo } from '../circuito/formato';
import Grafica, { marcasLineales, type Serie } from '../circuito/grafica';
import { convolucion, h, MUESTRAS, x, type DatosConvolucion } from './calculo';

const DESDE = -16;
const EJE_K = Array.from({ length: MUESTRAS - DESDE }, (_, i) => DESDE + i);
/** Una barra por muestra, desde cero (las que valen cero no se dibujan). */
const barras = (ks: number[], f: (k: number) => number, color: string): Serie[] =>
  ks.filter((k) => f(k) > 1e-4).map((k) => ({ puntos: [[k, 0], [k, f(k)]], color, grosor: 3.5 }));
const ejeX = (titulo: string) => ({ min: DESDE, max: MUESTRAS, marcas: [-10, 0, 10, 20, 30], formato: (v: number) => String(v), titulo });

export default function ModoConvolucion(props: DatosConvolucion) {
  const [entrada, setEntrada] = useState(props.entrada);
  const [respuesta, setRespuesta] = useState(props.respuesta);
  const [largoPulso, setLargoPulso] = useState(props.largoPulso);
  const [largoRespuesta, setLargoRespuesta] = useState(props.largoRespuesta);
  const [a, setA] = useState(props.a);
  const [n, setN] = useState(4);
  const p: DatosConvolucion = { entrada, respuesta, largoPulso, largoRespuesta, a };
  const { y, largo } = convolucion(p);
  const volteada = (k: number) => h(p, n - k);
  const hMax = h(p, 0);
  const terminos = EJE_K.filter((k) => x(p, k) * volteada(k) > 0).length;

  return (
    <div className="sim-cuerpo" data-modo="convolucion">
      <div className="sim-lienzo sim-senal-pila">
        <div>
          <p className="sim-circuito-titulo">Entrada x[k]</p>
          <Grafica alto={130} etiqueta={`Entrada: ${entrada === 'pulso' ? `pulso de ${largoPulso} muestras` : entrada === 'escalon' ? 'escalón que no termina' : 'un impulso en cero'}.`}
            x={ejeX('muestra k')} y={{ min: -0.06, max: 1.35, marcas: [0, 0.5, 1], formato: (v) => num(v, 1), titulo: 'entrada' }}
            series={barras(EJE_K, (k) => x(p, k), 'var(--suave)')} />
        </div>
        <div>
          <p className="sim-circuito-titulo">Respuesta al impulso dada vuelta y corrida: {`h[${n}\u00a0−\u00a0k]`}</p>
          <Grafica alto={140} etiqueta={`La respuesta al impulso, dada vuelta y apoyada en la muestra ${n}: se superpone con la entrada en ${terminos} muestras.`}
            x={ejeX('muestra k')} y={{ min: -0.06 * hMax, max: 1.35 * hMax, marcas: marcasLineales(0, hMax, 2), formato: (v) => corto(v, 3), titulo: 'peso' }}
            series={barras(EJE_K, volteada, 'var(--sf-naranja)')} guias={[{ x: n, texto: `k = ${n}` }]} />
        </div>
        <div>
          <p className="sim-circuito-titulo">Salida y[n], armada hasta la muestra {n}</p>
          <Grafica alto={150} etiqueta={`Salida hasta la muestra ${n}, donde vale ${fijo(y[n]!, 3)}.`}
            x={ejeX('muestra n')} y={{ min: -0.06, max: 1.35, marcas: [0, 0.5, 1], formato: (v) => num(v, 1), titulo: 'salida' }}
            series={barras(EJE_K, (k) => (k >= 0 && k <= n ? y[k]! : 0), 'var(--color-area)')}
            marcas={[{ x: n, y: y[n]! }]} />
        </div>
      </div>
      <div className="sim-controles sim-circuito-controles">
        <Slider etiqueta="Cursor n" clave="n" valor={n} min={0} max={MUESTRAS - 1} paso={1} onChange={setN} />
        <Selector etiqueta="Entrada" clave="entrada" valor={entrada} onChange={setEntrada}
          opciones={[{ valor: 'impulso', texto: 'Impulso' }, { valor: 'pulso', texto: 'Pulso' }, { valor: 'escalon', texto: 'Escalón' }]} />
        {entrada === 'pulso' && <Slider etiqueta="Largo del pulso" clave="largoPulso" valor={largoPulso} min={1} max={16} paso={1} onChange={setLargoPulso} />}
        <Selector etiqueta="Sistema" clave="respuesta" valor={respuesta} onChange={setRespuesta}
          opciones={[{ valor: 'promedio', texto: 'Promedio móvil' }, { valor: 'exponencial', texto: 'Exponencial' }]} />
        {respuesta === 'promedio'
          ? <Slider etiqueta="Muestras que promedia" clave="largoRespuesta" valor={largoRespuesta} min={1} max={16} paso={1} onChange={setLargoRespuesta} />
          : <Slider etiqueta="Memoria a" clave="a" valor={a} min={0.1} max={0.95} paso={0.05} formato={(v) => num(v, 2)} onChange={setA} />}
      </div>
      <Lecturas items={[
        { clave: 'n', etiqueta: 'Muestra n', valor: n },
        { clave: 'y-n', etiqueta: 'Salida y[n]', valor: fijo(y[n]!, 3) },
        { clave: 'largo-salida', etiqueta: 'Largo de la salida', valor: largo ?? '—' },
      ]} />
      <p className="sim-nota">
        y[{n}] es la suma de x[k] · h[{n} − k]: se multiplica barra contra barra los dos primeros gráficos y se suma.
        {largo === null ? ' Acá la salida no termina nunca.' : largoRespuesta > 1 ? ' La salida dura más que la entrada porque el sistema todavía se acuerda de ella.' : ' Promediando una sola muestra, la salida es igual a la entrada.'}
      </p>
    </div>
  );
}
