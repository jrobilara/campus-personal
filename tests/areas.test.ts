// Áreas que te importan (CONTRATO-V3 §1): solo cambian las nuevas sin filtro.
import { afterEach, describe, expect, it, vi } from 'vitest';
import { progresoVacio, type Progreso } from '../src/progreso/esquema';
import { calificarSync, crearPlanificador } from '../src/progreso/fsrs';
import { construirCola, contarParaHoy, nuevasCalificadasHoy, type Cola, type Filtro } from '../src/progreso/repaso';
import { calcularPanel } from '../src/progreso/metricas';
import { leerAjustes } from '../src/progreso/ajustes';
import { diaLocal, finDelDia, sumarDias } from '../src/progreso/fechas';
import type { Catalogo, CatalogoTarjeta } from '../src/progreso/tipos';

const AREAS = ['analisis-datos', 'servidores', 'energia'];
const tarjetas: CatalogoTarjeta[] = AREAS.flatMap((area) => [1, 2, 3, 4, 5, 6].map((n) => ({ id: `${area}/tema#t-${n}`, tema: `${area}/tema`, area })));
const cat: Catalogo = {
  areas: AREAS.map((id, i) => ({ id, nombre: id, orden: i + 1, color: '#000000', colorOscuro: '#ffffff', exigeCasoDeGuardia: false })),
  temas: AREAS.map((a) => ({ id: `${a}/tema`, area: a, titulo: a, orden: 1 })),
  tarjetas, ejercicios: [], casos: [], preguntas: [], proyectos: [],
};
const AHORA = new Date('2026-03-10T13:00:00-03:00');
const ids = (c: { id: string }[]) => c.map((x) => x.id.replace('/tema#t-', ':'));

/** La función de antes de v3, copiada tal cual: la referencia de "sin áreas elegidas, todo igual". */
function colaVieja(c: Catalogo, p: Progreso, ahora: Date, nuevasPorDia: number, filtro: Filtro = {}): Omit<Cola, 'nuevasEnPausa'> {
  const candidatas = c.tarjetas.filter((t) => (!filtro.tema || t.tema === filtro.tema) && (!filtro.area || t.area === filtro.area));
  const fin = finDelDia(ahora).getTime();
  const venc: { t: CatalogoTarjeta; due: number }[] = [];
  const mas: { t: CatalogoTarjeta; due: number }[] = [];
  const nuevas: CatalogoTarjeta[] = [];
  for (const t of candidatas) {
    const e = p.tarjetas[t.id];
    if (!e) { nuevas.push(t); continue; }
    const due = new Date(e.card.dueAt).getTime();
    if (due <= ahora.getTime()) venc.push({ t, due });
    else if (due <= fin) mas.push({ t, due });
  }
  const orden = (a: { due: number }, b: { due: number }) => a.due - b.due;
  venc.sort(orden);
  mas.sort(orden);
  const limite = filtro.tema ? Infinity : Math.max(0, nuevasPorDia - nuevasCalificadasHoy(p, ahora));
  const entran = limite === Infinity ? nuevas : nuevas.slice(0, limite);
  return { vencidas: venc.map((x) => x.t), masTarde: mas.map((x) => x.t), nuevas: entran, nuevasFuera: nuevas.length - entran.length };
}

async function calificadas(idsTarjetas: string[], cuando: Date, p = progresoVacio()) {
  const plan = await crearPlanificador();
  return idsTarjetas.reduce((q, id) => calificarSync(plan, q, id, 3, cuando), p);
}
const variosProgresos = async () => [
  progresoVacio(),
  await calificadas(['analisis-datos/tema#t-1', 'energia/tema#t-1'], AHORA),
  await calificadas(['servidores/tema#t-1', 'servidores/tema#t-2', 'energia/tema#t-3'], sumarDias(AHORA, -30)),
  await calificadas(['energia/tema#t-6'], new Date(AHORA.getTime() - 60_000)),
];

describe('construirCola con áreas', () => {
  it('sin áreas elegidas es idéntica a la de antes, con y sin filtro y con varios límites', async () => {
    for (const p of await variosProgresos()) {
      for (const n of [0, 2, 5, 10, 50]) {
        for (const f of [{}, { area: 'energia' }, { tema: 'servidores/tema' }]) {
          const { nuevasEnPausa, ...nueva } = construirCola(cat, p, AHORA, n, f, {});
          expect(nueva).toEqual(colaVieja(cat, p, AHORA, n, f));
          expect(nuevasEnPausa).toBe(0);
          expect(construirCola(cat, p, AHORA, n, f).nuevas).toEqual(nueva.nuevas);
        }
      }
    }
  });

  it('áreas en Primero: una por área y por vuelta, en el orden de las áreas; después las normales', () => {
    const c = construirCola(cat, progresoVacio(), AHORA, 50, {}, { energia: 'primero', servidores: 'primero' });
    expect(ids(c.nuevas).slice(0, 4)).toEqual(['servidores:1', 'energia:1', 'servidores:2', 'energia:2']);
    expect(ids(c.nuevas).slice(12)).toEqual([1, 2, 3, 4, 5, 6].map((n) => `analisis-datos:${n}`));
    expect(c.nuevas).toHaveLength(18);
  });

  it('el límite del día se llena primero con lo elegido', () => {
    const c = construirCola(cat, progresoVacio(), AHORA, 3, {}, { energia: 'primero' });
    expect(ids(c.nuevas)).toEqual(['energia:1', 'energia:2', 'energia:3']);
    expect(c.nuevasFuera).toBe(15);
  });

  it('la vuelta sigue donde quedó: calificando de a una, las áreas se alternan', async () => {
    const areas = { energia: 'primero', servidores: 'primero' } as const;
    let p = progresoVacio();
    const orden: string[] = [];
    for (let i = 0; i < 6; i++) {
      const actual = construirCola(cat, p, AHORA, 6, {}, areas).nuevas[0]!;
      orden.push(actual.area);
      p = await calificadas([actual.id], AHORA, p);
    }
    expect(orden).toEqual(['servidores', 'energia', 'servidores', 'energia', 'servidores', 'energia']);
  });

  it('Pausa no entra ni cuenta, pero sus vencidas salen', async () => {
    const p = await calificadas(['energia/tema#t-1'], sumarDias(AHORA, -30));
    const c = construirCola(cat, p, AHORA, 2, {}, { energia: 'pausa' });
    expect(ids(c.vencidas)).toEqual(['energia:1']);
    expect(c.nuevas.every((t) => t.area !== 'energia')).toBe(true);
    expect(c.nuevasFuera).toBe(10); // 12 de las otras dos áreas, entran 2
    expect(c.nuevasEnPausa).toBe(5);
    expect(contarParaHoy(c)).toBe(3);
  });

  it('todo en pausa: no entra ninguna nueva', () => {
    const c = construirCola(cat, progresoVacio(), AHORA, 10, {}, { 'analisis-datos': 'pausa', servidores: 'pausa', energia: 'pausa' });
    expect([c.nuevas.length, c.nuevasFuera, c.nuevasEnPausa]).toEqual([0, 0, 18]);
  });

  it('con filtro de tema o de área, todo como hoy, aunque el área esté en pausa', () => {
    const areas = { energia: 'pausa', servidores: 'primero' } as const;
    for (const f of [{ area: 'energia' }, { tema: 'energia/tema' }, { area: 'analisis-datos' }]) {
      const { nuevasEnPausa, ...c } = construirCola(cat, progresoVacio(), AHORA, 4, f, areas);
      expect(c).toEqual(colaVieja(cat, progresoVacio(), AHORA, 4, f));
      expect(nuevasEnPausa).toBe(0);
    }
  });

  it('el panel cuenta lo mismo que la cola', async () => {
    const panel = await calcularPanel(cat, progresoVacio(), AHORA, 50, { energia: 'pausa' });
    expect(panel.paraHoy.nuevas).toBe(12);
    expect(diaLocal(AHORA)).toBe('2026-03-10');
  });
});

describe('ajustes: áreas', () => {
  afterEach(() => vi.unstubAllGlobals());
  const con = (guardado: string) => vi.stubGlobal('localStorage', { getItem: () => guardado });

  it('lee primero y pausa; lo desconocido se ignora', () => {
    con(JSON.stringify({ areas: { energia: 'primero', ia: 'pausa', soporte: 'normal', redes: 'urgente', x: 3 } }));
    expect(leerAjustes().areas).toEqual({ energia: 'primero', ia: 'pausa' });
  });
  it('sin áreas o con un valor que no es un objeto, queda vacío', () => {
    for (const x of ['{}', '{"areas":null}', '{"areas":["primero"]}', '{"areas":"primero"}', 'roto{']) {
      con(x);
      expect(leerAjustes().areas, x).toEqual({});
    }
  });
});
