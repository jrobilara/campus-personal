// Lo puro de "Inventá tu proyecto" (CONTRATO-V3 §6): el borrador de la guía, qué falta, el freno de seguridad y la ficha.
import { TOPES, type DatosPropio, type Propio } from '../progreso/esquema';
import { cortar, leerNumero, normalizar, textoNumero } from './cuaderno';

export const PASOS = ['El problema de tu casa', 'Qué sabés y qué medirías', 'Tres ideas distintas antes de elegir', 'Materiales y costo', 'Cómo vas a saber si funcionó', 'Control de seguridad'] as const;

export const RIESGOS = [
  { id: '220', texto: '220 V (enchufe de pared, tablero, motores de la casa)', alternativa: '220 V: no lo abras ni le conectes nada. Alternativa: medí desde afuera, con un medidor enchufable comprado armado o con sensores alimentados por USB.' },
  { id: 'litio', texto: 'Baterías de litio sueltas', alternativa: 'Litio suelto: puede prenderse fuego. Alternativa: pilas comunes o un cargador portátil comprado, con su protección.' },
  { id: 'volt', texto: 'Más de 12 V', alternativa: 'Más de 12 V: queda afuera. Alternativa: rediseñalo para 5 V (USB) o hasta 12 V, o probalo en un simulador.' },
] as const;
export type Riesgo = (typeof RIESGOS)[number]['id'];

export interface Material { nombre: string; usd: number; tengo: boolean }
export interface Borrador {
  paso: number;
  problema: string;
  sabe: string;
  medir: string;
  ideas: [string, string, string];
  elegida: 0 | 1 | 2;
  materiales: Material[];
  /** "Otro material" a medio escribir */
  otro: { nombre: string; precio: string };
  criterio: { que: string; valor: string; unidad: string };
  riesgos: Riesgo[];
  seguro: boolean;
  /** textos que mencionan algo peligroso y ya se contestó que no lo usan */
  confirmadas: string[];
}

export const borradorVacio = (): Borrador => ({
  paso: 0, problema: '', sabe: '', medir: '', ideas: ['', '', ''], elegida: 0, materiales: [], otro: { nombre: '', precio: '' },
  criterio: { que: '', valor: '', unidad: '' }, riesgos: [], seguro: false, confirmadas: [],
});

/** Lo que salga de localStorage, con forma de borrador: lo que no se entiende queda vacío. */
export function sanear(x: unknown): Borrador {
  const v = borradorVacio();
  const o = (x && typeof x === 'object' ? x : {}) as Record<string, unknown>;
  const obj = (y: unknown) => (y && typeof y === 'object' ? y : {}) as Record<string, unknown>;
  const s = (y: unknown) => (typeof y === 'string' ? y : '');
  const lista = (y: unknown) => (Array.isArray(y) ? y : []);
  const ideas = lista(o.ideas);
  return {
    paso: Number.isInteger(o.paso) && (o.paso as number) >= 0 && (o.paso as number) < PASOS.length ? (o.paso as number) : v.paso,
    problema: s(o.problema), sabe: s(o.sabe), medir: s(o.medir),
    ideas: [s(ideas[0]), s(ideas[1]), s(ideas[2])],
    elegida: o.elegida === 1 || o.elegida === 2 ? o.elegida : 0,
    materiales: lista(o.materiales).slice(0, TOPES.materiales).map(obj)
      .filter((m) => typeof m.nombre === 'string' && typeof m.usd === 'number' && m.usd >= 0)
      .map((m) => ({ nombre: m.nombre as string, usd: m.usd as number, tengo: m.tengo === true })),
    otro: { nombre: s(obj(o.otro).nombre), precio: s(obj(o.otro).precio) },
    criterio: { que: s(obj(o.criterio).que), valor: s(obj(o.criterio).valor), unidad: s(obj(o.criterio).unidad) },
    riesgos: RIESGOS.map((r) => r.id).filter((id) => lista(o.riesgos).includes(id)),
    seguro: o.seguro === true,
    confirmadas: lista(o.confirmadas).filter((t): t is string => typeof t === 'string'),
  };
}

/** Qué falta para pasar de ese paso; "" si se puede seguir. */
export function falta(b: Borrador, paso: number): string {
  const vacio = (t: string) => !t.trim();
  if (paso === 0 && vacio(b.problema)) return 'Contá el problema.';
  if (paso === 1 && (vacio(b.sabe) || vacio(b.medir))) return 'Completá las dos cosas.';
  if (paso === 2) {
    if (b.ideas.some(vacio)) return 'Faltan ideas: escribí las tres antes de elegir.';
    if (new Set(b.ideas.map(normalizar)).size < 3) return 'Hay dos ideas iguales.';
  }
  if (paso === 3 && (!vacio(b.otro.nombre) || !vacio(b.otro.precio))) return 'Tocá «Agregar material» o borrá lo que escribiste en «Otro material».';
  if (paso === 4) {
    if (vacio(b.criterio.que) || vacio(b.criterio.valor) || vacio(b.criterio.unidad)) return 'Poné qué vas a medir, un número y la unidad.';
    const n = leerNumero(b.criterio.valor);
    if (!n.ok) return n.error;
  }
  if (paso === 5) {
    if (b.riesgos.length) return 'Con eso marcado no se puede terminar.';
    if (!b.seguro) return 'Confirmá que anda con USB, pilas o hasta 12 V.';
  }
  return '';
}
export function primerPasoIncompleto(b: Borrador): number | null {
  const i = PASOS.findIndex((_, paso) => falta(b, paso) !== '');
  return i < 0 ? null : i;
}

const NOMBRES = /tablero|enchuf|toma\s*-?\s*corriente|red electrica|litio|\bli[\s-]?(?:ion|po)\b|lipo\b|18650/;
/** Lo que, después de "220", dice que no es una tensión: otra unidad, un símbolo de plata o temperatura, o una cantidad. */
const NO_ES_TENSION = /^\s*(?:\$|us\$|u\$s|°|º|%|(?:k?ohm(?:io)?s?|[kmμµ]?ω|k|[μµunpm]f|farad\w*|min(?:utos?)?|seg(?:undos?)?|m?s|h|horas?|dias?|semanas?|meses|anos?|ma|mah|amper\w*|k?wh?|watts?|vatios?|[km]?hz|mm|cm|centimetros?|km|m|metros?|k?g|gr|gramos?|kilos?|m?l|litros?|mv|grados|veces|vueltas|rpm|lux|lumen\w*|[kmg]b|bytes|mediciones|datos|muestras|personas|unidades|pesos|usd|dolares)(?![a-z]))/;
/** "el 220", "con 220", "uso 220"…: así dicho, es la red de la casa. */
const ANTES_DE_LA_RED = /(?<![a-z0-9])(?:el|al|del|los|con|uso|usa|a|de)\s+$/;
/** Sin eso adelante, "220" pregunta si está al final, antes de una puntuación o de un conector. */
const DESPUES_DE_LA_RED = /^\s*(?:$|[.,;:!?)\]}"'»”…/–—-]|(?:de|del|en|a|al|y|e|o|u|con|para|por|que|sin|desde|hasta|directo|directa|directamente|alterna|continua|domiciliaria|domiciliario|monofasica|monofasico)(?![a-z0-9$]))/;
const nombra220 = (t: string) =>
  [...t.matchAll(/(?<![\d.,])(?<!\$\s*)220(?!\d|[.,]\d)/g)].some((m) => {
    const despues = t.slice(m.index + 3);
    return !NO_ES_TENSION.test(despues) && (ANTES_DE_LA_RED.test(t.slice(0, m.index)) || DESPUES_DE_LA_RED.test(despues));
  });
/** Corriente o tensión nombrada sin número adelante (con número decide el número). */
const SIN_NUMERO = /(?<!\d\s*)\b(?:vdc|vac|vca|voltios)\b/;
/** "24 V", "24-volt" y los pares "12/24 V" (alcanza con que uno pase de 12). */
const CON_NUMERO = /(\d+(?:[.,]\d+)*(?:\s*\/\s*\d+(?:[.,]\d+)*)*)\s*-?\s*([km])?(?:v(?:cc|dc|ac|ca)?|volts?|voltios?)(?![a-z0-9])/gi;

function peligroso(texto: string): boolean {
  const original = texto.normalize('NFD').replace(/\p{M}/gu, '');
  const t = original.toLowerCase();
  if (NOMBRES.test(t) || nombra220(t) || SIN_NUMERO.test(t)) return true;
  return [...original.matchAll(CON_NUMERO)].some(([, numeros, prefijo]) => {
    const factor = prefijo === 'M' ? 1e6 : prefijo === 'm' ? 0.001 : prefijo ? 1000 : 1;
    return numeros!.split('/').some((x) => {
      const n = x.trim();
      return Number((/^\d{1,3}(\.\d{3})+(,\d+)?$/.test(n) ? n.replace(/\./g, '') : n).replace(',', '.')) * factor > 12;
    });
  });
}

/** Los textos que nombran 220 V, tablero, enchufe, litio o más de 12 V: antes de seguir se pregunta. */
export function menciones(b: Borrador): string[] {
  // el número y la unidad del criterio van en campos separados: se leen juntos
  const criterio = `${b.criterio.valor} ${b.criterio.unidad}`.trim();
  return [b.problema, b.sabe, b.medir, ...b.ideas, ...b.materiales.map((m) => m.nombre), b.otro.nombre, b.criterio.que, criterio].filter(peligroso);
}

export const costoAComprar = (materiales: Material[]) => materiales.filter((m) => !m.tengo).reduce((s, m) => s + m.usd, 0);

/** La ficha que se guarda. Tira si falta algo o no pasó el control de seguridad: no hay otra puerta. */
export function aDatos(b: Borrador): DatosPropio {
  const paso = primerPasoIncompleto(b);
  if (paso !== null) throw new Error(falta(b, paso));
  const valor = leerNumero(b.criterio.valor);
  if (!valor.ok) throw new Error(valor.error);
  return {
    titulo: cortar(b.ideas[b.elegida].trim(), TOPES.titulo).texto,
    problema: b.problema, sabe: b.sabe, medir: b.medir, ideas: b.ideas, elegida: b.elegida, materiales: b.materiales,
    criterio: { que: b.criterio.que.trim(), valor: valor.valor, unidad: b.criterio.unidad.trim() },
    seguro: true,
  };
}

/** Para editar: todo cargado, menos el control de seguridad, que se hace de nuevo. */
export const desdePropio = (p: Propio): Borrador => ({
  ...borradorVacio(), problema: p.problema, sabe: p.sabe, medir: p.medir, ideas: p.ideas, elegida: p.elegida, materiales: p.materiales,
  criterio: { que: p.criterio.que, valor: textoNumero(p.criterio.valor), unidad: p.criterio.unidad },
});
