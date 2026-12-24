// Simulacro de examen (criterio 5).
import { expect, test, type Page } from '@playwright/test';
import { DIA_FIJO } from './util';

const titulo = (page: Page) => page.locator('h2.des-titulo').first();
async function empezar(page: Page, cantidad = '10') {
  await page.clock.install({ time: DIA_FIJO });
  await page.goto('desafio/?modo=simulacro');
  const seccion = page.getByRole('region', { name: 'Simulacro de examen' });
  await seccion.getByRole('radio', { name: cantidad, exact: true }).check();
  await seccion.getByRole('button', { name: 'Empezar simulacro' }).click();
  await expect(page.getByTestId('simulacro')).toBeVisible();
}

test('entregado a mano: no delata la correcta, se retoma al recargar y queda en el progreso', async ({ page }) => {
  await empezar(page);
  await page.getByRole('radio').nth(1).check();
  await page.getByLabel('Marcar para revisar').check();
  await expect(page.locator('.correcta, .incorrecta, .resultado')).toHaveCount(0);
  await page.clock.fastForward(60_000);
  await page.reload();
  await expect(page.getByTestId('reloj')).toContainText(/2[89]:/);
  await expect(page.getByRole('radio').nth(1)).toBeChecked();
  await expect(page.getByRole('button', { name: 'Pregunta 1, respondida, marcada para revisar' })).toBeVisible();

  // segunda pregunta, solo con teclado
  await page.getByRole('button', { name: /^Pregunta 2,/ }).press('Enter');
  await expect(titulo(page)).toBeFocused();
  await page.keyboard.press('Tab');
  await page.keyboard.press('Space');
  await page.keyboard.press('Enter'); // pasa a la tercera
  await expect(titulo(page)).toContainText('3.');

  await page.getByRole('button', { name: 'Entregar simulacro' }).press('Enter');
  await expect(page.getByTestId('confirmar-entrega')).toContainText(/\d sin responder y 1 marcada/);
  await page.getByRole('button', { name: 'Seguir' }).press('Enter');
  await expect(page.getByRole('button', { name: 'Entregar simulacro' })).toBeFocused();
  await page.keyboard.press('Enter');
  await page.getByRole('button', { name: 'Sí, entregar' }).click();
  await expect(page.getByRole('heading', { level: 1, name: 'Simulacro entregado' })).toBeFocused();
  await expect(page.getByRole('heading', { name: 'Por área' })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Qué temas repasar' })).toBeVisible();
  await page.locator('details.des-detalle summary').first().click();
  await expect(page.locator('details.des-detalle').first()).toContainText('Correcta:');

  await page.reload();
  await expect(page.getByRole('button', { name: 'Empezar simulacro' })).toBeVisible();
  await page.goto('progreso/');
  await expect(page.getByTestId('juego-simulacros').locator('li')).toHaveCount(1);
});

test('el tiempo vence, se anuncia y se entrega solo', async ({ page }) => {
  await empezar(page);
  await page.clock.fastForward('25:01');
  await expect(page.getByTestId('simulacro').getByRole('status')).toHaveText('Quedan 5 minutos.');
  await page.clock.fastForward('05:00');
  await expect(page.getByRole('heading', { level: 1, name: 'Se terminó el tiempo' })).toBeVisible();
  await page.goto('progreso/');
  await expect(page.getByTestId('juego-simulacros')).toContainText('se terminó el tiempo');
});

test('vencido con la página cerrada: al volver se entrega una sola vez', async ({ page }) => {
  await empezar(page);
  await page.goto('progreso/');
  await page.clock.fastForward('45:00');
  await page.goto('desafio/');
  await expect(page.getByRole('heading', { level: 1, name: 'Se terminó el tiempo' })).toBeVisible();
  await page.reload();
  await expect(page.getByRole('button', { name: 'Empezar simulacro' })).toBeVisible();
  await page.goto('progreso/');
  await expect(page.getByTestId('juego-simulacros').locator('li')).toHaveCount(1);
});

test('a 390 px no desborda, con la corrección abierta', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 800 });
  await empezar(page, '40');
  const sinDesborde = async () =>
    expect(await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)).toBeLessThanOrEqual(0);
  await sinDesborde();
  await page.getByRole('button', { name: 'Entregar simulacro' }).click();
  await page.getByRole('button', { name: 'Sí, entregar' }).click();
  await page.locator('details.des-detalle').evaluateAll((ds) => ds.forEach((d) => { (d as HTMLDetailsElement).open = true; }));
  await sinDesborde();
});
