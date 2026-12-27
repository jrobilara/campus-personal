// Contenido de los problemas (CONTRATO-V3 §3): esquema, I28, rutas reservadas y catálogo.
import { describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { parse } from 'yaml';
import { esquemaArea, esquemaProblema, esquemaProyecto, type ProblemaReal } from '../src/contenido/esquemas';
import { problemasQueSeVen, RUTAS_RESERVADAS, verificarMundo, type EntradaProblema, type MundoContenido } from '../src/contenido/integridad';
import { armarCatalogo } from '../src/contenido/datos-islas';
import { expandirCatalogo } from '../src/progreso/catalogo-cliente';
import { unirCatalogos } from '../src/progreso/importar';
import { NOMBRES_SIMULADORES } from '../src/simuladores/props';
import { temaReal } from './helpers';

const crudo = () => parse(readFileSync(resolve(import.meta.dirname, '../src/content/problemas/ejemplo-heladera-sin-luz.yaml'), 'utf8')) as Record<string, any>;
const datos = (): ProblemaReal => esquemaProblema.parse(crudo());
/** Las áreas publicadas de verdad: las del fixture son solo las de v1. */
const cargarAreas = () => (parse(readFileSync(resolve(import.meta.dirname, '../src/content/areas.yaml'), 'utf8')) as unknown[]).map((a) => esquemaArea.parse(a));
const TEMA = 'energia/almacenamiento-de-energia';
const OTRO = 'servidores/colas';

const entrada = (cambios: Partial<ProblemaReal> = {}, id = 'corte-de-luz'): EntradaProblema => ({
  id, archivo: `src/content/problemas/${id}.yaml`, data: { ...datos(), ejemplo: false, ...cambios },
});
const mundo = (problema: EntradaProblema): MundoContenido => {
  const a = temaReal(TEMA);
  const b = temaReal(OTRO);
  return {
    areas: cargarAreas(), temas: [a.tema, b.tema], practicas: [a.practica, b.practica], problemas: [problema],
    cobertura: { visibles: cargarAreas().map((x) => x.id), trivia: [], proyectos: [], profundizadas: [], materias: false, final: false },
  };
};
const i28 = (p: EntradaProblema, estricto = false) =>
  verificarMundo(mundo(p), { estricto, simuladores: NOMBRES_SIMULADORES }).filter((x) => x.regla === 'I28');

describe('esquemaProblema', () => {
  it('el de ejemplo valida y es de ejemplo', () => expect(datos().ejemplo).toBe(true));
  const malos: [string, (x: Record<string, any>) => void][] = [
    ['titulo', (x) => { x.titulo = 'a'.repeat(91); }],
    ['resumen', (x) => { x.resumen = 'corto'; }],
    ['resumen', (x) => { x.resumen = 'a'.repeat(201); }],
    ['temas', (x) => { x.temas = []; }],
    ['temas', (x) => { x.temas = [TEMA, TEMA]; }],
    ['minutos', (x) => { x.minutos = 9; }],
    ['minutos', (x) => { x.minutos = 21; }],
    ['caso', (x) => { x.caso = 'a'.repeat(901); }],
    ['datos', (x) => { x.datos = [x.datos[0]]; }],
    ['pistas', (x) => { x.pistas = ['una', 'dos']; }],
    ['salidas', (x) => { x.salidas = x.salidas.slice(0, 2); }],
    ['salidas', (x) => { delete x.salidas[0].cuesta; }],
    ['ideaDeFondo', (x) => { x.ideaDeFondo = 'a'.repeat(301); }],
    ['seguridad', (x) => { delete x.seguridad; }],
    ['fuentes', (x) => { x.fuentes = []; }],
    ['fuentes', (x) => { x.fuentes = [x.fuentes[0], x.fuentes[0]]; }],
    ['', (x) => { x.sobra = 1; }],
  ];
  it.each(malos)('rechaza %s mal formado', (campo, romper) => {
    const x = crudo();
    romper(x);
    const r = esquemaProblema.safeParse(x);
    expect(r.success).toBe(false);
    if (!r.success) expect(r.error.issues.map((i) => i.path.map(String).join('.')).join()).toContain(campo);
  });
});

describe('I28', () => {
  const sano = entrada();
  it('el caso sano pasa', () => expect([i28(sano), i28(sano, true)]).toEqual([[], []]));
  const rotos: [string, EntradaProblema, RegExp][] = [
    ['slug', entrada({}, 'Corte_de_Luz'), /kebab-case/],
    ['área que no existe', entrada({ area: 'no-existe' }), /área "no-existe" no existe/],
    ['tema que no existe', entrada({ temas: [TEMA, 'energia/fantasma'] }), /"energia\/fantasma" no existe/],
    ['ningún tema de su área', entrada({ temas: [OTRO] }), /al menos un tema/],
    ['otroCaso sin área', entrada({ otroCaso: { ...datos().otroCaso, area: 'no-existe' } }), /"no-existe" no existe/],
    ['otroCaso de la misma área', entrada({ otroCaso: { ...datos().otroCaso, area: 'energia' } }), /otra área/],
    ['fuente citada que no está', entrada({ salidas: datos().salidas.map((s) => ({ ...s, fuente: 'nadie' })) }), /"nadie" no es una fuente principal/],
    ['fuente citada que es "para ver más"', entrada({ fuentes: [...datos().fuentes, { ...datos().fuentes[0]!, id: 'video', verMas: true }], datos: [...datos().datos, { texto: 'x', fuente: 'video' }] }), /"video" no es una fuente principal/],
    ['fuente principal sin usar', entrada({ fuentes: [...datos().fuentes, { ...datos().fuentes[0]!, id: 'sobra' }] }), /"sobra" nunca se usa/],
  ];
  it.each(rotos)('%s: es error, en estricto y sin él', (_n, roto, mensaje) => {
    for (const e of [false, true]) {
      const p = i28(roto, e);
      expect(p.map((x) => x.mensaje).join('\n')).toMatch(mensaje);
      expect(p.every((x) => x.severidad === 'error')).toBe(true);
    }
  });
});

describe('lo que se ve y lo que viaja', () => {
  it('un problema con un tema o un área ocultos no se ve', () => {
    const p = entrada({ temas: [TEMA, OTRO] });
    expect(problemasQueSeVen([p], new Set(['energia']), new Set([TEMA, OTRO]))).toHaveLength(1);
    expect(problemasQueSeVen([p], new Set(['energia']), new Set([TEMA]))).toHaveLength(0);
    expect(problemasQueSeVen([p], new Set(['servidores']), new Set([TEMA, OTRO]))).toHaveLength(0);
    expect(problemasQueSeVen([], new Set(), new Set())).toEqual([]);
  });
  it('el catálogo lleva id, título, área y minutos, y sin problemas va vacío', () => {
    const c = expandirCatalogo(armarCatalogo({ areas: cargarAreas(), temas: [], proyectos: [], problemas: [entrada()] }));
    expect(c.problemas).toEqual([{ id: 'corte-de-luz', titulo: datos().titulo, area: 'energia', minutos: 15 }]);
    const vacio = expandirCatalogo(armarCatalogo({ areas: cargarAreas(), temas: [], proyectos: [], problemas: [] }));
    expect(vacio.problemas).toEqual([]);
    expect(unirCatalogos(vacio, c).problemas).toEqual(c.problemas);
    // un catalogo.json guardado sin conexión por la versión anterior no trae problemas
    expect(expandirCatalogo({ areas: [], temas: [], proyectos: [] }).problemas).toEqual([]);
  });
  it('rutas reservadas', () => expect(RUTAS_RESERVADAS).toContain('problemas'));
  it('I20: un proyecto no puede llamarse inventar, mio ni empezar con mio-', () => {
    const proyecto = esquemaProyecto.parse(parse(readFileSync(resolve(import.meta.dirname, '../src/content/proyectos/ejemplo-medir-latencia.yaml'), 'utf8')));
    const con = (id: string) => verificarMundo(
      { ...mundo(entrada()), proyectos: [{ id, archivo: `${id}.yaml`, data: { ...proyecto, ejemplo: false, temas: [TEMA], area: 'energia' } }] },
      { estricto: false, simuladores: NOMBRES_SIMULADORES },
    ).filter((x) => x.regla === 'I20');
    for (const id of ['inventar', 'mio', 'mio-ventilador']) expect(con(id).map((x) => x.mensaje).join(), id).toMatch(/reservado/);
    for (const id of ['mioscopio', 'inventario']) expect(con(id), id).toEqual([]);
  });
});
