// Áreas que te importan (CONTRATO-V3 §1) y la importación de un progreso v2 sobre la app v3.
import { expect, test, type Page } from '@playwright/test';
import { readFileSync } from 'node:fs';
import { areasDelContrato, DIA_FIJO } from './util';
import { hidratada } from './hidratada';

const areas = areasDelContrato();
const primera = areas[0]!;
const ultima = areas[areas.length - 1]!;
const fila = (page: Page, id: string) => page.getByTestId(`area-${id}`);
const elegir = async (page: Page, id: string, opcion: string) => {
  await fila(page, id).getByText(opcion, { exact: true }).click();
  await expect(fila(page, id).getByRole('radio', { name: opcion })).toBeChecked();
};

test.beforeEach(async ({ page }) => {
  await page.clock.setFixedTime(DIA_FIJO);
  await page.goto('ajustes/');
  await hidratada(page.locator('body'));
});

test('se eligen, se mantienen al recargar y el repaso arranca por ellas', async ({ page }) => {
  await elegir(page, ultima.id, 'Primero');
  await elegir(page, primera.id, 'Pausa');
  await expect(page.getByTestId('manana')).toContainText(`${ultima.nombre}: 10 nuevas`);
  await page.reload();
  await expect(fila(page, ultima.id).getByRole('radio', { name: 'Primero' })).toBeChecked();
  await expect(fila(page, primera.id).getByRole('radio', { name: 'Pausa' })).toBeChecked();
  await page.goto('repaso/');
  await expect(page.getByTestId('tarjeta-repaso')).toContainText(ultima.nombre);
  await page.goto('ajustes/');
  await page.getByRole('button', { name: 'Dejar todo en normal' }).click();
  await expect(fila(page, primera.id).getByRole('radio', { name: 'Normal' })).toBeChecked();
  await page.goto('repaso/');
  await expect(page.getByTestId('tarjeta-repaso')).toContainText(primera.nombre);
});

test('con todo en pausa el repaso lo dice y lleva a Ajustes', async ({ page }) => {
  await page.evaluate((ids) => localStorage.setItem('campus:ajustes', JSON.stringify({ areas: Object.fromEntries(ids.map((id) => [id, 'pausa'])) })), areas.map((a) => a.id));
  await page.goto('repaso/');
  await expect(page.getByTestId('repaso-en-pausa')).toContainText('en pausa');
  // no se empezó ninguna: no hay "próximas" que vayan a vencer
  await expect(page.getByTestId('repaso-fin')).not.toContainText('vencen otro día');
  await page.getByRole('link', { name: 'Cambialo en Ajustes' }).click();
  await expect(page.getByTestId('manana')).toContainText('lo que queda está en pausa');
});

test('con teclado: las flechas cambian la opción y se guarda', async ({ page }) => {
  await fila(page, primera.id).getByRole('radio', { name: 'Normal' }).focus();
  await page.keyboard.press('ArrowLeft');
  await expect(fila(page, primera.id).getByRole('radio', { name: 'Primero' })).toBeChecked();
  await page.reload();
  await expect(fila(page, primera.id).getByRole('radio', { name: 'Primero' })).toBeChecked();
});

test('a 390 px no desborda y las opciones se pueden tocar', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 800 });
  await expect(page.getByTestId('manana')).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth)).toBe(true);
  for (const opcion of await fila(page, ultima.id).locator('label').all()) expect((await opcion.boundingBox())!.height).toBeGreaterThanOrEqual(44);
});

test('importar un v2 conserva todo y lo deja en v3', async ({ page }) => {
  const intento = { intentos: 2, aciertos: 1, ultimoResultado: 'acierto', ultimoEn: '2026-03-01T12:00:00.000Z' };
  const v2 = {
    app: 'campus-personal', version: 2, exportadoEn: null, fsrs: { libreria: 'ts-fsrs@6.0.0', modelo: 'FSRS-7' },
    tarjetas: {}, revlog: [], casos: {}, diasDeEstudio: { '2026-03-01': 4 },
    ejercicios: { 'analisis-datos/limpieza-y-eda#e-uno': intento },
    trivia: { preguntas: { 'analisis-datos/limpieza-y-eda#q-uno': intento }, mejorRacha: 3, rondas: 2, records: {}, desafios: {} },
    simulacros: [], proyectos: { 'ejemplo-medir-latencia': { hechos: ['s-juntar'], actualizadoEn: '2026-03-01T12:00:00.000Z' } },
  };
  await page.getByTestId('archivo-importar').setInputFiles({ name: 'v2.json', mimeType: 'application/json', buffer: Buffer.from(JSON.stringify(v2)) });
  await page.getByRole('button', { name: 'Reemplazar mi progreso' }).click();
  await expect(page.getByTestId('mensaje-ajustes')).toContainText('importé el progreso');
  const [descarga] = await Promise.all([page.waitForEvent('download'), page.getByRole('button', { name: 'Exportar progreso' }).click()]);
  const guardado = JSON.parse(readFileSync(await descarga.path(), 'utf8'));
  expect(guardado).toEqual({ ...v2, version: 3, exportadoEn: expect.any(String), cuadernos: {}, propios: {}, problemas: {} });
});
