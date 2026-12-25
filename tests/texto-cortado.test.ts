// En YAML, un texto sin comillas dentro de llaves se corta en la primera coma y lo que sigue queda como una clave
// vacía: `{ nombre: PC con Python 3, Mosquitto }`. El esquema descarta claves de más, así que nadie avisa.
import { expect, it } from 'vitest';
import { globSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { parse } from 'yaml';

const CONTENIDO = resolve(import.meta.dirname, '../src/content');

function cortados(nodo: unknown, ruta = ''): string[] {
  if (Array.isArray(nodo)) return nodo.flatMap((x, i) => cortados(x, `${ruta}/${i}`));
  if (nodo === null || typeof nodo !== 'object') return [];
  return Object.entries(nodo).flatMap(([clave, valor]) =>
    valor === null && !/^[a-z][A-Za-z0-9]*$/.test(clave) ? [`${ruta} → "${clave}"`] : cortados(valor, `${ruta}/${clave}`));
}

it('reconoce un texto cortado por una coma', () => {
  expect(cortados(parse('- { nombre: PC con Python 3, Mosquitto y mpremote, nota: Queda en tu red }'))).toHaveLength(1);
  expect(cortados(parse('- { nombre: "PC con Python 3, Mosquitto", anio: null }'))).toEqual([]);
});

it('ningún texto del contenido quedó cortado por una coma sin comillas', () => {
  const malos = globSync('**/*.{yaml,mdx}', { cwd: CONTENIDO }).flatMap((archivo) => {
    const crudo = readFileSync(resolve(CONTENIDO, archivo), 'utf8');
    const datos = archivo.endsWith('.mdx') ? crudo.split(/^---$/m)[1] ?? '' : crudo;
    return cortados(parse(datos)).map((c) => `${archivo} ${c}`);
  });
  expect(malos).toEqual([]);
}, 30_000); // lee todo el contenido: con la PC cargada pasa los 5 s
