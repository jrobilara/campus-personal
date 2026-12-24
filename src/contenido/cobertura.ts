// cobertura.yaml: qué está publicado y qué se exige (CONTRATO-V2 §6). Es un objeto, no una colección.
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { parse } from 'yaml';
import { esquemaCobertura, type Cobertura } from './esquemas';
import { AREAS_V1 } from './integridad';

export function leerCobertura(): Cobertura {
  const ruta = resolve(process.cwd(), 'src/content/cobertura.yaml');
  const r = esquemaCobertura.safeParse(parse(readFileSync(ruta, 'utf8')));
  if (!r.success) {
    throw new Error(r.error.issues.map((i) => `[contenido] src/content/cobertura.yaml → ${i.path.map(String).join('.') || '(archivo)'}: ${i.message}`).join('\n'));
  }
  return r.data;
}

/** CAMPUS_BORRADOR=electronica,ia (o `todas`) muestra esas áreas solo en esta corrida, para validar borradores. Pura. */
export function conBorrador(cobertura: Cobertura, env: { CAMPUS_BORRADOR?: string; CI?: string }, areas: readonly string[]): Cobertura {
  const pedido = env.CAMPUS_BORRADOR?.trim();
  if (!pedido) return cobertura;
  if (env.CI) throw new Error('[contenido] CAMPUS_BORRADOR no se puede usar en el CI: publicaría áreas sin terminar');
  const ids = pedido === 'todas' ? [...areas] : pedido.split(',').map((x) => x.trim()).filter(Boolean);
  const desconocida = ids.find((x) => !areas.includes(x));
  if (desconocida) throw new Error(`[contenido] CAMPUS_BORRADOR: el área "${desconocida}" no existe en areas.yaml`);
  const sumar = (xs: string[], mas: string[]) => [...new Set([...xs, ...mas])];
  return {
    ...cobertura,
    visibles: sumar(cobertura.visibles, ids),
    trivia: sumar(cobertura.trivia, ids),
    profundizadas: sumar(cobertura.profundizadas, ids.filter((x) => (AREAS_V1 as readonly string[]).includes(x))),
  };
}
