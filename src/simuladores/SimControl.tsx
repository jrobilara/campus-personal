import EnConstruccion from './EnConstruccion';
import type { PropsSimControl } from './props';

export default function SimControl(props: PropsSimControl) {
  return <EnConstruccion nombre="SimControl" props={props} />;
}
