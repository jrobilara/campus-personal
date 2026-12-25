// Lo puro de /materias/: agrupar el plan y decir qué pasa con cada materia.
export const CARRERAS = [
  { id: 'ing-informatica', nombre: 'Ingeniería en Informática', aviso: null },
  { id: 'ing-electronica', nombre: 'Ingeniería Electrónica', aviso: 'Solo por nombre: el plan no trae los contenidos de las materias ni qué hay que aprobar antes de cada una. Los temas se eligieron por el nombre. Los números E01 a E37 son el orden en el plan, no un código de la facultad.' },
  { id: 'lic-gestion-tecnologia', nombre: 'Licenciatura en Gestión de Tecnología', aviso: 'Solo por nombre: la universidad no publica sus contenidos.' },
] as const;

interface Ubicada { carrera: string; anio: number | null; cuatrimestre: 1 | 2 | null }
const CUATRIMESTRE = { 1: '1.er cuatrimestre', 2: '2.º cuatrimestre' } as const;

export function agruparPlan<M extends Ubicada>(plan: M[]) {
  return CARRERAS.map((c) => {
    const periodos = new Map<string, { orden: number; titulo: string; materias: M[] }>();
    for (const m of plan.filter((x) => x.carrera === c.id)) {
      const orden = m.anio === null ? 1000 : m.anio * 10 + (m.cuatrimestre ?? 3);
      const titulo = m.anio === null ? 'Sin año fijo' : `${m.anio}.º año, ${m.cuatrimestre ? CUATRIMESTRE[m.cuatrimestre] : 'anuales'}`;
      const p = periodos.get(titulo) ?? { orden, titulo, materias: [] };
      p.materias.push(m);
      periodos.set(titulo, p);
    }
    return { ...c, periodos: [...periodos.values()].sort((a, b) => a.orden - b.orden) };
  }).filter((c) => c.periodos.length > 0);
}

export const temasDeMateria = <T extends { data: { materias: { carrera: string; codigo: string }[] } }>(temas: T[], m: { carrera: string; codigo: string }): T[] =>
  temas.filter((t) => t.data.materias.some((x) => x.carrera === m.carrera && x.codigo === m.codigo));

const SIN_TEMAS = {
  idioma: 'Es de idioma: el campus no la cubre.',
  'computacion-transversal': 'Computación transversal: el campus no la cubre.',
  practica: 'Es la práctica profesional: no lleva temas.',
  taller: 'Es un taller: se cursa haciendo, no lleva temas propios.',
  electiva: 'Es electiva: el campus no la exige.',
  'proyecto-final': 'Es el trabajo final: no lleva temas.',
  'programa-no-publicado': 'La universidad no publicó su programa.',
  'programa-sin-relevar': 'Programa sin verificar. Falta leer su programa.',
  'fuera-de-alcance': 'Queda fuera del campus: no lleva temas.',
  'solo-por-nombre': 'Todavía no hay temas.',
} as const;

/** El renglón que acompaña a una materia; `null` si sus temas se explican solos. */
export function explicarMateria(m: { exigeCobertura: boolean; motivo?: keyof typeof SIN_TEMAS }, temas: number): string | null {
  if (temas === 0) return m.exigeCobertura || !m.motivo ? 'Todavía no hay temas.' : SIN_TEMAS[m.motivo];
  if (m.motivo === 'programa-sin-relevar') return 'Programa sin verificar: la relación es solo por el nombre de la materia.';
  if (m.motivo === 'solo-por-nombre') return 'Relación solo por nombre.';
  return null;
}

/** En la cabecera de un tema: las de Electrónica van aparte, porque su plan no dice de qué universidad es. */
export function materiasPorRotulo<M extends { carrera: string }>(materias: M[]) {
  return [
    { rotulo: 'UNLaM', materias: materias.filter((m) => m.carrera !== 'ing-electronica') },
    { rotulo: 'Electrónica, solo por nombre', materias: materias.filter((m) => m.carrera === 'ing-electronica') },
  ].filter((g) => g.materias.length > 0);
}

/** Lo que va antes de cada ítem de una lista de `n`: «A, B y C». */
export const unirConY = (n: number): string[] => Array.from({ length: n }, (_, i) => (i === 0 ? '' : i === n - 1 ? ' y ' : ', '));
