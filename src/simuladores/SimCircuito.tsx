// SimCircuito (CONTRATO-V2 §9.2): ley de Ohm, divisor, serie/paralelo y LED con su resistencia.
import './circuito/circuito.css';
import ModoDivisor from './circuito/ModoDivisor';
import ModoLed from './circuito/ModoLed';
import ModoOhm from './circuito/ModoOhm';
import ModoSerieParalelo from './circuito/ModoSerieParalelo';
import type { PropsSimCircuito } from './props';

export default function SimCircuito(props: PropsSimCircuito) {
  switch (props.modo) {
    case 'ohm': return <ModoOhm {...props} />;
    case 'divisor': return <ModoDivisor {...props} />;
    case 'serie-paralelo': return <ModoSerieParalelo {...props} />;
    case 'led': return <ModoLed {...props} />;
  }
}
