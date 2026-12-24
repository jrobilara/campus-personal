import { expect, test } from '@playwright/test';
import { abrir, control, figura, fijar, fijarLog, lectura, sinDesborde, sinErrores } from './sim-util-d';

test.beforeEach(async ({ page }) => { await abrir(page); });
test.afterEach(({ page }) => sinErrores(page));

test('diodo: punto de trabajo, 33 Ω y tensión inversa', async ({ page }) => {
  const fig = await figura(page, 'Semiconductor: diodo');
  await expect(lectura(fig, 'v-diodo')).toHaveText('0,603');
  await expect(lectura(fig, 'i-ma')).toHaveText('13,33');
  await fijarLog(fig, 'resistencia', 33, 10, 10000);
  await expect(lectura(fig, 'v-diodo')).toHaveText('0,662');
  await fijar(fig, 'tension', -5);
  await expect(lectura(fig, 'conduce')).toHaveText('no');
});

test('rectificador: puente, media onda y sin capacitor', async ({ page }) => {
  const fig = await figura(page, 'Semiconductor: rectificador');
  await expect(lectura(fig, 'v-pico')).toHaveText('16,97');
  await expect(lectura(fig, 'v-pico-salida')).toHaveText('15,57');
  await expect(lectura(fig, 'ondulacion-v')).toHaveText('1,00');
  await control(fig, 'tipo').selectOption('media-onda');
  await expect(lectura(fig, 'ondulacion-v')).toHaveText('2,00');
  await fijar(fig, 'capacidadUf', 0);
  await expect(lectura(fig, 'ondulacion-v')).toHaveText('16,27');
});

test('mosfet: saturación, óhmica con el teclado y corte', async ({ page }) => {
  const fig = await figura(page, 'Semiconductor: mosfet');
  await expect(lectura(fig, 'region')).toHaveText('saturación');
  await expect(lectura(fig, 'p-mosfet-mw')).toHaveText('359,4');
  await fijar(fig, 'tensionPuerta', 5);
  await expect(lectura(fig, 'region')).toHaveText('óhmica');
  await expect(lectura(fig, 'i-ma')).toHaveText('119,19');
  await expect(lectura(fig, 'v-ds')).toHaveText('0,081');
  await control(fig, 'tensionPuerta').press('Home');
  await expect(lectura(fig, 'region')).toHaveText('corte');
  await expect(fig).toContainText('No llega a conducir');
});

test('opamp: inversor, recorte y no inversor', async ({ page }) => {
  const fig = await figura(page, 'Semiconductor: opamp');
  await expect(lectura(fig, 'ganancia')).toHaveText('-10');
  await expect(lectura(fig, 'salida-v')).toHaveText('-5,00');
  await fijar(fig, 'entrada', 2);
  await expect(lectura(fig, 'salida-v')).toHaveText('-12,00');
  await expect(lectura(fig, 'saturado')).toHaveText('sí');
  await control(fig, 'configuracion').selectOption('no-inversor');
  await expect(lectura(fig, 'ganancia')).toHaveText('11');
});

test('no desborda a 320 ni a 390 px', async ({ page }) => {
  const figs = [];
  for (const m of ['diodo', 'rectificador', 'mosfet', 'opamp']) figs.push(await figura(page, `Semiconductor: ${m}`));
  await sinDesborde(page, figs);
});
