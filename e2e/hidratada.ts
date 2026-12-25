import { expect, type Locator } from '@playwright/test';

/**
 * Espera a que React atienda las islas de `raiz`. Astro saca el atributo `ssr` al llamar a React, pero React
 * termina de tomar el control después: lo que se mueva en ese hueco se pierde (con la PC cargada, pasó).
 * React marca cada elemento que ya atiende con una clave `__reactProps$…`.
 */
export const hidratada = (raiz: Locator) =>
  expect.poll(() => raiz.locator('astro-island').evaluateAll((islas) =>
    islas.filter((i) => i.hasAttribute('ssr') || ![...i.querySelectorAll('*')].some((e) => Object.keys(e).some((k) => k.startsWith('__reactProps')))).length,
  ), { message: 'islas sin atender', timeout: 10_000 }).toBe(0);
