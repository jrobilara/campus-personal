import { expect, it, vi } from 'vitest';
import { noCortar, pedirRecarga } from '../src/lib/recarga';

it('sin nada empezado recarga en el acto; con algo empezado, al soltarlo y una sola vez', () => {
  const recargar = vi.fn();
  pedirRecarga(recargar);
  expect(recargar).toHaveBeenCalledTimes(1);
  const a = noCortar(recargar), b = noCortar(recargar);
  pedirRecarga(recargar);
  a();
  expect(recargar).toHaveBeenCalledTimes(1);
  b();
  expect(recargar).toHaveBeenCalledTimes(2);
  noCortar(recargar)();
  expect(recargar).toHaveBeenCalledTimes(2);
});
