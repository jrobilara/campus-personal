import { expect, test } from '@playwright/test';
import { abrir, control, figura, fijar, fijarLog, lectura, sinDesborde, sinErrores } from './sim-util-d';

test.beforeEach(async ({ page }) => { await abrir(page); });
test.afterEach(({ page }) => sinErrores(page));

test('rc: lectura de control, 5τ y el doble de capacidad', async ({ page }) => {
  const fig = await figura(page, 'Transitorio: rc');
  await expect(lectura(fig, 'tau-ms')).toHaveText('1000');
  await expect(lectura(fig, 'v')).toHaveText('3,161');
  await expect(lectura(fig, 'porcentaje')).toHaveText('63,2');
  await fijar(fig, 'tiempo', 5);
  await expect(lectura(fig, 'v')).toHaveText('4,966');
  await fijarLog(fig, 'capacidadUf', 200, 0.01, 4700);
  await expect(lectura(fig, 'tau-ms')).toHaveText('2000');
  await expect(fig).toContainText('con los valores del arranque');
});

test('rl: lectura de control y teclado', async ({ page }) => {
  const fig = await figura(page, 'Transitorio: rl');
  await expect(lectura(fig, 'tau-ms')).toHaveText('1,000');
  await expect(lectura(fig, 'i-ma')).toHaveText('75,85');
  await control(fig, 'tiempo').focus();
  await page.keyboard.press('ArrowRight');
  await expect(lectura(fig, 'i-ma')).not.toHaveText('75,85');
});

test('filtro: en la frecuencia de corte y diez veces arriba', async ({ page }) => {
  const fig = await figura(page, 'Transitorio: filtro');
  await expect(lectura(fig, 'fc-hz')).toHaveText('1591,55');
  await control(fig, 'ir-a-fc').click();
  await expect(lectura(fig, 'ganancia')).toHaveText('0,707');
  await expect(lectura(fig, 'ganancia-db')).toHaveText('-3,01');
  await expect(lectura(fig, 'fase-grados')).toHaveText('-45,0');
  await control(fig, 'por-diez').press('Enter');
  await expect(lectura(fig, 'ganancia-db')).toHaveText('-20,04');
  await control(fig, 'tipo').selectOption('pasa-altos');
  await expect(lectura(fig, 'fase-grados')).toHaveText('5,7');
});

test('no desborda a 320 ni a 390 px', async ({ page }) => {
  const figs = [];
  for (const m of ['rc', 'rl', 'filtro']) figs.push(await figura(page, `Transitorio: ${m}`));
  await sinDesborde(page, figs);
});
