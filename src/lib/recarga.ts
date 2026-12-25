// Cuando llega una versión nueva de la app la página se recarga sola, salvo que haya una ronda empezada: ahí espera a que se salga.
import { useEffect } from 'react';

const ocupados = new Set<symbol>();
let pendiente = false;

/** Lo llama el registro del service worker en lugar de recargar en el acto. */
export function pedirRecarga(recargar: () => void = () => location.reload()) {
  if (ocupados.size === 0) recargar();
  else pendiente = true;
}

/** Marca que hay algo que una recarga cortaría. Devuelve cómo soltarlo: ahí se hace la recarga que haya quedado esperando. */
export function noCortar(recargar: () => void = () => location.reload()): () => void {
  const marca = Symbol();
  ocupados.add(marca);
  return () => {
    ocupados.delete(marca);
    if (ocupados.size === 0 && pendiente) { pendiente = false; recargar(); }
  };
}

export function useNoCortar(activo: boolean) {
  useEffect(() => (activo ? noCortar() : undefined), [activo]);
}
