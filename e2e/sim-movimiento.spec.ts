import { expect, test } from '@playwright/test';
import { control, figura, fijar, lectura, numero } from './sim-util-e';

// SimMovimiento (CONTRATO-V2 §9.14) en /ejemplo/simuladores-f/.
test.setTimeout(90_000);
let errores: string[] = [];
test.beforeEach(async ({ page }) => {
  errores = [];
  page.on('console', (m) => { if (m.type() === 'error') errores.push(m.text()); });
  page.on('pageerror', (e) => errores.push(e.message));
  await page.goto('ejemplo/simuladores-f/');
});
test.afterEach(() => expect(errores).toEqual([]));

test('proyectil: control y con aire', async ({ page }) => {
  const fig = await figura(page, 'Movimiento: proyectil');
  await expect(lectura(fig, 'alcance-m')).toHaveText('40,77');
  await expect(lectura(fig, 'altura-m')).toHaveText('10,19');
  await expect(lectura(fig, 'tiempo-s')).toHaveText('2,88');
  await control(fig, 'rozamientoAire').check();
  expect(await numero(fig, 'alcance-m')).toBeLessThan(40.77);
});

test('plano', async ({ page }) => {
  const fig = await figura(page, 'Movimiento: plano');
  await expect(lectura(fig, 'aceleracion')).toHaveText('3,206');
  await expect(lectura(fig, 'v-final')).toHaveText('5,66');
  await fijar(fig, 'angulo', 10);
  await expect(lectura(fig, 'se-mueve')).toHaveText('no');
});

test('oscilador: crítico con c = 10', async ({ page }) => {
  const fig = await figura(page, 'Movimiento: oscilador');
  await expect(lectura(fig, 'periodo-s')).toHaveText('1,263');
  await expect(lectura(fig, 'zeta')).toHaveText('0,100');
  await expect(lectura(fig, 'regimen')).toHaveText('subamortiguado');
  await fijar(fig, 'amortiguamiento', 10);
  await expect(lectura(fig, 'regimen')).toHaveText('crítico');
});

test('con menos movimiento no hay animación, solo paso a paso', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.reload();
  const fig = await figura(page, 'Movimiento: proyectil');
  await expect(control(fig, 'animar')).toHaveCount(0);
  await page.waitForTimeout(600);
  await expect(control(fig, 'tiempo')).toHaveValue('0');
  await control(fig, 'paso').click();
  await expect(control(fig, 'tiempo')).not.toHaveValue('0');
});

for (const ancho of [320, 390]) {
  test(`a ${ancho} px no desborda`, async ({ page }) => {
    await page.setViewportSize({ width: ancho, height: 800 });
    for (const m of ['proyectil', 'plano', 'oscilador']) {
      const fig = await figura(page, `Movimiento: ${m}`);
      expect(await fig.locator('.sim-cuerpo').evaluate((e) => e.scrollWidth <= e.clientWidth), m).toBe(true);
    }
  });
}
