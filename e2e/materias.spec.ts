// /materias/: el plan por carrera, año y cuatrimestre, con y sin temas.
import { expect, test } from '@playwright/test';

test('una materia con temas los enlaza; una sin temas dice por qué', async ({ page }) => {
  await page.goto('materias/');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Materias');
  const conTemas = page.locator('#m-3651');
  await expect(conTemas).toContainText('Probabilidad y Estadística');
  const enlace = conTemas.locator('.materia-temas a').first();
  await expect(enlace).toHaveAttribute('href', /^\/campus-personal\//);
  await expect(page.locator('#m-901')).toContainText('idioma');
  await expect(page.locator('#m-3623')).toContainText(/Programa sin verificar|Falta leer su programa/);
  await expect(page.locator('#lic-gestion-tecnologia')).toContainText('Solo por nombre: la universidad no publica sus contenidos.');
  await expect(page.locator('#ing-electronica')).toContainText(/Solo por nombre/);
  await expect(page.locator('#m-3628 a[href="#m-3622"]')).toBeVisible(); // correlativa
  const destino = (await enlace.getAttribute('href'))!;
  expect((await page.request.get(destino)).status()).toBe(200);
});

test('a 375 px no desborda y no entra al buscador', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 800 });
  await page.goto('materias/');
  expect(await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)).toBeLessThanOrEqual(0);
  await expect(page.locator('[data-pagefind-body]')).toHaveCount(0);
});
