// Única puerta de entrada de un progreso crudo (PROGRESO-V2.md §3): lo guardado, el import y el deshacer. Puro; no escribe.
import { camposNuevosV2, camposNuevosV3, esquemaProgreso, esquemaProgresoV1, esquemaProgresoV2, VERSION_ACTUAL, type Progreso } from './esquema';

type Crudo = Record<string, unknown>;
type Errores = { issues: { path: PropertyKey[]; message: string }[] };
interface Migracion { valida: (x: unknown) => { success: boolean; error?: Errores }; migrar: (x: Crudo) => Crudo }

/** MIGRACIONES[n] lleva de la versión n a la n+1. Valida ANTES con el esquema viejo: el error nombra el campo que el usuario tiene en su archivo. */
export const MIGRACIONES: Record<number, Migracion> = {
  1: { valida: (x) => esquemaProgresoV1.safeParse(x), migrar: (x) => ({ ...x, version: 2, ...camposNuevosV2() }) },
  2: { valida: (x) => esquemaProgresoV2.safeParse(x), migrar: (x) => ({ ...x, version: 3, ...camposNuevosV3() }) },
};

export type Lectura =
  | { estado: 'vacio' } // no hay nada guardado
  | { estado: 'ok'; progreso: Progreso; migradoDesde?: number }
  | { estado: 'ajeno' } // no es un progreso del campus
  | { estado: 'futuro'; version: number } // lo escribió una app más nueva
  | { estado: 'invalido'; problemas: string[] };

/** El progreso guardado lo escribió una versión más nueva de la app: no se toca. */
export class ErrorVersionFutura extends Error {
  constructor(readonly version: number) {
    super(`Tu progreso es de una versión más nueva de la app (v${version}). Recargá la página.`);
    this.name = 'ErrorVersionFutura';
  }
}

const problemasDe = (e?: Errores) => (e?.issues ?? []).slice(0, 5).map((i) => `${i.path.map(String).join('.') || '(archivo)'}: ${i.message}`);

export function interpretarProgreso(crudo: unknown): Lectura {
  if (crudo === undefined) return { estado: 'vacio' };
  if (typeof crudo !== 'object' || crudo === null || (crudo as Crudo).app !== 'campus-personal') return { estado: 'ajeno' };
  let obj = crudo as Crudo;
  const desde = obj.version;
  if (typeof desde !== 'number' || !Number.isInteger(desde) || desde < 1) return { estado: 'invalido', problemas: ['version: falta o no es un número válido'] };
  if (desde > VERSION_ACTUAL) return { estado: 'futuro', version: desde };
  for (let n = desde; n < VERSION_ACTUAL; n++) {
    const m = MIGRACIONES[n]!;
    const v = m.valida(obj);
    if (!v.success) return { estado: 'invalido', problemas: problemasDe(v.error) };
    obj = m.migrar(obj);
  }
  const r = esquemaProgreso.safeParse(obj);
  if (!r.success) return { estado: 'invalido', problemas: problemasDe(r.error) };
  return desde < VERSION_ACTUAL ? { estado: 'ok', progreso: r.data, migradoDesde: desde } : { estado: 'ok', progreso: r.data };
}
