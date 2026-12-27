// La herramienta de análisis se abre como la abre una persona: por file://, sin servidor y sin red.
import { expect, test, type Page } from '@playwright/test';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

const URL_HERRAMIENTA = pathToFileURL(resolve(import.meta.dirname, '../herramientas/analizar/index.html')).href;

let pedidos: string[];
let fallas: string[];
test.beforeEach(async ({ page }) => {
  pedidos = [];
  fallas = [];
  page.on('request', (r) => { if (!/^(file|data|blob):/.test(r.url())) pedidos.push(r.url()); });
  page.on('console', (m) => { if (m.type() === 'error') fallas.push(m.text()); });
  page.on('pageerror', (e) => fallas.push(String(e)));
  await page.goto(URL_HERRAMIENTA);
});
test.afterEach(() => {
  expect(pedidos, 'ningún pedido de red').toEqual([]);
  expect(fallas, 'sin errores de consola').toEqual([]);
});

const archivo = (texto: string, name = 'medidas.csv') => ({ name, mimeType: 'text/csv', buffer: Buffer.from(texto) });
const subir = (page: Page, texto: string, name?: string) => page.locator('#archivo').setInputFiles(archivo(texto, name));
const salida = (page: Page) => page.locator('#d-salida');
const dato = (page: Page, nombre: string) => page.locator('.datos div').filter({ has: page.getByText(nombre, { exact: true }) }).locator('dd');
const sinDesborde = async (page: Page) =>
  expect(await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)).toBeLessThanOrEqual(0);

test('abre con el ejemplo analizado', async ({ page }) => {
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Analizar mis datos');
  await expect(page.locator('#d-origen')).toHaveText('Datos de ejemplo: consumos de 12 facturas');
  await expect(salida(page).getByRole('img', { name: /Barras: 12 datos en kWh.*1 valor raro/ })).toBeVisible();
  await expect(salida(page).locator('svg rect')).toHaveCount(12);
  // las barras arrancan en cero: la altura es proporcional al valor, y el raro lleva marca además de color
  const alturas = await salida(page).locator('svg rect').evaluateAll((r) => r.map((x) => Number(x.getAttribute('height'))));
  expect(alturas[9] / alturas[3]).toBeCloseTo(410 / 175, 2);
  await expect(salida(page).locator('svg text', { hasText: /^0$/ })).toHaveCount(1);
  await expect(salida(page).locator('svg text', { hasText: '⚠' })).toHaveCount(1);
  await expect(dato(page, 'Mediana')).toHaveText('197,5 kWh');
  await expect(dato(page, 'Desvío')).toHaveText('64,8 kWh');
  await expect(salida(page)).toContainText('oct 26: 410 kWh; 212,5 kWh arriba del valor del medio');
  await expect(salida(page)).toContainText('Lo que NO se puede concluir');
  await expect(page.getByRole('button', { name: 'Bajar lo cargado' })).toBeDisabled();
});

test('un archivo bueno se analiza; uno malo dice la línea y no cambia nada', async ({ page }) => {
  await subir(page, 'fecha;que;valor;unidad\r\n2026-01-02;Tensión;5,1;V\r\n2026-01-01;Tensión;4,9;V\r\n2026-01-01;Corriente;0,2;A\r\n');
  await expect(page.locator('#arch-msg')).toHaveText('Leí 3 datos de «medidas.csv». Columnas: fecha: «fecha»; medición: «que»; valor: «valor»; unidad: «unidad».');
  await expect(page.getByLabel('Qué mirar').locator('option')).toHaveText(['Tensión (V)', 'Corriente (A)']);
  await expect(dato(page, 'Promedio')).toHaveText('5 V');
  await expect(salida(page)).toContainText('margen de error del instrumento');
  await page.getByLabel('Qué mirar').selectOption({ label: 'Corriente (A)' });
  await expect(dato(page, 'Datos')).toHaveText('1');
  await expect(dato(page, 'Desvío')).toHaveText('No hay');

  const antes = await salida(page).innerHTML();
  await subir(page, 'nombre;valor\na;1\nb;abc\n', 'roto.csv');
  await expect(page.locator('#arch-error')).toContainText('No cargué «roto.csv» y no cambié nada.');
  await expect(page.locator('#arch-error')).toContainText('Línea 3: «abc» no es un número.');
  await expect(page.locator('#d-origen')).toHaveText('Archivo: medidas.csv');
  expect(await salida(page).innerHTML()).toBe(antes);

  await page.locator('#archivo').setInputFiles({ name: 'planilla.xlsx', mimeType: 'application/octet-stream', buffer: Buffer.from([80, 75, 3, 4, 0, 0]) });
  await expect(page.locator('#arch-error')).toContainText('binario');
  await subir(page, 'a;1\n'.repeat(600_000), 'gordo.csv');
  await expect(page.locator('#arch-error')).toContainText('2 MB');
});

test('el número ambiguo se avisa y se cambia con un botón', async ({ page }) => {
  await subir(page, 'a;1.234\nb;2\n');
  await expect(page.locator('#ambiguo')).toContainText('como decimales');
  await expect(dato(page, 'Máximo')).toHaveText('2');
  await page.getByRole('button', { name: 'Leer como miles' }).click();
  await expect(dato(page, 'Máximo')).toHaveText('1.234');
  await expect(page.getByRole('button', { name: 'Leer como decimales' })).toBeFocused();
});

test('arrastrar un archivo lo carga', async ({ page }) => {
  const paquete = await page.evaluateHandle(() => {
    const d = new DataTransfer();
    d.items.add(new File(['nombre;valor\nuno;1\ndos;2\ntres;3\n'], 'soltado.csv'));
    return d;
  });
  await page.locator('#soltar').dispatchEvent('dragover', { dataTransfer: paquete });
  await page.locator('#soltar').dispatchEvent('drop', { dataTransfer: paquete });
  await expect(page.locator('#d-origen')).toHaveText('Archivo: soltado.csv');
  await expect(dato(page, 'Datos')).toHaveText('3');
});

test('cargar a mano con días, bajar y volver a leer; borrar, vaciar y ejemplo', async ({ page }) => {
  const agregar = async (mes: string, kwh: string, dias: string) => {
    await page.getByLabel('Mes').fill(mes);
    await page.getByLabel('Consumo (kWh)').fill(kwh);
    await page.getByLabel('Días del período').fill(dias);
    await page.getByRole('button', { name: 'Agregar mes' }).click();
  };
  await agregar('ene 27', '300', '30');
  await expect(page.locator('#d-origen')).toHaveText('Datos de ejemplo más lo que cargaste');
  await expect(salida(page)).toContainText('Solo algunas filas traen los días');

  await page.getByRole('button', { name: 'Vaciar' }).click();
  await expect(salida(page)).toContainText('No hay datos');
  await agregar('ene 27', '300', '30');
  await agregar('feb 27', '280,5', '33');
  await expect(page.locator('#d-origen')).toHaveText('Lo que cargaste');
  await expect(salida(page).getByRole('heading', { name: 'Gráfico (kWh por día)' })).toBeVisible();
  await expect(dato(page, 'Máximo')).toHaveText('10 kWh por día');

  await agregar('mar 27', 'mucho', '');
  await expect(page.locator('#f-msg')).toContainText('número');
  await expect(page.getByLabel('Consumo (kWh)')).toBeFocused();

  const [bajada] = await Promise.all([page.waitForEvent('download'), page.getByRole('button', { name: 'Bajar lo cargado' }).click()]);
  const texto = readFileSync(await bajada.path(), 'utf8');
  expect(texto).toBe('\uFEFFnombre;dias;valor;unidad\r\nene 27;30;300;kWh\r\nfeb 27;33;280,5;kWh\r\n');
  const antes = await salida(page).innerText();
  await page.getByRole('button', { name: 'Vaciar' }).click();
  await subir(page, texto, bajada.suggestedFilename());
  await expect(page.locator('#arch-msg')).toContainText('Leí 2 datos');
  // lo mismo que antes, más el aviso de que un archivo sin fechas va en su orden
  const aviso = salida(page).locator('.nota', { hasText: 'No hay fechas que entienda' });
  await expect(aviso).toBeVisible();
  await aviso.evaluate((e) => e.remove());
  expect(await salida(page).innerText()).toBe(antes);

  await page.locator('#d-filas summary').click();
  await page.getByRole('button', { name: 'Borrar ene 27' }).click();
  await expect(dato(page, 'Datos')).toHaveText('1');
  await page.getByRole('button', { name: 'Volver al ejemplo' }).click();
  await expect(page.locator('#d-origen')).toContainText('Datos de ejemplo');
  await expect(dato(page, 'Datos')).toHaveText('12');
});

test('panel y batería: la cuenta, y una entrada mala no deja un resultado viejo', async ({ page }) => {
  await page.getByRole('button', { name: 'Panel y batería' }).click();
  await expect(dato(page, 'Panel, como mínimo')).toHaveText('29 W');
  await expect(dato(page, 'Batería, como mínimo')).toHaveText('267 Wh');
  await expect(page.locator('#s-salida')).toContainText('60 ÷ (3 × 0,7) = 28,6 W');
  await expect(page.locator('#s-salida')).toContainText('A 12 V son unos 22,2 Ah.');
  await page.getByLabel('Horas de sol pleno').fill('20');
  await expect(page.locator('#s-salida')).toHaveText('Horas de sol pleno por día: poné un número mayor que 0 y hasta 12.');
});

test('lo que viene de un archivo se ve como texto', async ({ page }) => {
  const trampa = '<img src=x onerror="document.title=1">';
  await subir(page, `fecha;que;valor;unidad\n2026-01-01;${trampa};1;<b>V</b>\n`, '<i>x</i>.csv');
  await expect(page.locator('#d-origen')).toHaveText('Archivo: <i>x</i>.csv');
  await expect(salida(page).getByRole('heading', { name: 'Gráfico (<b>V</b>)' })).toBeVisible();
  await page.locator('#d-filas summary').click();
  await expect(page.locator('#d-lista')).toContainText(trampa);
  await subir(page, `nombre;valor\n${trampa};1\nb;x\n`);
  await expect(page.locator('img, b i, #d-salida b:has-text("V")')).toHaveCount(0);
  await expect(page).toHaveTitle('Analizar mis datos');
});

// El ancho de la letra cambia de una compu a otra: con nombres anchos (M) tampoco se pueden pisar.
for (const nombre of ['medición número ', 'MMMMM']) test(`muchos datos: no se pisan las etiquetas y no se traba («${nombre.trim()}»)`, async ({ page }) => {
  const filas = Array.from({ length: 20000 }, (_, i) => `${nombre}${i};${20 + (i % 7)}`).join('\n');
  await subir(page, filas);
  await expect(dato(page, 'Datos')).toHaveText('20.000', { timeout: 5000 });
  const cajas = await salida(page).locator('svg text[text-anchor="middle"]').evaluateAll((t) => t.map((x) => x.getBoundingClientRect()).map((r) => [r.left, r.right]));
  expect(cajas.length).toBeGreaterThan(1);
  cajas.slice(1).forEach((c, i) => expect(c[0]).toBeGreaterThanOrEqual(cajas[i][1]));
});

for (const esquema of ['light', 'dark'] as const) {
  test(`a 360 px no desborda (${esquema})`, async ({ page }) => {
    await page.emulateMedia({ colorScheme: esquema });
    await page.setViewportSize({ width: 360, height: 780 });
    await subir(page, `nombre;valor\n${'un_nombre_larguísimo_sin_espacios'.repeat(4)};123456789012\nb;1\nc;2\n`);
    await page.locator('#d-filas summary').click();
    await sinDesborde(page);
    await page.getByRole('button', { name: 'Panel y batería' }).click();
    await sinDesborde(page);
  });
}

test('se usa entera con el teclado, con foco visible', async ({ page }) => {
  const enfocar = async (donde: ReturnType<Page['locator']>) => {
    for (let i = 0; i < 40 && !(await donde.evaluate((e) => e === document.activeElement)); i++) await page.keyboard.press('Tab');
    await expect(donde).toBeFocused();
  };
  await enfocar(page.locator('#archivo'));
  await expect(page.locator('label[for=archivo]')).toHaveCSS('outline-style', 'solid');
  const [selector] = await Promise.all([page.waitForEvent('filechooser'), page.keyboard.press('Enter')]);
  await selector.setFiles(archivo('a;1\nb;2\n'));
  await expect(dato(page, 'Datos')).toHaveText('2');
  await enfocar(page.getByLabel('Mes'));
  await expect(page.getByLabel('Mes')).toHaveCSS('outline-style', 'solid');
  await page.keyboard.type('ene');
  await page.keyboard.press('Tab');
  await page.keyboard.type('100');
  await page.keyboard.press('Enter');
  await expect(page.locator('#d-origen')).toHaveText('Lo que cargaste');
  await enfocar(page.locator('#d-filas summary'));
  await page.keyboard.press('Enter');
  await enfocar(page.getByRole('button', { name: 'Borrar ene' }));
  await page.keyboard.press('Enter');
  await expect(salida(page)).toContainText('No hay datos');
  await page.keyboard.press('Shift+Tab');
  await page.goto(URL_HERRAMIENTA);
  await enfocar(page.getByRole('button', { name: 'Panel y batería' }));
  await page.keyboard.press('Enter');
  await expect(page.locator('#s-salida')).toContainText('La cuenta');
});

test('mediciones fechadas: el eje va a escala del tiempo y en números redondos', async ({ page }) => {
  const filas = [1, 2, 3, 4, 5, 6, 7].map((d) => `2026-01-0${d};${9 + d},3`).concat('2026-07-20;17,1');
  await subir(page, `fecha;valor\n${filas.join('\n')}`);
  const x = await salida(page).locator('svg circle').evaluateAll((c) => c.map((e) => Number(e.getAttribute('cx'))));
  expect((x[7] - x[0]) / (x[1] - x[0])).toBeCloseTo(200, 0);
  await expect(salida(page).locator('svg text', { hasText: '20/07/26' })).toHaveCount(1);
  const marcas = await salida(page).locator('svg text:not([text-anchor])').allTextContents();
  expect(marcas).toEqual(['10', '12', '14', '16', '18']);
});

for (const ancho of [360, 1100]) {
  test(`el tipo de batería se lee entero a ${ancho} px`, async ({ page }) => {
    await page.setViewportSize({ width: ancho, height: 780 });
    await page.getByRole('button', { name: 'Panel y batería' }).click();
    const sobra = await page.locator('#s-t').evaluate((s: HTMLSelectElement) => {
      const lapiz = document.createElement('canvas').getContext('2d')!;
      lapiz.font = getComputedStyle(s).font;
      return s.clientWidth - 40 - Math.max(...[...s.options].map((o) => lapiz.measureText(o.text).width));
    });
    expect(sobra).toBeGreaterThanOrEqual(0);
  });
}

test('valores grandes muy parecidos: el eje y el resumen no los redondean', async ({ page }) => {
  await subir(page, 'fecha;que;valor;unidad\n2026-01-01;red;1000,01;Hz\n2026-01-02;red;1000,02;Hz\n2026-01-03;red;1000,03;Hz');
  await expect(dato(page, 'Mínimo')).toHaveText('1.000,01 Hz');
  await expect(dato(page, 'Máximo')).toHaveText('1.000,03 Hz');
  const marcas = await salida(page).locator('svg text:not([text-anchor])').allTextContents();
  expect(marcas.length).toBeGreaterThan(1);
  expect(new Set(marcas).size).toBe(marcas.length);
});
