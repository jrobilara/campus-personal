import { url } from '../lib/url';
import type { Catalogo, CatalogoRed, TarjetasRed } from './tipos';
import { useEffect, useState } from 'react';

/** Arma los ids globales a partir de los locales: la forma de v1 más preguntas y proyectos. */
export function expandirCatalogo(red: CatalogoRed): Catalogo {
  const temas = red.temas.map((t) => ({ ...t, area: t.area ?? t.id.split('/')[0]! }));
  const piezas = (k: 't' | 'e' | 'c' | 'q') => temas.flatMap((t) => t[k].map((id) => ({ id: `${t.id}#${id}`, tema: t.id, area: t.area })));
  return {
    areas: red.areas,
    temas: temas.map((t) => ({ id: t.id, area: t.area, titulo: t.titulo, orden: t.orden })),
    tarjetas: piezas('t'),
    ejercicios: piezas('e'),
    casos: piezas('c'),
    preguntas: piezas('q'),
    proyectos: red.proyectos,
  };
}

/** Pide un JSON del sitio una sola vez; si falla, el próximo intento vuelve a pedir. */
function unaVez<T>(archivo: string, convertir: (x: unknown) => T): () => Promise<T> {
  let memo: Promise<T> | undefined;
  return () => {
    memo ??= fetch(url(archivo)).then(async (r) => {
      if (!r.ok) throw new Error(`${archivo}: ${r.status}`);
      return convertir(await r.json());
    }).catch((e) => { memo = undefined; throw e; });
    return memo;
  };
}
export const cargarCatalogo = unaVez('catalogo.json', (x) => expandirCatalogo(x as CatalogoRed));
export const cargarTarjetas = unaVez('tarjetas.json', (x) => x as TarjetasRed);

/** `null` mientras carga; `undefined` si falló. */
function useCargado<T>(cargar: () => Promise<T>): T | null | undefined {
  const [c, setC] = useState<T | null | undefined>(null);
  useEffect(() => { cargar().then(setC, () => setC(undefined)); }, [cargar]);
  return c;
}
export const useCatalogo = () => useCargado(cargarCatalogo);
export const useTarjetas = () => useCargado(cargarTarjetas);
