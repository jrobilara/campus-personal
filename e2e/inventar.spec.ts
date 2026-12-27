// "Inventá tu proyecto": la guía, el freno de seguridad y el proyecto propio (CONTRATO-V3 §6).
import { expect, test, type Page } from '@playwright/test';
import { hidratada } from './hidratada';

const desborde = () => document.documentElement.scrollWidth - document.documentElement.clientWidth;
const titulo = (page: Page, t: string) => page.getByRole('heading', { level: 2, name: t });
const siguiente = (page: Page) => page.getByRole('button', { name: 'Siguiente →' });
const terminar = (page: Page) => page.getByRole('button', { name: 'Terminar' });

async function abrir(page: Page, ruta = 'proyectos/inventar/') {
  await page.goto(ruta);
  await expect(page.getByTestId('avance-guia')).toBeVisible();
  await hidratada(page.locator('#contenido'));
}
/** Los pasos 1 a 5, hasta el control de seguridad. */
async function hastaSeguridad(page: Page, problema = 'La pieza del fondo se pone muy caliente') {
  await page.getByLabel('¿Qué te molesta o te cuesta plata?').fill(problema);
  await siguiente(page).click();
  await page.getByLabel('Qué ya sabés').fill('Le da el sol de tarde');
  await page.getByLabel('Qué medirías').fill('La temperatura cada hora');
  await siguiente(page).click();
  await page.getByLabel('Idea 1', { exact: true }).fill('Registrar temperaturas con una placa');
  await page.getByLabel('Idea 2', { exact: true }).fill('Probar una cortina');
  await page.getByLabel('Idea 3', { exact: true }).fill('Ventilar de noche');
  await siguiente(page).click();
  await siguiente(page).click();
  await page.getByLabel('Qué vas a medir').fill('Temperatura a las 17');
  await page.getByLabel('Número que querés lograr').fill('27,5');
  await page.getByLabel('Unidad').fill('°C');
  await siguiente(page).click();
  await expect(titulo(page, 'Control de seguridad')).toBeFocused();
}
async function crear(page: Page) {
  await abrir(page);
  await hastaSeguridad(page);
  await page.getByLabel('Nada de eso').check();
  await terminar(page).click();
  await expect(page).toHaveURL(/proyectos\/mio\/\?id=mio-[a-z0-9]{8}$/);
  await expect(page.getByTestId('lista-esperado')).toContainText('27,5 °C');
  await hidratada(page.locator('#contenido'));
}

test('la guía entera con el teclado, desde la lista, termina en el proyecto con su cuaderno', async ({ page }) => {
  await page.goto('proyectos/');
  await page.getByRole('link', { name: 'Inventá el tuyo' }).focus();
  await page.keyboard.press('Enter');
  await expect(page.getByTestId('avance-guia')).toHaveText('Paso 1 de 6');
  await hidratada(page.locator('#contenido'));
  const escribir = async (etiqueta: string, texto: string) => {
    await page.getByLabel(etiqueta, { exact: true }).focus();
    await page.keyboard.type(texto);
  };
  const enter = async (nombre: string) => {
    await page.getByRole('button', { name: nombre }).focus();
    await page.keyboard.press('Enter');
  };
  await enter('Siguiente →');
  await expect(page.getByRole('alert').filter({ hasText: 'Contá el problema' })).toBeVisible();
  await escribir('¿Qué te molesta o te cuesta plata?', 'La pieza se calienta');
  await enter('Siguiente →');
  await expect(titulo(page, 'Qué sabés y qué medirías')).toBeFocused();
  await escribir('Qué ya sabés', 'Le da el sol');
  await escribir('Qué medirías', 'La temperatura');
  await enter('Siguiente →');
  await escribir('Idea 1', 'Placa');
  await escribir('Idea 2', 'placa');
  await escribir('Idea 3', 'Ventilar');
  await enter('Siguiente →');
  await expect(page.getByRole('alert').filter({ hasText: 'iguales' })).toBeVisible();
  await page.getByLabel('Idea 2', { exact: true }).fill('Cortina');
  await page.getByLabel('¿Con cuál vas?').focus();
  await page.keyboard.press('ArrowDown');
  await enter('Siguiente →');
  await escribir('Otro material', 'Sensor');
  await enter('Siguiente →');
  await expect(page.getByRole('alert').filter({ hasText: 'Agregar material' })).toBeVisible();
  await escribir('Precio (US$)', '4,5');
  await page.keyboard.press('Enter');
  await expect(page.getByTestId('a-comprar')).toContainText('US$ 4,5');
  await enter('Siguiente →');
  await escribir('Qué vas a medir', 'Temperatura a las 17');
  await escribir('Número que querés lograr', '27');
  await escribir('Unidad', '°C');
  await enter('Siguiente →');
  await enter('Terminar');
  await expect(page.getByRole('alert').filter({ hasText: 'Confirmá' })).toBeVisible();
  await page.getByLabel('Nada de eso').focus();
  await page.keyboard.press('Space');
  await enter('Terminar');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Cortina');
  await expect(page.getByTestId('ficha-propia')).toContainText('Comprás: Sensor (US$ 4,5)');
  await expect(page.getByTestId('lista-esperado')).toContainText('27 °C');
  await page.goto('proyectos/');
  await expect(page.getByRole('link', { name: 'Cortina' })).toBeVisible();
  await page.goto('proyectos/inventar/');
  await expect(page.getByLabel('¿Qué te molesta o te cuesta plata?')).toHaveValue('');
});

test('con 220 V, litio o más de 12 V no hay forma de terminar', async ({ page }) => {
  await abrir(page);
  await hastaSeguridad(page);
  await page.getByLabel('Nada de eso').check();
  for (const [riesgo, texto] of [['220 V (enchufe', '220 V: no lo abras'], ['Baterías de litio', 'Litio suelto'], ['Más de 12 V', 'Más de 12 V: queda afuera']] as const) {
    await page.getByLabel(riesgo).check();
    await expect(page.getByTestId('freno')).toContainText(texto);
    await expect(terminar(page)).toBeDisabled();
    await expect(page.getByLabel('Nada de eso')).toBeDisabled();
    await expect(page.getByLabel('Nada de eso')).not.toBeChecked();
    await page.reload(); // recargar no lo saltea
    await hidratada(page.locator('#contenido'));
    await expect(terminar(page)).toBeDisabled();
    await page.getByLabel(riesgo).uncheck();
  }
  await terminar(page).click();
  await expect(page).toHaveURL(/inventar\/$/);
});

test('si el texto nombra el enchufe se pregunta antes de seguir', async ({ page }) => {
  await abrir(page);
  await page.getByLabel('¿Qué te molesta o te cuesta plata?').fill('El enchufe de la pieza');
  await siguiente(page).click();
  const pregunta = page.getByRole('alertdialog', { name: 'Pregunta de seguridad' });
  await expect(pregunta).toBeFocused();
  await pregunta.getByRole('button', { name: 'Volver a revisar' }).click();
  await expect(page.getByTestId('avance-guia')).toHaveText('Paso 1 de 6');
  await siguiente(page).click();
  await pregunta.getByRole('button', { name: 'No usa nada de eso: seguir' }).click();
  await expect(page.getByTestId('avance-guia')).toHaveText('Paso 2 de 6');
});

test('recargar en el paso 4 no pierde nada; empezar de nuevo pide confirmación', async ({ page }) => {
  await abrir(page);
  await page.getByLabel('¿Qué te molesta o te cuesta plata?').fill('Humedad');
  await siguiente(page).click();
  await page.getByLabel('Qué ya sabés').fill('a');
  await page.getByLabel('Qué medirías').fill('b');
  await siguiente(page).click();
  for (const n of [1, 2, 3]) await page.getByLabel(`Idea ${n}`, { exact: true }).fill(`idea ${n}`);
  await siguiente(page).click();
  await page.getByLabel('Otro material').fill('a medias');
  await page.reload();
  await expect(page.getByTestId('avance-guia')).toHaveText('Paso 4 de 6');
  await expect(page.getByLabel('Otro material')).toHaveValue('a medias');
  await hidratada(page.locator('#contenido'));
  await page.getByRole('button', { name: '← Atrás' }).click();
  await expect(page.getByLabel('Idea 3', { exact: true })).toHaveValue('idea 3');
  await page.getByRole('button', { name: 'Empezar de nuevo' }).click();
  await page.getByRole('button', { name: 'Sí, borrar' }).click();
  await expect(page.getByLabel('¿Qué te molesta o te cuesta plata?')).toHaveValue('');
});

test('editar vuelve a pasar por seguridad y borrar pide confirmación y se lleva el cuaderno', async ({ page }) => {
  await crear(page);
  const ficha = page.url();
  await page.getByRole('link', { name: 'Editar' }).click();
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Editar tu proyecto');
  await hidratada(page.locator('#contenido'));
  for (let i = 0; i < 4; i++) await siguiente(page).click();
  await page.getByLabel('Número que querés lograr').fill('25');
  await siguiente(page).click();
  await expect(page.getByLabel('Nada de eso')).not.toBeChecked();
  await page.getByLabel('Más de 12 V').check();
  await expect(terminar(page)).toBeDisabled();
  await page.getByLabel('Más de 12 V').uncheck();
  await page.getByLabel('Nada de eso').check();
  await terminar(page).click();
  await expect(page).toHaveURL(ficha);
  await expect(page.getByTestId('lista-esperado')).toContainText('25 °C');
  await expect(page.getByTestId('lista-esperado').getByRole('listitem')).toHaveCount(1);
  await hidratada(page.locator('#contenido'));

  await page.getByRole('button', { name: 'Borrar proyecto' }).click();
  const confirma = page.getByRole('alertdialog');
  await expect(confirma).toContainText('su cuaderno');
  await confirma.getByRole('button', { name: 'Sí, borrar todo' }).click();
  await expect(page).toHaveURL(/proyectos\/$/);
  await expect(page.getByRole('heading', { name: 'Tus proyectos' })).toHaveCount(0);
  await page.goto(ficha);
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Ese proyecto no está');
  await page.getByRole('link', { name: 'Ver la lista de proyectos' }).click();
  await expect(page).toHaveURL(/proyectos\/$/);
});

test('un id desconocido lo dice, también al editar', async ({ page }) => {
  for (const ruta of ['proyectos/mio/?id=mio-zzzzzzzz', 'proyectos/mio/', 'proyectos/inventar/?id=constructor']) {
    await page.goto(ruta);
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('Ese proyecto no está');
    await expect(page.getByRole('link', { name: 'Ver la lista de proyectos' })).toBeVisible();
  }
});

test('a 320 y 390 px la guía y el proyecto no desbordan', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 800 });
  await abrir(page);
  await hastaSeguridad(page, 'x'.repeat(200));
  await page.getByLabel('220 V (enchufe').check();
  expect(await page.evaluate(desborde)).toBeLessThanOrEqual(0);
  await page.getByLabel('220 V (enchufe').uncheck();
  await page.getByLabel('Nada de eso').check();
  await terminar(page).click();
  await expect(page.getByTestId('lista-esperado')).toBeVisible();
  for (const ancho of [320, 390]) {
    await page.setViewportSize({ width: ancho, height: 800 });
    expect(await page.evaluate(desborde)).toBeLessThanOrEqual(0);
    await page.goto('proyectos/');
    await expect(page.getByRole('heading', { name: 'Tus proyectos' })).toBeVisible();
    expect(await page.evaluate(desborde)).toBeLessThanOrEqual(0);
    await page.goBack();
  }
});

test('sin red: la guía y un proyecto propio abren', async ({ page, context }) => {
  await crear(page);
  const ficha = page.url();
  await page.evaluate(async () => { await navigator.serviceWorker.ready; });
  await page.reload();
  await expect.poll(() => page.evaluate(() => !!navigator.serviceWorker.controller), { timeout: 15_000 }).toBe(true);
  await context.setOffline(true);
  await page.goto(ficha);
  await expect(page.getByTestId('lista-esperado')).toContainText('27,5 °C');
  await page.goto(`proyectos/inventar/?id=${ficha.split('id=')[1]}`);
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Editar tu proyecto');
  await page.goto('proyectos/inventar/');
  await expect(page.getByTestId('avance-guia')).toBeVisible();
});

test('si no se puede guardar el borrador, otra pestaña no reemplaza lo que está en pantalla', async ({ page, context }) => {
  await abrir(page);
  await page.evaluate(() => { Storage.prototype.setItem = () => { throw new DOMException('lleno', 'QuotaExceededError'); }; });
  await page.getByLabel('¿Qué te molesta o te cuesta plata?').fill('solo en esta pantalla');
  await expect(page.getByRole('alert').filter({ hasText: 'no me deja guardar' })).toBeVisible();
  const otra = await context.newPage();
  await abrir(otra);
  await page.evaluate(() => { (window as unknown as { visto: Promise<void> }).visto = new Promise((ok) => addEventListener('storage', () => ok(), { once: true })); });
  await otra.getByLabel('¿Qué te molesta o te cuesta plata?').fill('de la otra');
  await page.evaluate(() => (window as unknown as { visto: Promise<void> }).visto);
  await expect(page.getByLabel('¿Qué te molesta o te cuesta plata?')).toHaveValue('solo en esta pantalla');
});

test.describe('volver con atrás', () => {
  test.use({ serviceWorkers: 'block' }); // para que el 204 llegue a la navegación
  test('la guía restaurada de memoria no queda trabada en "guardando"', async ({ page }) => {
    await page.route('**/proyectos/mio/**', (r) => r.fulfill({ status: 204 }));
    await abrir(page);
    await hastaSeguridad(page);
    await page.getByLabel('Nada de eso').check();
    await terminar(page).click();
    await expect(terminar(page)).toBeDisabled();
    await expect.poll(() => page.evaluate(() => localStorage.getItem('campus:inventar') ?? '')).not.toContain('nuevo');
    await page.evaluate(() => dispatchEvent(new PageTransitionEvent('pageshow', { persisted: true })));
    await expect(siguiente(page)).toBeEnabled();
  });
});
