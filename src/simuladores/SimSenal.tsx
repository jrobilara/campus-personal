// SimSenal (PLAN-spec2, parte d): convolución, espectro, modulación y línea de transmisión.
import './circuito/circuito.css';
import './senal/senal.css';
import ModoConvolucion from './senal/ModoConvolucion';
import ModoEspectro from './senal/ModoEspectro';
import ModoLinea from './senal/ModoLinea';
import ModoModulacion from './senal/ModoModulacion';
import type { PropsSimSenal } from './props';

export default function SimSenal(props: PropsSimSenal) {
  switch (props.modo) {
    case 'convolucion': return <ModoConvolucion {...props} />;
    case 'espectro': return <ModoEspectro {...props} />;
    case 'modulacion': return <ModoModulacion {...props} />;
    case 'linea': return <ModoLinea {...props} />;
  }
}
