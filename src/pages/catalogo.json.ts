// Catálogo para las islas (todas las páginas): áreas visibles, temas con sus ids locales y proyectos. Sin HTML.
// Sin tema ni proyecto de ejemplo (salvo CAMPUS_INCLUIR_EJEMPLO=1, regla I14).
import type { APIRoute } from 'astro';
import { cargarCampus } from '../contenido/campus';
import { armarCatalogo } from '../contenido/datos-islas';

export const GET: APIRoute = async () =>
  new Response(JSON.stringify(armarCatalogo(await cargarCampus())), { headers: { 'Content-Type': 'application/json' } });
