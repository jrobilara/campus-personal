// Actualizar de v1 a v2 no pierde nada (PROGRESO-V2 §7), y lo que v2 tiene que resolver sin red.
import { expect, test, type Page } from '@playwright/test';
import { resolve } from 'node:path';
import { readFileSync } from 'node:fs';
import { DIA_FIJO, numerosDelPanel } from './util';

const ARCHIVO = resolve(import.meta.dirname, '../tests/fixtures/progreso-v1.json');
const V1 = JSON.parse(readFileSync(ARCHIVO, 'utf8')) as Record<string, unknown>;

const leer = (page: Page, clave: string) =>
  page.evaluate((k) => new Promise<unknown>((ok, mal) => {
    const abrir = indexedDB.open('keyval-store');
    abrir.onupgradeneeded = () => abrir.result.createObjectStore('keyval');
    abrir.onerror = () => mal(abrir.error);
    abrir.onsuccess = () => {
      const r = abrir.result.transaction('keyval').objectStore('keyval').get(k);
      r.onsuccess = () => ok(r.result);
      r.onerror = () => mal(r.error);
    };
  }), clave);
const sembrar = (page: Page, clave: string, valor: unknown) =>
  page.evaluate(([k, v]) => new Promise<void>((ok, mal) => {
    const abrir = indexedDB.open('keyval-store');
    abrir.onupgradeneeded = () => abrir.result.createObjectStore('keyval');
    abrir.onerror = () => mal(abrir.error);
    abrir.onsuccess = () => {
      const t = abrir.result.transaction('keyval', 'readwrite');
      t.objectStore('keyval').put(v, k as string);
      t.oncomplete = () => ok();
      t.onerror = () => mal(t.error);
    };
  }), [clave, valor] as const);

test('el progreso v1 guardado se ve igual, se conserva al escribir y v1 queda intacto', async ({ page, browser }, info) => {
  await page.clock.setFixedTime(DIA_FIJO);
  await page.goto('ajustes/');
  await sembrar(page, 'campus:progreso', V1);
  const antes = await numerosDelPanel(page);
  expect(Number(antes.dominios['analisis-datos']!.replace(/\D/g, ''))).toBeGreaterThan(0);
  expect(antes.dias30).toBe('4');
  expect(await leer(page, 'campus:progreso-v2')).toBeUndefined(); // leer no escribe

  // primera escritura en v2
  await page.goto('repaso/');
  await page.getByRole('button', { name: /Mostrar respuesta/ }).click();
  await page.locator('[data-nota="3"]').click();
  await expect.poll(async () => !!(await leer(page, 'campus:progreso-v2'))).toBe(true);
  const v2 = (await leer(page, 'campus:progreso-v2')) as { version: number; revlog: unknown[]; ejercicios: unknown };
  expect(v2.version).toBe(2);
  expect(v2.revlog).toHaveLength((V1.revlog as unknown[]).length + 1);
  expect(v2.ejercicios).toEqual(V1.ejercicios);
  expect(await leer(page, 'campus:progreso')).toEqual(V1);

  // importar el mismo archivo en un perfil limpio da los mismos números
  const ctx = await browser.newContext({ baseURL: info.project.use.baseURL, locale: 'es-AR', timezoneId: 'America/Argentina/Buenos_Aires' });
  const limpio = await ctx.newPage();
  await limpio.clock.setFixedTime(DIA_FIJO);
  await limpio.goto('ajustes/');
  await limpio.getByTestId('archivo-importar').setInputFiles(ARCHIVO);
  await limpio.getByRole('button', { name: 'Reemplazar mi progreso' }).click();
  await expect(limpio.getByTestId('mensaje-ajustes')).toContainText('importé el progreso');
  expect(await numerosDelPanel(limpio)).toEqual(antes);
  await ctx.close();
});

test('con un progreso de una versión futura no se escribe y se avisa', async ({ page }) => {
  const futuro = { app: 'campus-personal', version: 3 };
  await page.goto('ajustes/');
  await sembrar(page, 'campus:progreso-v2', futuro);
  await page.reload();
  await expect(page.getByText('Tu progreso es de una versión más nueva de la app').first()).toBeVisible();
  await page.goto('repaso/');
  await page.getByRole('button', { name: /Mostrar respuesta/ }).click();
  await page.locator('[data-nota="3"]').click();
  await expect(page.getByRole('alert').filter({ hasText: 'No pude guardar' })).toBeVisible();
  expect(await leer(page, 'campus:progreso-v2')).toEqual(futuro);
});

test('sin red, el repaso filtrado por tema abre igual', async ({ page, context }) => {
  await page.goto('');
  await page.evaluate(async () => { await navigator.serviceWorker.ready; });
  await page.reload();
  await expect.poll(() => page.evaluate(() => !!navigator.serviceWorker.controller), { timeout: 15_000 }).toBe(true);
  await context.setOffline(true);
  await page.goto('repaso/?tema=analisis-datos/limpieza-y-eda');
  await expect(page.getByTestId('tarjeta-repaso')).toBeVisible();
  await expect(page.locator('.tarjeta-frente')).not.toBeEmpty();
});

for (const letra of ['d', 'e', 'f']) {
  test(`los simuladores del paquete ${letra.toUpperCase()} cargan sin errores de consola`, async ({ page }) => {
    const errores: string[] = [];
    page.on('console', (m) => { if (m.type() === 'error') errores.push(m.text()); });
    page.on('pageerror', (e) => errores.push(String(e)));
    await page.goto(`ejemplo/simuladores-${letra}/`);
    const sims = page.locator('figure[data-simulador]');
    await expect(sims.first()).toBeVisible();
    for (let i = 0; i < (await sims.count()); i++) await sims.nth(i).scrollIntoViewIfNeeded();
    await expect(page.locator('astro-island[ssr]')).toHaveCount(0);
    expect(errores).toEqual([]);
  });
}
