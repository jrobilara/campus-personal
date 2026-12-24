// Frente y dorso de las tarjetas ya renderizados: solo lo pide /repaso/.
import type { APIRoute } from 'astro';
import { cargarCampus } from '../contenido/campus';
import { armarTarjetas } from '../contenido/datos-islas';

export const GET: APIRoute = async () =>
  new Response(JSON.stringify(armarTarjetas((await cargarCampus()).temas)), { headers: { 'Content-Type': 'application/json' } });
