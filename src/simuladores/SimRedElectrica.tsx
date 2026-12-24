import EnConstruccion from './EnConstruccion';
import type { PropsSimRedElectrica } from './props';

export default function SimRedElectrica(props: PropsSimRedElectrica) {
  return <EnConstruccion nombre="SimRedElectrica" props={props} />;
}
