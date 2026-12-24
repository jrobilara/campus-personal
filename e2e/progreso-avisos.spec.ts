// Progreso dañado o ilegible: se avisa y no se exporta un vacío como si fuera real.
import { expect, test, type Page } from '@playwright/test';

const sembrar = (page: Page, valor: unknown) =>
  page.evaluate((v) => new Promise<void>((ok, mal) => {
    const abrir = indexedDB.open('keyval-store');
    abrir.onupgradeneeded = () => abrir.result.createObjectStore('keyval');
    abrir.onerror = () => mal(abrir.error);
    abrir.onsuccess = () => {
      const t = abrir.result.transaction('keyval', 'readwrite');
      t.objectStore('keyval').put(v, 'campus:progreso-v2');
      t.oncomplete = () => ok();
      t.onerror = () => mal(t.error);
    };
  }), valor);

test('con el progreso dañado, Repaso avisa y el aviso de Ajustes sigue después de calificar', async ({ page }) => {
  await page.goto('ajustes/');
  await sembrar(page, { app: 'campus-personal', version: 2, tarjetas: 'roto' });
  await page.goto('repaso/');
  await expect(page.getByTestId('progreso-danado')).toContainText('está dañado');
  await page.getByRole('button', { name: /Mostrar respuesta/ }).click();
  await page.locator('[data-nota="3"]').click();
  await expect(page.getByTestId('repaso-restantes')).toBeVisible();
  await page.goto('ajustes/');
  await expect(page.getByTestId('progreso-danado')).toBeVisible();
});

test('si IndexedDB no se deja leer, se avisa y no se descarga un archivo vacío', async ({ page }) => {
  await page.addInitScript(() => { indexedDB.open = () => { throw new Error('bloqueado'); }; });
  await page.goto('ajustes/');
  await expect(page.getByTestId('progreso-ilegible')).toBeVisible();
  let descargas = 0;
  page.on('download', () => { descargas++; });
  await page.getByRole('button', { name: 'Exportar progreso' }).click();
  await expect(page.getByTestId('mensaje-ajustes')).toContainText('No exporté nada');
  expect(descargas).toBe(0);
  await page.goto('repaso/');
  await expect(page.getByTestId('progreso-ilegible')).toBeVisible();
});
