// src/contenido/campus.ts — cargarCampus(): lee las colecciones y corre la integridad (CONTRATO §4 y CONTRATO-V2 §6).
import { getCollection, type CollectionEntry } from 'astro:content';
import { formatearProblema, problemasQueSeVen, proyectosQueSeVen, verificarMundo, type Problema } from './integridad';
import { conBorrador, leerCobertura } from './cobertura';
import temasV1 from './temas-v1.json';
import { NOMBRES_SIMULADORES } from '../simuladores/props';
import type { Area, Cobertura, MateriaPlan, Practica, ProblemaReal, Proyecto, TemaFrontmatter } from './esquemas';

export interface TemaCargado {
  /** `<area>/<slug>` (también la ruta de la página) */
  id: string;
  area: string;
  slug: string;
  archivo: string;
  data: TemaFrontmatter;
  /** entrada de la colección, para `render(entry)` */
  entry: CollectionEntry<'temas'>;
  practica: Practica;
  archivoPractica: string;
}
export interface ProyectoCargado { id: string; archivo: string; data: Proyecto }
export interface ProblemaCargado { id: string; archivo: string; data: ProblemaReal }
export interface Campus {
  /** solo las visibles (cobertura.yaml) */
  areas: Area[];
  todasLasAreas: Area[];
  /** todos los temas, ocultos y ejemplo incluidos */
  todosLosTemas: TemaCargado[];
  /** temas de áreas visibles; sin ejemplo, salvo CAMPUS_INCLUIR_EJEMPLO=1 (regla I14) */
  temas: TemaCargado[];
  ejemplo: TemaCargado | undefined;
  /** proyectos visibles, con `data.temas` reducido a los que se ven; el de ejemplo, como los temas */
  proyectos: ProyectoCargado[];
  /** problemas reales visibles, por id; los de ejemplo, como los temas */
  problemas: ProblemaCargado[];
  materias: MateriaPlan[];
  cobertura: Cobertura;
  avisos: Problema[];
  estricto: boolean;
}

let memo: Promise<Campus> | undefined;

export function cargarCampus(): Promise<Campus> {
  memo ??= construir();
  return memo;
}

async function construir(): Promise<Campus> {
  const [areasRaw, temasRaw, practicasRaw, materiasRaw, proyectosRaw, problemasRaw] = await Promise.all([
    getCollection('areas'),
    getCollection('temas'),
    getCollection('practicas'),
    getCollection('materias'),
    getCollection('proyectos'),
    getCollection('problemas'),
  ]);
  const estricto = process.env.CAMPUS_ESTRICTO === '1';
  const incluirEjemplo = process.env.CAMPUS_INCLUIR_EJEMPLO === '1';

  const todasLasAreas = areasRaw.map((a) => a.data).sort((a, b) => a.orden - b.orden);
  const cobertura = conBorrador(leerCobertura(), process.env, todasLasAreas.map((a) => a.id));
  const visibles = new Set(cobertura.visibles);
  const materias = materiasRaw.map((m) => m.data);
  const proyectos: ProyectoCargado[] = proyectosRaw
    .map((p) => ({ id: p.id, archivo: p.filePath ?? `src/content/proyectos/${p.id}.yaml`, data: p.data }))
    .sort((a, b) => a.id.localeCompare(b.id));
  const problemasReales: ProblemaCargado[] = problemasRaw
    .map((p) => ({ id: p.id, archivo: p.filePath ?? `src/content/problemas/${p.id}.yaml`, data: p.data }))
    .sort((a, b) => a.id.localeCompare(b.id));
  const entradasTema = temasRaw.map((t) => ({
    id: t.id,
    archivo: t.filePath ?? `src/content/temas/${t.id}/tema.mdx`,
    data: t.data,
    cuerpo: t.body ?? '',
  }));
  const entradasPractica = practicasRaw.map((p) => ({
    id: p.id,
    archivo: p.filePath ?? `src/content/temas/${p.id}/practica.yaml`,
    data: p.data,
  }));

  const fallas = verificarMundo(
    { areas: todasLasAreas, temas: entradasTema, practicas: entradasPractica, materias, proyectos, problemas: problemasReales, cobertura, temasV1 },
    { estricto, simuladores: NOMBRES_SIMULADORES },
  );
  const avisos = fallas.filter((p) => p.severidad === 'aviso');
  const errores = fallas.filter((p) => p.severidad === 'error');
  avisos.forEach((p) => console.warn(formatearProblema(p)));
  if (errores.length > 0) {
    throw new Error(
      `El contenido no cumple el contrato (${errores.length} ${errores.length === 1 ? 'error' : 'errores'}):\n` +
        errores.map(formatearProblema).join('\n'),
    );
  }

  const practicaPorId = new Map(practicasRaw.map((p) => [p.id, p]));
  const todosLosTemas: TemaCargado[] = temasRaw
    .map((entry) => {
      const p = practicaPorId.get(entry.id)!; // I1 garantiza el par
      const slug = entry.id.split('/')[1]!;
      return {
        id: entry.id,
        area: entry.data.area,
        slug,
        archivo: entry.filePath ?? '',
        data: entry.data,
        entry,
        practica: p.data,
        archivoPractica: p.filePath ?? '',
      };
    })
    .sort((a, b) => a.data.orden - b.data.orden);

  const temas = todosLosTemas.filter((t) => visibles.has(t.area) && (incluirEjemplo || !t.data.ejemplo));
  return {
    areas: todasLasAreas.filter((a) => visibles.has(a.id)),
    todasLasAreas,
    todosLosTemas,
    temas,
    ejemplo: todosLosTemas.find((t) => t.data.ejemplo),
    proyectos: proyectosQueSeVen(proyectos.filter((p) => incluirEjemplo || !p.data.ejemplo), visibles, new Set(temas.map((t) => t.id))),
    problemas: problemasQueSeVen(problemasReales.filter((p) => incluirEjemplo || !p.data.ejemplo), visibles, new Set(temas.map((t) => t.id))),
    materias,
    cobertura,
    avisos,
    estricto,
  };
}
