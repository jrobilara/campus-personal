// Lo puro de las pantallas de proyectos: filtros, textos de la ficha y materias (CONTRATO-V2 §3.3).
const num = (n: number) => n.toLocaleString('es-AR', { maximumFractionDigits: 2 });

export const CLAVES_FILTRO = ['area', 'magnitud', 'dificultad', 'tipo'] as const;
export type ClaveFiltro = (typeof CLAVES_FILTRO)[number];
export type Filtros = Record<ClaveFiltro, string>;
export type FichaFiltrable = { id: string } & Record<ClaveFiltro, string>;
export const SIN_FILTROS: Filtros = { area: '', magnitud: '', dificultad: '', tipo: '' };

export const filtrar = (fichas: FichaFiltrable[], f: Filtros): string[] =>
  fichas.filter((x) => CLAVES_FILTRO.every((k) => !f[k] || x[k] === f[k])).map((x) => x.id);

/** Sin resultados: el filtro que, sacándolo, devuelve más proyectos. `null` si hay resultados o ninguno alcanza solo. */
export function filtroQueSacar(fichas: FichaFiltrable[], f: Filtros): ClaveFiltro | null {
  if (filtrar(fichas, f).length > 0) return null;
  let mejor: ClaveFiltro | null = null;
  let cuantos = 0;
  for (const k of CLAVES_FILTRO) {
    if (!f[k]) continue;
    const n = filtrar(fichas, { ...f, [k]: '' }).length;
    if (n > cuantos) { mejor = k; cuantos = n; }
  }
  return mejor;
}

export const MAGNITUD = { chico: 'Chico', mediano: 'Mediano', grande: 'Grande' } as const;
export const DURACION = { chico: 'una tarde', mediano: 'un fin de semana', grande: 'varias semanas' } as const;
export const DIFICULTAD = { basico: 'Básico', intermedio: 'Intermedio', avanzado: 'Avanzado' } as const;
export const TIPO = { software: 'Software', hardware: 'Hardware', datos: 'Datos', simulacion: 'Simulación' } as const;
export const ALIMENTACION = {
  usb: 'USB', pilas: 'Pilas', 'fuente-hasta-12v': 'Fuente de hasta 12 V', 'medidor-comercial': 'Enchufe medidor comercial, sin abrirlo', manual: 'Manual (la generás vos)',
} as const;

export function textoHoras({ min, max }: { min: number; max: number }): string {
  if (min === max) return `${num(max)} ${max === 1 ? 'hora' : 'horas'}`;
  return `${num(min)} a ${num(max)} horas`;
}
export function textoCosto({ usdMin, usdMax }: { usdMin: number; usdMax: number }): string {
  if (usdMax === 0) return 'Sin costo';
  return usdMin === usdMax ? `USD ${num(usdMax)}` : `USD ${num(usdMin)} a ${num(usdMax)}`;
}
const MESES = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];
export const textoMes = (aaaaMm: string) => `${MESES[Number(aaaaMm.slice(5, 7)) - 1]} de ${aaaaMm.slice(0, 4)}`;

/** Unión de las materias de sus temas y las propias del proyecto, en el orden del plan. */
export function materiasDelProyecto<M extends { codigo: string }>(temas: { data: { materias: { codigo: string }[] } }[], propias: string[], plan: M[]): M[] {
  const codigos = new Set([...temas.flatMap((t) => t.data.materias.map((m) => m.codigo)), ...propias]);
  return plan.filter((m) => codigos.has(m.codigo));
}

/** Ruta de la página de un tema: el de ejemplo vive en /ejemplo/ (regla I14). */
export const rutaTema = (t: { id: string; data: { ejemplo: boolean } }) => (t.data.ejemplo ? 'ejemplo/' : `${t.id}/`);
