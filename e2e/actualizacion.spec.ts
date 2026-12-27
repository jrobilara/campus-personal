// Una versión nueva del service worker no corta una ronda empezada: la página se recarga recién al salir de ella.
import { expect, test as base, type Page } from '@playwright/test';
import { createReadStream, existsSync, readFileSync, statSync } from 'node:fs';
import { createServer } from 'node:http';
import { extname, join, resolve } from 'node:path';

const DIST = resolve(import.meta.dirname, '../dist');
const TIPOS: Record<string, string> = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.wasm': 'application/wasm', '.svg': 'image/svg+xml' };

/** Sirve dist con un sw.js que se puede cambiar: cambiarle un byte es publicar una versión nueva. */
const test = base.extend<{ sitio: { url: string; publicar(): void } }>({
  sitio: async ({}, use) => {
    let version = 1;
    const servidor = createServer((pedido, respuesta) => {
      let ruta = join(DIST, decodeURIComponent(new URL(pedido.url!, 'http://x').pathname).replace('/campus-personal', ''));
      if (existsSync(ruta) && statSync(ruta).isDirectory()) ruta = join(ruta, 'index.html');
      if (!existsSync(ruta)) { respuesta.writeHead(404).end(); return; }
      respuesta.writeHead(200, { 'Content-Type': TIPOS[extname(ruta)] ?? 'application/octet-stream', 'Cache-Control': 'no-cache' });
      if (ruta === join(DIST, 'sw.js')) respuesta.end(`${readFileSync(ruta, 'utf8')}\n// version ${version}`);
      else createReadStream(ruta).pipe(respuesta);
    });
    await new Promise<void>((ok) => servidor.listen(0, '127.0.0.1', ok));
    const { port } = servidor.address() as { port: number };
    await use({ url: `http://localhost:${port}/campus-personal/`, publicar: () => { version++; } });
    servidor.closeAllConnections();
    servidor.close();
  },
});

async function instalar(page: Page, url: string) {
  await page.goto(url);
  await page.evaluate(async () => { await navigator.serviceWorker.ready; });
  await page.reload();
  await expect.poll(() => page.evaluate(() => !!navigator.serviceWorker.controller), { timeout: 30_000 }).toBe(true);
}
/** Publica, hace que el navegador la busque y espera a que la versión nueva tome la página. */
async function actualizar(page: Page, publicar: () => void) {
  await page.evaluate(() => {
    (window as unknown as { marca: boolean }).marca = true;
    navigator.serviceWorker.addEventListener('controllerchange', () => sessionStorage.setItem('cambio', '1'));
  });
  publicar();
  await page.evaluate(async () => { await (await navigator.serviceWorker.ready).update(); });
  await expect.poll(() => page.evaluate(() => sessionStorage.getItem('cambio')).catch(() => null), { timeout: 30_000 }).toBe('1');
  await page.waitForTimeout(1500); // margen para la recarga, que sale del evento "activated"
}
const sigueLaMisma = (page: Page) => page.evaluate(() => !!(window as unknown as { marca?: boolean }).marca).catch(() => false);

test('sin ronda empezada, la versión nueva recarga la página sola', async ({ page, sitio }) => {
  await instalar(page, sitio.url);
  await actualizar(page, sitio.publicar);
  await expect.poll(() => sigueLaMisma(page)).toBe(false);
});

test('con una trivia empezada espera: recarga recién al volver al menú', async ({ page, sitio }) => {
  await instalar(page, sitio.url);
  await page.goto(`${sitio.url}desafio/`);
  await page.getByRole('button', { name: 'Empezar trivia' }).click();
  await expect(page.getByTestId('ronda')).toBeVisible();
  await actualizar(page, sitio.publicar);
  expect(await sigueLaMisma(page)).toBe(true);
  await expect(page.getByTestId('ronda')).toBeVisible();
  await page.getByRole('button', { name: 'Salir' }).click();
  await expect.poll(() => sigueLaMisma(page)).toBe(false);
});

test('con el repaso empezado no se recarga; la página siguiente ya es la versión nueva', async ({ page, sitio }) => {
  await instalar(page, sitio.url);
  await page.goto(`${sitio.url}repaso/`);
  await page.getByRole('button', { name: /Mostrar respuesta/ }).click();
  await actualizar(page, sitio.publicar);
  expect(await sigueLaMisma(page)).toBe(true);
  await expect(page.getByTestId('dorso')).toBeVisible();
  await page.locator('[data-nota="3"]').click();
  // calificar no suelta el repaso: la tarjeta siguiente sigue en la misma página
  await expect(page.getByRole('button', { name: /Mostrar respuesta/ })).toBeVisible();
  await page.waitForTimeout(1000);
  expect(await sigueLaMisma(page)).toBe(true);
  await page.locator('.nav a', { hasText: 'Inicio' }).click();
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Acordate');
});

test('con una idea a medio escribir en un problema no se recarga hasta que se anota', async ({ page, sitio }) => {
  await instalar(page, sitio.url);
  await page.goto(`${sitio.url}problemas/heladera-sin-luz/`);
  await expect(page.getByLabel('Una idea', { exact: true })).toBeEnabled();
  await page.getByLabel('Una idea', { exact: true }).fill('todavía la estoy pensando');
  await actualizar(page, sitio.publicar);
  expect(await sigueLaMisma(page)).toBe(true);
  await expect(page.getByLabel('Una idea', { exact: true })).toHaveValue('todavía la estoy pensando');
  await page.getByRole('button', { name: 'Anotar idea' }).click();
  await expect.poll(() => sigueLaMisma(page)).toBe(false);
  await expect(page.getByTestId('ideas')).toContainText('todavía la estoy pensando');
});
