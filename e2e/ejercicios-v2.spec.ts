// Ordenar y emparejar (CONTRATO-V2 §2.1): con teclado y a 390 px. Usan el tema de ejemplo.
import { expect, test, type Page } from '@playwright/test';
import { hidratado } from './util';

test.use({ viewport: { width: 390, height: 800 } });

const sinDesborde = async (page: Page) => {
  const { sw, cw } = await page.evaluate(() => ({ sw: document.documentElement.scrollWidth, cw: document.documentElement.clientWidth }));
  expect(sw).toBeLessThanOrEqual(cw);
};
const CORRECTO = ['Ordenar los datos de menor a mayor.', 'Contar cuántos datos hay.', 'Ubicar los dos valores centrales.', 'Promediar esos dos valores.'];

test('ordenar pasos con el teclado: el foco sigue al paso y se anuncia el lugar', async ({ page }) => {
  await page.goto('ejemplo/');
  const ej = page.locator('.ejercicio[data-tipo=ordenar]');
  await hidratado(ej);
  const filas = ej.locator('.orden li');
  await expect(filas).toHaveCount(4);
  const vistos = async () => (await ej.locator('.orden-texto').allInnerTexts()).map((t) => t.trim());
  expect(await vistos()).not.toEqual(CORRECTO);

  // ordenar por selección, subiendo cada paso hasta su lugar, solo con Enter
  for (const [destino, paso] of CORRECTO.entries()) {
    let desde = (await vistos()).indexOf(paso);
    if (desde === destino) continue;
    await ej.getByRole('button', { name: `Subir: ${paso}` }).focus();
    for (; desde > destino; desde--) {
      await page.keyboard.press('Enter');
      await expect(ej.getByRole('status').first()).toHaveText(`Quedó en el lugar ${desde} de 4`);
    }
    // el foco quedó en un botón del paso que se movió (en la punta, "Subir" se apaga y pasa a "Bajar")
    await expect(page.locator(':focus')).toHaveAttribute('aria-label', new RegExp(`: ${paso.replace('.', '\\.')}$`));
  }
  expect(await vistos()).toEqual(CORRECTO);
  await ej.getByRole('button', { name: 'Corregir' }).press('Enter');
  await expect(ej.getByTestId('resultado-ejercicio')).toHaveAttribute('data-ok', 'true');
  await expect(ej.getByTestId('resultado-ejercicio')).toBeFocused();
  await expect(ej.locator('.marca')).toHaveText(['Bien', 'Bien', 'Bien', 'Bien']);
  await expect(ej.getByTestId('intentos')).toHaveText('Intentos: 1 · Aciertos: 1');
  await sinDesborde(page);
});

test('ordenar sin mover nada corrige mal y dice dónde iba cada uno', async ({ page }) => {
  await page.goto('ejemplo/');
  const ej = page.locator('.ejercicio[data-tipo=ordenar]');
  await hidratado(ej);
  await ej.getByRole('button', { name: 'Corregir' }).click();
  await expect(ej.getByTestId('resultado-ejercicio')).toHaveAttribute('data-ok', 'false');
  await expect(ej.locator('.marca').filter({ hasText: /Iba en el lugar \d/ }).first()).toBeVisible();
  await sinDesborde(page);
});

test('emparejar: con uno vacío no corrige ni guarda y lleva el foco; completo, corrige', async ({ page }) => {
  await page.goto('ejemplo/');
  const ej = page.locator('.ejercicio[data-tipo=emparejar]');
  await hidratado(ej);
  const media = ej.getByLabel('Media', { exact: true });
  const mediana = ej.getByLabel('Mediana', { exact: true });
  const maximo = ej.getByLabel('Máximo', { exact: true });
  await media.selectOption('Reparte el total en partes iguales');
  await ej.getByRole('button', { name: 'Corregir' }).press('Enter');
  await expect(ej.getByRole('alert')).toContainText('Te falta elegir');
  await expect(mediana).toBeFocused();
  await expect(ej.getByTestId('resultado-ejercicio')).toHaveCount(0);
  await expect(ej.getByTestId('intentos')).toHaveText('Intentos: 0 · Aciertos: 0');

  await mediana.selectOption('Valor central de los datos ordenados');
  await maximo.selectOption('El peor caso observado');
  await ej.getByRole('button', { name: 'Corregir' }).press('Enter');
  await expect(ej.getByTestId('resultado-ejercicio')).toHaveAttribute('data-ok', 'true');
  await expect(ej.getByTestId('intentos')).toHaveText('Intentos: 1 · Aciertos: 1');
  await sinDesborde(page);
});
