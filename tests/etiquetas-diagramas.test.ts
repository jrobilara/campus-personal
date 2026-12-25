import { describe, expect, it } from 'vitest';
import { MAQUINAS } from '../src/simuladores/maquina-estados/motor';
import { armarPlano } from '../src/simuladores/maquina-estados/geometria';

interface Rect { n: string; x0: number; x1: number; y0: number; y1: number }
const seTocan = (a: Rect, b: Rect) => a.x0 < b.x1 && b.x0 < a.x1 && a.y0 < b.y1 && b.y0 < a.y1;

// Ancho aproximado de una letra de 10,5 px; alto de la línea sin el halo.
const LETRA = 5.4, MEDIO_ALTO = 5;

const casos = Object.entries(MAQUINAS).flatMap(([id, def]) => [[id, 'angosto', def] as const, [id, 'ancho', def] as const]);

describe.each(casos)('diagrama %s, dibujo %s', (_id, ancho, def) => {
  const plano = armarPlano(def.diagrama, ancho === 'angosto');
  const etiquetas: Rect[] = plano.flechas.flatMap((f, i) => {
    const t = def.diagrama.flechas[i]!.etiqueta;
    if (!t) return [];
    const m = (t.length * LETRA) / 2;
    return [{ n: `${f.de}>${f.a} «${t}»`, x0: f.etiqueta.x - m, x1: f.etiqueta.x + m, y0: f.etiqueta.y - MEDIO_ALTO, y1: f.etiqueta.y + MEDIO_ALTO }];
  });
  it('ninguna etiqueta queda tapada por una caja ni fuera del dibujo', () => {
    const cajas: Rect[] = plano.cajas.map((c) => ({ n: c.id, x0: c.cx - c.w / 2, x1: c.cx + c.w / 2, y0: c.cy - c.h / 2, y1: c.cy + c.h / 2 }));
    const mal = etiquetas.flatMap((e) => [
      ...cajas.filter((c) => seTocan(e, c)).map((c) => `${e.n} con ${c.n}`),
      ...(e.x0 < 0 || e.x1 > plano.W || e.y0 < 0 || e.y1 > plano.H ? [`${e.n} se sale`] : []),
    ]);
    expect(mal).toEqual([]);
  });
  it('ninguna etiqueta pisa a otra', () => {
    const mal = etiquetas.flatMap((e, i) => etiquetas.slice(i + 1).filter((o) => seTocan(e, o)).map((o) => `${e.n} con ${o.n}`));
    expect(mal).toEqual([]);
  });
});
