import { expect, test } from '@playwright/test';
import { escalaLog, indiceEn } from '../src/simuladores/circuito/formato';
import { abrir, control, figura, fijar, fijarLog, lectura, sinDesborde, sinErrores } from './sim-util-d';

/** El control de la carga es la escala logarítmica con un 0 adelante. */
const fijarEnCarga = (fig: Parameters<typeof control>[0], ohm: number) =>
  control(fig, 'cargaOhm').fill(String(indiceEn([0, ...escalaLog(1, 10000)], ohm)));

test.beforeEach(async ({ page }) => { await abrir(page, 'g'); });
test.afterEach(({ page }) => sinErrores(page));

test('convolución: valores de control y cada control', async ({ page }) => {
  const fig = await figura(page, 'Señal: convolucion');
  await expect(lectura(fig, 'n')).toHaveText('4');
  await expect(lectura(fig, 'y-n')).toHaveText('1,000');
  await expect(lectura(fig, 'largo-salida')).toHaveText('9');
  await control(fig, 'n').focus();
  await page.keyboard.press('ArrowRight');
  await expect(lectura(fig, 'n')).toHaveText('5');
  await expect(lectura(fig, 'y-n')).toHaveText('0,800');
  await fijar(fig, 'n', 4);
  await fijar(fig, 'largoPulso', 3);
  await expect(lectura(fig, 'y-n')).toHaveText('0,600');
  await expect(lectura(fig, 'largo-salida')).toHaveText('7');
  await fijar(fig, 'largoRespuesta', 10);
  await expect(lectura(fig, 'y-n')).toHaveText('0,300');
  await control(fig, 'entrada').selectOption('impulso');
  await expect(control(fig, 'largoPulso')).toHaveCount(0);
  await expect(lectura(fig, 'largo-salida')).toHaveText('10');
  await control(fig, 'entrada').selectOption('pulso');
  await fijar(fig, 'largoPulso', 5);
  await control(fig, 'respuesta').selectOption('exponencial');
  await expect(control(fig, 'largoRespuesta')).toHaveCount(0);
  await expect(lectura(fig, 'y-n')).toHaveText('0,672');
  await expect(lectura(fig, 'largo-salida')).toHaveText('—');
  await fijar(fig, 'a', 0.5);
  await expect(lectura(fig, 'y-n')).toHaveText('0,969');
});

test('espectro: cuadrada, 49 armónicos, otras formas y frecuencia', async ({ page }) => {
  const fig = await figura(page, 'Señal: espectro');
  await expect(lectura(fig, 'componentes')).toHaveText('5');
  await expect(lectura(fig, 'potencia-pct')).toHaveText('95,96');
  await expect(lectura(fig, 'error-rms')).toHaveText('0,2010');
  await expect(lectura(fig, 'pico')).toHaveText('1,1823');
  await expect(lectura(fig, 'thd-pct')).toHaveText('48,34');
  await control(fig, 'armonicos').press('End');
  await expect(lectura(fig, 'potencia-pct')).toHaveText('99,19');
  await expect(lectura(fig, 'pico')).toHaveText('1,1791');
  await fijar(fig, 'armonicos', 9);
  await control(fig, 'onda').selectOption('triangular');
  await expect(lectura(fig, 'thd-pct')).toHaveText('12,12');
  await control(fig, 'onda').selectOption('diente');
  await expect(lectura(fig, 'componentes')).toHaveText('9');
  await expect(lectura(fig, 'potencia-pct')).toHaveText('93,61');
  await expect(fig).toContainText('1,5 kHz');
  await fijarLog(fig, 'frecuencia', 1000, 1, 20000);
  await expect(fig).toContainText('40 kHz');
});

test('modulación: AM, FM y el cero de J0', async ({ page }) => {
  const fig = await figura(page, 'Señal: modulacion');
  await expect(lectura(fig, 'banda-khz')).toHaveText('10,0');
  await expect(lectura(fig, 'lateral')).toHaveText('0,250');
  await expect(lectura(fig, 'eficiencia-pct')).toHaveText('11,11');
  await expect(lectura(fig, 'sobremodula')).toHaveText('no');
  await fijar(fig, 'indice', 1.5);
  await expect(lectura(fig, 'sobremodula')).toHaveText('sí');
  await fijar(fig, 'moduladoraKhz', 10);
  await expect(lectura(fig, 'banda-khz')).toHaveText('20,0');
  await fijar(fig, 'portadoraKhz', 500);
  await expect(fig).toContainText('en la real entran 50.');
  await control(fig, 'tipo').selectOption('fm');
  await fijar(fig, 'moduladoraKhz', 5);
  await fijar(fig, 'indice', 2);
  await expect(lectura(fig, 'banda-khz')).toHaveText('30,0');
  await expect(lectura(fig, 'desviacion-khz')).toHaveText('10,0');
  await expect(lectura(fig, 'j0')).toHaveText('0,2239');
  await expect(lectura(fig, 'j1')).toHaveText('0,5767');
  await control(fig, 'cero-j0').press('Enter');
  await expect(lectura(fig, 'j0')).toHaveText('0,0000');
  await fijar(fig, 'indice', 8);
  await control(fig, 'tipo').selectOption('am');
  await expect(control(fig, 'indice')).toHaveValue('2');
});

test('línea: control, λ/4, adaptada, abierta y cada control', async ({ page }) => {
  const fig = await figura(page, 'Señal: linea');
  const valores = { gamma: '0,333', roe: '2,00', 'entregada-pct': '88,89', 'retorno-db': '9,54', 'lambda-m': '1,979', 'retardo-ns': '5,05', 'z-entrada': '99,78' };
  for (const [k, v] of Object.entries(valores)) await expect(lectura(fig, k)).toHaveText(v);
  await control(fig, 'cuarto-onda').click();
  await expect(lectura(fig, 'z-entrada')).toHaveText('25,00');
  await control(fig, 'cargaOhm').press('ArrowLeft');
  await expect(lectura(fig, 'gamma')).not.toHaveText('0,333');
  await control(fig, 'cargaOhm').press('Home');
  await expect(lectura(fig, 'gamma')).toHaveText('-1,000');
  await expect(lectura(fig, 'roe')).toHaveText('∞');
  await control(fig, 'abierta').check();
  await expect(lectura(fig, 'gamma')).toHaveText('1,000');
  await expect(lectura(fig, 'entregada-pct')).toHaveText('0,00');
  await expect(control(fig, 'cargaOhm')).toBeDisabled();
  await control(fig, 'abierta').uncheck();
  await fijarEnCarga(fig, 50);
  await expect(lectura(fig, 'retorno-db')).toHaveText('∞');
  await expect(lectura(fig, 'z-entrada')).toHaveText('50,00');
  await fijar(fig, 'z0', 100);
  await expect(lectura(fig, 'roe')).toHaveText('2,00');
  await fijarLog(fig, 'frecuenciaMhz', 200, 1, 3000);
  await expect(lectura(fig, 'lambda-m')).toHaveText('0,989');
  await fijar(fig, 'factorVelocidad', 1);
  await expect(lectura(fig, 'lambda-m')).toHaveText('1,499');
  await fijarLog(fig, 'largoM', 100, 0.01, 100);
  await expect(lectura(fig, 'retardo-ns')).toHaveText('333,56');
  await expect(fig).toContainText('antes de la carga');
});

test('no desborda a 320 ni a 390 px', async ({ page }) => {
  const figs = [];
  for (const m of ['convolucion', 'espectro', 'modulacion', 'linea']) figs.push(await figura(page, `Señal: ${m}`));
  await sinDesborde(page, figs);
});
