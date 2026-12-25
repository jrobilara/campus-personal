// Desafío del día y trivia (criterio 7 y parte de trivia).
import { expect, test, type Page } from '@playwright/test';
import { DIA_FIJO } from './util';

const titulo = (page: Page) => page.locator('h2.des-titulo');
const sinDesborde = async (page: Page) =>
  expect(await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)).toBeLessThanOrEqual(0);

/** Responde la pregunta a la vista solo con teclado: del título al primer radio, se elige y Enter; Enter otra vez para seguir. */
async function responderConTeclado(page: Page) {
  await expect(titulo(page)).toBeFocused();
  await page.keyboard.press('Tab');
  await expect(page.getByRole('radio').first()).toBeFocused();
  await page.keyboard.press('ArrowDown'); // elige la segunda
  await expect(page.getByRole('radio').nth(1)).toBeChecked();
  await page.keyboard.press('Enter');
  await expect(page.locator('.resultado')).toContainText('Fuente:');
  await page.keyboard.press('Enter'); // el foco quedó en "Siguiente"
}

test('desafío del día: ronda completa con teclado, queda hecho y repetir no cuenta', async ({ page }) => {
  await page.clock.setFixedTime(DIA_FIJO);
  await page.goto('desafio/');
  await page.getByRole('button', { name: 'Jugar el de hoy' }).press('Enter');
  for (let i = 0; i < 5; i++) await responderConTeclado(page);
  const nota = (await page.getByTestId('resultado-ronda').locator('.des-grande').innerText()).split('/')[0]!;
  await expect(page.getByRole('heading', { level: 1, name: 'Resultado' })).toBeFocused();
  await page.reload();
  await expect(page.getByTestId('desafio-hecho')).toContainText(`${nota} de 5`);
  await expect(page.getByRole('button', { name: 'Repetir sin que cuente' })).toBeVisible();

  await page.goto('progreso/');
  await expect(page.getByTestId('panel-juego')).toContainText('Preguntas acertadas la última vez');
});

test('trivia: el reloj vence y cuenta como error', async ({ page }) => {
  await page.clock.install({ time: DIA_FIJO });
  await page.goto('desafio/?modo=trivia');
  await expect(page.getByRole('heading', { name: 'Trivia' })).toBeFocused();
  await page.getByRole('button', { name: 'Empezar trivia' }).click();
  await expect(page.getByTestId('reloj')).toContainText('20 s');
  await page.clock.fastForward(21_000);
  await expect(page.locator('.resultado.mal')).toContainText('Se acabó el tiempo');
  await expect(page.getByTestId('racha-viva')).toHaveText('0');
});

test('trivia sin reloj: hay menos preguntas que las pedidas y se avisa; récords solo en rondas completas', async ({ page }) => {
  await page.goto('desafio/?tema=ejemplo/media-y-mediana');
  await expect(page.getByText('Solo del tema')).toBeVisible();
  await page.getByLabel('Sin reloj').check();
  await page.getByRole('button', { name: 'Empezar trivia' }).click();
  await expect(page.getByText(/Pediste 10 y con ese filtro hay \d/)).toBeVisible();
  await expect(page.getByTestId('reloj')).toHaveCount(0);
  const total = Number((await page.getByRole('heading', { level: 1 }).innerText()).split(' de ')[1]);
  for (let i = 0; i < total; i++) await responderConTeclado(page);
  await expect(page.getByTestId('resultado-ronda')).toBeVisible();
  await page.goto('progreso/');
  await expect(page.getByTestId('panel-juego')).toContainText('Rondas de trivia terminadas: 1');
  await expect(page.getByTestId('panel-juego')).not.toContainText('Récords');
});

test('un valor desconocido en el enlace se ignora con un aviso', async ({ page }) => {
  await page.goto('desafio/?tema=no/existe&area=tampoco&modo=cualquiera');
  await expect(page.getByText(/Lo ignoré/)).toHaveCount(3);
  await expect(page.getByRole('button', { name: 'Empezar trivia' })).toBeEnabled();
});

test('si el banco no se puede bajar, avisa y deja reintentar', async ({ page }) => {
  let fallas = 1;
  await page.route('**/trivia.json', (r) => (fallas-- > 0 ? r.abort() : r.continue()));
  await page.goto('desafio/');
  await expect(page.getByRole('alert')).toContainText('No pude cargar las preguntas');
  await page.getByRole('button', { name: 'Reintentar' }).click();
  await expect(page.getByRole('button', { name: 'Empezar trivia' })).toBeVisible();
});

test('a 390 px no desborda, ni en el menú ni jugando', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 800 });
  await page.goto('desafio/');
  await expect(page.getByRole('button', { name: 'Empezar trivia' })).toBeVisible();
  await sinDesborde(page);
  await page.getByRole('button', { name: 'Empezar trivia' }).click();
  await page.getByRole('radio').first().check();
  await page.getByRole('button', { name: 'Responder' }).click();
  await expect(page.locator('.resultado')).toBeVisible();
  await sinDesborde(page);
});

test('sin red, el desafío y la trivia de un tema abren', async ({ page, context }) => {
  await page.goto('');
  await page.evaluate(async () => { await navigator.serviceWorker.ready; });
  await page.reload();
  await expect.poll(() => page.evaluate(() => !!navigator.serviceWorker.controller), { timeout: 15_000 }).toBe(true);
  await context.setOffline(true);
  await page.goto('desafio/');
  await expect(page.getByRole('button', { name: 'Jugar el de hoy' })).toBeVisible();
  await page.goto('desafio/?tema=ejemplo/media-y-mediana');
  await expect(page.getByText('Solo del tema')).toBeVisible();
});

test('desafío: al volver a la pestaña después de medianoche se ofrece el de hoy', async ({ page }) => {
  await page.clock.setFixedTime(new Date('2026-03-10T23:50:00-03:00'));
  await page.goto('desafio/');
  await page.getByRole('button', { name: 'Jugar el de hoy' }).press('Enter');
  for (let i = 0; i < 5; i++) await responderConTeclado(page);
  await page.getByRole('button', { name: 'Volver' }).click();
  await expect(page.getByTestId('desafio-hecho')).toBeVisible();
  await page.clock.setFixedTime(new Date('2026-03-11T08:00:00-03:00'));
  await page.evaluate(() => document.dispatchEvent(new Event('visibilitychange')));
  await expect(page.getByRole('button', { name: 'Jugar el de hoy' })).toBeVisible({ timeout: 5000 });
});
