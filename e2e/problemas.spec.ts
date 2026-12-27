// Problemas reales (CONTRATO-V3 §4): lista, ideas, pistas de a una, pausa, salidas tapadas y sin red.
// El único seguro en la corrida e2e es el de ejemplo (CAMPUS_INCLUIR_EJEMPLO=1), que no entra al buscador.
import { expect, test, type Locator, type Page } from '@playwright/test';
import { readdirSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { parse } from 'yaml';
import { areasVisibles } from './util';
import { hidratada } from './hidratada';

const CARPETA = resolve(import.meta.dirname, '../src/content/problemas');
type Publicado = { id: string; titulo: string; area: string; ejemplo?: boolean; caso: string; pistas: string[]; ideaDeFondo: string; salidas: { titulo: string; detalle: string; ganas: string; cuesta: string }[] };
const publicados = readdirSync(CARPETA)
  .map((f) => ({ id: f.replace(/\.yaml$/, ''), ...(parse(readFileSync(resolve(CARPETA, f), 'utf8')) as Omit<Publicado, 'id'>) }))
  .filter((p) => !p.ejemplo && areasVisibles().has(p.area));
/** El índice agrega puntos y espacios entre bloques y no lleva las marcas de formato. */
const soloLetras = (t: string) => t.toLocaleLowerCase('es').replace(/[^\p{L}\p{N}]/gu, '');
const RUTA = 'problemas/ejemplo-heladera-sin-luz/';
const SALIDA = 'Guardar frío antes y no abrir';
const desborde = () => document.documentElement.scrollWidth - document.documentElement.clientWidth;
const salidas = (page: Page) => page.locator('.prob-salidas');
const boton = (page: Page, name: string | RegExp) => page.locator('.prob-trabajo').getByRole('button', { name });

async function abrir(page: Page) {
  await page.goto(RUTA);
  await hidratada(page.locator('main'));
  await expect(page.getByLabel('Una idea', { exact: true })).toBeEnabled();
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
  await page.getByLabel('Una idea', { exact: true }).fill(texto);
  await boton(page, 'Anotar idea').click();
  await expect(page.getByTestId('ideas')).toContainText(texto);
}

/** Desde que se pone `window.fallar`, IndexedDB rechaza las escrituras. */
const fallarAlGuardar = (page: Page) => page.addInitScript(() => {
  const put = IDBObjectStore.prototype.put;
  IDBObjectStore.prototype.put = function (...a) {
    if ((window as unknown as { fallar?: boolean }).fallar) throw new DOMException('lleno', 'QuotaExceededError');
    return put.apply(this, a);
  };
});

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
  await expect(page.getByLabel('Una idea', { exact: true })).toBeEnabled();

  // antes de la primera idea: nada de pistas ni salidas, ni para la vista ni para el lector
  await expect(boton(page, 'Ver una pista')).toBeDisabled();
  await expect(boton(page, 'Ver salidas')).toBeDisabled();
  await expect(salidas(page)).toBeHidden();
  await expect(page.getByRole('heading', { name: new RegExp(SALIDA) })).toHaveCount(0);
  await expect(page.getByText('El frío se puede guardar')).toHaveCount(0);
  expect(await page.locator('main').ariaSnapshot()).not.toContain(SALIDA);

  // una idea en blanco no cuenta
  await tabHasta(page, page.getByLabel('Una idea', { exact: true }));
  await page.keyboard.type('   ');
  await tabHasta(page, boton(page, 'Anotar idea'));
  await page.keyboard.press('Enter');
  await expect(page.getByText('Escribí algo antes de anotarlo.')).toBeVisible();
  await expect(page.getByLabel('Una idea', { exact: true })).toBeFocused();
  await expect(boton(page, 'Ver una pista')).toBeDisabled();

  // lo escrito se muestra como texto, no como HTML
  await page.keyboard.press('Control+a');
  await page.keyboard.type('<img src=x onerror=alert(1)> y botellas con hielo');
  await tabHasta(page, boton(page, 'Anotar idea'));
  await page.keyboard.press('Enter');
  await expect(page.getByTestId('ideas').locator('li')).toHaveText('<img src=x onerror=alert(1)> y botellas con hielo');
  await expect(page.getByTestId('ideas').locator('img')).toHaveCount(0);
  await expect(page.getByLabel('Una idea', { exact: true })).toHaveValue('');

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
  await fallarAlGuardar(page);
  await abrir(page);
  await anotar(page, 'primera');
  await page.evaluate(() => { (window as unknown as { fallar: boolean }).fallar = true; });
  await page.getByLabel('Una idea', { exact: true }).fill('segunda, que no tiene que perderse');
  await boton(page, 'Anotar idea').click();
  await expect(page.getByRole('alert').filter({ hasText: 'No pude guardar' })).toBeVisible();
  await expect(page.getByLabel('Una idea', { exact: true })).toHaveValue('segunda, que no tiene que perderse');
  await expect(page.getByTestId('ideas').locator('li')).toHaveCount(1);
  // con texto en el campo, dejar para después primero lo anota: si no puede, no pausa
  await boton(page, 'Dejarlo para después').click();
  await expect(page.getByRole('alert').filter({ hasText: 'No pude guardar en el navegador la idea' })).toBeVisible();
  await expect(page.getByLabel('Una idea', { exact: true })).toHaveValue('segunda, que no tiene que perderse');
  await expect(page.getByText('Queda en pausa, con tus ideas.')).toHaveCount(0);
  await page.getByLabel('Una idea', { exact: true }).fill('');
  await boton(page, 'Dejarlo para después').click();
  await expect(page.getByRole('alert').filter({ hasText: 'No pude guardar en el navegador la pausa' })).toBeVisible();
  await expect(page.getByText('Queda en pausa, con tus ideas.')).toHaveCount(0);
});

test('si marcar o resolver fallan, el aviso sale al lado del control', async ({ page }) => {
  await fallarAlGuardar(page);
  await abrir(page);
  await anotar(page, 'primera');
  await boton(page, 'Ver salidas').click();
  await expect(salidas(page)).toBeVisible();
  await page.evaluate(() => { (window as unknown as { fallar: boolean }).fallar = true; });
  const mias = salidas(page).locator('fieldset');
  const casilla = mias.getByRole('checkbox', { name: 'primera' });
  await casilla.click();
  await expect(mias.getByRole('alert').filter({ hasText: 'la marca' })).toBeVisible();
  await expect(casilla).not.toBeChecked();
  await boton(page, 'Marcar como resuelto').click();
  await expect(mias.getByRole('alert').filter({ hasText: 'que lo resolviste' })).toBeVisible();
  await expect(boton(page, 'Marcar como resuelto')).toBeVisible();
});

test('sin JavaScript: las salidas vienen cerradas y se abren con <details>', async ({ browser, baseURL }) => {
  const contexto = await browser.newContext({ javaScriptEnabled: false, baseURL: baseURL! });
  const page = await contexto.newPage();
  await page.goto(RUTA);
  const titulo = page.getByRole('heading', { name: new RegExp(SALIDA) });
  await expect(titulo).toBeHidden();
  await expect(page.getByLabel('Una idea', { exact: true })).toBeHidden();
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

test('el índice del buscador tiene el caso de cada problema y nada de sus pistas, salidas ni idea de fondo', async ({ page }) => {
  expect(publicados.length).toBeGreaterThanOrEqual(8);
  await page.goto('buscar/');
  for (const p of publicados) {
    const indexado = await page.evaluate(async ({ titulo, id }) => {
      const ruta = '/campus-personal/pagefind/pagefind.js'; // existe solo en el sitio construido
      const pf = await import(/* @vite-ignore */ ruta);
      await pf.options({ baseUrl: '/campus-personal/' });
      const r = await pf.search(titulo, { filters: { clase: 'Problemas' } });
      for (const x of r.results) {
        const d = await x.data();
        if (d.url.endsWith(`/problemas/${id}/`)) return d.content as string;
      }
      return null;
    }, { titulo: p.titulo, id: p.id });
    expect(indexado, p.id).not.toBeNull();
    const texto = soloLetras(indexado!);
    expect(texto, `${p.id}: falta el caso`).toContain(soloLetras(p.caso).slice(0, 40));
    for (const oculto of [...p.pistas, ...p.salidas.flatMap((s) => [s.titulo, s.detalle, s.ganas, s.cuesta]), p.ideaDeFondo]) {
      expect(texto, `${p.id}: el índice muestra «${oculto}»`).not.toContain(soloLetras(oculto));
    }
  }
});

test('el buscador filtra solo problemas y los nombra', async ({ page }) => {
  await page.goto('buscar/');
  await expect(page.getByText('proyectos y problemas. Funciona sin conexión.')).toBeVisible();
  const filtro = page.getByLabel('Filtrar por temas o proyectos, o por problemas');
  await expect(filtro.locator('option').first()).toHaveText('Temas, proyectos y problemas');
  await page.getByRole('searchbox').fill(publicados[0]!.titulo);
  await filtro.selectOption('Problemas');
  const resultados = page.locator('[data-testid=resultados] li');
  await expect(resultados.first()).toContainText('Problema ·');
  for (const enlace of await resultados.locator('a').all()) await expect(enlace).toHaveAttribute('href', /\/problemas\//);
});

test('dejar para después con algo escrito lo anota; lo que no se anotó sobrevive a la recarga', async ({ page }) => {
  await abrir(page);
  await page.getByLabel('Una idea', { exact: true }).fill('idea sin apretar el botón');
  await boton(page, 'Dejarlo para después').click();
  await expect(page.getByTestId('ideas')).toContainText('idea sin apretar el botón');
  await expect(page.getByLabel('Una idea', { exact: true })).toHaveValue('');
  await expect(page.getByText('Queda en pausa, con tus ideas.')).toBeVisible();

  await page.getByLabel('Una idea', { exact: true }).fill('otra a medio escribir');
  await page.reload();
  await expect(page.getByLabel('Una idea', { exact: true })).toHaveValue('otra a medio escribir');

  // pedir una pista retoma: el cartel de pausa se va
  await boton(page, 'Ver una pista').click();
  await expect(page.getByText('Queda en pausa, con tus ideas.')).toHaveCount(0);
  await boton(page, 'Dejarlo para después').click();
  await expect(page.getByText('Queda en pausa, con tus ideas.')).toBeVisible();
  await boton(page, 'Ver salidas').click();
  await expect(salidas(page)).toBeVisible();
  await expect(page.getByText('Queda en pausa, con tus ideas.')).toHaveCount(0);
});

test('si el progreso se reinicia en otra pestaña, pistas, salidas e ideas vuelven a lo guardado', async ({ page, context }) => {
  await abrir(page);
  await anotar(page, 'una idea');
  await boton(page, 'Ver una pista').click();
  await boton(page, 'Ver salidas').click();
  await expect(salidas(page)).toBeVisible();
  await page.getByLabel('Una idea', { exact: true }).fill('borrador que el reinicio borra');

  const otra = await context.newPage();
  await otra.goto('ajustes/');
  await otra.getByLabel('Escribí REINICIAR para confirmar').fill('REINICIAR');
  await otra.getByRole('button', { name: 'Reiniciar progreso' }).click();
  await expect(otra.getByTestId('mensaje-ajustes')).toContainText('Reinicié tu progreso');

  await expect(page.getByTestId('ideas')).toHaveCount(0);
  await expect(page.getByTestId('pistas')).toHaveCount(0);
  await expect(salidas(page)).toBeHidden();
  await expect(boton(page, 'Ver salidas')).toBeDisabled();
  await expect(page.getByLabel('Una idea', { exact: true })).toHaveValue('');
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
  await page.locator(`#practica a[href$="/${RUTA}"]`).click();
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

test('en oscuro, el botón principal deshabilitado se puede leer', async ({ page }) => {
  await page.emulateMedia({ colorScheme: 'dark' });
  await abrir(page);
  // amarillo al 45 % con texto oscuro daba 1,9 de contraste: deshabilitado va sin relleno
  await expect(boton(page, 'Ver salidas')).toBeDisabled();
  await expect(boton(page, 'Ver salidas')).toHaveCSS('background-color', 'rgba(0, 0, 0, 0)');
});

test.describe('el mismo problema en dos pestañas', () => {
  const campo = (p: Page) => p.getByLabel('Una idea', { exact: true });
  const otraPestana = async (p: Page) => {
    const b = await p.context().newPage();
    await abrir(b);
    return b;
  };

  test('anotar en una no borra el borrador distinto de la otra ni le toca lo que está escribiendo', async ({ page }) => {
    await abrir(page);
    await campo(page).fill('la de la primera');
    const b = await otraPestana(page);
    await campo(b).fill('la que escribo en la segunda');
    await boton(page, 'Anotar idea').click();
    await expect(page.getByTestId('ideas')).toContainText('la de la primera');
    await expect(b.getByTestId('ideas')).toContainText('la de la primera');
    await expect(campo(b)).toHaveValue('la que escribo en la segunda');
    await b.reload();
    await expect(campo(b)).toHaveValue('la que escribo en la segunda');
  });

  test('lo que ya anotó una se va del campo de la otra, y no se duplica', async ({ page }) => {
    await abrir(page);
    await campo(page).fill('botellas con hielo');
    const b = await otraPestana(page);
    await expect(campo(b)).toHaveValue('botellas con hielo');
    await boton(page, 'Anotar idea').click();
    await expect(campo(b)).toHaveValue('');
    await boton(b, 'Dejarlo para después').click();
    await expect(b.getByText('Queda en pausa, con tus ideas.')).toBeVisible();
    await expect(b.getByTestId('ideas').locator('li')).toHaveCount(1);
  });

  test('reiniciar en otra pestaña vacía un campo que solo tenía borrador', async ({ page, context }) => {
    await abrir(page);
    await campo(page).fill('solo borrador');
    const otra = await context.newPage();
    await otra.goto('ajustes/');
    await otra.getByLabel('Escribí REINICIAR para confirmar').fill('REINICIAR');
    await otra.getByRole('button', { name: 'Reiniciar progreso' }).click();
    await expect(otra.getByTestId('mensaje-ajustes')).toContainText('Reinicié tu progreso');
    await expect(campo(page)).toHaveValue('');
  });
});
