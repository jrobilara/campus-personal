// SimTransitorio (CONTRATO-V2 §9.3): carga y descarga RC y RL, y filtros RC de primer orden.
import './circuito/circuito.css';
import './transitorio/transitorio.css';
import ModoFiltro from './transitorio/ModoFiltro';
import ModoTau from './transitorio/ModoTau';
import type { PropsSimTransitorio } from './props';

export default function SimTransitorio(props: PropsSimTransitorio) {
  return props.modo === 'filtro' ? <ModoFiltro {...props} /> : <ModoTau key={props.modo} {...props} />;
}
