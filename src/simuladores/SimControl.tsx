// SimControl (PLAN-spec2, parte d): lazo abierto contra cerrado, y PID sobre una planta con retardo.
import './circuito/circuito.css';
import './control/control.css';
import ModoLazo from './control/ModoLazo';
import ModoPid from './control/ModoPid';
import type { PropsSimControl } from './props';

export default function SimControl(props: PropsSimControl) {
  return props.modo === 'lazo' ? <ModoLazo {...props} /> : <ModoPid {...props} />;
}
