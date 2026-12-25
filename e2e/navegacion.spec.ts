// Criterio 1 (parte visible) y estructura de las pantallas.
import { expect, test } from '@playwright/test';
import { areasDelContrato } from './util';

test('la portada lista las áreas de areas.yaml, en orden, con su descripción', async ({ page }) => {
  await page.goto('');
  await expect(page).toHaveTitle(/Campus personal/);
  const areas = areasDelContrato();
  expect(areas.length).toBeGreaterThanOrEqual(6); // las de v1 no se esconden nunca
  const titulos = await page.locator('.indice .area-fila h3').allInnerTexts();
  expect(titulos).toEqual(areas.map((a) => a.nombre));
  for (const a of areas) await expect(page.getByText(a.descripcion, { exact: true })).toBeVisible();
});

test('de la portada a un área y de ahí a un tema; las 5 secciones están en orden', async ({ page }) => {
  await page.goto('');
  await page.getByRole('link', { name: /Análisis de datos/ }).first().click();
  await expect(page).toHaveURL(/analisis-datos\/$/);
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Análisis de datos');
  await expect(page.getByRole('link', { name: 'Repasar esta área' })).toHaveAttribute('href', /repaso\/\?area=analisis-datos/);
  // con CAMPUS_INCLUIR_EJEMPLO=1 el ejemplo es un tema más de su área
  await page.getByRole('link', { name: /Media y mediana/ }).first().click();
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Media y mediana');
  const ids = await page.evaluate(() => {
    const orden = ['caso-real', 'intuicion', 'formal', 'practica', 'fuentes'];
    const els = orden.map((id) => document.getElementById(id));
    const ok = els.every(Boolean) && els.every((e, i) => i === 0 || !!(els[i - 1]!.compareDocumentPosition(e!) & Node.DOCUMENT_POSITION_FOLLOWING));
    return { ok, tags: els.map((e) => e?.tagName) };
  });
  expect(ids.ok, 'las secciones #caso-real, #intuicion, #formal, #practica y #fuentes existen y van en ese orden').toBe(true);
});

test('el tema de ejemplo no se indexa, la portada no lo enlaza y su práctica está completa', async ({ page }) => {
  await page.goto('ejemplo/');
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', 'noindex');
  await expect(page.locator('[data-pagefind-body]')).toHaveCount(0);
  await expect(page.locator('#practica .ficha')).toHaveCount(6);
  await expect(page.locator('#practica .ejercicio')).toHaveCount(5);
  await expect(page.locator('#practica [data-testid=caso-guardia]')).toHaveCount(1);
  await expect(page.locator('#practica .problema')).toHaveCount(2);
  await expect(page.locator('#fuentes .fuente')).toHaveCount(3);
  await page.goto('');
  await expect(page.locator('a[href$="/ejemplo/"]')).toHaveCount(0);
});

test('la navegación principal lleva a repaso, progreso, buscar y ajustes', async ({ page }) => {
  await page.goto('');
  const nav = page.getByRole('navigation', { name: 'Principal' });
  for (const [texto, ruta] of [['Repaso', 'repaso/'], ['Progreso', 'progreso/'], ['Buscar', 'buscar/'], ['Ajustes', 'ajustes/']] as const) {
    await nav.getByRole('link', { name: new RegExp(texto) }).click();
    await expect(page).toHaveURL(new RegExp(`${ruta}$`));
    await expect(nav.getByRole('link', { name: new RegExp(texto) })).toHaveAttribute('aria-current', 'page');
  }
});

test('una ruta que no existe muestra la página 404 en criollo con enlace al inicio', async ({ page }) => {
  const r = await page.goto('no-existe/');
  expect(r?.status()).toBe(404);
  await expect(page.getByRole('heading', { name: 'Esta página no existe' })).toBeVisible();
  await expect(page.getByRole('link', { name: 'Ir al inicio', exact: true })).toBeVisible();
});

const ocho = ['Inicio', 'Repaso', 'Desafío', 'Proyectos', 'Materias', 'Progreso', 'Buscar', 'Ajustes'];

for (const ancho of [1280, 900]) {
  test(`menú a ${ancho} px: los ocho enlaces en una línea, sin desbordar`, async ({ page }) => {
    await page.setViewportSize({ width: ancho, height: 800 });
    await page.goto('');
    const nav = page.getByRole('navigation', { name: 'Principal' });
    const altos = new Set<number>();
    for (const n of ocho) {
      const enlace = nav.getByRole('link', { name: new RegExp(`^${n}`) });
      await expect(enlace).toBeVisible();
      const caja = (await enlace.boundingBox())!;
      altos.add(Math.round(caja.y + caja.height / 2));
    }
    expect(altos.size).toBe(1);
    await expect(nav.getByRole('button', { name: 'Más' })).toBeHidden();
    expect(await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)).toBeLessThanOrEqual(0);
  });
}

test('menú a 375 px: "Más" abre el resto con teclado, Escape lo cierra y devuelve el foco', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 800 });
  await page.goto('');
  const nav = page.getByRole('navigation', { name: 'Principal' });
  const mas = nav.getByRole('button', { name: 'Más' });
  for (const n of ocho.slice(0, 4)) await expect(nav.getByRole('link', { name: new RegExp(`^${n}`) })).toBeVisible();
  await expect(nav.getByRole('link', { name: 'Ajustes' })).toBeHidden();
  await mas.focus();
  await page.keyboard.press('Enter');
  await expect(mas).toHaveAttribute('aria-expanded', 'true');
  await page.keyboard.press('Tab');
  await expect(nav.getByRole('link', { name: 'Materias' })).toBeFocused();
  for (const n of ocho.slice(4)) await expect(nav.getByRole('link', { name: n })).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(mas).toHaveAttribute('aria-expanded', 'false');
  await expect(mas).toBeFocused();
  await mas.click();
  await nav.getByRole('link', { name: 'Materias' }).click();
  await expect(page).toHaveURL(/materias\/$/);
});

test('la portada lleva al desafío, a proyectos y a materias', async ({ page }) => {
  await page.goto('');
  await expect(page.locator('main a.entrada[href$="/desafio/"]')).toBeVisible();
  await expect(page.locator('main a.entrada[href$="/proyectos/"]')).toBeVisible();
  await expect(page.locator('main a.entrada[href$="/materias/"]')).toBeVisible();
});

test('el menú lleva al desafío y lo marca como la página actual', async ({ page }) => {
  await page.goto('');
  const enlace = page.getByRole('navigation', { name: 'Principal' }).getByRole('link', { name: 'Desafío' });
  await enlace.click();
  await expect(page).toHaveURL(/desafio\/$/);
  await expect(enlace).toHaveAttribute('aria-current', 'page');
});

test('un tema previo de otra área se nombra con su título, en la lista del área y en el tema', async ({ page }) => {
  await page.goto('matematica-fisica/integrales-y-edo/');
  const titulo = await page.locator('h1').innerText();
  for (const ruta of ['senales-control/', 'senales-control/senales-y-sistemas/']) {
    await page.goto(ruta);
    await expect(page.locator('main a[href$="/matematica-fisica/integrales-y-edo/"]').first()).toHaveText(titulo);
  }
});
