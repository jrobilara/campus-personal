import { AVISOS } from '../progreso/avisos';
import { useEstadoGuardado } from '../progreso/store';

/** Aviso visible cuando lo guardado está dañado, no se puede leer o es de una versión más nueva. */
export default function AvisoGuardado() {
  const estado = useEstadoGuardado();
  if (estado === 'ok') return null;
  return <div className="aviso mal" role="alert" data-testid={`progreso-${estado}`}><p>{AVISOS[estado]}</p></div>;
}
