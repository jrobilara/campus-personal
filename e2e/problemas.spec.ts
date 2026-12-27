// Problemas reales (CONTRATO-V3 §4): lista, ideas, pistas de a una, pausa, salidas tapadas y sin red.
// El único seguro en la corrida e2e es el de ejemplo (CAMPUS_INCLUIR_EJEMPLO=1), que no entra al buscador.
import { expect, test, type Locator, type Page } from '@playwright/test';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { parse } from 'yaml';
import { areasVisibles } from './util';
import { hidratada } from './hidratada';

const CARPETA = resolve(import.meta.dirname, '../src/content/problemas');
const publicado = (existsSync(CARPETA) ? readdirSync(CARPETA) : [])
  .map((f) => ({ id: f.replace(/\.yaml$/, ''), ...(parse(readFileSync(resolve(CARPETA, f), 'utf8')) as { titulo: string; area: string; ejemplo?: boolean; salidas: { detalle: string }[] }) }))
  .find((p) => !p.ejemplo && areasVisibles().has(p.area));

const RUTA = 'problemas/ejemplo-heladera-sin-luz/';
const SALIDA = 'Guardar frío antes y no abrir';
const desborde = () => document.documentElement.scrollWidth - document.documentElement.clientWidth;
const salidas = (page: Page) => page.locator('.prob-salidas');
const boton = (page: Page, name: string | RegExp) => page.locator('.prob-trabajo').getByRole('button', { name });

async function abrir(page: Page) {
  await page.goto(RUTA);
  await hidratada(page.locator('main'));
  await expect(page.getByLabel('Una idea')).toBeEnabled();
}
/** Llega con Tab, como quien no usa mouse. */
async function tabHasta(page: Page, destino: Locator) {
  for (let i = 0; i < 80; i++) {
    if (await destino.evaluate((e) => e === document.activeElement).catch(() => false)) return;
    await page.keyboard.press('Tab');
  }
  await expect(destino).toBeFocused();
}
async function anotar(page: Page, texto: string) {
  await page.getByLabel('Una idea').fill(texto);
  await boton(page, 'Anotar idea').click();
  await expect(page.getByTestId('ideas')).toContainText(texto);
}

test('recorrido completo solo con teclado: idea, pistas de a una, salidas, marcar y resolver', async ({ page }) => {
  await page.goto('problemas/');
  await hidratada(page.locator('main'));
  const tarjeta = page.locator('[data-problema="ejemplo-heladera-sin-luz"]');
  await expect(tarjeta).toContainText('15 minutos');
  await expect(tarjeta.getByTestId('estado')).toHaveText('Sin empezar');
  await tabHasta(page, tarjeta.getByRole('link'));
  await page.keyboard.press('Enter');
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Se corta la luz');
  await hidratada(page.locator('main'));
  await expect(page.getByLabel('Una idea')).toBeEnabled();

  // antes de la primera idea: nada de pistas ni salidas, ni para la vista ni para el lector
  await expect(boton(page, 'Ver una pista')).toBeDisabled();
  await expect(boton(page, 'Ver salidas')).toBeDisabled();
  await expect(salidas(page)).toBeHidden();
  await expect(page.getByRole('heading', { name: new RegExp(SALIDA) })).toHaveCount(0);
  await expect(page.getByText('El frío se puede guardar')).toHaveCount(0);
  expect(await page.locator('main').ariaSnapshot()).not.toContain(SALIDA);

  // una idea en blanco no cuenta
  await tabHasta(page, page.getByLabel('Una idea'));
  await page.keyboard.type('   ');
  await tabHasta(page, boton(page, 'Anotar idea'));
  await page.keyboard.press('Enter');
  await expect(page.getByText('Escribí algo antes de anotarlo.')).toBeVisible();
  await expect(page.getByLabel('Una idea')).toBeFocused();
  await expect(boton(page, 'Ver una pista')).toBeDisabled();

  // lo escrito se muestra como texto, no como HTML
  await page.keyboard.press('Control+a');
  await page.keyboard.type('<img src=x onerror=alert(1)> y botellas con hielo');
  await tabHasta(page, boton(page, 'Anotar idea'));
  await page.keyboard.press('Enter');
  await expect(page.getByTestId('ideas').locator('li')).toHaveText('<img src=x onerror=alert(1)> y botellas con hielo');
  await expect(page.getByTestId('ideas').locator('img')).toHaveCount(0);
  await expect(page.getByLabel('Una idea')).toHaveValue('');

  await tabHasta(page, boton(page, 'Ver una pista'));
  await page.keyboard.press('Enter');
  const pistas = page.getByTestId('pistas').locator('li');
  await expect(pistas).toHaveCount(1);
  await expect(pistas.first()).toBeFocused();
  await expect(page.getByTestId('anuncio')).toHaveText('Pista 1 de 3.');
  for (const n of [2, 3]) {
    await tabHasta(page, boton(page, 'Ver una pista'));
    await page.keyboard.press('Enter');
    await expect(pistas).toHaveCount(n);
    await expect(pistas.nth(n - 1)).toBeFocused();
  }
  await expect(boton(page, 'No hay más pistas')).toHaveAttribute('aria-disabled', 'true');

  await tabHasta(page, boton(page, 'Ver salidas'));
  await page.keyboard.press('Enter');
  const titulo = page.getByRole('heading', { name: 'Tres salidas distintas' });
  await expect(titulo).toBeFocused();
  await expect(page.getByTestId('anuncio')).toHaveText('Se abrieron las salidas.');
  await expect(page.getByRole('heading', { name: new RegExp(SALIDA) })).toBeVisible();
  await expect(salidas(page)).toContainText('La idea de fondo:');
  await expect(salidas(page)).toContainText('Otro problema que se resuelve igual (servidores)');

  const mia = salidas(page).getByRole('checkbox', { name: /botellas con hielo/ });
  await tabHasta(page, mia);
  await page.keyboard.press('Space');
  await expect(mia).toBeChecked();
  await expect(salidas(page)).toContainText('1 de tus ideas no estaba.');
  await tabHasta(page, boton(page, 'Marcar como resuelto'));
  await page.keyboard.press('Enter');
  await expect(boton(page, '✓ Resuelto')).toBeFocused();
  await expect(boton(page, 'Dejarlo para después')).toHaveCount(0);

  await page.reload();
  await expect(salidas(page).getByRole('checkbox', { name: /botellas con hielo/ })).toBeChecked();
  await expect(boton(page, '✓ Resuelto')).toBeVisible();
  await page.goto('problemas/');
  await expect(tarjeta.getByTestId('estado')).toHaveText('Resuelto');
});

test('dejar en pausa, recargar y volver: siguen las ideas y las pistas pedidas; los filtros solo esconden', async ({ page }) => {
  await abrir(page);
  await anotar(page, 'llevar la comida a otra casa');
  await boton(page, 'Ver una pista').click();
  await expect(page.getByTestId('pistas').locator('li')).toHaveCount(1);
  await boton(page, 'Dejarlo para después').click();
  await expect(page.getByText('Queda en pausa, con tus ideas.')).toBeVisible();
  await expect(page.locator('.prob-trabajo')).toContainText('No es garantía.');

  await page.goto('problemas/');
  const tarjeta = page.locator('[data-problema="ejemplo-heladera-sin-luz"]');
  await expect(tarjeta.getByTestId('estado')).toHaveText('En pausa');
  await hidratada(page.locator('main'));
  const estado = page.getByLabel('Estado');
  await estado.selectOption('resuelto');
  await expect(tarjeta).toBeHidden();
  await expect(page.getByText('No hay problemas con esos filtros.')).toBeVisible();
  await page.getByRole('button', { name: 'Sacar los filtros' }).click();
  await estado.selectOption('pausa');
  await page.getByLabel('Área').selectOption('energia');
  await expect(tarjeta).toBeVisible();

  await tarjeta.getByRole('link').click();
  await expect(page.getByTestId('ideas')).toContainText('llevar la comida a otra casa');
  await expect(page.getByTestId('pistas').locator('li')).toHaveCount(1);
  await expect(page.getByText('Queda en pausa, con tus ideas.')).toBeVisible();
  await expect(salidas(page)).toBeHidden();
});

test('si guardar falla, lo dice y no borra lo escrito', async ({ page }) => {
  await page.addInitScript(() => {
    const put = IDBObjectStore.prototype.put;
    IDBObjectStore.prototype.put = function (...a) {
      if ((window as unknown as { fallar?: boolean }).fallar) throw new DOMException('lleno', 'QuotaExceededError');
      return put.apply(this, a);
    };
  });
  await abrir(page);
  await anotar(page, 'primera');
  await page.evaluate(() => { (window as unknown as { fallar: boolean }).fallar = true; });
  await page.getByLabel('Una idea').fill('segunda, que no tiene que perderse');
  await boton(page, 'Anotar idea').click();
  await expect(page.getByRole('alert').filter({ hasText: 'No pude guardar' })).toBeVisible();
  await expect(page.getByLabel('Una idea')).toHaveValue('segunda, que no tiene que perderse');
  await expect(page.getByTestId('ideas').locator('li')).toHaveCount(1);
  await boton(page, 'Dejarlo para después').click();
  await expect(page.getByRole('alert').filter({ hasText: 'No pude guardar en el navegador la pausa' })).toBeVisible();
  await expect(page.getByText('Queda en pausa, con tus ideas.')).toHaveCount(0);
});

test('sin JavaScript: las salidas vienen cerradas y se abren con <details>', async ({ browser, baseURL }) => {
  const contexto = await browser.newContext({ javaScriptEnabled: false, baseURL: baseURL! });
  const page = await contexto.newPage();
  await page.goto(RUTA);
  const titulo = page.getByRole('heading', { name: new RegExp(SALIDA) });
  await expect(titulo).toBeHidden();
  await expect(page.getByLabel('Una idea')).toBeHidden();
  await page.getByText('Pista 1', { exact: true }).click();
  await expect(page.getByText('¿Qué podés hacer hoy')).toBeVisible();
  await salidas(page).locator('summary').click();
  await expect(titulo).toBeVisible();
  await page.goto('problemas/');
  await expect(page.locator('[data-problema="ejemplo-heladera-sin-luz"]')).toBeVisible();
  await contexto.close();
});

test('las pistas y las salidas quedan fuera del índice del buscador', async ({ page }) => {
  const html = await (await page.request.get(RUTA)).text();
  expect(html).toMatch(/<div class="prob-trabajo" data-pagefind-ignore="all">/);
  expect(html.indexOf('prob-trabajo')).toBeLessThan(html.indexOf(SALIDA));
});

test('el buscador encuentra un problema publicado y no sus salidas', async ({ page }) => {
  test.skip(!publicado, 'todavía no hay problemas publicados');
  await page.goto('buscar/');
  const enlace = page.locator(`[data-testid=resultados] a[href$="problemas/${publicado!.id}/"]`);
  await page.getByRole('searchbox').fill(publicado!.titulo);
  await expect(enlace).toBeVisible();
  await page.getByRole('searchbox').fill(publicado!.salidas[0]!.detalle);
  await page.waitForTimeout(700);
  await expect(enlace).toHaveCount(0);
});

for (const ancho of [320, 390]) {
  test(`a ${ancho} px no desborda, con todo abierto y con texto largo`, async ({ page }) => {
    await page.setViewportSize({ width: ancho, height: 800 });
    await abrir(page);
    await anotar(page, 'a'.repeat(300));
    await boton(page, 'Ver una pista').click();
    await boton(page, 'Ver salidas').click();
    await expect(salidas(page)).toBeVisible();
    expect(await page.evaluate(desborde)).toBeLessThanOrEqual(0);
    const chicos = await page.locator('.prob-trabajo button, .prob-mias label').evaluateAll((es) => es.filter((e) => e.getBoundingClientRect().height < 44).length);
    expect(chicos).toBe(0);
    await page.goto('problemas/');
    expect(await page.evaluate(desborde)).toBeLessThanOrEqual(0);
  });
}

test('el menú, la portada y la página del tema llevan a los problemas', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 800 });
  await page.goto('');
  await expect(page.locator('main a.entrada[href$="/problemas/"]')).toBeVisible();
  const nav = page.getByRole('navigation', { name: 'Principal' });
  await nav.getByRole('button', { name: 'Más' }).click();
  await nav.getByRole('link', { name: 'Problemas' }).click();
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Problemas reales');
  await page.goto('energia/almacenamiento-de-energia/');
  await expect(page.getByRole('heading', { name: 'Problemas que lo usan' })).toBeVisible();
  await page.locator('#practica').getByRole('link', { name: /Se corta la luz/ }).click();
  await expect(page).toHaveURL(new RegExp(`${RUTA}$`));
});

test('sin red: la lista y un problema abren y se puede anotar', async ({ page, context }) => {
  await page.goto('');
  await page.evaluate(async () => { await navigator.serviceWorker.ready; });
  await page.reload();
  await expect.poll(() => page.evaluate(() => !!navigator.serviceWorker.controller), { timeout: 15_000 }).toBe(true);
  await context.setOffline(true);
  await page.goto('problemas/');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Problemas reales');
  await abrir(page);
  await anotar(page, 'sin conexión también');
});
