// SimLogica (CONTRATO-V2 §9.6): compuertas, sumador, flip-flops y contador.
import './circuito/circuito.css';
import './logica/logica.css';
import ModoCompuertas from './logica/ModoCompuertas';
import ModoContador from './logica/ModoContador';
import ModoFlipFlop from './logica/ModoFlipFlop';
import ModoSumador from './logica/ModoSumador';
import type { PropsSimLogica } from './props';

export default function SimLogica(props: PropsSimLogica) {
  switch (props.modo) {
    case 'compuertas': return <ModoCompuertas {...props} />;
    case 'sumador': return <ModoSumador {...props} />;
    case 'flip-flop': return <ModoFlipFlop {...props} />;
    case 'contador': return <ModoContador {...props} />;
  }
}
