// src/content.config.ts — copiado del CONTRATO-CONTENIDO.md §3.2.
import { defineCollection } from 'astro:content';
import { file, glob } from 'astro/loaders';
import { parse } from 'yaml';
import { esquemaArea, esquemaMateriaPlan, esquemaPractica, esquemaProblema, esquemaProyecto, esquemaTema } from './contenido/esquemas';

const areas = defineCollection({
  loader: file('src/content/areas.yaml'),
  schema: esquemaArea,
});

// id = "<area>/<slug>" (sin el nombre del archivo), igual en las dos colecciones.
const idDeCarpeta = ({ entry }: { entry: string }) => entry.replace(/\/(tema\.mdx|practica\.yaml)$/, '');

const temas = defineCollection({
  loader: glob({ pattern: '*/*/tema.mdx', base: './src/content/temas', generateId: idDeCarpeta }),
  schema: esquemaTema,
});

const practicas = defineCollection({
  loader: glob({ pattern: '*/*/practica.yaml', base: './src/content/temas', generateId: idDeCarpeta }),
  schema: esquemaPractica,
});

const materias = defineCollection({
  loader: file('src/content/materias.yaml', { parser: (t) => (parse(t) as { codigo: string }[]).map((m) => ({ id: m.codigo, ...m })) }),
  schema: esquemaMateriaPlan,
});
const proyectos = defineCollection({
  loader: glob({ pattern: '*.yaml', base: './src/content/proyectos', generateId: ({ entry }) => entry.replace(/\.yaml$/, '') }),
  schema: esquemaProyecto,
});

const problemas = defineCollection({
  loader: glob({ pattern: '*.yaml', base: './src/content/problemas', generateId: ({ entry }) => entry.replace(/\.yaml$/, '') }),
  schema: esquemaProblema,
});

export const collections = { areas, temas, practicas, materias, proyectos, problemas };
