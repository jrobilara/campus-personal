// Arma los tres JSON que consumen las islas (CONTRATO-V2 §8). Puro (sin astro:content): los topes de tamaño se prueban acá.
import { textoCorto, textoCortoEnLinea } from '../lib/texto-corto';
import type { BancoTrivia, PreguntaBanco } from '../desafio/tipos';
import type { CatalogoRed, TarjetasRed } from '../progreso/tipos';
import type { Area, Fuente } from './esquemas';
import type { ProblemaCargado, ProyectoCargado, TemaCargado } from './campus';

type Tema = Pick<TemaCargado, 'id' | 'area' | 'data' | 'practica'>;
/** El área de un tema es su carpeta, salvo el ejemplo: ahí va explícita. */
const areaAparte = (t: Tema) => (t.id.split('/')[0] === t.area ? {} : { area: t.area });

export function armarCatalogo(c: { areas: Area[]; temas: Tema[]; proyectos: ProyectoCargado[]; problemas?: ProblemaCargado[] }): CatalogoRed {
  return {
    areas: c.areas.map((a) => ({
      id: a.id, nombre: a.nombre, orden: a.orden, color: a.color, colorOscuro: a.colorOscuro, exigeCasoDeGuardia: a.exigeCasoDeGuardia,
    })),
    temas: c.temas.map((t) => ({
      id: t.id, titulo: t.data.titulo, orden: t.data.orden, ...areaAparte(t),
      t: t.practica.tarjetas.map((x) => x.id),
      e: t.practica.ejercicios.map((x) => x.id),
      c: t.practica.casos.map((x) => x.id),
      q: t.practica.trivia.map((x) => x.id),
    })),
    proyectos: c.proyectos.map((p) => ({
      id: p.id, titulo: p.data.titulo, area: p.data.area, magnitud: p.data.magnitud, temas: p.data.temas, pasos: p.data.pasos.map((s) => s.id),
    })),
    problemas: (c.problemas ?? []).map((p) => ({ id: p.id, titulo: p.data.titulo, area: p.data.area, minutos: p.data.minutos })),
  };
}

export function armarTarjetas(temas: Tema[]): TarjetasRed {
  return Object.fromEntries(
    temas.flatMap((t) => t.practica.tarjetas.map((c) => [`${t.id}#${c.id}`, [textoCorto(c.frente), textoCorto(c.dorso)] as [string, string]])),
  );
}

const DIFICULTAD = { basico: 0, intermedio: 1, avanzado: 2 } as const;
/** "Ross, Introduction to Probability…, cap. 2" */
const nombrar = (f: Fuente) => [f.autor, f.titulo, f.ubicacion ?? f.edicion].filter(Boolean).join(', ');

export function armarTrivia(temas: Tema[]): BancoTrivia {
  const banco: BancoTrivia = { fuentes: {}, preguntas: [] };
  const mathml = { output: 'mathml' } as const;
  for (const t of temas) {
    for (const q of t.practica.trivia) {
      const clave = `${t.id}#${q.fuente}`;
      const fuente = t.data.fuentes.find((f) => f.id === q.fuente)!; // I19
      banco.fuentes[clave] = nombrar(fuente);
      banco.preguntas.push({
        id: `${t.id}#${q.id}`,
        dif: DIFICULTAD[q.dificultad],
        p: textoCortoEnLinea(q.pregunta, mathml),
        o: q.opciones.map((o) => textoCortoEnLinea(o.texto, mathml)) as PreguntaBanco['o'],
        c: q.opciones.findIndex((o) => o.correcta) as PreguntaBanco['c'],
        x: textoCorto(q.explicacion, mathml),
        f: clave,
        ...(q.ubicacion ? { u: q.ubicacion } : {}),
        ...areaAparte(t),
      });
    }
  }
  return banco;
}
