import { expect, test } from '@playwright/test';
import { control, figura, fijar, lectura } from './sim-util-e';

// SimAprendizaje (CONTRATO-V2 §9.12) en /ejemplo/simuladores-f/.
test.setTimeout(90_000);
let errores: string[] = [];
test.beforeEach(async ({ page }) => {
  errores = [];
  page.on('console', (m) => { if (m.type() === 'error') errores.push(m.text()); });
  page.on('pageerror', (e) => errores.push(e.message));
  await page.goto('ejemplo/simuladores-f/');
});
test.afterEach(() => expect(errores).toEqual([]));

test('sobreajuste: el error de validación se dispara en grado 10', async ({ page }) => {
  const fig = await figura(page, 'Aprendizaje: sobreajuste');
  await expect(lectura(fig, 'error-validacion')).toHaveText('0,365');
  await fijar(fig, 'grado', 10);
  await expect(lectura(fig, 'error-entrenamiento')).toHaveText('0,009');
  await expect(lectura(fig, 'error-validacion')).toHaveText('3,464');
});

test('árbol', async ({ page }) => {
  const fig = await figura(page, 'Aprendizaje: arbol');
  await expect(lectura(fig, 'impureza-raiz')).toHaveText('0,940');
  await expect(lectura(fig, 'mejor-atributo')).toHaveText('cielo');
  await expect(lectura(fig, 'ganancia')).toHaveText('0,247');
  await expect(lectura(fig, 'aciertos')).toHaveText('10');
  await control(fig, 'profundidadMax').focus();
  await page.keyboard.press('ArrowRight');
  await expect(lectura(fig, 'aciertos')).toHaveText('14');
  await control(fig, 'criterio').selectOption('gini');
  await expect(lectura(fig, 'impureza-raiz')).toHaveText('0,459');
});

test('red: entrenar XOR', async ({ page }) => {
  const fig = await figura(page, 'Aprendizaje: red');
  await control(fig, 'mil-epocas').focus();
  for (let i = 0; i < 5; i++) await page.keyboard.press('Enter');
  await expect(lectura(fig, 'epoca')).toHaveText('5000');
  await expect(lectura(fig, 'aciertos')).toHaveText('4');
  await expect(lectura(fig, 'error')).toHaveText(/^0,00[01]$/);
});

test('genético: llega al máximo', async ({ page }) => {
  const fig = await figura(page, 'Aprendizaje: genetico');
  for (let i = 0; i < 5; i++) await control(fig, 'veinte-generaciones').click();
  await expect(lectura(fig, 'generacion')).toHaveText('100');
  await expect(lectura(fig, 'mejor')).toHaveText('20');
});

test('temperatura', async ({ page }) => {
  const fig = await figura(page, 'Aprendizaje: temperatura');
  await expect(lectura(fig, 'prob-1')).toHaveText('0,579');
  await fijar(fig, 'topP', 0.9);
  await expect(lectura(fig, 'candidatas')).toHaveText('3');
  await control(fig, 'sortear').click();
  await expect(fig.locator('p[role="status"]')).toContainText('Salieron');
});

for (const ancho of [320, 390]) {
  test(`a ${ancho} px no desborda`, async ({ page }) => {
    await page.setViewportSize({ width: ancho, height: 800 });
    for (const m of ['sobreajuste', 'arbol', 'red', 'genetico', 'temperatura']) {
      const fig = await figura(page, `Aprendizaje: ${m}`);
      expect(await fig.locator('.sim-cuerpo').evaluate((e) => e.scrollWidth <= e.clientWidth), m).toBe(true);
    }
  });
}
