import { expect, test } from '@playwright/test';
import { control, figura, fijar, lectura } from './sim-util-e';

// SimBits (CONTRATO-V2 §9.9) en /ejemplo/simuladores-e/.
test.setTimeout(90_000);
let errores: string[] = [];
test.beforeEach(async ({ page }) => {
  errores = [];
  page.on('console', (m) => { if (m.type() === 'error') errores.push(m.text()); });
  page.on('pageerror', (e) => errores.push(e.message));
  await page.goto('ejemplo/simuladores-e/');
});
test.afterEach(() => expect(errores).toEqual([]));

test('entero: -5, tocar un bit con el teclado y sumar con desborde', async ({ page }) => {
  const fig = await figura(page, 'Bits: entero');
  await expect(lectura(fig, 'binario')).toHaveText('11111011');
  await expect(lectura(fig, 'hex')).toHaveText('FB');
  await expect(lectura(fig, 'sin-signo')).toHaveText('251');
  await expect(lectura(fig, 'con-signo')).toHaveText('-5');
  await fig.locator('[data-bit="2"]').focus();
  await page.keyboard.press('Space');
  await expect(lectura(fig, 'con-signo')).toHaveText('-1');
  await fijar(fig, 'valor', 100);
  await fig.getByLabel('Sumarle otro número').check();
  await fijar(fig, 'sumando', 50);
  await expect(lectura(fig, 'resultado')).toHaveText('-106');
  await expect(lectura(fig, 'desborde')).toHaveText('sí');
});

test('flotante: 0,1 y -6,5', async ({ page }) => {
  const fig = await figura(page, 'Bits: flotante');
  await expect(lectura(fig, 'binario')).toHaveText('00111101110011001100110011001101');
  await expect(lectura(fig, 'exponente')).toHaveText('-4');
  await expect(lectura(fig, 'guardado')).toHaveText('0,10000000149');
  await control(fig, 'valor').fill('-6,5');
  await expect(lectura(fig, 'binario')).toHaveText('11000000110100000000000000000000');
  await expect(lectura(fig, 'error')).toHaveText('0');
});

test('subred: /26 y /27', async ({ page }) => {
  const fig = await figura(page, 'Bits: subred');
  for (const [clave, valor] of [['mascara', '255.255.255.192'], ['red', '192.168.10.64'], ['broadcast', '192.168.10.127'], ['primero', '192.168.10.65'], ['ultimo', '192.168.10.126'], ['hosts', '62']]) {
    await expect(lectura(fig, clave!)).toHaveText(valor!);
  }
  await control(fig, 'prefijo').focus();
  await page.keyboard.press('ArrowRight');
  await expect(lectura(fig, 'hosts')).toHaveText('30');
});

test('trama: la A a 9600 y a 115200 con paridad', async ({ page }) => {
  const fig = await figura(page, 'Bits: trama');
  await expect(lectura(fig, 'bits')).toHaveText('0100000101');
  await expect(lectura(fig, 'total-bits')).toHaveText('10');
  await expect(lectura(fig, 'bit-us')).toHaveText('104,17');
  await expect(lectura(fig, 'duracion-us')).toHaveText('1041,7');
  await expect(lectura(fig, 'bytes-por-segundo')).toHaveText('960');
  await control(fig, 'baudios').selectOption('115200');
  await control(fig, 'paridad').selectOption('par');
  await expect(lectura(fig, 'bytes-por-segundo')).toHaveText('10472');
});

for (const ancho of [320, 390]) {
  test(`a ${ancho} px no desborda`, async ({ page }) => {
    await page.setViewportSize({ width: ancho, height: 800 });
    for (const m of ['entero', 'flotante', 'subred', 'trama']) {
      const fig = await figura(page, `Bits: ${m}`);
      expect(await fig.locator('.sim-cuerpo').evaluate((e) => e.scrollWidth <= e.clientWidth), m).toBe(true);
    }
  });
}
