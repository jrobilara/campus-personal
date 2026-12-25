// /materias/: el plan por carrera, año y cuatrimestre, con y sin temas.
import { expect, test } from '@playwright/test';
import { areasVisibles } from './util';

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

test('Electrónica: las 37 materias, sus temas y el rótulo; las correlativas de Informática en palabras', async ({ page }) => {
  await page.goto('materias/');
  const electronica = page.locator('#ing-electronica');
  await expect(electronica.getByRole('heading', { level: 2 })).toHaveText('Ingeniería Electrónica');
  await expect(electronica.locator('.materia')).toHaveCount(37);
  await expect(page.locator('#m-E11 a[href$="/electronica/ohm-y-kirchhoff/"]')).toBeVisible();
  await expect(electronica).not.toContainText('Para cursarla'); // su plan no trae correlativas
  await expect(page.locator('#m-3651')).toContainText('Para cursarla: Álgebra y Geometría Analítica II, Análisis Matemático III y Matemática Discreta');
  await expect(page.locator('main')).not.toContainText('Correlativas');
});

test('un área apagada no aparece en materias ni en la portada', async ({ page }) => {
  test.skip(areasVisibles().has('senales-control'), 'el área ya está publicada');
  for (const ruta of ['materias/', '']) {
    await page.goto(ruta);
    await expect(page.locator('a[href*="senales-control"]')).toHaveCount(0);
    await expect(page.locator('body')).not.toContainText('Señales, control y comunicaciones');
  }
});

test('en el tema, las materias de Electrónica van aparte de las de la UNLaM', async ({ page }) => {
  await page.goto('electronica/ohm-y-kirchhoff/');
  const chips = page.locator('.tema-cab .chips');
  await expect(chips).toContainText('UNLaM: Física II (3634)');
  await expect(chips).toContainText('Electrónica, solo por nombre: Física II (E11) · Teoría de los Circuitos I (E15)');
});

test('con el teclado se salta a una carrera y se sigue desde ahí', async ({ page }) => {
  await page.goto('materias/');
  const salto = page.getByRole('navigation', { name: 'Carreras' }).getByRole('link', { name: 'Ingeniería Electrónica' });
  await salto.focus();
  await page.keyboard.press('Enter');
  await expect(page).toHaveURL(/#ing-electronica$/);
  await expect(page.locator('#ing-electronica h2')).toBeInViewport();
  await page.keyboard.press('Tab');
  await expect(page.locator('#ing-electronica a:focus')).toHaveCount(1);
});

for (const ancho of [320, 390]) {
  for (const tema of ['light', 'dark'] as const) {
    test(`a ${ancho} px en ${tema} no desborda y no entra al buscador`, async ({ page }) => {
      await page.emulateMedia({ colorScheme: tema });
      await page.setViewportSize({ width: ancho, height: 800 });
      await page.goto('materias/');
      for (const ruta of ['materias/', 'electronica/ohm-y-kirchhoff/']) {
        await page.goto(ruta);
        expect(await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth), ruta).toBeLessThanOrEqual(0);
      }
      await page.goto('materias/');
      await expect(page.locator('[data-pagefind-body]')).toHaveCount(0);
    });
  }
}
