import { expect, test } from '@playwright/test';
import { control, figura, fijar, lectura } from './sim-util-e';

// SimMuestreo (CONTRATO-V2 §9.7) en /ejemplo/simuladores-e/.
test.setTimeout(90_000);
let errores: string[] = [];
test.beforeEach(async ({ page }) => {
  errores = [];
  page.on('console', (m) => { if (m.type() === 'error') errores.push(m.text()); });
  page.on('pageerror', (e) => errores.push(e.message));
  await page.goto('ejemplo/simuladores-e/');
});
test.afterEach(() => expect(errores).toEqual([]));

test('adc: lecturas de control y se mueve con el teclado', async ({ page }) => {
  const fig = await figura(page, 'Muestreo: adc');
  await expect(lectura(fig, 'lsb-mv')).toHaveText('19,531');
  await expect(lectura(fig, 'codigo')).toHaveText('168');
  await expect(lectura(fig, 'reconstruida-v')).toHaveText('3,281');
  await expect(lectura(fig, 'error-mv')).toHaveText('18,75');
  await control(fig, 'bits').focus();
  await page.keyboard.press('ArrowRight');
  await page.keyboard.press('ArrowRight');
  await expect(lectura(fig, 'lsb-mv')).toHaveText('4,883');
  await fijar(fig, 'entrada', 5);
  await expect(lectura(fig, 'codigo')).toHaveText('1023');
});

test('aliasing: la señal aparente y cuándo alcanza', async ({ page }) => {
  const fig = await figura(page, 'Muestreo: aliasing');
  await expect(lectura(fig, 'aparente-hz')).toHaveText('2,0');
  await expect(lectura(fig, 'alcanza')).toHaveText('no');
  await fijar(fig, 'frecuenciaMuestreo', 25);
  await expect(lectura(fig, 'aparente-hz')).toHaveText('10,0');
  await expect(lectura(fig, 'alcanza')).toHaveText('sí');
});

test('pwm: promedio y tiempos', async ({ page }) => {
  const fig = await figura(page, 'Muestreo: pwm');
  await expect(lectura(fig, 'v-media')).toHaveText('1,250');
  await expect(lectura(fig, 'v-eficaz')).toHaveText('2,500');
  await expect(lectura(fig, 'periodo-us')).toHaveText('1000');
  await expect(lectura(fig, 'alto-us')).toHaveText('250');
  await fijar(fig, 'cicloUtil', 50);
  await expect(lectura(fig, 'v-media')).toHaveText('2,500');
});

for (const ancho of [320, 390]) {
  test(`a ${ancho} px no desborda`, async ({ page }) => {
    await page.setViewportSize({ width: ancho, height: 800 });
    for (const m of ['adc', 'aliasing', 'pwm']) {
      const fig = await figura(page, `Muestreo: ${m}`);
      expect(await fig.evaluate((e) => e.scrollWidth <= e.clientWidth)).toBe(true);
      expect(await fig.locator('.sim-cuerpo').evaluate((e) => e.scrollWidth <= e.clientWidth)).toBe(true);
    }
  });
}
