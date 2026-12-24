import { useState } from 'react';
import { Boton, Botones, Lecturas, Selector, Slider } from '../ui';
import { binario, contar } from './calculo';
import Cronograma from './cronograma';

export default function ModoContador(props: { bits: number; modulo?: number; sentido: 'sube' | 'baja' }) {
  const [bits, setBits] = useState(props.bits);
  const [mod, setMod] = useState(props.modulo ?? 2 ** props.bits);
  const [sentido, setSentido] = useState(props.sentido);
  const [flancos, setFlancos] = useState(0);
  const c = contar(bits, mod, sentido, flancos);
  const texto = binario(c.valor, bits);

  const desde = Math.max(0, flancos - 15);
  const valores = flancos === 0 ? [] : Array.from({ length: flancos - desde + 1 }, (_, i) => contar(bits, mod, sentido, desde + i).valor);
  const filas = Array.from({ length: bits }, (_, k) => ({ nombre: `Q${k}`, valores: valores.map((v) => ((v >> k) & 1) as 0 | 1) }));

  const cambiar = (f: () => void) => { f(); setFlancos(0); };

  return (
    <div className="sim-cuerpo" data-modo="contador">
      <div className="sim-lienzo">
        <ul className="sim-logica-leds" aria-label={`Bits del contador: ${texto}`}>
          {texto.split('').map((v, i) => (
            <li key={i}><span className={`sim-logica-led${v === '1' ? ' sim-logica-prendido' : ''}`}>{v}</span>Q{bits - 1 - i}</li>
          ))}
        </ul>
      </div>
      <Botones>
        <Boton clave="flanco" onClick={() => setFlancos((n) => n + 1)}>⎍ Flanco de reloj</Boton>
        <Boton clave="reiniciar" onClick={() => setFlancos(0)}>Reiniciar</Boton>
      </Botones>
      {flancos > 0 && (
        <div className="sim-lienzo">
          <Cronograma filas={filas} desde={desde}
            etiqueta={`Diagrama de tiempos del contador. Valores de los últimos flancos: ${valores.join(', ')}.`} />
        </div>
      )}
      <div className="sim-controles sim-circuito-controles">
        <Slider etiqueta="Bits" clave="bits" valor={bits} min={2} max={4} paso={1}
          onChange={(n) => cambiar(() => { setBits(n); setMod((m) => Math.min(m === 2 ** bits ? 2 ** n : m, 2 ** n)); })} />
        <Slider etiqueta="Módulo (vuelve a 0 al llegar)" clave="modulo" valor={c.modulo} min={2} max={2 ** bits} paso={1} onChange={(m) => cambiar(() => setMod(m))} />
        <Selector etiqueta="Sentido" clave="sentido" valor={sentido} onChange={(s) => cambiar(() => setSentido(s))}
          opciones={[{ valor: 'sube', texto: 'Sube' }, { valor: 'baja', texto: 'Baja' }]} />
      </div>
      <Lecturas items={[
        { clave: 'valor', etiqueta: 'Valor', valor: c.valor },
        { clave: 'binario', etiqueta: 'En binario', valor: texto },
        { clave: 'flancos', etiqueta: 'Flancos', valor: flancos },
        { clave: 'vueltas', etiqueta: 'Vueltas', valor: c.vueltas },
      ]} />
    </div>
  );
}
