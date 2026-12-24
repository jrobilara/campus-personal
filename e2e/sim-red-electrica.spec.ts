import { expect, test } from '@playwright/test';
import { control, figura, fijar, lectura } from './sim-util-e';

// SimRedElectrica (CONTRATO-V2 §9.8) en /ejemplo/simuladores-e/.
test.setTimeout(90_000);
let errores: string[] = [];
test.beforeEach(async ({ page }) => {
  errores = [];
  page.on('console', (m) => { if (m.type() === 'error') errores.push(m.text()); });
  page.on('pageerror', (e) => errores.push(e.message));
  await page.goto('ejemplo/simuladores-e/');
});
test.afterEach(() => expect(errores).toEqual([]));

test('balance: control, inercia con teclado y corte automático', async ({ page }) => {
  const fig = await figura(page, 'RedElectrica: balance');
  await expect(lectura(fig, 'rocof')).toHaveText('-0,250');
  await expect(lectura(fig, 'minima-hz')).toHaveText('49,47');
  await expect(lectura(fig, 't-minima-s')).toHaveText('3,4');
  await expect(lectura(fig, 'final-hz')).toHaveText('49,89');
  await control(fig, 'inerciaS').focus();
  for (let i = 0; i < 6; i++) await page.keyboard.press('ArrowLeft');
  await expect(lectura(fig, 'rocof')).toHaveText('-0,625');
  await fijar(fig, 'inerciaS', 5);
  await fijar(fig, 'escalonMw', 2000);
  await control(fig, 'corteAutomatico').check();
  await expect(lectura(fig, 'cortada-mw')).toHaveText('1000');
});

test('transporte: subir la tensión baja las pérdidas', async ({ page }) => {
  const fig = await figura(page, 'RedElectrica: transporte');
  await expect(lectura(fig, 'corriente-a')).toHaveText('437,4');
  await expect(lectura(fig, 'perdidas-pct')).toHaveText('5,74');
  await control(fig, 'tensionKv').selectOption('500');
  await expect(lectura(fig, 'perdidas-pct')).toHaveText('0,40');
  await control(fig, 'tensionKv').selectOption('13.2');
  await expect(lectura(fig, 'viable')).toHaveText('no');
});

test('solar con batería', async ({ page }) => {
  const fig = await figura(page, 'RedElectrica: solar-bateria');
  for (const [clave, valor] of [['generado-kwh', '11,49'], ['consumido-kwh', '12,60'], ['de-la-red-kwh', '3,39'], ['inyectado-kwh', '1,76'], ['autonomia-pct', '73,1']]) {
    await expect(lectura(fig, clave!)).toHaveText(valor!);
  }
  await fijar(fig, 'bateriaKwh', 0);
  await expect(lectura(fig, 'autonomia-pct')).toHaveText('35,4');
});

for (const ancho of [320, 390]) {
  test(`a ${ancho} px no desborda`, async ({ page }) => {
    await page.setViewportSize({ width: ancho, height: 800 });
    for (const m of ['balance', 'transporte', 'solar-bateria']) {
      const fig = await figura(page, `RedElectrica: ${m}`);
      expect(await fig.locator('.sim-cuerpo').evaluate((e) => e.scrollWidth <= e.clientWidth), m).toBe(true);
    }
  });
}
