import { expect, test, type Locator, type Page } from '@playwright/test';
import { hidratada } from './hidratada';

// Pasada de teclado, control por control, por los simuladores de /ejemplo/simuladores-{d,e,f}/:
// se llega a cada uno con Tab, el foco se ve, se puede operar y el foco no se pierde.
test.setTimeout(400_000);

const SELECTOR = 'input, select, button, a[href], [tabindex]:not([tabindex="-1"])';

const activo = (page: Page) => page.evaluate(() => {
  const el = document.activeElement as HTMLElement | null;
  if (!el || el === document.body) return null;
  const s = getComputedStyle(el);
  return {
    marca: el.dataset.tec ?? null,
    visible: (s.outlineStyle !== 'none' && parseFloat(s.outlineWidth) > 0) || s.boxShadow !== 'none',
  };
});

/** Numera los controles habilitados de la figura y los recorre con Tab. */
async function recorrer(page: Page, fig: Locator, nombre: string, fallas: string[]) {
  const lista = await fig.evaluate((f, sel) => {
    const els = [...f.querySelectorAll<HTMLElement>(sel)].filter((e) => !(e as HTMLButtonElement).disabled && e.offsetParent !== null);
    els.forEach((e, i) => { e.dataset.tec = String(i); });
    return els.map((e) => ({
      tipo: e.tagName === 'INPUT' ? (e as HTMLInputElement).type : e.tagName.toLowerCase(),
      id: e.dataset.control ?? e.getAttribute('aria-label') ?? e.textContent?.trim().slice(0, 30) ?? '',
    }));
  }, SELECTOR);
  if (!lista.length) return;
  await fig.locator('[data-tec="0"]').focus();
  // foco puesto por teclado: ir y volver, para que se aplique :focus-visible
  await page.keyboard.press('Tab');
  await page.keyboard.press('Shift+Tab');
  for (let i = 0; i < lista.length; i++) {
    const a = await activo(page);
    const quien = `${nombre} › ${lista[i]!.tipo} ${lista[i]!.id}`;
    if (a?.marca !== String(i)) { fallas.push(`${quien}: no se llega con Tab en orden (foco en ${a?.marca})`); await fig.locator(`[data-tec="${i}"]`).focus(); }
    else if (!a.visible) fallas.push(`${quien}: el foco no se ve`);
    await page.keyboard.press('Tab');
  }
}

/** Opera cada control con su tecla y comprueba que responde y que el foco sigue en la figura. */
async function operar(page: Page, fig: Locator, nombre: string, fallas: string[]) {
  const total = await fig.locator(SELECTOR).count();
  for (let i = 0; i < total; i++) {
    const loc = fig.locator(SELECTOR).nth(i);
    if (!(await loc.count()) || !(await loc.isVisible()) || !(await loc.isEnabled())) continue;
    // el elemento en sí: al usarlo pueden aparecer otros controles y correrse los índices
    const c = (await loc.elementHandle())!;
    const info = await c.evaluate((e) => {
      const el = e as HTMLElement;
      return {
        tipo: el.tagName === 'INPUT' ? (el as HTMLInputElement).type : el.tagName.toLowerCase(),
        id: el.dataset.control ?? el.getAttribute('aria-label') ?? el.textContent?.trim().slice(0, 30) ?? '',
      };
    });
    const quien = `${nombre} › ${info.tipo} ${info.id}`;
    if (info.tipo === 'a' || info.tipo === 'div' || info.tipo === 'ul') continue; // enlaces y regiones que se deslizan
    await c.focus();
    if (info.tipo === 'range') {
      const antes = await c.inputValue();
      await page.keyboard.press('ArrowRight');
      let despues = await c.inputValue();
      if (despues === antes) { await page.keyboard.press('ArrowLeft'); despues = await c.inputValue(); }
      if (despues === antes) fallas.push(`${quien}: las flechas no cambian el valor`);
      // cinco flechas seguidas tienen que seguir moviéndolo (un redondeo puede trabarlo)
      const [min, max] = await c.evaluate((e) => [Number((e as HTMLInputElement).min), Number((e as HTMLInputElement).max)]);
      const tecla = Number(despues) > (min! + max!) / 2 ? 'ArrowLeft' : 'ArrowRight';
      let previo = despues;
      for (let k = 0; k < 5; k++) {
        await page.keyboard.press(tecla);
        const v = await c.inputValue();
        if (v === previo && Number(v) > min! && Number(v) < max!) { fallas.push(`${quien}: se traba en ${v}`); break; }
        previo = v;
      }
    } else if (info.tipo === 'select') {
      const antes = await c.inputValue();
      await page.keyboard.press('ArrowDown');
      if ((await c.inputValue()) === antes) await page.keyboard.press('ArrowUp');
      if ((await c.inputValue()) === antes) fallas.push(`${quien}: las flechas no cambian la opción`);
    } else if (info.tipo === 'checkbox') {
      const antes = await c.isChecked();
      await page.keyboard.press('Space');
      if ((await c.isChecked()) === antes) fallas.push(`${quien}: la barra no lo marca`);
    } else if (info.tipo === 'text') {
      const antes = await c.inputValue();
      await page.keyboard.press('End');
      await page.keyboard.press('Backspace');
      if ((await c.inputValue()) === antes) fallas.push(`${quien}: no se puede escribir`);
      await page.keyboard.type(antes.slice(-1));
    } else {
      // un botón que se aprieta muchas veces no tiene que soltar el foco
      for (let k = 0; k < 14; k++) await page.keyboard.press('Enter');
    }
    const dentro = await fig.evaluate((f) => f.contains(document.activeElement));
    if (!dentro) fallas.push(`${quien}: el foco se pierde al usarlo`);
  }
}

for (const pagina of ['d', 'e', 'f']) {
  test(`teclado en /ejemplo/simuladores-${pagina}/`, async ({ page }) => {
    await page.goto(`ejemplo/simuladores-${pagina}/`);
    await page.addStyleTag({ content: 'header, nav { position: static !important; }' });
    const figs = page.locator('figure.sim');
    const n = await figs.count();
    expect(n).toBeGreaterThan(10);
    const fallas: string[] = [];
    for (let i = 0; i < n; i++) {
      const fig = figs.nth(i);
      await fig.scrollIntoViewIfNeeded();
      await hidratada(fig);
      const nombre = (await fig.locator('.sim-titulo').count()) ? await fig.locator('.sim-titulo').innerText() : ((await fig.getAttribute('data-simulador')) ?? String(i));
      await recorrer(page, fig, nombre, fallas);
      await operar(page, fig, nombre, fallas);
    }
    expect(fallas).toEqual([]);
  });
}
