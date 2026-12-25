import { expect, test } from '@playwright/test';
import { abrir, control, figura, fijar, fijarLog, lectura, sinDesborde, sinErrores } from './sim-util-d';

test.beforeEach(async ({ page }) => { await abrir(page, 'g'); });
test.afterEach(({ page }) => sinErrores(page));

test('lazo: cerrado, abierto y cada control', async ({ page }) => {
  const fig = await figura(page, 'Control: lazo');
  await expect(lectura(fig, 'final')).toHaveText('38,0');
  await expect(lectura(fig, 'error')).toHaveText('12,0');
  await expect(lectura(fig, 'tau-s')).toHaveText('2,000');
  await fijarLog(fig, 'kp', 49, 0.1, 50);
  await expect(lectura(fig, 'final')).toHaveText('48,8');
  await expect(lectura(fig, 'error')).toHaveText('1,2');
  await expect(lectura(fig, 'tau-s')).toHaveText('0,200');
  await fijarLog(fig, 'kp', 4, 0.1, 50);
  await fijar(fig, 'perturbacion', 0);
  await expect(lectura(fig, 'final')).toHaveText('40,0');
  await expect(lectura(fig, 'error')).toHaveText('10,0');
  await control(fig, 'lazo').selectOption('abierto');
  await expect(control(fig, 'kp')).toHaveCount(0);
  await expect(lectura(fig, 'final')).toHaveText('50,0');
  await expect(lectura(fig, 'error')).toHaveText('0,0');
  await fijar(fig, 'perturbacion', -10);
  await expect(lectura(fig, 'final')).toHaveText('40,0');
  await expect(lectura(fig, 'tau-s')).toHaveText('10,000');
  await control(fig, 'referencia').focus();
  await page.keyboard.press('ArrowRight');
  await expect(lectura(fig, 'final')).toHaveText('41,0');
  await fijar(fig, 'tauS', 30);
  await expect(lectura(fig, 'tau-s')).toHaveText('30,000');
  await control(fig, 'lazo').selectOption('cerrado');
  await fijar(fig, 'gananciaPlanta', 2);
  await expect(lectura(fig, 'tau-s')).toHaveText('3,333');
});

test('pid: valores de control y cada control', async ({ page }) => {
  const fig = await figura(page, 'Control: pid');
  const valores = { estado: 'se asienta', 'sobrepico-pct': '11,8', 'asentamiento-s': '11,37', final: '1,000', 'u-max': '3,60', 'kp-critico': '8,50' };
  for (const [k, v] of Object.entries(valores)) await expect(lectura(fig, k)).toHaveText(v);
  await fijar(fig, 'kd', 2);
  await expect(lectura(fig, 'sobrepico-pct')).toHaveText('4,0');
  await expect(lectura(fig, 'asentamiento-s')).toHaveText('20,47');
  await fijar(fig, 'kd', 0);
  await control(fig, 'ki').press('Home');
  await expect(lectura(fig, 'estado')).toHaveText('queda con error');
  await expect(lectura(fig, 'final')).toHaveText('0,750');
  await expect(lectura(fig, 'asentamiento-s')).toHaveText('—');
  await fijar(fig, 'kp', 9);
  await expect(lectura(fig, 'estado')).toHaveText('no se asienta');
  await fijar(fig, 'kp', 3);
  await fijar(fig, 'ki', 0.6);
  await fijar(fig, 'limite', 1.5);
  await expect(lectura(fig, 'sobrepico-pct')).toHaveText('0,1');
  await control(fig, 'antiWindup').uncheck();
  await expect(lectura(fig, 'sobrepico-pct')).toHaveText('37,3');
  await fijar(fig, 'retardoS', 0);
  await expect(lectura(fig, 'kp-critico')).toHaveText('—');
  await fijar(fig, 'retardoS', 2);
  await fijar(fig, 'gananciaPlanta', 2);
  await expect(lectura(fig, 'kp-critico')).toHaveText('4,25');
  await fijar(fig, 'tauS', 20);
  await expect(lectura(fig, 'kp-critico')).not.toHaveText('4,25');
  // Lazo descontrolado: en vez de un sobrepico de miles %, se dice qué pasa.
  await fijar(fig, 'gananciaPlanta', 10);
  await fijar(fig, 'tauS', 1);
  await fijar(fig, 'retardoS', 5);
  await fijar(fig, 'limite', 20);
  await expect(lectura(fig, 'sobrepico-pct')).toHaveText('—');
  await expect(fig).toContainText('El lazo se descontrola');
});

test('no desborda a 320 ni a 390 px', async ({ page }) => {
  const figs = [];
  for (const m of ['lazo', 'pid']) figs.push(await figura(page, `Control: ${m}`));
  await sinDesborde(page, figs);
});
