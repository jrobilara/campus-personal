// Banco de trivia completo: solo lo pide /desafio/.
import type { APIRoute } from 'astro';
import { cargarCampus } from '../contenido/campus';
import { armarTrivia } from '../contenido/datos-islas';

export const GET: APIRoute = async () =>
  new Response(JSON.stringify(armarTrivia((await cargarCampus()).temas)), { headers: { 'Content-Type': 'application/json' } });
