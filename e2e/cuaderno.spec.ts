// El cuaderno de un proyecto: que nada de lo escrito se pierda (CONTRATO-V3 §5).
import { expect, test, type Page } from '@playwright/test';
import { readFileSync } from 'node:fs';
import { hidratada } from './hidratada';

const EJEMPLO = 'proyectos/ejemplo-medir-latencia/';
const desborde = () => document.documentElement.scrollWidth - document.documentElement.clientWidth;
const esperas = (page: Page) => page.getByRole('region', { name: 'Qué esperás' });
const durante = (page: Page) => page.getByRole('region', { name: 'Mediciones y anotaciones' });
const cierre = (page: Page) => page.getByRole('region', { name: 'Cierre' });

async function abrir(page: Page, ruta = EJEMPLO) {
  await page.goto(ruta);
  await expect(esperas(page)).toBeVisible();
  await hidratada(page.locator('#contenido'));
}
async function esperar(page: Page, que: string, valor: string, unidad: string) {
  const r = esperas(page);
  await r.getByLabel('Qué', { exact: true }).fill(que);
  await r.getByLabel('Número').fill(valor);
  await r.getByLabel('Unidad').fill(unidad);
  await r.getByRole('button', { name: 'Agregar lo que espero' }).click();
}
async function medir(page: Page, que: string, valor: string, unidad: string) {
  const r = durante(page);
  await r.getByLabel('Qué mediste').fill(que);
  await r.getByLabel('Valor').fill(valor);
  await r.getByLabel('Unidad').fill(unidad);
  await r.getByRole('button', { name: 'Agregar medición' }).click();
}
async function anotar(page: Page, texto: string) {
  await page.getByLabel('Anotación de hoy').fill(texto);
  await page.getByRole('button', { name: 'Guardar anotación' }).click();
}
const salirDelCampo = (page: Page) => page.evaluate(() => (document.activeElement as HTMLElement).blur());

async function llenar(page: Page) {
  await esperar(page, 'Respuesta del router', '10', 'ms');
  await expect(page.getByTestId('lista-esperado')).toContainText('10 ms');
  await medir(page, ' respuesta  DEL router', '1.234,5', 'ms');
  await expect(page.getByTestId('lista-medicion')).toContainText('1.234,5 ms');
  await anotar(page, '<b>no es negrita</b>\nsegunda línea');
  await expect(page.getByTestId('lista-nota')).toContainText('<b>no es negrita</b>');
  for (const [campo, valor] of [['Horas reales', '6'], ['Plata real (US$)', '1,5'], ['Qué salió distinto', 'Tardó más'], ['Qué cambiarías', 'Medir de noche']] as const) {
    await cierre(page).getByLabel(campo).fill(valor);
    await salirDelCampo(page);
    await expect(cierre(page).getByRole('status').filter({ hasText: 'Guardado.' }).first()).toBeVisible();
  }
}
async function estaTodo(page: Page) {
  await expect(page.getByTestId('lista-esperado')).toContainText('Respuesta del router');
  await expect(page.getByTestId('lista-medicion')).toContainText('1.234,5 ms');
  await expect(page.getByTestId('lista-nota')).toContainText('segunda línea');
  await expect(cierre(page).getByLabel('Horas reales')).toHaveValue('6');
  await expect(cierre(page).getByLabel('Plata real (US$)')).toHaveValue('1,5');
  await expect(cierre(page).getByLabel('Qué salió distinto')).toHaveValue('Tardó más');
  await expect(cierre(page).getByLabel('Qué cambiarías')).toHaveValue('Medir de noche');
  await expect(page.getByTestId('previsto')).toContainText('Te pasaste un 50 % del máximo');
  await expect(page.getByTestId('comparacion')).toContainText('Diferencia: +1.224,5 ms (+12.245 %)');
}

test('cuaderno completo: se anota, se compara y sigue ahí al recargar', async ({ page }) => {
  const errores: string[] = [];
  page.on('pageerror', (e) => errores.push(e.message));
  page.on('console', (m) => { if (m.type() === 'error') errores.push(m.text()); });
  await abrir(page);
  await expect(page.getByText('Se guarda solo en este navegador. Si borrás los datos')).toBeVisible();
  await llenar(page);
  await page.reload();
  await estaTodo(page);
  expect(errores).toEqual([]);
});

test('corregir y borrar un renglón, unidades distintas y número ambiguo', async ({ page }) => {
  await abrir(page);
  await esperar(page, 'Consumo', '0', 'W');
  await medir(page, 'Consumo', '1.234', 'W');
  await expect(durante(page).getByRole('alert')).toContainText('dos formas');
  await expect(durante(page).getByLabel('Valor')).toHaveValue('1.234');
  await durante(page).getByLabel('Valor').fill('-3,5');
  await durante(page).getByRole('button', { name: 'Agregar medición' }).click();
  await expect(page.getByTestId('comparacion')).toContainText('Diferencia: -3,5 W');
  await page.getByRole('button', { name: /^Editar: Consumo, / }).click();
  const edicion = page.getByRole('form', { name: 'Corregir' });
  await edicion.getByLabel('Unidad').fill('kW');
  await edicion.getByRole('button', { name: 'Guardar cambio' }).click();
  await expect(page.getByTestId('comparacion')).toContainText('no se comparan');
  await page.getByRole('button', { name: /^Borrar: Consumo, / }).click();
  await page.getByRole('button', { name: 'Sí, borrar' }).click();
  await expect(page.getByTestId('lista-medicion')).toContainText('Todavía nada');
});

test('exportar, reiniciar e importar devuelve todo; el CSV sale para planilla', async ({ page }, info) => {
  await abrir(page);
  await llenar(page);
  const [csv] = await Promise.all([page.waitForEvent('download'), page.getByRole('button', { name: 'Descargar mediciones' }).click()]);
  expect(readFileSync(await csv.path(), 'utf8')).toMatch(/^﻿fecha;que;valor;unidad\r\n\d{4}-\d\d-\d\d;respuesta {2}DEL router;1234,5;ms\r\n$/);
  // lo que todavía está en el campo también va en la copia
  await cierre(page).getByLabel('Qué salió distinto').fill('Tardó más');
  const [bajada] = await Promise.all([page.waitForEvent('download'), page.getByRole('button', { name: 'Exportar una copia' }).click()]);
  const archivo = info.outputPath('copia.json');
  await bajada.saveAs(archivo);

  await page.goto('ajustes/');
  await hidratada(page.locator('#contenido'));
  await page.getByLabel('Escribí REINICIAR para confirmar').fill('REINICIAR');
  await page.getByRole('button', { name: 'Reiniciar progreso' }).click();
  await expect(page.getByTestId('mensaje-ajustes')).toContainText('Reinicié');
  await abrir(page);
  await expect(page.getByTestId('lista-medicion')).toContainText('Todavía nada');

  await page.goto('ajustes/');
  await hidratada(page.locator('#contenido'));
  await page.getByTestId('archivo-importar').setInputFiles(archivo);
  await page.getByRole('button', { name: 'Reemplazar mi progreso' }).click();
  await expect(page.getByTestId('mensaje-ajustes')).toContainText('importé el progreso');
  await abrir(page);
  await estaTodo(page);
});

test('lo escrito a medias sobrevive a cerrar la pestaña y reiniciar lo borra', async ({ page, context }) => {
  await abrir(page);
  await page.getByLabel('Anotación de hoy').fill('a medio escribir');
  await esperas(page).getByLabel('Qué', { exact: true }).fill('a medias');
  await cierre(page).getByLabel('Qué cambiarías').fill('sin salir del campo');
  await page.close();
  const otra = await context.newPage();
  await abrir(otra);
  await expect(otra.getByLabel('Anotación de hoy')).toHaveValue('a medio escribir');
  await expect(esperas(otra).getByLabel('Qué', { exact: true })).toHaveValue('a medias');
  await expect(cierre(otra).getByLabel('Qué cambiarías')).toHaveValue('sin salir del campo');
  // quedó guardado de verdad, no solo como borrador
  await expect.poll(() => otra.evaluate(() => localStorage.getItem('campus:inventar') ?? '')).not.toContain('sin salir del campo');
  await otra.goto('ajustes/');
  await hidratada(otra.locator('#contenido'));
  await otra.getByLabel('Escribí REINICIAR para confirmar').fill('REINICIAR');
  await otra.getByRole('button', { name: 'Reiniciar progreso' }).click();
  await expect(otra.getByTestId('mensaje-ajustes')).toContainText('Reinicié');
  await abrir(otra);
  await expect(otra.getByLabel('Anotación de hoy')).toHaveValue('');
  await expect(cierre(otra).getByLabel('Qué cambiarías')).toHaveValue('');
});

test('dos pestañas en el mismo cuaderno no se pisan', async ({ page, context }) => {
  await abrir(page);
  const otra = await context.newPage();
  await abrir(otra);
  await anotar(page, 'desde la primera');
  await anotar(otra, 'desde la segunda');
  for (const x of [page, otra]) {
    await expect(x.getByTestId('lista-nota')).toContainText('desde la primera');
    await expect(x.getByTestId('lista-nota')).toContainText('desde la segunda');
  }
  // las dos tocan el mismo campo: la que llega segunda pregunta en vez de pisar
  await cierre(page).getByLabel('Qué salió distinto').fill('versión uno');
  await cierre(otra).getByLabel('Qué salió distinto').fill('versión dos');
  await otra.getByLabel('Anotación de hoy').focus();
  await expect(cierre(otra).getByRole('status').filter({ hasText: 'Guardado.' })).toBeVisible();
  await page.getByLabel('Anotación de hoy').focus();
  await expect(cierre(page).getByRole('alert')).toContainText('versión dos');
  await expect(cierre(page).getByLabel('Qué salió distinto')).toHaveValue('versión uno');
  await cierre(page).getByRole('button', { name: 'Guardar lo mío' }).click();
  await expect(cierre(otra).getByLabel('Qué salió distinto')).toHaveValue('versión uno');
});

test('si guardar falla se dice, lo escrito queda y se recupera', async ({ page }) => {
  await abrir(page);
  await page.evaluate(() => { IDBObjectStore.prototype.put = () => { throw new DOMException('lleno', 'QuotaExceededError'); }; });
  await anotar(page, 'no quiero perder esto');
  await expect(durante(page).getByRole('alert')).toContainText('No pude guardar');
  await expect(page.getByLabel('Anotación de hoy')).toHaveValue('no quiero perder esto');
  await cierre(page).getByLabel('Qué salió distinto').fill('esto tampoco');
  await salirDelCampo(page);
  await expect(cierre(page).getByRole('alert')).toContainText('No pude guardar');
  await expect(cierre(page).getByLabel('Qué salió distinto')).toHaveValue('esto tampoco');
  await page.reload(); // vuelve a andar
  await expect(page.getByLabel('Anotación de hoy')).toHaveValue('no quiero perder esto');
  await expect(cierre(page).getByLabel('Qué salió distinto')).toHaveValue('esto tampoco');
  await expect(cierre(page).getByRole('status').filter({ hasText: 'Guardado.' })).toBeVisible();
});

test('a 320 y 390 px no desborda y los controles miden 44', async ({ page }) => {
  for (const ancho of [320, 390]) {
    await page.setViewportSize({ width: ancho, height: 800 });
    await abrir(page);
    if (ancho === 320) {
      await esperar(page, 'Unapalabralarguísimasinespaciosparaversiserompe', '1234567,123456', 'kWh');
      await medir(page, 'Unapalabralarguísimasinespaciosparaversiserompe', '7654321', 'kWh');
      await anotar(page, 'x'.repeat(300));
    }
    await expect(page.getByTestId('comparacion')).toBeVisible();
    expect(await page.evaluate(desborde)).toBeLessThanOrEqual(0);
    const chicos = await page.locator('#cuaderno').locator('button, input, textarea').evaluateAll((xs) => xs.map((x) => x.getBoundingClientRect()).filter((r) => r.height < 44 || r.width < 44).length);
    expect(chicos).toBe(0);
  }
});

const notas = (page: Page) => page.getByTestId('lista-nota');
const corregir = (page: Page) => page.getByRole('form', { name: /^Corregir/ });
const editar = (page: Page, que: string) => page.getByRole('button', { name: `Editar: ${que}` });

test('en el tope, lo que se pega al principio no entra y lo escrito queda entero', async ({ page }) => {
  await abrir(page);
  const campo = page.getByLabel('Anotación de hoy');
  const lleno = `${'a'.repeat(1990)}FINAL-UNO!`;
  await campo.fill(lleno);
  await campo.press('Control+Home');
  await page.keyboard.insertText('XYZ');
  await expect(campo).toHaveValue(lleno);
  await expect(durante(page).getByRole('alert')).toContainText('no entró');
  expect(await campo.evaluate((x: HTMLTextAreaElement) => x.selectionStart)).toBe(0);
  await campo.fill(lleno.slice(2));
  await campo.press('Control+Home');
  await page.keyboard.insertText('XYZ');
  await expect(campo).toHaveValue(`XY${lleno.slice(2)}`);
  await expect(durante(page).getByRole('alert')).toContainText('solo una parte');
});

test('cada renglón tiene su corrección: abrir otra no pisa la primera', async ({ page }) => {
  await abrir(page);
  await esperar(page, 'uno', '1', 'W');
  await esperar(page, 'dos', '2', 'W');
  await editar(page, 'uno').click();
  await corregir(page).getByLabel('Número').fill('11');
  await editar(page, 'dos').click();
  await expect(corregir(page)).toHaveCount(2);
  await page.reload();
  await expect(page.getByRole('form', { name: 'Corregir: uno' }).getByLabel('Número')).toHaveValue('11');
});

test('dos pestañas en el mismo renglón: la segunda elige, no pisa', async ({ page, context }) => {
  await abrir(page);
  await anotar(page, 'original');
  const otra = await context.newPage();
  await abrir(otra);
  for (const x of [page, otra]) await x.getByRole('button', { name: /^Editar: anotación/ }).click();
  await corregir(page).getByLabel('Anotación').fill('de la primera');
  await corregir(page).getByRole('button', { name: 'Guardar cambio' }).click();
  await expect(notas(otra)).toContainText('original'); // el formulario sigue abierto
  await corregir(otra).getByLabel('Anotación').fill('de la segunda');
  await corregir(otra).getByRole('button', { name: 'Guardar cambio' }).click();
  await expect(corregir(otra).getByRole('alert')).toContainText('de la primera');
  await expect(corregir(otra).getByRole('alert')).toContainText('de la segunda');
  await expect(notas(page)).toContainText('de la primera');
  await corregir(otra).getByRole('button', { name: 'Guardar lo mío' }).click();
  await expect(notas(page)).toContainText('de la segunda');
});

test('guardar sin tocar nada no escribe, aunque el renglón haya cambiado', async ({ page, context }) => {
  await abrir(page);
  await anotar(page, 'original');
  const otra = await context.newPage();
  await abrir(otra);
  await otra.getByRole('button', { name: /^Editar: anotación/ }).click();
  await page.getByRole('button', { name: /^Editar: anotación/ }).click();
  await corregir(page).getByLabel('Anotación').fill('cambiada');
  await corregir(page).getByRole('button', { name: 'Guardar cambio' }).click();
  await expect(notas(page)).toContainText('cambiada');
  await corregir(otra).getByRole('button', { name: 'Guardar cambio' }).click();
  await expect(corregir(otra)).toHaveCount(0);
  await expect(notas(otra)).toContainText('cambiada');
  await expect(notas(page)).not.toContainText('original');
});

test('si el renglón se borró en la otra pestaña, se avisa y se puede agregar como nuevo', async ({ page, context }) => {
  await abrir(page);
  await anotar(page, 'original');
  const otra = await context.newPage();
  await abrir(otra);
  await otra.getByRole('button', { name: /^Editar: anotación/ }).click();
  await corregir(otra).getByLabel('Anotación').fill('no perder');
  await page.getByRole('button', { name: /^Borrar: anotación/ }).click();
  await page.getByRole('button', { name: 'Sí, borrar' }).click();
  await expect(corregir(otra).getByRole('alert')).toContainText('se borró');
  await corregir(otra).getByRole('button', { name: 'Agregarlo como nuevo' }).click();
  await expect(notas(page)).toContainText('no perder');
});

test('el foco sigue a lo que se hace', async ({ page }) => {
  await abrir(page);
  await esperar(page, 'uno', '1', 'W');
  await editar(page, 'uno').click();
  await expect(corregir(page).getByLabel('Qué', { exact: true })).toBeFocused();
  await corregir(page).getByRole('button', { name: 'Cancelar' }).click();
  await expect(editar(page, 'uno')).toBeFocused();
  await editar(page, 'uno').click();
  await corregir(page).getByLabel('Número').fill('2');
  await corregir(page).getByRole('button', { name: 'Guardar cambio' }).click();
  await expect(editar(page, 'uno')).toBeFocused();
  await page.getByRole('button', { name: 'Borrar: uno' }).click();
  await page.getByRole('button', { name: 'Cancelar' }).click();
  await expect(page.getByRole('button', { name: 'Borrar: uno' })).toBeFocused();
  await page.getByRole('button', { name: 'Borrar: uno' }).click();
  await page.getByRole('button', { name: 'Sí, borrar' }).click();
  await expect(page.getByRole('heading', { name: 'Antes de empezar: qué esperás' })).toBeFocused();
});

test('exportar dice qué quedó afuera de la copia', async ({ page }) => {
  await abrir(page);
  await anotar(page, 'guardada');
  await page.getByRole('button', { name: /^Editar: anotación/ }).click();
  await corregir(page).getByLabel('Anotación').fill('corrección sin guardar');
  await page.getByLabel('Anotación de hoy').fill('a medias');
  await esperas(page).getByLabel('Qué', { exact: true }).fill('a medias');
  await cierre(page).getByLabel('Horas reales').fill('muchas');
  await Promise.all([page.waitForEvent('download'), page.getByRole('button', { name: 'Exportar una copia' }).click()]);
  const afuera = page.getByTestId('afuera');
  for (const x of ['Horas reales', 'anotación a medio escribir', 'qué esperás', 'corrección de anotación']) await expect(afuera).toContainText(x);
});

test('los botones del formulario de corrección miden 44', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 800 });
  await abrir(page);
  await medir(page, 'uno', '1', 'W');
  await editar(page, 'uno').click();
  const medidas = await corregir(page).locator('button, input').evaluateAll((xs) => xs.map((x) => x.getBoundingClientRect().height));
  expect(medidas.length).toBeGreaterThanOrEqual(6);
  expect(medidas.filter((h) => h < 44)).toEqual([]);
});

test('un «Qué» que ya existe no se reemplaza sin preguntar, lo haya cargado esta pestaña u otra', async ({ page, context }) => {
  await abrir(page);
  const otra = await context.newPage();
  await abrir(otra);
  await esperar(otra, 'Temperatura', '27', '°C');
  await esperar(page, ' temperatura ', '25', '°C');
  const pregunta = page.getByRole('alertdialog', { name: '¿Reemplazar 27 °C por 25 °C?' });
  const campo = esperas(page).getByLabel('Qué', { exact: true });
  await expect(pregunta).toBeFocused();
  await expect(page.getByTestId('lista-esperado')).toContainText('27 °C');
  await pregunta.getByRole('button', { name: 'Cancelar' }).click();
  await expect(pregunta).toHaveCount(0);
  await expect(campo).toBeFocused();
  await expect(esperas(page).getByLabel('Número')).toHaveValue('25');
  await esperas(page).getByRole('button', { name: 'Agregar lo que espero' }).click();
  await pregunta.getByRole('button', { name: 'Reemplazar' }).click();
  await expect(campo).toBeFocused();
  await expect(campo).toHaveValue('');
  await expect(page.getByTestId('lista-esperado').getByRole('listitem')).toHaveCount(1);
  await expect(otra.getByTestId('lista-esperado')).toContainText('25 °C');
});

for (const boton of ['Quedarme con lo otro', 'Agregarlo como nuevo'] as const) {
  test(`el foco después de «${boton}» vuelve al botón del renglón`, async ({ page, context }) => {
    await abrir(page);
    await esperar(page, 'uno', '1', 'W');
    const otra = await context.newPage();
    await abrir(otra);
    await editar(otra, 'uno').click();
    await corregir(otra).getByLabel('Número').fill('2');
    if (boton === 'Quedarme con lo otro') {
      await editar(page, 'uno').click();
      await corregir(page).getByLabel('Número').fill('3');
      await corregir(page).getByRole('button', { name: 'Guardar cambio' }).click();
      await expect(page.getByTestId('lista-esperado')).toContainText('3 W');
      await corregir(otra).getByRole('button', { name: 'Guardar cambio' }).click();
    } else {
      await page.getByRole('button', { name: 'Borrar: uno' }).click();
      await page.getByRole('button', { name: 'Sí, borrar' }).click();
    }
    await corregir(otra).getByRole('button', { name: boton }).click();
    await expect(editar(otra, 'uno')).toBeFocused();
  });
}

test('arrastrar y soltar en un campo casi lleno no borra nada', async ({ page }) => {
  await abrir(page);
  const campo = page.getByLabel('Anotación de hoy');
  const lleno = `${'a'.repeat(1987)}FINAL-UNO!`;
  await campo.fill(lleno);
  // así queda el campo al soltar texto: lo agregado seleccionado, el cursor al principio de eso
  await campo.evaluate((el: HTMLTextAreaElement) => {
    const nuevo = `${el.value.slice(0, 1990)}XYZWV${el.value.slice(1990)}`;
    Object.getOwnPropertyDescriptor(HTMLTextAreaElement.prototype, 'value')!.set!.call(el, nuevo);
    el.setSelectionRange(1990, 1995);
    el.dispatchEvent(new Event('input', { bubbles: true }));
  });
  await expect(campo).toHaveValue(`${lleno.slice(0, 1990)}XYZ${lleno.slice(1990)}`);
});

test('dos clics en «Agregarlo como nuevo» agregan uno solo', async ({ page, context }) => {
  await abrir(page);
  await anotar(page, 'original');
  const otra = await context.newPage();
  await abrir(otra);
  await otra.getByRole('button', { name: /^Editar: anotación/ }).click();
  await corregir(otra).getByLabel('Anotación').fill('una sola vez');
  await page.getByRole('button', { name: /^Borrar: anotación/ }).click();
  await page.getByRole('button', { name: 'Sí, borrar' }).click();
  await corregir(otra).getByRole('button', { name: 'Agregarlo como nuevo' }).evaluate((b: HTMLButtonElement) => { b.click(); b.click(); });
  await expect(corregir(otra)).toHaveCount(0);
  await expect(notas(otra)).toContainText('una sola vez');
  await otra.reload();
  await expect(notas(otra).getByRole('listitem')).toHaveCount(1);
});

for (const como of ['cancela', 'guarda'] as const) {
  test(`si la otra pestaña ${como} su corrección del mismo renglón, no se lleva mi borrador`, async ({ page, context }) => {
    await abrir(page);
    await anotar(page, 'original');
    const otra = await context.newPage();
    await abrir(otra);
    for (const x of [page, otra]) await x.getByRole('button', { name: /^Editar: anotación/ }).click();
    if (como === 'guarda') await corregir(otra).getByLabel('Anotación').fill('de la otra');
    await corregir(page).getByLabel('Anotación').fill('mi borrador');
    await corregir(otra).getByRole('button', { name: como === 'guarda' ? 'Guardar cambio' : 'Cancelar' }).click();
    await expect(corregir(otra)).toHaveCount(0);
    await page.reload();
    await expect(corregir(page).getByLabel('Anotación')).toHaveValue('mi borrador');
  });
}

const editarNota = (page: Page) => page.getByRole('button', { name: /^Editar: anotación/ });
const notaEnCorreccion = (page: Page) => corregir(page).getByLabel('Anotación');
const borradores = (page: Page) => page.evaluate(() => localStorage.getItem('campus:inventar') ?? '');

test('abrir y cancelar en otra pestaña no se lleva lo que escribí', async ({ page, context }) => {
  await abrir(page);
  await anotar(page, 'original');
  const otra = await context.newPage();
  await abrir(otra);
  await editarNota(page).click();
  await notaEnCorreccion(page).fill('lo de A');
  await editarNota(otra).click();
  await expect(notaEnCorreccion(otra)).toHaveValue('lo de A');
  await corregir(otra).getByRole('button', { name: 'Cancelar' }).click();
  await expect(corregir(otra)).toHaveCount(0);
  expect(await borradores(otra)).toContain('lo de A');
  await page.reload();
  await expect(notaEnCorreccion(page)).toHaveValue('lo de A');
  // sola, cancelar descarta de verdad
  await otra.close();
  await hidratada(page.locator('#contenido'));
  await corregir(page).getByRole('button', { name: 'Cancelar' }).click();
  await page.reload();
  await expect(notas(page)).toContainText('original');
  await expect(corregir(page)).toHaveCount(0);
});

test('si la otra pestaña pisa el borrador y guarda, lo mío se vuelve a escribir', async ({ page, context }) => {
  await abrir(page);
  await anotar(page, 'original');
  const otra = await context.newPage();
  await abrir(otra);
  await editarNota(page).click();
  await notaEnCorreccion(page).fill('lo de A');
  await editarNota(otra).click();
  await notaEnCorreccion(otra).fill('lo de B');
  await corregir(otra).getByRole('button', { name: 'Guardar cambio' }).click();
  await expect(corregir(otra)).toHaveCount(0);
  await expect.poll(() => borradores(page)).toContain('lo de A');
  await page.reload();
  await expect(notaEnCorreccion(page)).toHaveValue('lo de A');
});

test('reiniciar el progreso borra los borradores aunque otra pestaña los tenga a la vista', async ({ page, context }) => {
  await abrir(page);
  await anotar(page, 'original');
  await editarNota(page).click();
  await notaEnCorreccion(page).fill('lo de A');
  const otra = await context.newPage();
  await otra.goto('ajustes/');
  await hidratada(otra.locator('#contenido'));
  await otra.getByLabel('Escribí REINICIAR para confirmar').fill('REINICIAR');
  await otra.getByRole('button', { name: 'Reiniciar progreso' }).click();
  await expect(otra.getByTestId('mensaje-ajustes')).toContainText('Reinicié');
  await expect(corregir(page).getByRole('alert')).toContainText('se borró');
  expect(await borradores(page)).not.toContain('lo de A');
  await abrir(otra);
  await expect(corregir(otra)).toHaveCount(0);
});
