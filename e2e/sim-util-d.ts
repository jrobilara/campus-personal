// Utilidades de los e2e de los simuladores del paquete D (/ejemplo/simuladores-d/).
import { expect, type Locator, type Page } from '@playwright/test';
import { escalaLog, indiceEn } from '../src/simuladores/circuito/formato';

export { control, figura, lectura, fijar } from './sim-util-e';

const errores = new WeakMap<Page, string[]>();
export async function abrir(page: Page, letra = 'd') {
  const e: string[] = [];
  errores.set(page, e);
  page.on('pageerror', (x) => e.push(x.message));
  page.on('console', (m) => { if (m.type() === 'error') e.push(m.text()); });
  await page.goto(`ejemplo/simuladores-${letra}/`);
  await page.addStyleTag({ content: 'astro-dev-toolbar, vite-error-overlay { display: none !important; }' });
}
export const sinErrores = (page: Page) => expect(errores.get(page)).toEqual([]);

/** Mueve un slider logarítmico (SliderLog) a un valor de su escala. */
export const fijarLog = (fig: Locator, clave: string, valor: number, min: number, max: number) =>
  fig.locator(`[data-control="${clave}"]`).fill(String(indiceEn(escalaLog(min, max), valor)));

/** A 320 y 390 px nada desborda: ni la página ni la figura. */
export async function sinDesborde(page: Page, figuras: Locator[]) {
  for (const width of [320, 390]) {
    await page.setViewportSize({ width, height: 780 });
    for (const f of figuras) {
      expect(await f.evaluate((el) => el.scrollWidth - el.clientWidth), `figura a ${width} px`).toBeLessThanOrEqual(0);
    }
    expect(await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth), `página a ${width} px`).toBeLessThanOrEqual(0);
  }
}
