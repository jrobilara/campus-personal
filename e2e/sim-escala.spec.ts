import { expect, test } from '@playwright/test';
import { control, figura, lectura } from './sim-util-e';
import { hidratada } from './hidratada';

// SimEscala (CONTRATO-V2 §9.15) en /ejemplo/simuladores-f/ (1 ns, 100 ns y 5 ms).
test.setTimeout(90_000);
let errores: string[] = [];
let fig: Awaited<ReturnType<typeof figura>>;
test.beforeEach(async ({ page }) => {
  errores = [];
  page.on('console', (m) => { if (m.type() === 'error') errores.push(m.text()); });
  page.on('pageerror', (e) => errores.push(e.message));
  await page.goto('ejemplo/simuladores-f/');
  fig = page.locator('figure[data-testid="sim-escala"]');
  await fig.scrollIntoViewIfNeeded();
  await hidratada(fig);
});
test.afterEach(() => expect(errores).toEqual([]));

test('arranca en menor y mayor, se cambia con teclado y enlaza las fuentes', async ({ page }) => {
  await expect(lectura(fig, 'cociente')).toHaveText('5,0 × 10⁶');
  await expect(lectura(fig, 'ordenes')).toHaveText('6,7');
  await control(fig, 'b').focus();
  await page.keyboard.press('ArrowUp');
  await expect(lectura(fig, 'cociente')).toHaveText('100');
  await expect(lectura(fig, 'ordenes')).toHaveText('2,0');
  await expect(fig.locator('a[href="#fuente-id-de-fuente"]')).toHaveCount(3);
  await control(fig, 'acercar').click();
  await expect(fig).toContainText('a la derecha');
  await control(fig, 'alejar').click();
  await expect(fig).not.toContainText('a la derecha');
});

for (const ancho of [320, 390]) {
  test(`a ${ancho} px no desborda`, async ({ page }) => {
    await page.setViewportSize({ width: ancho, height: 800 });
    expect(await fig.locator('.sim-cuerpo').evaluate((e) => e.scrollWidth <= e.clientWidth)).toBe(true);
  });
}
