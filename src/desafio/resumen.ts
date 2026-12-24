// Lo que el panel de progreso muestra de "Ponete a prueba" y de los proyectos. Puro.
import type { Progreso } from '../progreso/esquema';
import type { Catalogo } from '../progreso/tipos';

export function resumenJuego(cat: Catalogo, p: Progreso) {
  const porArea = [...cat.areas]
    .sort((a, b) => a.orden - b.orden)
    .map((a) => {
      const vistas = cat.preguntas.filter((q) => q.area === a.id && p.trivia.preguntas[q.id]);
      return { id: a.id, nombre: a.nombre, vistas: vistas.length, bien: vistas.filter((q) => p.trivia.preguntas[q.id]!.ultimoResultado === 'acierto').length };
    })
    .filter((a) => a.vistas > 0);
  const proyectos = cat.proyectos.flatMap((x) => {
    const hechos = (p.proyectos[x.id]?.hechos ?? []).filter((h) => x.pasos.includes(h)).length;
    return hechos > 0 ? [{ id: x.id, titulo: x.titulo, hechos, total: x.pasos.length }] : [];
  });
  return { porArea, proyectos };
}
