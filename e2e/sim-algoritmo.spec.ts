import { expect, test } from '@playwright/test';
import { control, figura, fijar, lectura, posLog } from './sim-util-e';

// SimAlgoritmo (CONTRATO-V2 §9.10) en /ejemplo/simuladores-e/.
test.setTimeout(90_000);
let errores: string[] = [];
test.beforeEach(async ({ page }) => {
  errores = [];
  page.on('console', (m) => { if (m.type() === 'error') errores.push(m.text()); });
  page.on('pageerror', (e) => errores.push(e.message));
  await page.goto('ejemplo/simuladores-e/');
});
test.afterEach(() => expect(errores).toEqual([]));

test('ordenar: paso con teclado, final y cambio de algoritmo', async ({ page }) => {
  const fig = await figura(page, 'Algoritmo: ordenar');
  await expect(lectura(fig, 'estado')).toHaveText('sin empezar');
  await control(fig, 'paso').focus();
  await page.keyboard.press('Enter');
  await expect(lectura(fig, 'comparaciones')).toHaveText('1');
  await control(fig, 'final').click();
  await expect(lectura(fig, 'comparaciones')).toHaveText('14');
  await expect(lectura(fig, 'movimientos')).toHaveText('7');
  await control(fig, 'algoritmo').selectOption('rapido');
  await control(fig, 'final').click();
  await expect(lectura(fig, 'comparaciones')).toHaveText('9');
});

test('ordenar con menos movimiento: sin reproducción automática', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.reload();
  const fig = await figura(page, 'Algoritmo: ordenar');
  await expect(control(fig, 'auto')).toHaveCount(0);
  await page.waitForTimeout(800);
  await expect(lectura(fig, 'comparaciones')).toHaveText('0');
});

test('buscar: peor caso', async ({ page }) => {
  const fig = await figura(page, 'Algoritmo: buscar');
  await expect(lectura(fig, 'comparaciones')).toHaveText('5');
  await fijar(fig, 'n', 1000);
  await expect(lectura(fig, 'peor-caso')).toHaveText('10');
  await control(fig, 'metodo').selectOption('lineal');
  await expect(lectura(fig, 'peor-caso')).toHaveText('1000');
});

test('crecimiento: n = 20 y n = 60', async ({ page }) => {
  const fig = await figura(page, 'Algoritmo: crecimiento');
  await expect(lectura(fig, 'ops-log-n')).toHaveText('4,32');
  await expect(lectura(fig, 'ops-n2')).toHaveText('400');
  await expect(lectura(fig, 'ops-2n')).toHaveText('1 048 576');
  await fijar(fig, 'n', Number(posLog(60, 1, 1000)));
  await expect(lectura(fig, 'tiempo-2n')).toHaveText('36,5 años');
});

test('estructura: los datos ordenados degeneran el árbol; hash con colisiones', async ({ page }) => {
  const fig = await figura(page, 'Algoritmo: estructura');
  await expect(lectura(fig, 'altura')).toHaveText('7');
  await control(fig, 'estructura').selectOption('tabla-hash');
  await control(fig, 'vaciar').click();
  for (const v of [10, 3, 17, 24]) {
    await fijar(fig, 'valor', v);
    await control(fig, 'agregar').click();
  }
  await expect(lectura(fig, 'cadena-mas-larga')).toHaveText('4');
});

for (const ancho of [320, 390]) {
  test(`a ${ancho} px no desborda`, async ({ page }) => {
    await page.setViewportSize({ width: ancho, height: 800 });
    for (const m of ['ordenar', 'buscar', 'crecimiento', 'estructura']) {
      const fig = await figura(page, `Algoritmo: ${m}`);
      expect(await fig.locator('.sim-cuerpo').evaluate((e) => e.scrollWidth <= e.clientWidth), m).toBe(true);
    }
  });
}
