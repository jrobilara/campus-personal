// El candado de publicación (CONTRATO-V2 §7). Los dos últimos corren solo con CAMPUS_ESTRICTO=1.
import { describe, expect, it } from 'vitest';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { resolve } from 'node:path';
import { parse } from 'yaml';
import foto from '../src/contenido/temas-v1.json';
import { leerCobertura } from '../src/contenido/cobertura';
import { analizarCuerpo } from '../src/contenido/integridad';

const RAIZ = resolve(import.meta.dirname, '..');
const TEMAS = resolve(RAIZ, 'src/content/temas');
const estricto = process.env.CAMPUS_ESTRICTO === '1';
const cobertura = leerCobertura();

const temas = readdirSync(TEMAS).filter((a) => a !== 'ejemplo').flatMap((area) =>
  readdirSync(resolve(TEMAS, area)).map((slug) => ({
    id: `${area}/${slug}`, area, slug,
    mdx: readFileSync(resolve(TEMAS, area, slug, 'tema.mdx'), 'utf8'),
    practica: parse(readFileSync(resolve(TEMAS, area, slug, 'practica.yaml'), 'utf8')) as Record<string, { id: string }[] | undefined>,
  })));
const visibles = temas.filter((t) => cobertura.visibles.includes(t.area));

describe('publicación', () => {
  it('todo lo publicado en v1 sigue existiendo (no se renombra ni se borra)', () => {
    expect(Object.keys(foto)).toHaveLength(24);
    for (const [id, f] of Object.entries(foto)) {
      const t = temas.find((x) => x.id === id);
      expect(t, id).toBeDefined();
      const ids = ['tarjetas', 'ejercicios', 'casos', 'problemas'].flatMap((k) => (t!.practica[k] ?? []).map((x) => x.id));
      expect(f.ids.filter((x) => !ids.includes(x)), id).toEqual([]);
    }
  });
  it.runIf(estricto)('todo simulador usado en un tema visible está construido', () => {
    const usados = new Set(visibles.flatMap((t) => analizarCuerpo(t.mdx).simuladores));
    const vacios = [...usados].filter((s) => readFileSync(resolve(RAIZ, `src/simuladores/${s}.tsx`), 'utf8').includes('EnConstruccion'));
    expect(vacios).toEqual([]);
  });
  it.runIf(estricto)('todo tema visible nuevo o profundizado tiene su verificación aprobada', () => {
    const exigidos = visibles.filter((t) => !(t.id in foto) || cobertura.profundizadas.includes(t.area));
    const sin = exigidos.filter((t) => {
      // El refuerzo de un tema de v1 se verifica en `refuerzo-<slug>.md`; un tema nuevo, en `<slug>.md`.
      const nombre = t.id in foto ? `refuerzo-${t.slug}` : t.slug;
      const informe = resolve(RAIZ, `docs/modulos/v2/verificacion/${nombre}.md`);
      if (!existsSync(informe)) return true;
      const estado = readFileSync(informe, 'utf8').split('\n').filter((l) => l.includes('Estado del tema')).at(-1) ?? '';
      return !(/APROBADO/.test(estado) && /\b0 abiertos\b/.test(estado));
    });
    expect(sin.map((t) => t.id)).toEqual([]);
  });
  it.runIf(estricto)('todo problema real publicado tiene su verificación aprobada', () => {
    const carpeta = resolve(RAIZ, 'src/content/problemas');
    const publicados = readdirSync(carpeta).filter((f) => f.endsWith('.yaml') && !(parse(readFileSync(resolve(carpeta, f), 'utf8')) as { ejemplo?: boolean }).ejemplo).map((f) => f.replace('.yaml', ''));
    const sin = publicados.filter((slug) => {
      const informe = resolve(RAIZ, `docs/modulos/v3/verificacion/problema-${slug}.md`);
      const estado = existsSync(informe) ? readFileSync(informe, 'utf8').trimEnd().split('\n').at(-1)! : '';
      return !/^Estado: APROBADO · 0 abiertos$/.test(estado);
    });
    expect(sin).toEqual([]);
  });
  it.runIf(cobertura.final)('con final: true, ≥14 áreas en todas las listas y ≥110 temas visibles', () => {
    for (const k of ['visibles', 'trivia', 'proyectos'] as const) expect(cobertura[k].length, k).toBeGreaterThanOrEqual(14);
    expect(visibles.length).toBeGreaterThanOrEqual(110);
  });
});
