import { expect, test } from '@playwright/test';
import { control, figura, fijar, lectura } from './sim-util-e';

// SimMemoria (CONTRATO-V2 §9.11) en /ejemplo/simuladores-e/.
test.setTimeout(90_000);
let errores: string[] = [];
test.beforeEach(async ({ page }) => {
  errores = [];
  page.on('console', (m) => { if (m.type() === 'error') errores.push(m.text()); });
  page.on('pageerror', (e) => errores.push(e.message));
  await page.goto('ejemplo/simuladores-e/');
});
test.afterEach(() => expect(errores).toEqual([]));

test('caché: filas contra columnas, y paso con teclado', async ({ page }) => {
  const fig = await figura(page, 'Memoria: cache');
  await expect(lectura(fig, 'aciertos')).toHaveText('192');
  await expect(lectura(fig, 'tasa-aciertos')).toHaveText('75,0');
  await control(fig, 'recorrido').selectOption('columnas');
  await expect(lectura(fig, 'aciertos')).toHaveText('0');
  await control(fig, 'reiniciar').click();
  await expect(lectura(fig, 'fallos')).toHaveText('0');
  await control(fig, 'paso').focus();
  await page.keyboard.press('Enter');
  await expect(lectura(fig, 'fallos')).toHaveText('1');
});

test('páginas: anomalía de Belady', async ({ page }) => {
  const fig = await figura(page, 'Memoria: paginas');
  await expect(lectura(fig, 'fallos')).toHaveText('9');
  await control(fig, 'marcos').focus();
  await page.keyboard.press('ArrowRight');
  await expect(lectura(fig, 'fallos')).toHaveText('10');
  await control(fig, 'algoritmo').selectOption('optimo');
  await fijar(fig, 'marcos', 3);
  await expect(lectura(fig, 'fallos')).toHaveText('7');
});

test('planificador: los cuatro algoritmos', async ({ page }) => {
  const fig = await figura(page, 'Memoria: planificador');
  for (const [alg, espera, retorno] of [['fcfs', '8,75', '15,25'], ['sjf', '7,75', '14,25'], ['srtf', '6,50', '13,00'], ['round-robin', '11,75', '18,25']]) {
    await control(fig, 'algoritmo').selectOption(alg!);
    await expect(lectura(fig, 'espera-media')).toHaveText(espera!);
    await expect(lectura(fig, 'retorno-medio')).toHaveText(retorno!);
  }
});

for (const ancho of [320, 390]) {
  test(`a ${ancho} px no desborda`, async ({ page }) => {
    await page.setViewportSize({ width: ancho, height: 800 });
    for (const m of ['cache', 'paginas', 'planificador']) {
      const fig = await figura(page, `Memoria: ${m}`);
      expect(await fig.locator('.sim-cuerpo').evaluate((e) => e.scrollWidth <= e.clientWidth), m).toBe(true);
    }
  });
}
