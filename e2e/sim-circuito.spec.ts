import { expect, test } from '@playwright/test';
import { abrir, control, figura, fijar, fijarLog, lectura, sinDesborde, sinErrores } from './sim-util-d';

test.beforeEach(async ({ page }) => { await abrir(page); });
test.afterEach(({ page }) => sinErrores(page));

test('ohm: lectura de control y cambio con el teclado', async ({ page }) => {
  const fig = await figura(page, 'Circuito: ohm');
  await expect(lectura(fig, 'corriente-ma')).toHaveText('3,00');
  await expect(lectura(fig, 'potencia-mw')).toHaveText('36,0');
  await control(fig, 'resistencia').focus();
  await page.keyboard.press('ArrowRight'); // 4 kΩ → 4,1 kΩ
  await expect(lectura(fig, 'corriente-ma')).toHaveText('2,93');
});

test('divisor: sin carga 8 V, con 2 kΩ 6 V', async ({ page }) => {
  const fig = await figura(page, 'Circuito: divisor');
  await expect(lectura(fig, 'v-salida')).toHaveText('8,00');
  await control(fig, 'con-carga').check();
  await fijarLog(fig, 'carga', 2000, 10, 1e6);
  await expect(lectura(fig, 'v-salida')).toHaveText('6,00');
  await expect(lectura(fig, 'v-sin-carga')).toHaveText('8,00');
});

test('serie-paralelo: cambia la equivalente y qué se mantiene igual', async ({ page }) => {
  const fig = await figura(page, 'Circuito: serie-paralelo');
  await expect(lectura(fig, 'r-equivalente')).toHaveText('600');
  await expect(lectura(fig, 'corriente-ma')).toHaveText('15,0');
  await control(fig, 'conexion').selectOption('paralelo');
  await expect(lectura(fig, 'r-equivalente')).toHaveText('54,55');
  await expect(lectura(fig, 'corriente-ma')).toHaveText('165,0');
  await expect(lectura(fig, 'v-3')).toHaveText('9,00');
});

test('led: está bien con 330 Ω y avisa cuando se quema', async ({ page }) => {
  const fig = await figura(page, 'Circuito: led');
  await expect(lectura(fig, 'estado')).toHaveText('bien');
  await expect(lectura(fig, 'r-minima')).toHaveText('300');
  await expect(lectura(fig, 'corriente-ma')).toHaveText('9,09');
  await fijarLog(fig, 'resistencia', 100, 10, 10000);
  await expect(lectura(fig, 'estado')).toHaveText('se pasa');
  await expect(fig.getByRole('status').filter({ hasText: 'El LED se quema' })).toBeVisible();
  await fijar(fig, 'caida', 3.6);
  await fijar(fig, 'tension', 3);
  await expect(lectura(fig, 'estado')).toHaveText('apagado');
});

test('con menos movimiento no se anima solo y hay paso a paso', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  const fig = await figura(page, 'Circuito: ohm');
  const punto = fig.locator('[data-punto]').first();
  const antes = await punto.getAttribute('cx') + ' ' + await punto.getAttribute('cy');
  await page.waitForTimeout(600);
  expect(await punto.getAttribute('cx') + ' ' + await punto.getAttribute('cy')).toBe(antes);
  await control(fig, 'paso').click();
  await expect.poll(async () => await punto.getAttribute('cx') + ' ' + await punto.getAttribute('cy')).not.toBe(antes);
});

test('no desborda a 320 ni a 390 px', async ({ page }) => {
  const figs = [];
  for (const m of ['ohm', 'divisor', 'serie-paralelo', 'led']) figs.push(await figura(page, `Circuito: ${m}`));
  await sinDesborde(page, figs);
});
