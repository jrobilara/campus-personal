import { expect, test } from '@playwright/test';
import { readFileSync } from 'node:fs';

test('el tema se elige en Ajustes y se mantiene al recargar', async ({ page }) => {
  await page.emulateMedia({ colorScheme: 'light' });
  await page.goto('ajustes/');
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');
  await page.getByText('Oscuro', { exact: true }).click();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
  await page.reload();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
  await page.goto('');
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
  await page.goto('ajustes/');
  await page.getByText('Claro', { exact: true }).click();
  await page.reload();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');
});

test('"Del sistema" sigue prefers-color-scheme, también cuando cambia', async ({ page }) => {
  await page.emulateMedia({ colorScheme: 'dark' });
  await page.goto('');
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
  await page.emulateMedia({ colorScheme: 'light' });
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');
});

test('sin parpadeo: el tema ya está puesto antes de que cargue la hoja de estilos de la isla', async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem('campus:ajustes', JSON.stringify({ tema: 'oscuro', nuevasPorDia: 10 })));
  await page.goto('');
  expect(await page.evaluate(() => document.documentElement.getAttribute('data-theme'))).toBe('dark');
  const fondo = await page.evaluate(() => getComputedStyle(document.body).backgroundColor);
  expect(fondo).toBe('rgb(13, 20, 27)');
});

test('las tarjetas nuevas por día aceptan 0-50 y avisan si el valor no sirve', async ({ page }) => {
  await page.goto('ajustes/');
  const campo = page.getByRole('spinbutton');
  await campo.fill('99');
  await expect(page.getByRole('alert')).toContainText('de 0 a 50');
  await campo.fill('7');
  await expect(page.getByRole('alert')).toHaveCount(0);
  await page.reload();
  await expect(page.getByRole('spinbutton')).toHaveValue('7');
});

test.describe('limpiar huérfanos con una copia vieja de la app', () => {
  test.use({ serviceWorkers: 'block' }); // así page.route puede hacerse pasar por el catálogo viejo

  const tema = 'electronica/ohm-y-kirchhoff';
  const intento = { intentos: 1, aciertos: 1, ultimoResultado: 'acierto', ultimoEn: '2026-03-01T12:00:00.000Z' };
  const archivo = {
    name: 'progreso.json', mimeType: 'application/json',
    buffer: Buffer.from(JSON.stringify({
      app: 'campus-personal', version: 1, exportadoEn: null, fsrs: { libreria: 'ts-fsrs@6.0.0', modelo: 'FSRS-7' },
      tarjetas: {}, revlog: [], casos: {}, diasDeEstudio: {},
      ejercicios: { [`${tema}#e-de-otra-version`]: intento, 'soporte/tema-retirado#e-viejo': intento },
    })),
  };

  /** Deja importado el archivo en una página cuyo catálogo no conoce `tema`; el publicado sí lo trae. */
  async function preparar(page: import('@playwright/test').Page) {
    await page.route('**/catalogo.json', async (ruta) => {
      const cat = await (await ruta.fetch()).json();
      await ruta.fulfill({ json: { ...cat, temas: cat.temas.filter((t: { id: string }) => t.id !== tema) } });
    });
    await page.route('**/catalogo.json?*', async (ruta) => {
      const cat = await (await ruta.fetch()).json();
      // el publicado conoce el tema y el ejercicio que la copia vieja no tiene
      cat.temas.find((t: { id: string }) => t.id === tema).e.push('e-de-otra-version');
      await ruta.fulfill({ json: cat });
    });
    await page.goto('ajustes/');
    await page.getByTestId('archivo-importar').setInputFiles(archivo);
    await page.getByRole('button', { name: 'Reemplazar mi progreso' }).click();
    await expect(page.getByRole('button', { name: 'Limpiar elementos huérfanos' })).toBeVisible();
  }
  const guardados = async (page: import('@playwright/test').Page) => {
    const [descarga] = await Promise.all([page.waitForEvent('download'), page.getByRole('button', { name: 'Exportar progreso' }).click()]);
    return Object.keys(JSON.parse(readFileSync(await descarga.path(), 'utf8')).ejercicios).sort();
  };

  test('no borra lo que la app publicada conoce', async ({ page }) => {
    await preparar(page);
    await page.getByRole('button', { name: 'Limpiar elementos huérfanos' }).click();
    await page.getByRole('button', { name: 'Sí, borrarlos' }).click();
    await expect(page.getByTestId('mensaje-ajustes')).toContainText('Borré');
    expect(await guardados(page)).toEqual([`${tema}#e-de-otra-version`]);
  });

  test('sin poder consultar la app publicada no borra nada', async ({ page }) => {
    await preparar(page);
    await page.route('**/catalogo.json?*', (ruta) => ruta.abort());
    await page.getByRole('button', { name: 'Limpiar elementos huérfanos' }).click();
    await page.getByRole('button', { name: 'Sí, borrarlos' }).click();
    await expect(page.getByTestId('mensaje-ajustes')).toContainText('No borré nada');
    expect(await guardados(page)).toHaveLength(2);
  });
});
