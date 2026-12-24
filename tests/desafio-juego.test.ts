// Reglas de "Ponete a prueba" (PROGRESO-V2 §6 y §7, puntos 12 y 13).
import { describe, expect, it } from 'vitest';
import { elegirDesafio, elegirRonda, elegirSimulacro, areaDe, CLAVE_PARA_PRUEBA } from '../src/desafio/seleccion';
import { avisoDeTiempo, restante, reloj } from '../src/desafio/reloj';
import { corregir, crearSimulacro, entregar, guardarSimulacro, leerSimulacro, vencido, type Deposito } from '../src/desafio/simulacro';
import { resumenJuego } from '../src/desafio/resumen';
import { diaLocal } from '../src/progreso/fechas';
import { esquemaProgreso, progresoVacio } from '../src/progreso/esquema';
import { registrarSimulacro } from '../src/progreso/acciones';
import type { PreguntaBanco } from '../src/desafio/tipos';
import type { Catalogo } from '../src/progreso/tipos';

const AREAS = ['a', 'b', 'c', 'd', 'e', 'f'];
const pregunta = (area: string, n: number, tema = 'uno'): PreguntaBanco => ({
  id: `${area}/${tema}#q-${n}`, dif: 0, p: '¿?', o: ['1', '2', '3', '4'], c: (n % 4) as 0 | 1 | 2 | 3, x: 'porque sí', f: 'x',
});
const banco = (areas = AREAS, porArea = 8) => areas.flatMap((a) => Array.from({ length: porArea }, (_, i) => pregunta(a, i)));
const ids = (xs: PreguntaBanco[]) => xs.map((q) => q.id);

describe('12. desafío del día', () => {
  const b = banco();
  it('mismo día, mismas 5 aunque el banco venga en otro orden', () => {
    expect(ids(elegirDesafio([...b].reverse(), '2026-03-10'))).toEqual(ids(elegirDesafio(b, '2026-03-10')));
    expect(elegirDesafio(b, '2026-03-10')).toHaveLength(5);
  });
  it('otro día, otra selección', () => {
    expect(ids(elegirDesafio(b, '2026-03-11'))).not.toEqual(ids(elegirDesafio(b, '2026-03-10')));
  });
  it('23:59 y 00:01 locales son días distintos', () => {
    expect(diaLocal(new Date('2026-03-10T23:59:00-03:00'))).not.toBe(diaLocal(new Date('2026-03-11T00:01:00-03:00')));
  });
  it('con 5 áreas o más, 5 áreas distintas', () => {
    for (let d = 10; d < 30; d++) expect(new Set(elegirDesafio(b, `2026-03-${d}`).map(areaDe)).size).toBe(5);
  });
  it('con pocas áreas completa igual, y con menos de 5 preguntas no hay desafío', () => {
    expect(elegirDesafio(banco(['a', 'b']), '2026-03-10')).toHaveLength(5);
    expect(elegirDesafio(banco(['a'], 4), '2026-03-10')).toEqual([]);
  });
  it('congelado: agregar preguntas no cambia nada, y un id que ya no existe se reemplaza', () => {
    const hoy = ids(elegirDesafio(b, '2026-03-10'));
    const mas = [...b, ...banco(['g', 'h', 'i'], 20)];
    expect(ids(elegirDesafio(mas, '2026-03-10', hoy))).toEqual(hoy);
    const sinUna = b.filter((q) => q.id !== hoy[2]);
    const nuevo = ids(elegirDesafio(sinUna, '2026-03-10', hoy));
    expect(nuevo).toHaveLength(5);
    expect(nuevo).toEqual(expect.arrayContaining(hoy.filter((x) => x !== hoy[2])));
    expect(nuevo).not.toContain(hoy[2]);
  });
  it('el área explícita del ejemplo pisa la de la carpeta', () => {
    expect(areaDe({ ...pregunta('ejemplo', 1), area: 'analisis-datos' })).toBe('analisis-datos');
    expect(CLAVE_PARA_PRUEBA).toBe('campus:desafio');
  });
});

describe('trivia y simulacro: reparto', () => {
  const b = banco(['a', 'b', 'c'], 10);
  const vistas = (xs: PreguntaBanco[]) => xs.map(areaDe).reduce<Record<string, number>>((m, a) => ({ ...m, [a]: (m[a] ?? 0) + 1 }), {});
  it('parejo por área y sin repetidas', () => {
    const r = elegirRonda(b, { cantidad: 10, semilla: 1 }, {});
    expect(new Set(ids(r)).size).toBe(10);
    expect(Object.values(vistas(r)).sort()).toEqual([3, 3, 4]);
  });
  it('filtra por áreas y por tema, y si hay menos usa las que hay', () => {
    expect(new Set(elegirRonda(b, { areas: ['b'], cantidad: 20, semilla: 1 }, {}).map(areaDe))).toEqual(new Set(['b']));
    expect(elegirRonda(b, { areas: ['b'], cantidad: 20, semilla: 1 }, {})).toHaveLength(10);
    expect(elegirRonda(b, { tema: 'c/uno', cantidad: 10, semilla: 1 }, {}).every((q) => q.id.startsWith('c/uno#'))).toBe(true);
  });
  it('primero las falladas la última vez, después las nunca vistas', () => {
    const previo = (r: 'acierto' | 'error') => ({ intentos: 1, aciertos: r === 'acierto' ? 1 : 0, ultimoResultado: r, ultimoEn: '2026-01-01T00:00:00.000Z' });
    const hechas = Object.fromEntries(b.filter((q) => areaDe(q) === 'a').map((q, i) => [q.id, previo(i === 7 ? 'error' : i < 6 ? 'acierto' : 'acierto')]));
    delete hechas['a/uno#q-9'];
    expect(ids(elegirRonda(b, { areas: ['a'], cantidad: 2, semilla: 5 }, hechas)).sort()).toEqual(['a/uno#q-7', 'a/uno#q-9']);
  });
  it('el simulacro reparte parejo y no depende del historial', () => {
    const r = elegirSimulacro(b, { cantidad: 20, semilla: 3 });
    expect(new Set(ids(r)).size).toBe(20);
    expect(Object.values(vistas(r)).sort()).toEqual([6, 7, 7]);
    expect(ids(elegirSimulacro(b, { cantidad: 20, semilla: 3 }))).toEqual(ids(r));
  });
});

describe('reloj', () => {
  it('cuenta contra la hora de vencimiento y nunca da negativo', () => {
    expect(restante(20_000, 0)).toBe(20);
    expect(restante(20_000, 19_001)).toBe(1);
    expect(restante(20_000, 90_000)).toBe(0);
    expect(reloj(905)).toBe('15:05');
  });
  it('avisa al cruzar los 5 minutos, el minuto y el final; no cada segundo', () => {
    expect(avisoDeTiempo(302, 301)).toBe('');
    expect(avisoDeTiempo(301, 300)).toContain('5 minutos');
    expect(avisoDeTiempo(300, 299)).toBe('');
    expect(avisoDeTiempo(400, 200)).toContain('5 minutos');
    expect(avisoDeTiempo(61, 59)).toContain('1 minuto');
    expect(avisoDeTiempo(1, 0)).toContain('Se terminó');
  });
});

const depositoEnMemoria = (): Deposito & { datos: Map<string, string> } => {
  const datos = new Map<string, string>();
  return { datos, getItem: (k) => datos.get(k) ?? null, setItem: (k, v) => void datos.set(k, v), removeItem: (k) => void datos.delete(k) };
};

describe('13. simulacro', () => {
  const b = banco(['a', 'b'], 10);
  const T0 = Date.parse('2026-03-10T13:00:00-03:00');
  const nuevo = () => crearSimulacro(elegirSimulacro(b, { cantidad: 10, semilla: 1 }), 15, T0);

  it('se guarda y se retoma; lo que se guarda no dice cuál era la correcta', () => {
    const d = depositoEnMemoria();
    const s = nuevo();
    guardarSimulacro(d, s);
    expect(leerSimulacro(d)).toEqual(s);
    expect(Object.keys(JSON.parse(d.datos.get('campus:simulacro')!)).sort()).toEqual(['empezoEn', 'ids', 'marcadas', 'minutos', 'respuestas', 'venceEn']);
    d.setItem('campus:simulacro', '{"ids":3}');
    expect(leerSimulacro(d)).toBeNull();
  });

  it('corrige: puntaje, por área, en blanco, y temas a repasar de más a menos errores', () => {
    const s = nuevo();
    const porId = new Map(b.map((q) => [q.id, q]));
    s.ids.forEach((id, i) => { const c = porId.get(id)!.c; if (i < 6) s.respuestas[id] = c; else if (i < 8) s.respuestas[id] = (c + 1) % 4; });
    const r = corregir(s, porId, T0 + 65_000, 'usuario');
    expect(r.resumen).toMatchObject({ total: 10, aciertos: 6, sinResponder: 2, segundosUsados: 65, minutos: 15, entrega: 'usuario' });
    expect(Object.values(r.resumen.porArea).reduce((n, x) => n + x.total, 0)).toBe(10);
    expect(r.resumen.repasar.sort()).toEqual([...new Set(s.ids.slice(6).map((id) => id.split('#')[0]!))].sort());
    expect(r.respuestas.filter((x) => x.respondida)).toHaveLength(8);
    const p = registrarSimulacro(progresoVacio(), r.resumen, r.respuestas, new Date(T0));
    expect(esquemaProgreso.safeParse(p).success).toBe(true);
  });

  it('vencido con la página cerrada: se entrega una sola vez, con la hora de vencimiento', () => {
    const d = depositoEnMemoria();
    guardarSimulacro(d, nuevo());
    const porId = new Map(b.map((q) => [q.id, q]));
    const s = leerSimulacro(d)!;
    const tarde = T0 + 3_600_000;
    expect(vencido(s, tarde)).toBe(true);
    const primera = entregar(d, s, porId, tarde, 'usuario');
    expect(primera!.resumen).toMatchObject({ entrega: 'tiempo', segundosUsados: 900, en: new Date(s.venceEn).toISOString() });
    expect(entregar(d, s, porId, tarde, 'tiempo')).toBeNull();
    expect(leerSimulacro(d)).toBeNull();
  });
});

describe('resumen para el panel de progreso', () => {
  it('acertadas la última vez sobre vistas, por área, sin preguntas que ya no existen; y proyectos empezados', () => {
    const cat = {
      areas: [{ id: 'a', nombre: 'A', orden: 1, color: '#000', colorOscuro: '#fff', exigeCasoDeGuardia: false }],
      preguntas: [{ id: 'a/uno#q-1', tema: 'a/uno', area: 'a' }, { id: 'a/uno#q-2', tema: 'a/uno', area: 'a' }],
      proyectos: [{ id: 'medir', titulo: 'Medir', area: 'a', magnitud: 'chico', temas: [], pasos: ['s-uno', 's-dos'] }],
    } as unknown as Catalogo;
    const e = (r: 'acierto' | 'error') => ({ intentos: 2, aciertos: 1, ultimoResultado: r, ultimoEn: '2026-01-01T00:00:00.000Z' });
    const p = progresoVacio();
    p.trivia.preguntas = { 'a/uno#q-1': e('acierto'), 'a/uno#q-2': e('error'), 'a/borrado#q-9': e('acierto') };
    p.proyectos = { medir: { hechos: ['s-uno', 's-viejo'], actualizadoEn: '2026-01-01T00:00:00.000Z' }, fantasma: { hechos: ['s-x'], actualizadoEn: '2026-01-01T00:00:00.000Z' } };
    const r = resumenJuego(cat, p);
    expect(r.porArea).toEqual([{ id: 'a', nombre: 'A', bien: 1, vistas: 2 }]);
    expect(r.proyectos).toEqual([{ id: 'medir', titulo: 'Medir', hechos: 1, total: 2 }]);
  });
});
