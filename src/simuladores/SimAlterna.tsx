// SimAlterna (CONTRATO-V2 §9.4): RLC serie, factor de potencia y trifásica.
import './circuito/circuito.css';
import './alterna/alterna.css';
import ModoPotencia from './alterna/ModoPotencia';
import ModoRlc from './alterna/ModoRlc';
import ModoTrifasica from './alterna/ModoTrifasica';
import type { PropsSimAlterna } from './props';

export default function SimAlterna(props: PropsSimAlterna) {
  switch (props.modo) {
    case 'rlc': return <ModoRlc {...props} />;
    case 'potencia': return <ModoPotencia {...props} />;
    case 'trifasica': return <ModoTrifasica {...props} />;
  }
}
