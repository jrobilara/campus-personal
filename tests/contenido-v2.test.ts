// Esquemas nuevos, reglas I16-I27, cobertura, mezcla y datos de las islas (CONTRATO-V2).
import { describe, expect, it } from 'vitest';
import { readFileSync, readdirSync } from 'node:fs';
import { resolve } from 'node:path';
import { parse } from 'yaml';
import {
  esAcademica, esquemaArea, esquemaCobertura, esquemaEjercicio, esquemaMateriaPlan, esquemaPractica, esquemaProyecto, esquemaTema, esquemaTrivia,
  type Cobertura, type MateriaPlan, type Proyecto, type Trivia,
} from '../src/contenido/esquemas';
import { proyectosQueSeVen, RUTAS_RESERVADAS, verificarMundo, type FotoV1, type MundoContenido, type Problema } from '../src/contenido/integridad';
import { conBorrador, leerCobertura } from '../src/contenido/cobertura';
import { armarCatalogo, armarTarjetas, armarTrivia } from '../src/contenido/datos-islas';
import { expandirCatalogo } from '../src/progreso/catalogo-cliente';
import { mezclaEstable } from '../src/lib/mezcla';
import { textoCorto } from '../src/lib/texto-corto';
import { ESQUEMAS_SIMULADORES, NOMBRES_SIMULADORES } from '../src/simuladores/props';
import { cargarAreas, cuerpoBase, temaEjemplo, temaReal } from './helpers';

const RAIZ = resolve(import.meta.dirname, '../src/content');
const leerYaml = (p: string) => parse(readFileSync(resolve(RAIZ, p), 'utf8'));
const proyectoBase = () => structuredClone(leerYaml('proyectos/ejemplo-medir-latencia.yaml')) as Record<string, any>;
const pregunta = (i: number, dificultad = 'basico'): Trivia => esquemaTrivia.parse({
  id: `q-${i}`, pregunta: `¿Pregunta ${i}?`, dificultad, fuente: 'ross', explicacion: 'Porque sí.',
  opciones: [{ texto: 'a', correcta: true }, { texto: 'b' }, { texto: 'c' }, { texto: 'd' }],
});
const opciones = (xs: string[], correctas = 1) => xs.map((texto, i) => ({ texto, correcta: i < correctas }));

describe('esquemas nuevos', () => {
  const ordenar = { id: 'e-o', tipo: 'ordenar', enunciado: 'x', pasos: ['a', 'b', 'c'], explicacion: 'y' };
  const emparejar = { id: 'e-p', tipo: 'emparejar', enunciado: 'x', pares: [{ izquierda: 'a', derecha: '1' }, { izquierda: 'b', derecha: '2' }, { izquierda: 'c', derecha: '3' }], explicacion: 'y' };
  it('ordenar: válido; menos de 3 pasos o repetidos, no', () => {
    expect(esquemaEjercicio.safeParse(ordenar).success).toBe(true);
    expect(esquemaEjercicio.safeParse({ ...ordenar, pasos: ['a', 'b'] }).success).toBe(false);
    expect(esquemaEjercicio.safeParse({ ...ordenar, pasos: ['a', 'b', 'A'] }).success).toBe(false);
  });
  it('emparejar: válido; $ en un derecha, o derechas repetidas, no', () => {
    expect(esquemaEjercicio.safeParse(emparejar).success).toBe(true);
    const con = (derecha: string) => ({ ...emparejar, pares: [...emparejar.pares.slice(0, 2), { izquierda: 'c', derecha }] });
    expect(esquemaEjercicio.safeParse(con('$x$')).success).toBe(false);
    expect(esquemaEjercicio.safeParse(con('1')).success).toBe(false);
    expect(esquemaEjercicio.safeParse({ ...emparejar, distractores: ['u', 'v', 'w'] }).success).toBe(false);
  });
  it('trivia: 4 opciones, una correcta, sin repetidas ni "todas las anteriores"', () => {
    const q = { ...pregunta(1) };
    expect(esquemaTrivia.safeParse(q).success).toBe(true);
    expect(esquemaTrivia.safeParse({ ...q, opciones: opciones(['a', 'b', 'c']) }).success).toBe(false);
    expect(esquemaTrivia.safeParse({ ...q, opciones: opciones(['a', 'b', 'c', 'd'], 2) }).success).toBe(false);
    expect(esquemaTrivia.safeParse({ ...q, opciones: opciones(['a', 'b', 'c', 'Todas las anteriores']) }).success).toBe(false);
    expect(esquemaTrivia.safeParse({ ...q, opciones: opciones(['a', 'b', 'c', 'A']) }).success).toBe(false);
    expect(esquemaTrivia.safeParse({ ...q, fuente: undefined }).success).toBe(false);
  });
  it('práctica: la trivia es opcional y sus ids no se repiten', () => {
    const p = leerYaml('temas/ejemplo/media-y-mediana/practica.yaml') as Record<string, any>;
    const r = esquemaPractica.safeParse(p);
    expect(r.success && r.data.trivia.length).toBeGreaterThanOrEqual(5);
    expect(esquemaPractica.safeParse({ ...p, trivia: undefined }).success).toBe(true);
    expect(esquemaPractica.safeParse({ ...p, trivia: [p.trivia[0], p.trivia[0]] }).success).toBe(false);
  });
  it('proyecto: el de ejemplo valida; hardware sin seguridad o alimentación y horas fuera de magnitud, no', () => {
    const p = proyectoBase();
    expect(esquemaProyecto.safeParse(p).success).toBe(true);
    expect(esquemaProyecto.safeParse({ ...p, tipo: 'hardware', alimentacion: 'usb' }).success).toBe(false);
    expect(esquemaProyecto.safeParse({ ...p, tipo: 'hardware', seguridad: ['Desenchufá.'] }).success).toBe(false);
    expect(esquemaProyecto.safeParse({ ...p, tipo: 'hardware', seguridad: ['Desenchufá.'], alimentacion: 'usb' }).success).toBe(true);
    expect(esquemaProyecto.safeParse({ ...p, horas: { min: 2, max: 10 } }).success).toBe(false);
    expect(esquemaProyecto.safeParse({ ...p, magnitud: 'mediano' }).success).toBe(false);
    expect(esquemaProyecto.safeParse({ ...p, alimentacion: '220v' }).success).toBe(false);
  });
  it('materia: exige programa o motivo', () => {
    const m = { codigo: '3621', nombre: 'x', carrera: 'ing-informatica', anio: 1, cuatrimestre: 1, exigeCobertura: true };
    expect(esquemaMateriaPlan.safeParse(m).success).toBe(false);
    expect(esquemaMateriaPlan.safeParse({ ...m, programa: 'https://x.ar/a.pdf' }).success).toBe(true);
    expect(esquemaMateriaPlan.safeParse({ ...m, exigeCobertura: false }).success).toBe(false);
  });
  it('fuente académica', () => {
    const base = { id: 'a', autor: 'a', titulo: 't', verMas: false };
    expect(esAcademica({ ...base, tipo: 'libro', edicion: '1', ubicacion: 'c' })).toBe(true);
    expect(esAcademica({ ...base, tipo: 'articulo', edicion: '1', academica: false })).toBe(false);
    expect(esAcademica({ ...base, tipo: 'articulo', edicion: '1', academica: true })).toBe(true);
    expect(esAcademica({ ...base, tipo: 'curso-abierto', url: 'https://x', academica: true, verMas: true })).toBe(false);
  });
});

describe('contenido real', () => {
  it('areas.yaml: 14 áreas válidas, sin ids reservados', () => {
    const areas = (leerYaml('areas.yaml') as unknown[]).map((a) => esquemaArea.parse(a));
    expect(areas).toHaveLength(14);
    expect(areas.map((a) => a.orden)).toEqual(Array.from({ length: 14 }, (_, i) => i + 1));
    expect(areas.filter((a) => (RUTAS_RESERVADAS as readonly string[]).includes(a.id))).toEqual([]);
  });
  it('cada color de área contrasta (AA, 4,5) sobre el fondo y las tarjetas, en claro y oscuro', () => {
    const css = readFileSync(resolve(import.meta.dirname, '../src/styles/tokens.css'), 'utf8');
    const [claro, oscuro] = css.split(":root[data-theme='dark']") as [string, string];
    const token = (bloque: string, nombre: string) => bloque.match(new RegExp(`--${nombre}: (#[0-9a-f]{6})`))![1]!;
    const luz = (hex: string) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255)
      .map((c) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4))
      .reduce((s, c, i) => s + c * [0.2126, 0.7152, 0.0722][i]!, 0);
    const contraste = (a: string, b: string) => { const [x, y] = [luz(a), luz(b)].sort((p, q) => q - p); return (x! + 0.05) / (y! + 0.05); };
    for (const a of (leerYaml('areas.yaml') as unknown[]).map((x) => esquemaArea.parse(x))) {
      for (const fondo of ['papel', 'superficie']) {
        expect(contraste(a.color, token(claro, fondo)), `${a.id} claro sobre ${fondo}`).toBeGreaterThanOrEqual(4.5);
        expect(contraste(a.colorOscuro, token(oscuro, fondo)), `${a.id} oscuro sobre ${fondo}`).toBeGreaterThanOrEqual(4.5);
      }
    }
  });
  it('el área senales-control lleva el nombre y la descripción del plan', () => {
    const a = (leerYaml('areas.yaml') as unknown[]).map((x) => esquemaArea.parse(x)).find((x) => x.id === 'senales-control')!;
    expect([a.nombre, a.orden]).toEqual(['Señales, control y comunicaciones', 14]);
    expect(a.descripcion).toBe('Cómo se describe una señal, cómo se la limpia, cómo se gobierna una máquina y cómo viaja la información.');
  });
  it('materias.yaml valida y sin códigos repetidos', () => {
    const ms = (leerYaml('materias.yaml') as unknown[]).map((m) => esquemaMateriaPlan.parse(m));
    expect(new Set(ms.map((m) => m.codigo)).size).toBe(ms.length);
    expect(ms.filter((m) => m.exigeCobertura)).toHaveLength(30);
    const electronica = ms.filter((m) => m.carrera === 'ing-electronica');
    expect(electronica.map((m) => m.codigo)).toEqual(Array.from({ length: 37 }, (_, i) => `E${String(i + 1).padStart(2, '0')}`));
    expect(electronica.every((m) => !m.exigeCobertura && m.anio !== null)).toBe(true);
    expect(Object.fromEntries(electronica.filter((m) => m.motivo !== 'solo-por-nombre').map((m) => [m.codigo, m.motivo]))).toEqual({
      E07: 'fuera-de-alcance', E14: 'idioma', E21: 'idioma', E37: 'proyecto-final',
    });
    expect(electronica.map((m) => m.anio).filter((a) => a === 6)).toHaveLength(2);
    expect(ms.filter((m) => m.motivo === 'programa-sin-relevar')).toHaveLength(21);
  });
  it('correlativas de Informática según el plan 2023, todas existentes', () => {
    const ms = (leerYaml('materias.yaml') as unknown[]).map((m) => esquemaMateriaPlan.parse(m));
    const de = (c: string) => ms.find((m) => m.codigo === c)!.correlativas;
    expect(de('3621')).toEqual([]);
    expect(de('3628')).toEqual(['3622']);
    expect(de('3680')).toEqual(['3638', '3636', '3635', '3632', '3630', '3626', '3625', '3624', '3623', '3621']);
    expect(de('3670')).toEqual(['3664', '3656']);
    const codigos = new Set(ms.map((m) => m.codigo));
    expect(ms.flatMap((m) => m.correlativas).filter((c) => !codigos.has(c))).toEqual([]);
  });
  it('los temas publicados suman los códigos de Electrónica del plan (PLAN-spec2 §c)', () => {
    const esperado: Record<string, string> = {
      'electronica/ohm-y-kirchhoff': 'E11 E15', 'electronica/capacitores-rc-y-rl': 'E15', 'electronica/alterna-y-rlc': 'E15 E24',
      'electronica/diodos-y-fuentes': 'E17', 'electronica/transistores-como-llave': 'E17', 'electronica/amplificadores-operacionales': 'E19 E27',
      'electronica/logica-digital': 'E16', 'electronica/logica-secuencial': 'E16', 'electronica/microcontroladores-y-buses': 'E22',
      'electronica/del-esquema-a-la-placa': 'E33', 'electronica/medir-y-diagnosticar': 'E23 E30',
      'energia/transformadores-motores-generadores': 'E25', 'energia/trifasica-y-factor-de-potencia': 'E25', 'energia/instalacion-y-protecciones': 'E25 E28',
      'matematica-fisica/derivadas-y-gradiente': 'E03', 'matematica-fisica/senales-frecuencia-ruido': 'E09', 'matematica-fisica/vectores-y-matrices': 'E02',
      'matematica-fisica/mecanica': 'E06', 'matematica-fisica/integrales-y-edo': 'E03 E05', 'matematica-fisica/autovalores': 'E02',
      'matematica-fisica/campos-electromagneticos': 'E11', 'matematica-fisica/optimizacion': 'E05',
      'cultura-general/ciencia-argentina': 'E04', 'cultura-general/fallas-famosas': 'E04',
      'informatica/complejidad-algoritmica': 'E08', 'informatica/estructuras-de-datos': 'E08',
      'informatica/paradigmas-de-programacion': 'E01', 'informatica/sistemas-de-numeracion': 'E01',
      ...Object.fromEntries(['bayes-falsos-positivos', 'combinatoria', 'monte-carlo-markov-y-colas', 'muestreo-anova-y-efecto', 'pruebas-de-hipotesis-ab', 'tcl-e-intervalos', 'variables-y-distribuciones'].map((t) => [`probabilidad-estadistica/${t}`, 'E12'])),
      'software-gestion/gestion-de-proyectos': 'E35', 'software-gestion/plata-normas-y-leyes': 'E18 E36',
    };
    const plan = new Map((leerYaml('materias.yaml') as unknown[]).map((m) => esquemaMateriaPlan.parse(m)).map((m) => [m.codigo, m]));
    const raiz = resolve(import.meta.dirname, '../src/content/temas');
    const hay: Record<string, string> = {};
    // los temas de senales-control y los 4 nuevos de electrónica los escribe otro: acá solo los ya publicados
    const nuevos = ['electronica/fisica-de-semiconductores', 'electronica/amplificar-con-transistores', 'electronica/electronica-de-potencia', 'electronica/logica-programable', 'matematica-fisica/quimica-para-electronica'];
    for (const area of readdirSync(raiz).filter((a) => a !== 'ejemplo' && a !== 'senales-control')) {
      for (const slug of readdirSync(resolve(raiz, area))) {
        const id = `${area}/${slug}`;
        if (nuevos.includes(id)) continue;
        const t = parse(readFileSync(resolve(raiz, id, 'tema.mdx'), 'utf8').split(/^---$/m)[1]!) as { materias?: { carrera: string; codigo: string; nombre: string }[] };
        const e = (t.materias ?? []).filter((m) => m.carrera === 'ing-electronica');
        e.forEach((m) => expect(m.nombre, `${id} ${m.codigo}`).toBe(plan.get(m.codigo)!.nombre));
        if (e.length) hay[id] = e.map((m) => m.codigo).join(' ');
      }
    }
    expect(hay).toEqual(esperado);
  });
  it('cobertura.yaml valida', () => expect(() => leerCobertura()).not.toThrow());
});

const cobertura = (c: Partial<Cobertura> = {}): Cobertura => esquemaCobertura.parse({
  visibles: ['analisis-datos', 'arquitecturas', 'servidores', 'matematica-fisica', 'probabilidad-estadistica', 'soporte'],
  trivia: [], proyectos: [], profundizadas: [], materias: false, final: false, ...c,
});
const materia = (codigo: string, nombre: string, extra: Partial<MateriaPlan> = {}): MateriaPlan => esquemaMateriaPlan.parse({
  codigo, nombre, carrera: 'ing-informatica', anio: 1, cuatrimestre: 1, exigeCobertura: true, programa: 'https://x.ar/p.pdf', ...extra,
});
const MATERIAS = () => [materia('3651', 'Probabilidad y Estadística'), materia('3670', 'Ciencia de Datos')];
const T = 'analisis-datos/limpieza-y-eda';

/** Ejemplo + un tema de v1 sano, con todo lo que miran I16-I27. */
function mundo(extra: Partial<MundoContenido> = {}) {
  const e = temaEjemplo();
  const r = temaReal(T);
  const foto: FotoV1 = { [T]: { ejercicios: r.practica.data.ejercicios.length, profundizar: 0, ids: [] } };
  return {
    r,
    m: { areas: cargarAreas(), temas: [e.tema, r.tema], practicas: [e.practica, r.practica], materias: MATERIAS(), proyectos: [], cobertura: cobertura(), temasV1: foto, ...extra } as MundoContenido,
  };
}
const proyecto = (id: string, cambios: Partial<Proyecto> = {}) => ({
  id, archivo: `src/content/proyectos/${id}.yaml`,
  data: esquemaProyecto.parse({ ...proyectoBase(), temas: [T], ejemplo: false, ...cambios }),
});
const tres = () => [
  proyecto('chico'),
  proyecto('mediano', { magnitud: 'mediano', horas: { min: 5, max: 10 } }),
  proyecto('grande', { magnitud: 'grande', horas: { min: 20, max: 40 } }),
];
const correr = (m: MundoContenido, estricto = false) => verificarMundo(m, { estricto, simuladores: NOMBRES_SIMULADORES });
const de = (ps: Problema[], regla: string) => ps.filter((p) => p.regla === regla);

/** Para una regla "estricta": pasa en el caso sano y, en el roto, avisa en normal y es error en estricto. */
function estricta(regla: string, sano: MundoContenido, roto: MundoContenido) {
  expect(de(correr(sano, true), regla)).toEqual([]);
  expect(de(correr(sano, false), regla)).toEqual([]);
  expect(de(correr(roto, false), regla).map((p) => p.severidad)).toContain('aviso');
  expect(de(correr(roto, false), regla).every((p) => p.severidad === 'aviso')).toBe(true);
  expect(de(correr(roto, true), regla).map((p) => p.severidad)).toContain('error');
}
function dura(regla: string, sano: MundoContenido, roto: MundoContenido) {
  for (const e of [false, true]) {
    expect(de(correr(sano, e), regla)).toEqual([]);
    expect(de(correr(roto, e), regla).map((p) => p.severidad)).toContain('error');
  }
}

describe('I16-I27', () => {
  it('I16: la materia existe y coincide carrera y nombre', () => {
    dura('I16', mundo().m, mundo({ materias: [materia('3651', 'Otra cosa')] }).m);
    dura('I16', mundo({ proyectos: tres() }).m, mundo({ proyectos: [proyecto('x', { materias: ['9999'] })] }).m);
  });
  it('I17: un tema nuevo necesita fuente académica', () => {
    const roto = mundo({ temasV1: {} });
    roto.r.tema.data.fuentes = roto.r.tema.data.fuentes.map((f) => (f.tipo === 'libro' ? { ...f, verMas: true } : f));
    const sano = mundo({ temasV1: {} });
    dura('I17', sano.m, roto.m);
  });
  it('I18: ≥5 preguntas y ≥2 dificultades', () => {
    const cob = cobertura({ trivia: ['analisis-datos'] });
    const con = (qs: Trivia[]) => { const x = mundo({ cobertura: cob }); x.r.practica.data.trivia = qs; return x.m; };
    const sano = con([1, 2, 3, 4].map((i) => pregunta(i)).concat(pregunta(5, 'avanzado')));
    estricta('I18', sano, con([1, 2, 3, 4].map((i) => pregunta(i, 'avanzado'))));
    estricta('I18', sano, con([1, 2, 3, 4, 5].map((i) => pregunta(i))));
  });
  it('I19: la fuente de la pregunta existe y es principal', () => {
    const con = (fuente: string) => { const x = mundo(); x.r.practica.data.trivia = [{ ...pregunta(1), fuente }]; return x.m; };
    dura('I19', con('ross'), con('no-existe'));
    dura('I19', con('ross'), con('khan-centro'));
  });
  it('I20: slug, área y temas del proyecto', () => {
    const sano = mundo({ proyectos: tres() }).m;
    dura('I20', sano, mundo({ proyectos: [proyecto('Mal_Slug')] }).m);
    dura('I20', sano, mundo({ proyectos: [proyecto('x', { area: 'soporte' })] }).m);
    dura('I20', sano, mundo({ proyectos: [proyecto('x', { temas: [T, 'ejemplo/media-y-mediana'] })] }).m);
  });
  it('I21 e I22: todo tema en un proyecto y las tres magnitudes', () => {
    const cob = cobertura({ proyectos: ['analisis-datos'] });
    const sano = mundo({ cobertura: cob, proyectos: tres() }).m;
    estricta('I21', sano, mundo({ cobertura: cob }).m);
    estricta('I22', sano, mundo({ cobertura: cob, proyectos: tres().slice(0, 2) }).m);
  });
  it('I23: toda materia exigida tiene un tema visible', () => {
    const cob = cobertura({ materias: true });
    estricta('I23', mundo({ cobertura: cob }).m, mundo({ cobertura: cob, materias: [...MATERIAS(), materia('3621', 'Matemática Discreta')] }).m);
  });
  it('I24: los temas de v1 profundizados suman 2 ejercicios y un bloque', () => {
    const cob = cobertura({ profundizadas: ['analisis-datos'] });
    const roto = mundo({ cobertura: cob }).m;
    const sano = mundo({ cobertura: cob });
    sano.r.tema.cuerpo = cuerpoBase().replace('</Formal>', '<Profundizar titulo="Más">\ntexto\n</Profundizar>\n\n</Formal>');
    sano.r.practica.data.ejercicios = [...sano.r.practica.data.ejercicios, ...['e-mas-uno', 'e-mas-dos'].map((id) => ({ ...sano.r.practica.data.ejercicios[0]!, id }))];
    estricta('I24', sano.m, roto);
  });
  it('I25: cobertura coherente', () => {
    const sano = mundo().m;
    dura('I25', sano, mundo({ cobertura: cobertura({ trivia: ['no-existe'] }) }).m);
    dura('I25', sano, mundo({ cobertura: cobertura({ visibles: ['soporte'] }) }).m);
    dura('I25', sano, mundo({ cobertura: cobertura({ final: true }) }).m);
  });
  it('I26: nada visible apunta a un tema oculto, ni un proyecto a uno inexistente', () => {
    const sano = mundo({ proyectos: tres() }).m;
    const oculto = temaReal('soporte/otro', { orden: 9 });
    const cob = cobertura({ visibles: ['analisis-datos'] });
    const roto = mundo({ cobertura: cob });
    roto.r.tema.data.prerrequisitos = ['soporte/otro'];
    roto.m.temas.push(oculto.tema);
    roto.m.practicas.push(oculto.practica);
    estricta('I26', sano, roto.m);
    estricta('I26', sano, mundo({ proyectos: [proyecto('x', { temas: [T, 'analisis-datos/no-esta'] })] }).m);
  });
  it('I27: la fuente f de un simulador de datos es principal, y cuenta como uso', () => {
    const con = (f: string) => {
      const x = mundo();
      x.r.tema.cuerpo = cuerpoBase().replace('</Intuicion>', `<SimEscala\n  consigna="x" unidad="s"\n  items={[{ nombre: "a", valor: 1, f: "${f}" }]}\n/>\n\n</Intuicion>`);
      return x.m;
    };
    dura('I27', con('ross'), con('no-existe'));
    dura('I27', con('ross'), con('khan-centro'));
  });
  it('un área oculta y vacía no exige nada (I12, I13)', () => {
    const { m } = mundo();
    const soloDatos = correr(m, true).filter((p) => ['I12', 'I13'].includes(p.regla));
    const conOcultas = correr({ ...m, areas: [...m.areas, { ...m.areas[0]!, id: 'electronica', orden: 99 }] }, true).filter((p) => ['I12', 'I13'].includes(p.regla));
    expect(conOcultas).toEqual(soloDatos);
  });
});

describe('ajustes del director y SPEC-2', () => {
  it('alimentacion admite "manual"; 220 V sigue sin existir', () => {
    const p = { ...proyectoBase(), tipo: 'hardware', seguridad: ['Cuidado.'] };
    expect(esquemaProyecto.safeParse({ ...p, alimentacion: 'manual' }).success).toBe(true);
    expect(esquemaProyecto.safeParse({ ...p, alimentacion: 'litio' }).success).toBe(false);
  });
  it('carrera ing-electronica y códigos E01 a E37', () => {
    const t = temaEjemplo().tema.data;
    const con = (codigo: string) => esquemaTema.safeParse({ ...t, materias: [{ carrera: 'ing-electronica', codigo, nombre: 'x' }] }).success;
    expect([con('E01'), con('E37'), con('3621')]).toEqual([true, true, true]);
    expect([con('E00'), con('E38'), con('E1'), con('362')]).toEqual([false, false, false, false]);
    expect(esquemaProyecto.safeParse({ ...proyectoBase(), materias: ['E16'] }).success).toBe(true);
  });
  it('I16: una correlativa que no existe es error', () => {
    const conCorrelativa = (c: string) => mundo({ materias: [...MATERIAS(), materia('3656', 'Estadística Aplicada', { correlativas: [c] })] }).m;
    dura('I16', conCorrelativa('3651'), conCorrelativa('9999'));
  });
  it('un código E es de Electrónica y uno numérico no; el error nombra el campo', () => {
    const base = { nombre: 'x', anio: 1, cuatrimestre: 1, exigeCobertura: false, motivo: 'solo-por-nombre' };
    const errores = (codigo: string, carrera: string) => esquemaMateriaPlan.safeParse({ ...base, codigo, carrera }).error?.issues.map((i) => `${i.path.join('.')}: ${i.message}`) ?? [];
    expect(errores('E01', 'ing-electronica')).toEqual([]);
    expect(errores('E01', 'ing-informatica')).toEqual([expect.stringMatching(/^codigo: .*E01 a E37.*Electrónica/)]);
    expect(errores('3621', 'ing-electronica')).toEqual([expect.stringMatching(/^codigo: /)]);
    expect(errores('3621', 'ing-mecanica')).toEqual([expect.stringMatching(/^carrera: .*ing-electronica/)]);
  });
  it('I25 con final: senales-control también entra en el candado', () => {
    const areas = cargarAreas();
    const con = [...areas, { ...areas[0]!, id: 'senales-control', orden: 98 }];
    const p = correr({ areas: con, temas: [], practicas: [], materias: [], cobertura: cobertura({ final: true, materias: true }) }, true).filter((x) => x.regla === 'I25');
    expect(p.filter((x) => x.mensaje.includes('senales-control')).map((x) => x.campo)).toEqual(['visibles', 'trivia', 'proyectos']);
  });
  it('I25 con final: una materia sin relevar es aviso, no error', () => {
    const m = mundo({
      cobertura: cobertura({ final: true }),
      materias: [materia('3623', 'Programación Inicial', { exigeCobertura: false, motivo: 'programa-sin-relevar', programa: undefined })],
    }).m;
    expect(de(correr(m, true), 'I25').filter((p) => p.campo === 'materias.3623').map((p) => p.severidad)).toEqual(['aviso']);
  });
  it('un proyecto se ve con su área visible y ≥1 tema visible, y los temas ocultos se omiten', () => {
    const areas = new Set(['analisis-datos']);
    const temas = new Set([T]);
    const vistos = proyectosQueSeVen([proyecto('a', { temas: [T, 'electronica/ohm-y-kirchhoff'] }), proyecto('b', { temas: ['electronica/ohm-y-kirchhoff'] }), proyecto('c', { area: 'soporte' })], areas, temas);
    expect(vistos.map((p) => [p.id, p.data.temas])).toEqual([['a', [T]]]);
  });
  it('I26: un proyecto puede nombrar un tema oculto (se omite), pero no uno que no existe', () => {
    const oculto = temaReal('soporte/otro', { orden: 9 });
    const x = mundo({ cobertura: cobertura({ visibles: ['analisis-datos'] }), proyectos: [proyecto('x', { temas: [T, 'soporte/otro'] })] });
    x.m.temas.push(oculto.tema);
    x.m.practicas.push(oculto.practica);
    expect(de(correr(x.m, true), 'I26')).toEqual([]);
  });
});

describe('cobertura: momentos y borrador', () => {
  const V1 = cobertura().visibles;
  const ids = [...V1, 'electronica', 'energia', 'informatica', 'redes-seguridad', 'ia', 'software-gestion', 'cultura-general'];
  const areas = ids.map((id, i) => ({ ...cargarAreas()[0]!, id, orden: i + 1, exigeCasoDeGuardia: false }));
  const t2 = [...V1, 'electronica', 'energia', 'informatica', 'redes-seguridad', 'ia'];
  const momentos: [string, Cobertura][] = [
    ['paquete A', cobertura()],
    ['tramo 1', cobertura({ visibles: [...V1, 'electronica'], trivia: [...V1, 'electronica'], profundizadas: V1 })],
    ['tramo 2', cobertura({ visibles: t2, trivia: t2, profundizadas: V1 })],
    ['tramo 3', cobertura({ visibles: [...t2, 'software-gestion'], trivia: [...t2, 'software-gestion'], profundizadas: V1 })],
  ];
  for (const [nombre, c] of momentos) {
    it(`${nombre}: no da falsos errores de cobertura.yaml`, () => {
      expect(correr({ areas, temas: [], practicas: [], cobertura: c, materias: [] }, true).filter((p) => p.regla === 'I25')).toEqual([]);
    });
  }
  it('CAMPUS_BORRADOR suma áreas sin tocar el original; con CI, error', () => {
    const c = cobertura();
    expect(conBorrador(c, {}, ids)).toBe(c);
    const x = conBorrador(c, { CAMPUS_BORRADOR: 'electronica, soporte' }, ids);
    expect(x.visibles).toContain('electronica');
    expect(x.trivia).toEqual(['electronica', 'soporte']);
    expect(x.profundizadas).toEqual(['soporte']);
    expect(c.visibles).toHaveLength(6);
    expect(conBorrador(c, { CAMPUS_BORRADOR: 'todas' }, ids).visibles).toHaveLength(13); // las ids que le pasan
    expect(() => conBorrador(c, { CAMPUS_BORRADOR: 'nada' }, ids)).toThrow(/no existe/);
    expect(() => conBorrador(c, { CAMPUS_BORRADOR: 'todas', CI: 'true' }, ids)).toThrow(/CI/);
  });
});

describe('mezclaEstable', () => {
  it('nunca da el orden correcto y siempre lo mismo (n de 3 a 7, 1000 ids)', () => {
    for (let i = 0; i < 1000; i++) {
      const n = 3 + (i % 5);
      const a = mezclaEstable(`a/b#e-${i}`, n);
      expect([...a].sort()).toEqual(Array.from({ length: n }, (_, k) => k));
      expect(a.some((x, k) => x !== k)).toBe(true);
      expect(mezclaEstable(`a/b#e-${i}`, n)).toEqual(a);
    }
  });
});

describe('datos de las islas', () => {
  const temaReales = () =>
    readdirSync(resolve(RAIZ, 'temas')).filter((a) => a !== 'ejemplo').flatMap((a) =>
      readdirSync(resolve(RAIZ, 'temas', a)).map((t) => ({
        id: `${a}/${t}`, area: a, data: temaEjemplo().tema.data, practica: esquemaPractica.parse(leerYaml(`temas/${a}/${t}/practica.yaml`)),
      })));
  /** 103 temas con la práctica real repetida y 6 preguntas cada uno */
  const sitioCompleto = () => {
    const base = temaReales();
    return Array.from({ length: 103 }, (_, i) => {
      const t = base[i % base.length]!;
      const trivia = Array.from({ length: 6 }, (_, k) => ({ ...pregunta(k), pregunta: 'x'.repeat(200), explicacion: 'y'.repeat(350) }));
      return { ...t, id: `${t.area}/tema-con-nombre-largo-${i}`, data: { ...t.data, titulo: 'T'.repeat(70) }, practica: { ...t.practica, trivia } };
    });
  };
  it('topes de tamaño: catálogo 200 KB, trivia 1,5 MB, tarjetas 5 MB', () => {
    const temas = sitioCompleto();
    const bytes = (x: unknown) => Buffer.byteLength(JSON.stringify(x));
    expect(bytes(armarCatalogo({ areas: cargarAreas(), temas, proyectos: [] }))).toBeLessThan(200 * 1024);
    expect(bytes(armarTrivia(temas))).toBeLessThan(1.5 * 1024 * 1024);
    expect(bytes(armarTarjetas(temas))).toBeLessThan(5 * 1024 * 1024);
  }, 30_000);
  it('el catálogo se expande a ids globales y el ejemplo lleva su área', () => {
    const e = temaEjemplo();
    const tema = { id: e.tema.id, area: 'analisis-datos', data: e.tema.data, practica: e.practica.data };
    const c = expandirCatalogo(armarCatalogo({ areas: cargarAreas(), temas: [tema], proyectos: [proyecto('p')] }));
    expect(c.temas[0]!.area).toBe('analisis-datos');
    expect(c.tarjetas[0]).toEqual({ id: `${e.tema.id}#t-media-definicion`, tema: e.tema.id, area: 'analisis-datos' });
    expect(c.proyectos[0]!.pasos).toContain('s-juntar');
  });
  it('trivia: índice de la correcta, fuente legible y fórmulas en MathML', () => {
    const e = temaEjemplo();
    const practica = { ...e.practica.data, trivia: [{ ...pregunta(1), pregunta: 'Vale $x^2$' }] };
    const b = armarTrivia([{ id: e.tema.id, area: 'analisis-datos', data: e.tema.data, practica }]);
    expect(b.preguntas[0]!.c).toBe(0);
    expect(b.preguntas[0]!.area).toBe('analisis-datos');
    expect(b.fuentes[b.preguntas[0]!.f]).toMatch(/^Sheldon M\. Ross, .*cap\. 2/);
    expect(b.preguntas[0]!.p).toContain('<math');
    expect(b.preguntas[0]!.p).not.toContain('katex-html');
    expect(textoCorto('$x$')).toContain('katex-html');
  });
});

describe('simuladores v2', () => {
  const modos: Record<string, string[]> = {
    SimCircuito: ['ohm', 'divisor', 'serie-paralelo', 'led'], SimTransitorio: ['rc', 'rl', 'filtro'], SimAlterna: ['rlc', 'potencia', 'trifasica'],
    SimSemiconductor: ['diodo', 'rectificador', 'mosfet', 'opamp'], SimLogica: ['compuertas', 'sumador', 'flip-flop', 'contador'],
    SimMuestreo: ['adc', 'aliasing', 'pwm'], SimRedElectrica: ['balance', 'transporte', 'solar-bateria'], SimBits: ['entero', 'flotante', 'subred', 'trama'],
    SimAlgoritmo: ['ordenar', 'buscar', 'crecimiento', 'estructura'], SimMemoria: ['cache', 'paginas', 'planificador'],
    SimAprendizaje: ['sobreajuste', 'arbol', 'red', 'genetico', 'temperatura'], SimCripto: ['hash', 'diffie-hellman', 'rsa'],
    SimMovimiento: ['proyectil', 'plano', 'oscilador'],
  };
  const usos: [string, Record<string, unknown>][] = Object.entries(modos).flatMap(([s, ms]) => ms.map((modo) => [s, { consigna: 'x', modo }] as [string, Record<string, unknown>]));
  usos.push(['SimEscala', { consigna: 'x', unidad: 's', items: [1, 2, 3].map((v) => ({ nombre: `n${v}`, valor: v, f: 'ross' })) }]);
  usos.push(['SimLineaTiempo', { consigna: 'x', eventos: [1, 2, 3, 4].map((v) => ({ id: `e${v}`, anio: 1900 + v, titulo: 't', detalle: 'd', f: 'ross' })) }]);
  it('son 29 en el catálogo', () => expect(NOMBRES_SIMULADORES).toHaveLength(29));
  it('SimSenal y SimControl: por ahora consigna y modo de texto (sus props llegan en un anexo)', () => {
    for (const s of ['SimSenal', 'SimControl'] as const) {
      expect(ESQUEMAS_SIMULADORES[s].safeParse({ consigna: 'x', modo: 'algo' }).success).toBe(true);
      expect(ESQUEMAS_SIMULADORES[s].safeParse({ consigna: 'x' }).success).toBe(false);
    }
  });
  it('los 48 usos validan solo con los valores por defecto', () => {
    expect(usos).toHaveLength(48);
    for (const [nombre, props] of usos) {
      const r = ESQUEMAS_SIMULADORES[nombre as keyof typeof ESQUEMAS_SIMULADORES].safeParse(props);
      expect(r.success, `${nombre} ${JSON.stringify(props)} ${r.success ? '' : r.error.message}`).toBe(true);
    }
  });
});
