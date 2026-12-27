// src/contenido/integridad.ts — reglas I1-I15 (CONTRATO-CONTENIDO.md §4), I16-I27 (CONTRATO-V2 §7) e I28 (CONTRATO-V3 §3).
// Función pura: no importa `astro:content` (así Vitest la usa directo).
import { esAcademica, RE_SLUG, type Area, type Cobertura, type MateriaPlan, type Practica, type ProblemaReal, type Proyecto, type TemaFrontmatter } from './esquemas';

export type Severidad = 'error' | 'aviso';
export interface Problema {
  archivo: string;
  campo: string;
  mensaje: string;
  severidad: Severidad;
  regla: string;
}
export interface EntradaTema {
  id: string;
  archivo: string;
  data: TemaFrontmatter;
  cuerpo: string;
}
export interface EntradaPractica {
  id: string;
  archivo: string;
  data: Practica;
}
export interface OpcionesIntegridad {
  estricto: boolean;
  simuladores: readonly string[];
}

/** Rutas de la app que un área no puede usar como id (I15). */
export const RUTAS_RESERVADAS = ['ejemplo', 'repaso', 'progreso', 'buscar', 'ajustes', 'pagefind', 'catalogo', 'desafio', 'proyectos', 'materias', 'trivia', 'tarjetas', 'problemas'] as const;

const RE_APERTURA = /^<(CasoReal|Intuicion|Formal)(\s[^>]*)?>\s*$/;
const RE_CIERRE = /^<\/(CasoReal|Intuicion|Formal)>\s*$/;
const RE_SIM = /<(Sim[A-Z][A-Za-z0-9]*)\b/g;
const RE_CITA = /<Cita\b[^>]*?\bf="([^"]*)"/g;
const RE_SIM_CON_FUENTES = /<(?:SimEscala|SimLineaTiempo)\b[\s\S]*?\/>/g;
const RE_F = /\bf:\s*["']([^"']+)["']/g;
const RE_PROHIBIDO_IMPORT = /^(import|export)\s/;
const RE_PROHIBIDO_TITULO = /^#{1,2}\s/;
const ORDEN_SECCIONES = ['CasoReal', 'Intuicion', 'Formal'] as const;
type NombreSeccion = (typeof ORDEN_SECCIONES)[number];

export interface SeccionCuerpo {
  nombre: NombreSeccion;
  /** número de línea (1-based, dentro del cuerpo) de la apertura */
  linea: number;
  /** contenido de la sección sin los bloques de código */
  texto: string;
}
export interface AnalisisCuerpo {
  errores: { linea: number; mensaje: string }[];
  secciones: SeccionCuerpo[];
  /** nombres `Sim…` usados en todo el cuerpo (fuera de bloques de código), con repeticiones */
  simuladores: string[];
  /** ids `f` de todos los `<Cita f="…">` del cuerpo (fuera de bloques de código) */
  citas: string[];
  /** ids `f: "…"` dentro de <SimEscala> y <SimLineaTiempo> (I27) */
  fuentesDeSim: string[];
}

/** Quita el frontmatter si `cuerpo` todavía lo trae. */
function sinFrontmatter(cuerpo: string): { texto: string; desplazamiento: number } {
  const t = cuerpo.replace(/\r\n?/g, '\n');
  const m = /^---\n[\s\S]*?\n---\n?/.exec(t);
  if (!m) return { texto: t, desplazamiento: 0 };
  return { texto: t.slice(m[0].length), desplazamiento: m[0].split('\n').length - 1 };
}

/** Analiza la forma del cuerpo de `tema.mdx` (regla I6) sin parsear MDX: regex por línea. */
export function analizarCuerpo(cuerpo: string): AnalisisCuerpo {
  const { texto } = sinFrontmatter(cuerpo);
  const lineas = texto.split('\n');
  const errores: AnalisisCuerpo['errores'] = [];
  const secciones: SeccionCuerpo[] = [];
  const sinCodigo: string[] = []; // todas las líneas fuera de bloques de código
  let enCodigo = false;
  let enComentario = false;
  let actual: { nombre: NombreSeccion; linea: number; lineas: string[] } | null = null;

  lineas.forEach((l, idx) => {
    const n = idx + 1;
    const t = l.trim();

    if (/^\s*(```|~~~)/.test(l)) {
      enCodigo = !enCodigo;
      if (!actual) errores.push({ linea: n, mensaje: 'hay contenido fuera de <CasoReal>, <Intuicion> y <Formal> (solo se permiten líneas en blanco y comentarios {/* … */})' });
      return;
    }
    if (enCodigo) return;

    if (!actual) {
      // fuera de sección: solo blancos y comentarios
      if (enComentario) {
        if (t.includes('*/}')) enComentario = false;
        return;
      }
      if (t === '') return;
      if (/^\{\/\*.*\*\/\}$/.test(t)) return;
      if (t.startsWith('{/*')) {
        enComentario = !t.includes('*/}');
        return;
      }
      const ap = RE_APERTURA.exec(t);
      if (ap) {
        actual = { nombre: ap[1] as NombreSeccion, linea: n, lineas: [] };
        return;
      }
      if (RE_PROHIBIDO_IMPORT.test(t)) {
        errores.push({ linea: n, mensaje: 'prohibido `import`/`export` en el cuerpo: los componentes llegan inyectados' });
      } else if (RE_CIERRE.test(t)) {
        errores.push({ linea: n, mensaje: `cierre ${t} sin su apertura` });
      } else {
        errores.push({ linea: n, mensaje: 'hay contenido fuera de <CasoReal>, <Intuicion> y <Formal> (solo se permiten líneas en blanco y comentarios {/* … */})' });
      }
      return;
    }

    // dentro de una sección
    const ap = RE_APERTURA.exec(t);
    if (ap) {
      errores.push({ linea: n, mensaje: `<${ap[1]}> adentro de <${actual.nombre}>: las secciones no se anidan` });
      return;
    }
    const ci = RE_CIERRE.exec(t);
    if (ci) {
      if (ci[1] !== actual.nombre) {
        errores.push({ linea: n, mensaje: `</${ci[1]}> no corresponde: está abierta <${actual.nombre}> (línea ${actual.linea})` });
      }
      secciones.push({ nombre: actual.nombre, linea: actual.linea, texto: actual.lineas.join('\n') });
      actual = null;
      return;
    }
    if (RE_PROHIBIDO_IMPORT.test(t)) {
      errores.push({ linea: n, mensaje: 'prohibido `import`/`export` en el cuerpo: los componentes llegan inyectados' });
    }
    if (RE_PROHIBIDO_TITULO.test(t)) {
      errores.push({ linea: n, mensaje: 'prohibido `#` y `##` en el cuerpo: los subtítulos son `###` o `####`' });
    }
    actual.lineas.push(l);
    sinCodigo.push(l);
  });

  const sec = actual as { nombre: NombreSeccion; linea: number } | null;
  if (sec) errores.push({ linea: sec.linea, mensaje: `<${sec.nombre}> se abre acá y nunca se cierra` });

  // exactamente una de cada una, en orden
  for (const nombre of ORDEN_SECCIONES) {
    const cuantas = secciones.filter((s) => s.nombre === nombre).length;
    if (cuantas !== 1) {
      errores.push({ linea: 1, mensaje: `tiene que haber exactamente un <${nombre}> (hay ${cuantas})` });
    }
  }
  const orden = secciones.map((s) => s.nombre).filter((n, i, a) => a.indexOf(n) === i);
  const esperado = ORDEN_SECCIONES.filter((n) => orden.includes(n));
  if (orden.join() !== esperado.join()) {
    errores.push({ linea: 1, mensaje: 'las secciones tienen que ir en este orden: <CasoReal>, <Intuicion>, <Formal>' });
  }

  const todo = sinCodigo.join('\n');
  const simuladores = [...todo.matchAll(RE_SIM)].map((m) => m[1]!);
  const citas = [...todo.matchAll(RE_CITA)].map((m) => m[1]!);
  const fuentesDeSim = [...todo.matchAll(RE_SIM_CON_FUENTES)].flatMap((m) => [...m[0].matchAll(RE_F)].map((f) => f[1]!));
  return { errores, secciones, simuladores, citas, fuentesDeSim };
}

/** Formato único de mensaje: archivo → campo: mensaje (regla). */
export function formatearProblema(p: Problema): string {
  return `[contenido] ${p.archivo} → ${p.campo}: ${p.mensaje} (regla ${p.regla})`;
}

const archivoTema = (id: string) => `src/content/temas/${id}/tema.mdx`;
const archivoPractica = (id: string) => `src/content/temas/${id}/practica.yaml`;

export interface EntradaProyecto { id: string; archivo: string; data: Proyecto }
export interface EntradaProblema { id: string; archivo: string; data: ProblemaReal }
/** Foto cerrada de los 24 temas publicados en v1 (temas-v1.json). */
export type FotoV1 = Record<string, { ejercicios: number; profundizar: number; ids: string[] }>;
export interface MundoContenido {
  areas: Area[]; temas: EntradaTema[]; practicas: EntradaPractica[];
  materias?: MateriaPlan[]; proyectos?: EntradaProyecto[]; problemas?: EntradaProblema[]; cobertura?: Cobertura; temasV1?: FotoV1;
}

/** Firma de v1: sin cobertura, todas las áreas cuentan como visibles y I16-I27 no corren. */
export function verificarIntegridad(areas: Area[], temas: EntradaTema[], practicas: EntradaPractica[], opciones: OpcionesIntegridad): Problema[] {
  return verificarMundo({ areas, temas, practicas }, opciones);
}

export function verificarMundo(mundo: MundoContenido, opciones: OpcionesIntegridad): Problema[] {
  const { areas, temas, practicas, cobertura } = mundo;
  const visibles = new Set(cobertura ? cobertura.visibles : areas.map((a) => a.id));
  const out: Problema[] = [];
  const err = (regla: string, archivo: string, campo: string, mensaje: string, severidad: Severidad = 'error') =>
    out.push({ regla, archivo, campo, mensaje, severidad });

  const areasPorId = new Map(areas.map((a) => [a.id, a]));
  const practicaPorId = new Map(practicas.map((p) => [p.id, p]));
  const temaPorId = new Map(temas.map((t) => [t.id, t]));

  // I15 — ids de área reservados
  areas.forEach((a) => {
    if ((RUTAS_RESERVADAS as readonly string[]).includes(a.id)) {
      err('I15', 'src/content/areas.yaml', `id=${a.id}`, `el id "${a.id}" es una ruta reservada de la app (${RUTAS_RESERVADAS.join(', ')})`);
    }
  });

  // I1 — tema.mdx y practica.yaml van de a pares
  temas.forEach((t) => {
    if (!practicaPorId.has(t.id)) err('I1', archivoPractica(t.id), 'archivo', `falta practica.yaml: el tema "${t.id}" no tiene práctica`);
  });
  practicas.forEach((p) => {
    if (!temaPorId.has(p.id)) err('I1', archivoTema(p.id), 'archivo', `falta tema.mdx: la práctica "${p.id}" no tiene tema`);
  });

  // I2 — área existente y carpeta coherente
  temas.forEach((t) => {
    const carpeta = t.id.split('/')[0]!;
    if (!areasPorId.has(t.data.area)) {
      err('I2', t.archivo, 'area', `el área "${t.data.area}" no existe en src/content/areas.yaml`);
    }
    if (t.data.ejemplo) {
      if (carpeta !== 'ejemplo') err('I2', t.archivo, 'ejemplo', `un tema con ejemplo: true tiene que vivir en temas/ejemplo/ (está en temas/${carpeta}/)`);
    } else if (carpeta === 'ejemplo') {
      err('I2', t.archivo, 'ejemplo', 'un tema en temas/ejemplo/ tiene que llevar ejemplo: true');
    } else if (carpeta !== t.data.area) {
      err('I2', t.archivo, 'area', `la carpeta del área ("${carpeta}") no coincide con area: "${t.data.area}"`);
    }
  });

  // I3 — orden único por área (el tema de ejemplo no cuenta: convive con los reales)
  const ordenes = new Map<string, string>();
  temas
    .filter((t) => !t.data.ejemplo)
    .forEach((t) => {
      const k = `${t.data.area}#${t.data.orden}`;
      const otro = ordenes.get(k);
      if (otro) err('I3', t.archivo, 'orden', `el orden ${t.data.orden} ya lo usa "${otro}" en el área "${t.data.area}"`);
      else ordenes.set(k, t.id);
    });

  // I4 — prerrequisitos existentes (aviso; error en estricto)
  temas.forEach((t) => {
    t.data.prerrequisitos.forEach((pr, i) => {
      if (pr === t.id) err('I4', t.archivo, `prerrequisitos.${i}`, 'un tema no puede ser prerrequisito de sí mismo', opciones.estricto ? 'error' : 'aviso');
      else if (!temaPorId.has(pr)) err('I4', t.archivo, `prerrequisitos.${i}`, `el tema "${pr}" no existe todavía`, opciones.estricto ? 'error' : 'aviso');
    });
  });

  // I5 — fuentes referenciadas en practica.yaml existen; las de problemas no son video ni blog
  practicas.forEach((p) => {
    const t = temaPorId.get(p.id);
    if (!t) return;
    const fuentes = new Map(t.data.fuentes.map((f) => [f.id, f]));
    const revisar = (ref: string | undefined, campo: string) => {
      if (ref !== undefined && !fuentes.has(ref)) err('I5', p.archivo, campo, `la fuente "${ref}" no está en las fuentes de tema.mdx`);
    };
    p.data.tarjetas.forEach((x, i) => revisar(x.fuente, `tarjetas.${i}.fuente`));
    p.data.ejercicios.forEach((x, i) => revisar(x.fuente, `ejercicios.${i}.fuente`));
    p.data.casos.forEach((x, i) => revisar(x.fuente, `casos.${i}.fuente`));
    p.data.problemas.forEach((x, i) => {
      revisar(x.fuente, `problemas.${i}.fuente`);
      const f = fuentes.get(x.fuente);
      if (f && (f.tipo === 'video' || f.tipo === 'blog')) {
        err('I5', p.archivo, `problemas.${i}.fuente`, `la fuente "${x.fuente}" es de tipo ${f.tipo}: un problema recomendado necesita libro, doc oficial o curso abierto`);
      }
    });
  });

  // I6-I11 — cuerpo de tema.mdx
  const usosSim = new Map<string, number>(); // por área, sin ejemplo
  temas.forEach((t) => {
    const a = analizarCuerpo(t.cuerpo);
    const campoLinea = (l: number) => `cuerpo (línea ${l})`;
    a.errores.forEach((e) => err('I6', t.archivo, campoLinea(e.linea), e.mensaje));

    // I7 — caso de guardia obligatorio
    const area = areasPorId.get(t.data.area);
    const prac = practicaPorId.get(t.id);
    if (area?.exigeCasoDeGuardia && prac && prac.data.casos.length < 1 && !t.data.ejemplo) {
      err('I7', archivoPractica(t.id), 'casos', `el área "${area.id}" exige ≥1 caso de guardia`);
    }

    // I8 — Intuicion con simulador y analogía
    const intu = a.secciones.find((s) => s.nombre === 'Intuicion');
    if (intu) {
      if (!/<Sim[A-Z]/.test(intu.texto)) err('I8', t.archivo, campoLinea(intu.linea), '<Intuicion> necesita ≥1 simulador (<Sim…>)');
      if (!/<Analogia\b/.test(intu.texto)) err('I8', t.archivo, campoLinea(intu.linea), '<Intuicion> necesita ≥1 <Analogia>');
    }

    // I9 — simuladores del catálogo
    new Set(a.simuladores).forEach((s) => {
      if (!opciones.simuladores.includes(s)) {
        err('I9', t.archivo, 'cuerpo', `<${s}> no está en el catálogo de simuladores (${opciones.simuladores.join(', ')})`);
      }
    });

    // I27 — fuentes de los datos de SimEscala y SimLineaTiempo
    const fuentesI27 = new Map(t.data.fuentes.map((f) => [f.id, f]));
    if (cobertura) new Set(a.fuentesDeSim).forEach((c) => {
      const f = fuentesI27.get(c);
      if (!f) err('I27', t.archivo, 'cuerpo', `un simulador usa f: "${c}", que no está en las fuentes del frontmatter`);
      else if (f.verMas) err('I27', t.archivo, 'cuerpo', `un simulador usa f: "${c}", que es una fuente "para ver más"`);
    });

    // I10 — citas a fuentes existentes con verMas: false
    const fuentes = new Map(t.data.fuentes.map((f) => [f.id, f]));
    new Set(a.citas).forEach((c) => {
      const f = fuentes.get(c);
      if (!f) err('I10', t.archivo, 'cuerpo', `<Cita f="${c}"> apunta a una fuente que no está en el frontmatter`);
      else if (f.verMas) err('I10', t.archivo, 'cuerpo', `<Cita f="${c}"> apunta a una fuente "para ver más": solo se citan las fuentes principales`);
    });

    // I11 — toda fuente principal se usa; Formal tiene ≥1 Cita
    const usadas = new Set([...a.citas, ...a.fuentesDeSim]);
    if (prac) {
      const p = prac.data;
      [...p.tarjetas, ...p.ejercicios, ...p.casos, ...p.problemas, ...p.trivia].forEach((x) => {
        if (x.fuente) usadas.add(x.fuente);
      });
    }
    t.data.fuentes.forEach((f, i) => {
      if (!f.verMas && !usadas.has(f.id)) {
        err('I11', t.archivo, `fuentes.${i}`, `la fuente principal "${f.id}" nunca se usa: citala con <Cita f="${f.id}" /> o referenciala desde practica.yaml`);
      }
    });
    const formal = a.secciones.find((s) => s.nombre === 'Formal');
    if (formal && !/<Cita\b/.test(formal.texto)) err('I11', t.archivo, campoLinea(formal.linea), '<Formal> necesita ≥1 <Cita>');

    if (!t.data.ejemplo) usosSim.set(t.data.area, (usosSim.get(t.data.area) ?? 0) + a.simuladores.length);
  });

  // I12 / I13 — estricto: ≥3 temas y ≥2 usos de simulador por área (sin el ejemplo)
  if (opciones.estricto) {
    areas.filter((a) => visibles.has(a.id)).forEach((a) => {
      const n = temas.filter((t) => t.data.area === a.id && !t.data.ejemplo).length;
      if (n < 3) err('I12', 'src/content/areas.yaml', `id=${a.id}`, `el área "${a.id}" tiene ${n === 1 ? '1 tema' : `${n} temas`} y necesita ≥3 (modo estricto)`);
      const s = usosSim.get(a.id) ?? 0;
      if (s < 2) err('I13', 'src/content/areas.yaml', `id=${a.id}`, `el área "${a.id}" usa ${s === 1 ? '1 simulador' : `${s} simuladores`} y necesita ≥2 (modo estricto)`);
    });
  }

  if (cobertura) reglasV2(mundo, cobertura, opciones, err);
  return out;
}

/** Las áreas de v1: piso de lo que tiene que seguir visible. */
export const AREAS_V1 = ['analisis-datos', 'arquitecturas', 'servidores', 'matematica-fisica', 'probabilidad-estadistica', 'soporte'] as const;
/** Las que `final: true` exige completas (SPEC v2 y SPEC-2). */
export const AREAS_FINAL = [...AREAS_V1, 'electronica', 'energia', 'informatica', 'redes-seguridad', 'ia', 'software-gestion', 'cultura-general', 'senales-control'] as const;

/** Un proyecto se ve con su área visible y ≥1 tema visible; los temas ocultos se omiten (sin enlaces rotos). */
export function proyectosQueSeVen<T extends { data: Proyecto }>(proyectos: T[], areas: ReadonlySet<string>, temas: ReadonlySet<string>): T[] {
  return proyectos
    .filter((p) => areas.has(p.data.area))
    .map((p) => ({ ...p, data: { ...p.data, temas: p.data.temas.filter((t) => temas.has(t)) } }))
    .filter((p) => p.data.temas.length > 0);
}
/** Un problema con su área o alguno de sus temas oculto no se ve. */
export function problemasQueSeVen<T extends { data: ProblemaReal }>(problemas: T[], areas: ReadonlySet<string>, temas: ReadonlySet<string>): T[] {
  return problemas.filter((p) => areas.has(p.data.area) && p.data.temas.every((t) => temas.has(t)));
}
const MAGNITUDES = ['chico', 'mediano', 'grande'] as const;
const ARCHIVO_COBERTURA = 'src/content/cobertura.yaml';

type Anotar = (regla: string, archivo: string, campo: string, mensaje: string, severidad?: Severidad) => void;

/** I16-I26 (CONTRATO-V2 §7) e I28. "estricto" = aviso en normal, error con CAMPUS_ESTRICTO=1. */
function reglasV2(m: MundoContenido, cob: Cobertura, op: OpcionesIntegridad, err: Anotar): void {
  const { areas, temas, practicas, materias = [], proyectos = [], problemas = [], temasV1 = {} } = m;
  const estricto: Severidad = op.estricto ? 'error' : 'aviso';
  const areasIds = new Set(areas.map((a) => a.id));
  const visibles = new Set(cob.visibles);
  const practicaPorId = new Map(practicas.map((p) => [p.id, p]));
  const temaPorId = new Map(temas.map((t) => [t.id, t]));
  const materiaPorCodigo = new Map(materias.map((x) => [x.codigo, x]));
  const reales = temas.filter((t) => !t.data.ejemplo);
  const temaVisible = (id: string) => { const t = temaPorId.get(id); return !!t && visibles.has(t.data.area); };
  // con sus listas de temas completas: I21 cuenta también los que la página omite
  const proyectosVisibles = proyectos.filter((p) => !p.data.ejemplo && visibles.has(p.data.area) && p.data.temas.some(temaVisible));

  // I16 — materias que existen y coinciden
  temas.forEach((t) => {
    t.data.materias.forEach((x, i) => {
      const plan = materiaPorCodigo.get(x.codigo);
      if (!plan) err('I16', t.archivo, `materias.${i}.codigo`, `la materia ${x.codigo} no está en src/content/materias.yaml`);
      else if (plan.carrera !== x.carrera) err('I16', t.archivo, `materias.${i}.carrera`, `la materia ${x.codigo} es de "${plan.carrera}", no de "${x.carrera}"`);
      else if (plan.nombre !== x.nombre) err('I16', t.archivo, `materias.${i}.nombre`, `la materia ${x.codigo} se llama "${plan.nombre}", no "${x.nombre}"`);
    });
  });
  proyectos.forEach((p) => {
    p.data.materias.forEach((c, i) => {
      if (!materiaPorCodigo.has(c)) err('I16', p.archivo, `materias.${i}`, `la materia ${c} no está en src/content/materias.yaml`);
    });
  });

  materias.forEach((x) => {
    x.correlativas.filter((c) => !materiaPorCodigo.has(c)).forEach((c) => {
      err('I16', 'src/content/materias.yaml', `codigo=${x.codigo}`, `la correlativa ${c} no está en materias.yaml`);
    });
  });

  // I17 — todo tema nuevo cita ≥1 fuente académica
  reales.forEach((t) => {
    if (!(t.id in temasV1) && !t.data.fuentes.some(esAcademica)) {
      err('I17', t.archivo, 'fuentes', 'un tema nuevo necesita ≥1 fuente académica (libro, artículo con referato o curso universitario con academica: true)');
    }
  });

  // I18 — trivia mínima
  reales.filter((t) => cob.trivia.includes(t.data.area)).forEach((t) => {
    const qs = practicaPorId.get(t.id)?.data.trivia ?? [];
    const archivo = archivoPractica(t.id);
    if (qs.length < 5) err('I18', archivo, 'trivia', `hay ${qs.length} preguntas de trivia y hacen falta ≥5`, estricto);
    else if (new Set(qs.map((q) => q.dificultad)).size < 2) err('I18', archivo, 'trivia', 'usá al menos 2 dificultades distintas en la trivia', estricto);
  });

  // I19 — fuente de cada pregunta
  practicas.forEach((p) => {
    const t = temaPorId.get(p.id);
    if (!t) return;
    const fuentes = new Map(t.data.fuentes.map((f) => [f.id, f]));
    p.data.trivia.forEach((q, i) => {
      const f = fuentes.get(q.fuente);
      if (!f) err('I19', p.archivo, `trivia.${i}.fuente`, `la fuente "${q.fuente}" no está en las fuentes de tema.mdx`);
      else if (f.verMas) err('I19', p.archivo, `trivia.${i}.fuente`, `la fuente "${q.fuente}" es "para ver más": la trivia cita fuentes principales`);
    });
  });

  // I20 — forma del proyecto
  proyectos.forEach((p) => {
    if (!RE_SLUG.test(p.id)) err('I20', p.archivo, 'archivo', `el nombre del archivo ("${p.id}") tiene que ser kebab-case sin tildes`);
    if (p.id === 'inventar' || p.id === 'mio' || p.id.startsWith('mio-')) err('I20', p.archivo, 'archivo', `el nombre "${p.id}" está reservado para los proyectos propios ("inventar", "mio" y "mio-…")`);
    if (!areasIds.has(p.data.area)) err('I20', p.archivo, 'area', `el área "${p.data.area}" no existe en src/content/areas.yaml`);
    if (p.data.ejemplo) return;
    const areaDe = (id: string) => temaPorId.get(id)?.data.area ?? id.split('/')[0];
    if (!p.data.temas.some((id) => areaDe(id) === p.data.area)) err('I20', p.archivo, 'temas', `al menos un tema tiene que ser del área "${p.data.area}"`);
    p.data.temas.forEach((id, i) => {
      if (temaPorId.get(id)?.data.ejemplo || id.startsWith('ejemplo/')) err('I20', p.archivo, `temas.${i}`, 'un proyecto real no apunta al tema de ejemplo');
    });
  });

  // I21 / I22 — cobertura de proyectos
  const conProyecto = new Set(proyectosVisibles.flatMap((p) => p.data.temas));
  reales.filter((t) => cob.proyectos.includes(t.data.area) && !conProyecto.has(t.id)).forEach((t) => {
    err('I21', t.archivo, 'proyectos', `ningún proyecto visible usa el tema "${t.id}"`, estricto);
  });
  cob.proyectos.forEach((a) => {
    const propios = proyectosVisibles.filter((p) => p.data.area === a);
    const faltan = MAGNITUDES.filter((g) => !propios.some((p) => p.data.magnitud === g));
    if (propios.length < 3 || faltan.length) {
      err('I22', ARCHIVO_COBERTURA, `proyectos.${a}`, `el área "${a}" tiene ${propios.length} proyectos y necesita ≥3 con las tres magnitudes${faltan.length ? ` (falta: ${faltan.join(', ')})` : ''}`, estricto);
    }
  });

  // I23 — materias cubiertas
  if (cob.materias) {
    const cubiertas = new Set(reales.filter((t) => visibles.has(t.data.area)).flatMap((t) => t.data.materias.map((x) => x.codigo)));
    materias.filter((x) => x.exigeCobertura && !cubiertas.has(x.codigo)).forEach((x) => {
      err('I23', 'src/content/materias.yaml', `codigo=${x.codigo}`, `ningún tema visible prepara "${x.nombre}"`, estricto);
    });
  }

  // I24 — los temas de v1 profundizados
  reales.filter((t) => cob.profundizadas.includes(t.data.area) && t.id in temasV1).forEach((t) => {
    const foto = temasV1[t.id]!;
    const ejercicios = practicaPorId.get(t.id)?.data.ejercicios.length ?? 0;
    const bloques = (t.cuerpo.match(/<Profundizar\b/g) ?? []).length;
    if (ejercicios < foto.ejercicios + 2) err('I24', archivoPractica(t.id), 'ejercicios', `para profundizar faltan ejercicios: hay ${ejercicios} y en v1 había ${foto.ejercicios} (se suman ≥2)`, estricto);
    if (bloques < foto.profundizar + 1) err('I24', t.archivo, 'cuerpo', 'para profundizar falta ≥1 bloque <Profundizar> más que en v1', estricto);
  });

  // I25 — cobertura.yaml coherente
  const mal = (campo: string, mensaje: string) => err('I25', ARCHIVO_COBERTURA, campo, mensaje);
  (['visibles', 'trivia', 'proyectos', 'profundizadas'] as const).forEach((k) => {
    cob[k].filter((a) => !areasIds.has(a)).forEach((a) => mal(k, `el área "${a}" no existe`));
  });
  (['trivia', 'proyectos'] as const).forEach((k) => cob[k].filter((a) => !visibles.has(a)).forEach((a) => mal(k, `"${a}" no está en visibles`)));
  AREAS_V1.filter((a) => !visibles.has(a)).forEach((a) => mal('visibles', `falta "${a}": las áreas de v1 no se esconden`));
  cob.profundizadas.filter((a) => !(AREAS_V1 as readonly string[]).includes(a)).forEach((a) => mal('profundizadas', `"${a}" no es un área de v1`));
  if (cob.final) {
    (['visibles', 'trivia', 'proyectos'] as const).forEach((k) => {
      const faltan = AREAS_FINAL.filter((a) => areasIds.has(a) && !cob[k].includes(a));
      if (faltan.length) mal(k, `con final: true van las ${AREAS_FINAL.length} áreas (falta: ${faltan.join(', ')})`);
    });
    AREAS_V1.filter((a) => !cob.profundizadas.includes(a)).forEach((a) => mal('profundizadas', `con final: true falta "${a}"`));
    if (!cob.materias) mal('materias', 'con final: true tiene que estar en true');
    // solo aviso: el sitio de la facultad no deja leer esos programas; se vinculan por nombre, sin afirmar qué piden
    materias.filter((x) => x.motivo === 'programa-sin-relevar').forEach((x) => err('I25', ARCHIVO_COBERTURA, `materias.${x.codigo}`, `"${x.nombre}" sigue con el programa sin leer: se vincula solo por nombre`, 'aviso'));
  }

  // I26 — nada visible apunta a algo que no tiene página (la parte "no existe" de los temas la marca I4)
  temas.filter((t) => !t.data.ejemplo && visibles.has(t.data.area)).forEach((t) => {
    t.data.prerrequisitos.forEach((pr, i) => {
      if (temaPorId.has(pr) && !temaVisible(pr)) err('I26', t.archivo, `prerrequisitos.${i}`, `el tema "${pr}" está oculto: el enlace daría 404`, estricto);
    });
  });
  // un tema oculto se omite de la página del proyecto; uno que no existe es un error de tipeo
  proyectos.filter((p) => !p.data.ejemplo && visibles.has(p.data.area)).forEach((p) => {
    p.data.temas.forEach((id, i) => {
      if (!temaPorId.has(id)) err('I26', p.archivo, `temas.${i}`, `el tema "${id}" no existe`, estricto);
    });
  });

  // I28 — problemas reales
  problemas.forEach((p) => {
    const mal = (campo: string, mensaje: string) => err('I28', p.archivo, campo, mensaje);
    const d = p.data;
    if (!RE_SLUG.test(p.id)) mal('archivo', `el nombre del archivo ("${p.id}") tiene que ser kebab-case sin tildes`);
    if (!areasIds.has(d.area)) mal('area', `el área "${d.area}" no existe en src/content/areas.yaml`);
    d.temas.forEach((id, i) => { if (!temaPorId.has(id)) mal(`temas.${i}`, `el tema "${id}" no existe`); });
    if (!d.temas.some((id) => temaPorId.get(id)?.data.area === d.area)) mal('temas', `al menos un tema tiene que ser del área "${d.area}"`);
    if (!areasIds.has(d.otroCaso.area)) mal('otroCaso.area', `el área "${d.otroCaso.area}" no existe en src/content/areas.yaml`);
    else if (d.otroCaso.area === d.area) mal('otroCaso.area', 'el otro caso tiene que ser de otra área que la del problema');
    const principales = new Set(d.fuentes.filter((f) => !f.verMas).map((f) => f.id));
    const citadas = [
      ...d.datos.map((x, i) => ({ id: x.fuente, campo: `datos.${i}.fuente` })),
      ...d.salidas.map((x, i) => ({ id: x.fuente, campo: `salidas.${i}.fuente` })),
    ];
    citadas.forEach(({ id, campo }) => { if (id && !principales.has(id)) mal(campo, `"${id}" no es una fuente principal del problema`); });
    const usadas = new Set(citadas.map((c) => c.id));
    principales.forEach((id) => { if (!usadas.has(id)) mal('fuentes', `la fuente principal "${id}" nunca se usa: citala en datos o en salidas`); });
  });
}
