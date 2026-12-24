// Proyectos: lista con filtros, ficha, pasos que se guardan, enlaces desde el tema y sin red.
// En la corrida e2e el único proyecto seguro es el de ejemplo (CAMPUS_INCLUIR_EJEMPLO=1).
import { expect, test } from '@playwright/test';
import { readdirSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { parse } from 'yaml';
import { areasVisibles, hidratado } from './util';

const CARPETA = resolve(import.meta.dirname, '../src/content/proyectos');
/** Un proyecto real y visible (el de ejemplo no entra al índice). Hasta que se publique el primero, no hay qué buscar. */
const publicado = readdirSync(CARPETA)
  .map((f) => ({ id: f.replace(/\.yaml$/, ''), ...(parse(readFileSync(resolve(CARPETA, f), 'utf8')) as { titulo: string; area: string; ejemplo?: boolean }) }))
  .find((p) => !p.ejemplo && areasVisibles().has(p.area));

const EJEMPLO = 'proyectos/ejemplo-medir-latencia/';
const desborde = () => document.documentElement.scrollWidth - document.documentElement.clientWidth;

test('la lista muestra magnitud, horas, costo y dificultad, y se llega a la ficha', async ({ page }) => {
  await page.goto('proyectos/');
  const tarjeta = page.locator('[data-proyecto="ejemplo-medir-latencia"]');
  await expect(tarjeta).toContainText('Chico');
  await expect(tarjeta).toContainText('2 a 4 horas');
  await expect(tarjeta).toContainText('Sin costo');
  await expect(tarjeta).toContainText('Básico');
  await tarjeta.getByRole('link', { name: /Medir la latencia/ }).click();
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Medir la latencia');
});

test('los filtros esconden tarjetas y con cero resultados dicen qué sacar', async ({ page }) => {
  await page.goto('proyectos/?area=analisis-datos');
  const filtros = page.getByRole('form', { name: 'Filtrar proyectos' });
  await hidratado(filtros);
  await expect(filtros.getByLabel('Área')).toHaveValue('analisis-datos');
  await expect(page.locator('[data-proyecto="ejemplo-medir-latencia"]')).toBeVisible();
  // los valores que ningún proyecto tiene no se ofrecen
  for (const nombre of ['Área', 'Tamaño', 'Dificultad', 'Tipo']) await expect(filtros.getByLabel(nombre).locator('option').first()).toHaveText('Todos');
  await filtros.getByLabel('Tamaño').selectOption('chico');
  await expect(page.getByTestId('cuantos')).toHaveText(/[1-9]\d* proyectos?/);
});

test('sin JavaScript se ven todos los proyectos y no hay filtros que no andan', async ({ browser, baseURL }) => {
  const contexto = await browser.newContext({ javaScriptEnabled: false, baseURL: baseURL! });
  const page = await contexto.newPage();
  await page.goto('proyectos/');
  await expect(page.locator('[data-proyecto="ejemplo-medir-latencia"]')).toBeVisible();
  await expect(page.getByRole('form', { name: 'Filtrar proyectos' })).toBeHidden();
  await contexto.close();
});

test('la ficha pone la seguridad antes de los materiales y lista temas y materias', async ({ page }) => {
  await page.goto(EJEMPLO);
  await expect(page.getByTestId('ficha')).toContainText('diciembre de 2026');
  const antes = await page.evaluate(() => !!(document.getElementById('seguridad')!.compareDocumentPosition(document.getElementById('materiales')!) & Node.DOCUMENT_POSITION_FOLLOWING));
  expect(antes).toBe(true);
  await expect(page.locator('#temas a[href$="/ejemplo/"]')).toBeVisible();
  await expect(page.locator('#temas a[href*="materias/#m-3651"]')).toBeVisible();
});

test('a 375 px: marcar un paso con el teclado, recargar y que siga marcado', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 800 });
  await page.goto(EJEMPLO);
  const casilla = page.getByRole('checkbox', { name: /Juntá 200 mediciones/ });
  await expect(casilla).toBeEnabled();
  await expect(page.getByTestId('avance-pasos')).toHaveText('0 de 4 pasos');
  await casilla.focus();
  await page.keyboard.press('Space');
  await expect(casilla).toBeChecked();
  await expect(page.getByTestId('avance-pasos')).toHaveText('1 de 4 pasos');
  await page.reload();
  await expect(casilla).toBeChecked();
  await expect(page.getByTestId('avance-pasos')).toHaveText('1 de 4 pasos');
  expect(await page.evaluate(desborde)).toBeLessThanOrEqual(0);
  await page.goto('proyectos/');
  expect(await page.evaluate(desborde)).toBeLessThanOrEqual(0);
});

test('la página del tema enlaza a su trivia y a sus proyectos', async ({ page }) => {
  await page.goto('ejemplo/');
  await expect(page.getByRole('link', { name: 'Jugá la trivia de este tema (6)' })).toHaveAttribute('href', /desafio\/\?tema=ejemplo\/media-y-mediana$/);
  await page.locator('#practica').getByRole('link', { name: /Medir la latencia/ }).click();
  await expect(page).toHaveURL(new RegExp(`${EJEMPLO}$`));
});

test('sin red: la lista y un proyecto abren', async ({ page, context }) => {
  await page.goto('');
  await page.evaluate(async () => { await navigator.serviceWorker.ready; });
  await page.reload();
  await expect.poll(() => page.evaluate(() => !!navigator.serviceWorker.controller), { timeout: 15_000 }).toBe(true);
  await context.setOffline(true);
  await page.goto('proyectos/?area=analisis-datos');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Proyectos');
  await page.goto(EJEMPLO);
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Medir la latencia');
  await expect(page.getByTestId('avance-pasos')).toHaveText('0 de 4 pasos');
});

test('el buscador encuentra un proyecto y lo filtra', async ({ page }) => {
  test.skip(!publicado, 'todavía no hay proyectos publicados');
  await page.goto('buscar/');
  await page.getByRole('searchbox').fill(publicado!.titulo);
  await page.getByLabel('Filtrar por temas o proyectos').selectOption('Proyectos');
  await expect(page.locator(`[data-testid=resultados] a[href$="proyectos/${publicado!.id}/"]`)).toBeVisible();
});
