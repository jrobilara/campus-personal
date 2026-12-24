import { expect, test } from '@playwright/test';
import { control, figura, lectura } from './sim-util-e';

// SimLineaTiempo (CONTRATO-V2 §9.15) en /ejemplo/simuladores-f/ (1936, 1945, 1947, 1958).
test.setTimeout(90_000);
let errores: string[] = [];
let fig: Awaited<ReturnType<typeof figura>>;
test.beforeEach(async ({ page }) => {
  errores = [];
  page.on('console', (m) => { if (m.type() === 'error') errores.push(m.text()); });
  page.on('pageerror', (e) => errores.push(e.message));
  await page.goto('ejemplo/simuladores-f/');
  fig = page.locator('figure[data-testid="sim-linea-tiempo"]');
  await fig.scrollIntoViewIfNeeded();
  await expect(fig.locator('astro-island[ssr]')).toHaveCount(0);
});
test.afterEach(() => expect(errores).toEqual([]));

test('botones: avanza y no pierde el foco en la punta', async ({ page }) => {
  await control(fig, 'siguiente').focus();
  await page.keyboard.press('Enter');
  await expect(lectura(fig, 'evento')).toHaveText('2 de 4');
  await expect(lectura(fig, 'anios-desde-anterior')).toHaveText('9');
  await expect(fig.getByRole('status')).toContainText('Se apoya en');
  for (let i = 0; i < 4; i++) await page.keyboard.press('Enter');
  await expect(lectura(fig, 'evento')).toHaveText('4 de 4');
  await expect(control(fig, 'siguiente')).toBeFocused();
});

test('la lista se recorre con flechas y dice cuál es el actual', async ({ page }) => {
  const botones = fig.getByRole('listitem').getByRole('button');
  await botones.first().focus();
  await page.keyboard.press('ArrowDown');
  await expect(botones.nth(1)).toBeFocused();
  await expect(botones.nth(1)).toHaveAttribute('aria-current', 'true');
  await expect(botones.first()).toContainText('antecedente del elegido');
  await page.keyboard.press('End');
  await expect(lectura(fig, 'anio')).toHaveText('1958');
});

for (const ancho of [320, 390]) {
  test(`a ${ancho} px no desborda`, async ({ page }) => {
    await page.setViewportSize({ width: ancho, height: 800 });
    expect(await fig.locator('.sim-cuerpo').evaluate((e) => e.scrollWidth <= e.clientWidth)).toBe(true);
  });
}
