import { expect, test } from '@playwright/test';
import { abrir, control, figura, fijar, lectura, sinDesborde, sinErrores } from './sim-util-d';

test.beforeEach(async ({ page }) => { await abrir(page); });
test.afterEach(({ page }) => sinErrores(page));

test('compuertas: and, xor con las dos en 1 y not sin B', async ({ page }) => {
  const fig = await figura(page, 'Logica: compuertas');
  await expect(lectura(fig, 'salida')).toHaveText('0');
  await control(fig, 'a').focus();
  await page.keyboard.press('Space');
  await control(fig, 'b').check();
  await expect(lectura(fig, 'salida')).toHaveText('1');
  await control(fig, 'compuerta').selectOption('xor');
  await expect(lectura(fig, 'salida')).toHaveText('0');
  await control(fig, 'compuerta').selectOption('not');
  await expect(control(fig, 'b')).toHaveCount(0);
});

test('sumador: 9 + 8 en 4 bits desborda', async ({ page }) => {
  const fig = await figura(page, 'Logica: sumador');
  await expect(lectura(fig, 'suma-binario')).toHaveText('0001');
  await expect(lectura(fig, 'suma-decimal')).toHaveText('1');
  await expect(lectura(fig, 'acarreo-final')).toHaveText('1');
  await control(fig, 'paso').click();
  await expect(fig).toContainText('Bit 0: 1 + 0 + 0 da 1 y acarrea 0.');
  await fijar(fig, 'bits', 3); // A y B se acotan a 7
  await expect(lectura(fig, 'suma-decimal')).toHaveText('6');
});

test('flip-flop: D solo cambia con el flanco; SR no válido e impredecible', async ({ page }) => {
  const fig = await figura(page, 'Logica: flip-flop');
  await control(fig, 'd').check();
  await expect(lectura(fig, 'q')).toHaveText('0');
  await control(fig, 'flanco').press('Enter');
  await expect(lectura(fig, 'q')).toHaveText('1');
  await control(fig, 'tipo').selectOption('sr');
  await control(fig, 's').check();
  await control(fig, 'r').check();
  await expect(fig).toContainText('dale un flanco de reloj');
  await control(fig, 'flanco').click();
  await expect(lectura(fig, 'estado')).toHaveText('no válido');
  await expect(lectura(fig, 'q')).toHaveText('0');
  await expect(lectura(fig, 'q-negada')).toHaveText('0');
  await control(fig, 's').uncheck();
  await control(fig, 'r').uncheck();
  await control(fig, 'flanco').click();
  await expect(lectura(fig, 'estado')).toHaveText('impredecible');
  await expect(lectura(fig, 'q')).toHaveText('?');
});

test('contador: 8 flancos y módulo 6', async ({ page }) => {
  const fig = await figura(page, 'Logica: contador');
  for (let i = 0; i < 8; i++) await control(fig, 'flanco').click();
  await expect(lectura(fig, 'binario')).toHaveText('000');
  await expect(lectura(fig, 'vueltas')).toHaveText('1');
  await fijar(fig, 'modulo', 6);
  for (let i = 0; i < 6; i++) await control(fig, 'flanco').click();
  await expect(lectura(fig, 'valor')).toHaveText('0');
  await expect(lectura(fig, 'vueltas')).toHaveText('1');
  await fijar(fig, 'modulo', 8);
  await control(fig, 'sentido').selectOption('baja');
  await control(fig, 'flanco').click();
  await expect(lectura(fig, 'valor')).toHaveText('7');
});

test('no desborda a 320 ni a 390 px', async ({ page }) => {
  const figs = [];
  for (const m of ['compuertas', 'sumador', 'flip-flop', 'contador']) figs.push(await figura(page, `Logica: ${m}`));
  await sinDesborde(page, figs);
});
