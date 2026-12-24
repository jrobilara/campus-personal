// SimSemiconductor (CONTRATO-V2 §9.5): diodo, rectificador, MOSFET como llave y amplificador operacional.
import './circuito/circuito.css';
import './semiconductor/semiconductor.css';
import ModoDiodo from './semiconductor/ModoDiodo';
import ModoMosfet from './semiconductor/ModoMosfet';
import ModoOpamp from './semiconductor/ModoOpamp';
import ModoRectificador from './semiconductor/ModoRectificador';
import type { PropsSimSemiconductor } from './props';

export default function SimSemiconductor(props: PropsSimSemiconductor) {
  switch (props.modo) {
    case 'diodo': return <ModoDiodo {...props} />;
    case 'rectificador': return <ModoRectificador {...props} />;
    case 'mosfet': return <ModoMosfet {...props} />;
    case 'opamp': return <ModoOpamp {...props} />;
  }
}
