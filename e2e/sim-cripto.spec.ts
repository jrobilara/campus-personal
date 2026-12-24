import { expect, test } from '@playwright/test';
import { control, figura, fijar, lectura } from './sim-util-e';

// SimCripto (CONTRATO-V2 §9.13) en /ejemplo/simuladores-f/.
test.setTimeout(90_000);
let errores: string[] = [];
test.beforeEach(async ({ page }) => {
  errores = [];
  page.on('console', (m) => { if (m.type() === 'error') errores.push(m.text()); });
  page.on('pageerror', (e) => errores.push(e.message));
  await page.goto('ejemplo/simuladores-f/');
});
test.afterEach(() => expect(errores).toEqual([]));

test('hash: avisa que no protege y cuenta los bits', async ({ page }) => {
  const fig = await figura(page, 'Cripto: hash');
  await expect(fig).toContainText('no protege nada');
  await expect(lectura(fig, 'bits-distintos')).toHaveText('129');
  await control(fig, 'textoB').fill('hola');
  await expect(lectura(fig, 'bits-distintos')).toHaveText('0');
  await control(fig, 'textoA').fill('abc');
  await expect(lectura(fig, 'hash-a')).toHaveText('ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad');
});

test('diffie-hellman y rsa', async ({ page }) => {
  const dh = await figura(page, 'Cripto: diffie-hellman');
  await expect(dh).toContainText('no protege nada');
  for (const [clave, valor] of [['publico-a', '8'], ['publico-b', '19'], ['compartido-a', '2'], ['compartido-b', '2']]) await expect(lectura(dh, clave!)).toHaveText(valor!);
  const fig = await figura(page, 'Cripto: rsa');
  await expect(fig).toContainText('no protege nada');
  await expect(lectura(fig, 'cifrado')).toHaveText('2790');
  await expect(lectura(fig, 'descifrado')).toHaveText('65');
  await control(fig, 'clave').selectOption('11x13');
  await expect(lectura(fig, 'd')).toHaveText('103');
  await fijar(fig, 'mensaje', 100);
  await expect(lectura(fig, 'descifrado')).toHaveText('100');
});

for (const ancho of [320, 390]) {
  test(`a ${ancho} px no desborda`, async ({ page }) => {
    await page.setViewportSize({ width: ancho, height: 800 });
    for (const m of ['hash', 'diffie-hellman', 'rsa']) {
      const fig = await figura(page, `Cripto: ${m}`);
      expect(await fig.locator('.sim-cuerpo').evaluate((e) => e.scrollWidth <= e.clientWidth), m).toBe(true);
    }
  });
}
