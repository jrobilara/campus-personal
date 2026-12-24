import { expect, test } from '@playwright/test';
import { abrir, control, figura, fijar, fijarLog, lectura, sinDesborde, sinErrores } from './sim-util-d';

test.beforeEach(async ({ page }) => { await abrir(page); });
test.afterEach(({ page }) => sinErrores(page));

test('rlc: lecturas de control, resonancia y menos resistencia', async ({ page }) => {
  const fig = await figura(page, 'Alterna: rlc');
  await expect(lectura(fig, 'z')).toHaveText('303,82');
  await expect(lectura(fig, 'i-ma')).toHaveText('32,91');
  await expect(lectura(fig, 'fase-grados')).toHaveText('-70,8');
  await control(fig, 'resonancia').press('Enter');
  await expect(lectura(fig, 'z')).toHaveText('100,00');
  await expect(lectura(fig, 'i-ma')).toHaveText('100,00');
  await fijarLog(fig, 'resistencia', 10, 1, 10000);
  await expect(lectura(fig, 'i-ma')).toHaveText('1000,00');
});

test('potencia: el capacitor ideal baja la corriente y pasarse la sube', async ({ page }) => {
  const fig = await figura(page, 'Alterna: potencia');
  await expect(lectura(fig, 'corriente-a')).toHaveText('12,99');
  await expect(lectura(fig, 'capacitor-ideal-uf')).toHaveText('90,96');
  await control(fig, 'capacitor-ideal').click();
  await expect(lectura(fig, 'fp')).toHaveText('0,950');
  await expect(lectura(fig, 'corriente-a')).toHaveText('9,57');
  await fijar(fig, 'capacitorUf', 300);
  await expect(fig).toContainText('Te pasaste');
});

test('trifasica: equilibrada y con una fase cortada', async ({ page }) => {
  const fig = await figura(page, 'Alterna: trifasica');
  await expect(lectura(fig, 'v-linea')).toHaveText('381,05');
  await expect(lectura(fig, 'i-neutro')).toHaveText('0,000');
  await expect(lectura(fig, 'potencia-w')).toHaveText('3000');
  await control(fig, 'conectada-3').focus();
  await page.keyboard.press('Space');
  await expect(lectura(fig, 'i-neutro')).toHaveText('4,545');
});

test('no desborda a 320 ni a 390 px', async ({ page }) => {
  const figs = [];
  for (const m of ['rlc', 'potencia', 'trifasica']) figs.push(await figura(page, `Alterna: ${m}`));
  await sinDesborde(page, figs);
});
