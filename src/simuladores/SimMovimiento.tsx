import EnConstruccion from './EnConstruccion';
import type { PropsSimMovimiento } from './props';

export default function SimMovimiento(props: PropsSimMovimiento) {
  return <EnConstruccion nombre="SimMovimiento" props={props} />;
}
