// src/contenido/esquemas.ts — copiado del CONTRATO-CONTENIDO.md §3.1. No editar sin cambiar el contrato.
import { z } from 'astro/zod';

// ---------- Básicos ----------
export const RE_SLUG = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
export const RE_TEMA_ID = /^[a-z0-9]+(?:-[a-z0-9]+)*\/[a-z0-9]+(?:-[a-z0-9]+)*$/;
export const RE_HTTPS = /^https:\/\/\S+$/;

const texto = z.string().trim().min(1, 'no puede estar vacío');
const slug = z
  .string()
  .max(40, 'máximo 40 caracteres')
  .regex(RE_SLUG, 'tiene que ser kebab-case sin tildes (a-z, 0-9 y guiones)');
const url = z.string().regex(RE_HTTPS, 'tiene que ser una URL que empiece con https://');
const idLocal = (prefijo: 't' | 'e' | 'c' | 'p' | 'q' | 's') =>
  z
    .string()
    .max(60, 'máximo 60 caracteres')
    .regex(
      new RegExp(`^${prefijo}-[a-z0-9]+(?:-[a-z0-9]+)*$`),
      `el id tiene que empezar con "${prefijo}-" y seguir en kebab-case sin tildes`,
    );
const nivel = z.enum(['basico', 'intermedio', 'avanzado']);

// ---------- Áreas (src/content/areas.yaml) ----------
export const esquemaArea = z.object({
  id: slug,
  nombre: texto.max(40),
  orden: z.number().int().min(1),
  color: z.string().regex(/^#[0-9a-f]{6}$/, 'color en hex minúscula, ej. "#2563eb"'),
  colorOscuro: z.string().regex(/^#[0-9a-f]{6}$/, 'color en hex minúscula, ej. "#60a5fa"'),
  icono: z.enum(['barras', 'capas', 'servidor', 'funcion', 'campana', 'auricular', 'chip', 'rayo', 'codigo', 'escudo', 'neurona', 'tablero', 'libro', 'onda']),
  descripcion: texto.max(200),
  exigeCasoDeGuardia: z.boolean(),
});
export type Area = z.infer<typeof esquemaArea>;

// ---------- Fuentes (frontmatter del tema) ----------
const baseFuente = {
  id: z
    .string()
    .max(30, 'máximo 30 caracteres')
    .regex(RE_SLUG, 'id de fuente en kebab-case, ej. "ross" o "itil4-incidentes"'),
  autor: texto, // persona(s) u organización: "Sheldon M. Ross", "Axelos", "MIT OpenCourseWare"
  titulo: texto,
};
const fuenteLibro = z.object({
  ...baseFuente,
  tipo: z.literal('libro'),
  edicion: texto, // "6.ª ed., 2021"
  editorial: texto.optional(),
  ubicacion: texto, // capítulo/sección: "cap. 2, §2.3"
  url: url.optional(),
  verMas: z.boolean().default(false),
});
const fuenteDocOficial = z.object({
  ...baseFuente,
  tipo: z.literal('doc-oficial'),
  url,
  ubicacion: texto.optional(), // sección o página dentro de la doc
  edicion: texto.optional(), // versión o año: "systemd 257", "ITIL 4, 2019"
  verMas: z.boolean().default(false),
});
const fuenteCursoAbierto = z.object({
  ...baseFuente,
  tipo: z.literal('curso-abierto'),
  url,
  ubicacion: texto.optional(), // "Lecture 12", "Unidad 3"
  edicion: texto.optional(), // "Fall 2010"
  academica: z.boolean().default(false), // ver esAcademica
  verMas: z.boolean().default(false),
});
// Artículo o paper (revista, conferencia, RFC académico): fuente válida, con DOI o URL si existe.
const fuenteArticulo = z.object({
  ...baseFuente,
  tipo: z.literal('articulo'),
  edicion: texto, // revista, volumen y año: "Communications of the ACM 56(2), 2013"
  ubicacion: texto.optional(), // sección o páginas
  url: url.optional(),
  academica: z.boolean().default(false), // ver esAcademica
  verMas: z.boolean().default(false),
});
const verMasObligatorio = z.literal(true, {
  error: 'videos y blogs solo pueden ir como "para ver más": poné verMas: true',
});
const fuenteVideo = z.object({
  ...baseFuente,
  tipo: z.literal('video'),
  url,
  edicion: texto.optional(),
  ubicacion: texto.optional(),
  verMas: verMasObligatorio,
});
const fuenteBlog = z.object({
  ...baseFuente,
  tipo: z.literal('blog'),
  url,
  edicion: texto.optional(),
  ubicacion: texto.optional(),
  verMas: verMasObligatorio,
});
export const esquemaFuente = z.discriminatedUnion('tipo', [
  fuenteLibro,
  fuenteDocOficial,
  fuenteCursoAbierto,
  fuenteArticulo,
  fuenteVideo,
  fuenteBlog,
]);
export type Fuente = z.infer<typeof esquemaFuente>;

/** Fuente académica (CONTRATO-V2 §2.3): libro, o artículo con referato o curso universitario marcados. */
export const esAcademica = (f: Fuente): boolean =>
  !f.verMas && (f.tipo === 'libro' || ((f.tipo === 'articulo' || f.tipo === 'curso-abierto') && f.academica));

// ---------- Materias UNLaM de anclaje ----------
const carrera = z.enum(['ing-informatica', 'lic-gestion-tecnologia', 'ing-electronica'], {
  error: 'carrera: "ing-informatica", "lic-gestion-tecnologia" o "ing-electronica"',
});
/** 4 dígitos, o E01 a E37 (Electrónica: el plan no trae códigos, se usa el número de orden). */
const codigoMateria = z.string().regex(/^(\d{4}|E(0[1-9]|[12]\d|3[0-7]))$/, 'código de materia: 4 dígitos ("3651") o E01 a E37');
/** En el plan además hay códigos de 3 dígitos (las transversales). */
const codigoPlan = z.string().regex(/^(\d{3,4}|E(0[1-9]|[12]\d|3[0-7]))$/, 'código de materia: 3 o 4 dígitos, o E01 a E37');
export const esquemaMateria = z.object({
  carrera,
  codigo: codigoMateria,
  nombre: texto,
});

// ---------- Frontmatter del tema (tema.mdx) ----------
export const esquemaTema = z
  .object({
    titulo: texto.max(80),
    area: slug,
    orden: z.number().int().min(1).max(99),
    resumen: texto.min(40, 'el resumen tiene que tener al menos 40 caracteres').max(240),
    materias: z.array(esquemaMateria).default([]), // vacío es válido: si ninguna corresponde, no se inventa
    prerrequisitos: z
      .array(z.string().regex(RE_TEMA_ID, 'prerrequisito con forma "<area>/<slug>"'))
      .default([]),
    nivel,
    minutos: z.number().int().min(5).max(90),
    fuentes: z.array(esquemaFuente).min(2),
    fechaVerificacion: z.coerce.date(),
    ejemplo: z.boolean().default(false),
  })
  .superRefine((t, ctx) => {
    const principales = t.fuentes.filter((f) => !f.verMas);
    if (principales.length < 2) {
      ctx.addIssue({
        code: 'custom',
        path: ['fuentes'],
        message: `hacen falta ≥2 fuentes que no sean "para ver más" (hay ${principales.length})`,
      });
    }
    const vistos = new Set<string>();
    t.fuentes.forEach((f, i) => {
      if (vistos.has(f.id)) {
        ctx.addIssue({ code: 'custom', path: ['fuentes', i, 'id'], message: `id de fuente repetido: "${f.id}"` });
      }
      vistos.add(f.id);
    });
  });
export type TemaFrontmatter = z.infer<typeof esquemaTema>;

// ---------- Práctica (practica.yaml) ----------
const refFuente = z.string().regex(RE_SLUG, 'id de una fuente del frontmatter');

export const esquemaTarjeta = z.object({
  id: idLocal('t'),
  frente: texto.max(200),
  dorso: texto.max(400),
  fuente: refFuente.optional(),
});

const ejercicioNumerico = z.object({
  id: idLocal('e'),
  tipo: z.literal('numerico'),
  enunciado: texto,
  respuesta: z.number(),
  tolerancia: z.object({
    absoluta: z.number().nonnegative().optional(),
    relativa: z.number().min(0).max(0.5).optional(), // 0.02 = ±2 %
  }),
  unidad: z.string().max(20), // "ms", "%", "GB", "" si es adimensional
  explicacion: texto, // la resolución correcta, paso a paso
  erroresComunes: z
    .array(z.object({ valor: z.number(), explicacion: texto }))
    .default([]),
  fuente: refFuente.optional(),
});
const ejercicioOpcionMultiple = z.object({
  id: idLocal('e'),
  tipo: z.literal('opcion-multiple'),
  enunciado: texto,
  opciones: z
    .array(z.object({ texto: texto.max(200), correcta: z.boolean().default(false), explicacion: texto }))
    .min(3, 'mínimo 3 opciones')
    .max(5, 'máximo 5 opciones'),
  fuente: refFuente.optional(),
});
const ejercicioVerdaderoFalso = z.object({
  id: idLocal('e'),
  tipo: z.literal('verdadero-falso'),
  enunciado: texto, // una afirmación
  respuesta: z.boolean(),
  justificacion: texto,
  fuente: refFuente.optional(),
});
// Texto que va adentro de un <option>: sin formato ni fórmulas.
const textoPlano = texto.max(80).regex(/^[^$`*\n]+$/, 'va en un <select>: texto plano, sin $…$, `código`, *énfasis* ni saltos de línea');
const sinRepetidos = (xs: string[]) => new Set(xs.map((x) => x.toLowerCase())).size === xs.length;

const ejercicioOrdenar = z.object({
  id: idLocal('e'),
  tipo: z.literal('ordenar'),
  enunciado: texto,
  pasos: z.array(texto.max(160)).min(3, 'mínimo 3 pasos').max(7, 'máximo 7 pasos').refine(sinRepetidos, 'hay pasos repetidos'), // EN EL ORDEN CORRECTO: la app los mezcla
  explicacion: texto,
  fuente: refFuente.optional(),
});
const ejercicioEmparejar = z.object({
  id: idLocal('e'),
  tipo: z.literal('emparejar'),
  enunciado: texto,
  pares: z
    .array(z.object({ izquierda: texto.max(120), derecha: textoPlano }))
    .min(3, 'mínimo 3 pares').max(6, 'máximo 6 pares')
    .refine((ps) => sinRepetidos(ps.map((p) => p.izquierda)), 'hay elementos repetidos a la izquierda')
    .refine((ps) => sinRepetidos(ps.map((p) => p.derecha)), 'hay elementos repetidos a la derecha: el par correcto tiene que ser único'),
  distractores: z.array(textoPlano).max(2).default([]), // opciones de la derecha que no van con nadie
  explicacion: texto,
  fuente: refFuente.optional(),
});
export const esquemaEjercicio = z.discriminatedUnion('tipo', [
  ejercicioNumerico,
  ejercicioOpcionMultiple,
  ejercicioVerdaderoFalso,
  ejercicioOrdenar,
  ejercicioEmparejar,
]);
export type Ejercicio = z.infer<typeof esquemaEjercicio>;

const idNodo = z.string().max(40).regex(RE_SLUG, 'id de nodo en kebab-case');
const nodoDecision = z.object({
  id: idNodo,
  tipo: z.literal('decision'),
  texto, // qué está pasando ahora y qué hay que decidir
  opciones: z
    .array(z.object({ texto: texto.max(160), va: idNodo, consecuencia: texto }))
    .min(2, 'una decisión necesita al menos 2 opciones')
    .max(4, 'máximo 4 opciones por decisión'),
});
const nodoDesenlace = z.object({
  id: idNodo,
  tipo: z.literal('desenlace'),
  resultado: z.enum(['bien', 'regular', 'mal']),
  texto, // cómo terminó la guardia
});
export const esquemaCaso = z.object({
  id: idLocal('c'),
  titulo: texto.max(80),
  rol: texto.max(160), // "Sos el de guardia de la API de pagos un viernes a la noche."
  contexto: texto, // la situación inicial
  inicio: idNodo,
  nodos: z.array(z.discriminatedUnion('tipo', [nodoDecision, nodoDesenlace])).min(4),
  leccion: texto, // la idea que queda, en 1-3 oraciones
  fuente: refFuente.optional(),
});
export type Caso = z.infer<typeof esquemaCaso>;

/** Problema recomendado de un tema (ejercicio de libro o curso). No confundir con `esquemaProblema` (`src/content/problemas/`). */
export const esquemaProblemaRecomendado = z.object({
  id: idLocal('p'),
  enunciado: texto,
  fuente: refFuente, // id de una fuente del frontmatter (libro, doc oficial o curso abierto)
  ubicacion: texto, // "cap. 5, problema 12", "Problem Set 3, ej. 2", "sección 4.2"
  url: url.optional(),
  dificultad: nivel,
});

export const esquemaTrivia = z
  .object({
    id: idLocal('q'),
    pregunta: texto.max(280),
    opciones: z.array(z.object({ texto: texto.max(140), correcta: z.boolean().default(false) })).length(4, 'una pregunta de trivia lleva exactamente 4 opciones'),
    explicacion: texto.max(500),
    dificultad: nivel,
    fuente: refFuente, // obligatoria
    ubicacion: texto.max(80).optional(), // más fina que la de la fuente: "§2.3", "p. 34"
  })
  .superRefine((q, ctx) => {
    const n = q.opciones.filter((o) => o.correcta).length;
    if (n !== 1) ctx.addIssue({ code: 'custom', path: ['opciones'], message: `tiene que haber exactamente 1 opción correcta (hay ${n})` });
    const norm = q.opciones.map((o) => o.texto.toLowerCase().replace(/\s+/g, ' '));
    if (new Set(norm).size !== norm.length) ctx.addIssue({ code: 'custom', path: ['opciones'], message: 'hay opciones repetidas' });
    q.opciones.forEach((o, i) => {
      // la app mezcla las opciones: una que hable de las otras deja de tener sentido
      if (/\b(todas|ninguna) (de )?(las|los)? ?anterior(es)?\b/i.test(o.texto)) ctx.addIssue({ code: 'custom', path: ['opciones', i, 'texto'], message: 'prohibido "todas/ninguna de las anteriores": las opciones se mezclan' });
    });
  });
export type Trivia = z.infer<typeof esquemaTrivia>;

export const esquemaPractica = z
  .object({
    tarjetas: z.array(esquemaTarjeta).min(6, 'cada tema necesita ≥6 tarjetas'),
    ejercicios: z.array(esquemaEjercicio).min(3, 'cada tema necesita ≥3 ejercicios'),
    casos: z.array(esquemaCaso).default([]),
    problemas: z.array(esquemaProblemaRecomendado).min(2, 'cada tema necesita ≥2 problemas recomendados'),
    trivia: z.array(esquemaTrivia).default([]), // el mínimo de 5 lo pone I18, así se puede construir por partes
  })
  .superRefine((p, ctx) => {
    // 1. ids únicos dentro del tema (tarjetas, ejercicios, casos y problemas juntos)
    const ids = new Map<string, string>();
    const anotar = (id: string, path: (string | number)[]) => {
      if (ids.has(id)) ctx.addIssue({ code: 'custom', path, message: `id repetido "${id}" (ya está en ${ids.get(id)})` });
      else ids.set(id, path.join('.'));
    };
    p.tarjetas.forEach((t, i) => anotar(t.id, ['tarjetas', i, 'id']));
    p.ejercicios.forEach((e, i) => anotar(e.id, ['ejercicios', i, 'id']));
    p.casos.forEach((c, i) => anotar(c.id, ['casos', i, 'id']));
    p.problemas.forEach((q, i) => anotar(q.id, ['problemas', i, 'id']));
    p.trivia.forEach((q, i) => anotar(q.id, ['trivia', i, 'id']));

    // 2. ejercicios: ≥2 tipos distintos; reglas por tipo
    if (new Set(p.ejercicios.map((e) => e.tipo)).size < 2) {
      ctx.addIssue({ code: 'custom', path: ['ejercicios'], message: 'usá al menos 2 tipos de ejercicio distintos' });
    }
    p.ejercicios.forEach((e, i) => {
      if (e.tipo === 'opcion-multiple') {
        const correctas = e.opciones.filter((o) => o.correcta).length;
        if (correctas !== 1) {
          ctx.addIssue({ code: 'custom', path: ['ejercicios', i, 'opciones'], message: `tiene que haber exactamente 1 opción correcta (hay ${correctas})` });
        }
      }
      if (e.tipo === 'numerico' && e.tolerancia.absoluta === undefined && e.tolerancia.relativa === undefined) {
        ctx.addIssue({ code: 'custom', path: ['ejercicios', i, 'tolerancia'], message: 'poné tolerancia.absoluta, tolerancia.relativa o las dos' });
      }
    });

    // 3. casos de guardia: grafo bien formado
    p.casos.forEach((c, i) => {
      const base = ['casos', i];
      const porId = new Map(c.nodos.map((n) => [n.id, n]));
      if (porId.size !== c.nodos.length) ctx.addIssue({ code: 'custom', path: [...base, 'nodos'], message: 'hay ids de nodo repetidos' });
      const inicio = porId.get(c.inicio);
      if (!inicio) {
        ctx.addIssue({ code: 'custom', path: [...base, 'inicio'], message: `el nodo de inicio "${c.inicio}" no existe` });
        return;
      }
      if (inicio.tipo !== 'decision') ctx.addIssue({ code: 'custom', path: [...base, 'inicio'], message: 'el caso tiene que arrancar con una decisión' });
      c.nodos.forEach((n, j) => {
        if (n.tipo === 'decision') n.opciones.forEach((o, k) => {
          if (!porId.has(o.va)) ctx.addIssue({ code: 'custom', path: [...base, 'nodos', j, 'opciones', k, 'va'], message: `la opción apunta a un nodo que no existe: "${o.va}"` });
        });
      });
      // alcanzables y sin ciclos (DFS con colores)
      const estado = new Map<string, 0 | 1 | 2>();
      let ciclo = false;
      const visitar = (id: string) => {
        const n = porId.get(id);
        if (!n) return;
        if (estado.get(id) === 1) { ciclo = true; return; }
        if (estado.get(id) === 2) return;
        estado.set(id, 1);
        if (n.tipo === 'decision') n.opciones.forEach((o) => visitar(o.va));
        estado.set(id, 2);
      };
      visitar(c.inicio);
      if (ciclo) ctx.addIssue({ code: 'custom', path: [...base, 'nodos'], message: 'el caso tiene un ciclo: toda decisión tiene que avanzar hacia un desenlace' });
      c.nodos.forEach((n, j) => {
        if (!estado.has(n.id)) ctx.addIssue({ code: 'custom', path: [...base, 'nodos', j], message: `el nodo "${n.id}" no se alcanza desde el inicio` });
      });
      const decisiones = c.nodos.filter((n) => n.tipo === 'decision').length;
      const desenlaces = c.nodos.filter((n) => n.tipo === 'desenlace');
      if (decisiones < 2) ctx.addIssue({ code: 'custom', path: [...base, 'nodos'], message: 'un caso necesita ≥2 nodos de decisión' });
      if (desenlaces.length < 2) ctx.addIssue({ code: 'custom', path: [...base, 'nodos'], message: 'un caso necesita ≥2 desenlaces' });
      if (!desenlaces.some((d) => d.tipo === 'desenlace' && d.resultado === 'bien')) {
        ctx.addIssue({ code: 'custom', path: [...base, 'nodos'], message: 'un caso necesita ≥1 desenlace con resultado "bien"' });
      }
    });
  });
export type Practica = z.infer<typeof esquemaPractica>;

// ---------- Materias del plan (src/content/materias.yaml) ----------
export const esquemaMateriaPlan = z
  .object({
    codigo: codigoPlan,
    nombre: texto,
    carrera,
    anio: z.number().int().min(1).max(6).nullable(), // null: transversal, sin año fijo (Electrónica llega al nivel VI)
    cuatrimestre: z.union([z.literal(1), z.literal(2)]).nullable(), // null: transversal o anual
    exigeCobertura: z.boolean(),
    programa: url.optional(),
    correlativas: z.array(codigoPlan).default([]),
    motivo: z.enum(['idioma', 'computacion-transversal', 'practica', 'taller', 'electiva', 'proyecto-final', 'fuera-de-alcance', 'solo-por-nombre', 'programa-sin-relevar', 'programa-no-publicado']).optional(),
  })
  .superRefine((m, ctx) => {
    if (m.exigeCobertura && !m.programa) ctx.addIssue({ code: 'custom', path: ['programa'], message: 'una materia que exige cobertura lleva la URL de su programa' });
    if (m.codigo.startsWith('E') !== (m.carrera === 'ing-electronica')) ctx.addIssue({ code: 'custom', path: ['codigo'], message: 'los códigos E01 a E37 son de Electrónica (carrera: ing-electronica) y solo de ella' });
    if (!m.exigeCobertura && !m.motivo) ctx.addIssue({ code: 'custom', path: ['motivo'], message: 'decí por qué no se exige cobertura' });
  });
export type MateriaPlan = z.infer<typeof esquemaMateriaPlan>;

// ---------- Cobertura (src/content/cobertura.yaml) ----------
export const esquemaCobertura = z.strictObject({
  visibles: z.array(slug).min(1),
  trivia: z.array(slug),
  proyectos: z.array(slug),
  profundizadas: z.array(slug),
  materias: z.boolean(),
  final: z.boolean(),
});
export type Cobertura = z.infer<typeof esquemaCobertura>;

// ---------- Proyectos (src/content/proyectos/<slug>.yaml) ----------
const HORAS = { chico: [1, 6], mediano: [5, 20], grande: [20, 200] } as const;
export const esquemaProyecto = z
  .object({
    titulo: texto.max(80),
    resumen: texto.min(40).max(240), // para qué sirve
    area: slug,
    temas: z.array(z.string().regex(RE_TEMA_ID, 'tema con forma "<area>/<slug>"')).min(1).max(8),
    materias: z.array(codigoMateria).default([]), // solo las que NO salen ya de sus temas
    tipo: z.enum(['software', 'hardware', 'datos', 'simulacion']),
    magnitud: z.enum(['chico', 'mediano', 'grande']),
    horas: z.object({ min: z.number().positive(), max: z.number().positive() }),
    costo: z.object({
      usdMin: z.number().nonnegative(),
      usdMax: z.number().nonnegative(),
      fecha: z.string().regex(/^\d{4}-(0[1-9]|1[0-2])$/, 'mes del relevamiento, "2026-12"'),
      nota: texto.max(160).optional(),
    }),
    dificultad: nivel,
    alimentacion: z.enum(['usb', 'pilas', 'fuente-hasta-12v', 'medidor-comercial', 'manual']).optional(), // manual: energía a mano // obligatoria si es hardware
    materiales: z.array(z.object({ nombre: texto.max(120), cantidad: texto.max(30).optional(), opcional: z.boolean().default(false), nota: texto.max(160).optional() })).min(1).max(20),
    prerrequisitos: z.array(texto.max(160)).max(6).default([]), // en palabras: "saber usar la terminal"
    pasos: z.array(z.object({ id: idLocal('s'), titulo: texto.max(100), detalle: texto.max(1200), fuente: refFuente.optional() })).min(4, 'mínimo 4 pasos').max(15, 'máximo 15 pasos'),
    listoCuando: z.array(texto.max(200)).min(1).max(5),
    seguridad: z.array(texto.max(240)).max(8).default([]),
    seguir: z.array(texto.max(240)).min(1).max(5),
    fuentes: z.array(esquemaFuente).min(1),
    fechaVerificacion: z.coerce.date(),
    ejemplo: z.boolean().default(false),
  })
  .superRefine((p, ctx) => {
    const mal = (path: (string | number)[], message: string) => ctx.addIssue({ code: 'custom', path, message });
    if (p.horas.min > p.horas.max) mal(['horas'], 'min no puede superar a max');
    const [desde, hasta] = HORAS[p.magnitud];
    if (p.horas.min < desde || p.horas.max > hasta) mal(['horas'], `un proyecto ${p.magnitud} va de ${desde} a ${hasta} horas`);
    if (p.costo.usdMin > p.costo.usdMax) mal(['costo'], 'usdMin no puede superar a usdMax');
    if (p.tipo === 'hardware') {
      if (p.seguridad.length === 0) mal(['seguridad'], 'un proyecto de hardware lleva ≥1 indicación de seguridad');
      if (!p.alimentacion) mal(['alimentacion'], 'un proyecto de hardware dice cómo se alimenta (solo baja tensión)');
    }
    if (new Set(p.temas).size !== p.temas.length) mal(['temas'], 'hay temas repetidos');
    if (new Set(p.pasos.map((s) => s.id)).size !== p.pasos.length) mal(['pasos'], 'hay ids de paso repetidos');
    const fuentes = new Map(p.fuentes.map((f) => [f.id, f]));
    if (fuentes.size !== p.fuentes.length) mal(['fuentes'], 'hay ids de fuente repetidos');
    if (!p.fuentes.some((f) => !f.verMas)) mal(['fuentes'], 'hace falta ≥1 fuente que no sea "para ver más"');
    p.pasos.forEach((s, i) => {
      if (s.fuente && (!fuentes.has(s.fuente) || fuentes.get(s.fuente)!.verMas)) mal(['pasos', i, 'fuente'], `"${s.fuente}" no es una fuente principal del proyecto`);
    });
  });
export type Proyecto = z.infer<typeof esquemaProyecto>;

// ---------- Problemas reales (src/content/problemas/<slug>.yaml, CONTRATO-V3 §3) ----------
const dato = z.strictObject({ texto, fuente: refFuente.optional() }); // sin fuente, es parte del caso
export const esquemaProblema = z
  .strictObject({
    titulo: texto.max(90),
    resumen: texto.min(40).max(200),
    area: slug,
    temas: z.array(z.string().regex(RE_TEMA_ID, 'tema con forma "<area>/<slug>"')).min(1).max(4),
    minutos: z.number().int().min(10).max(20),
    caso: texto.max(900),
    datos: z.array(dato).min(2).max(6),
    pistas: z.array(texto).min(3, 'mínimo 3 pistas').max(5, 'máximo 5 pistas'), // de la más abierta a la más concreta
    salidas: z
      .array(z.strictObject({ titulo: texto, detalle: texto, ganas: texto, cuesta: texto, fuente: refFuente.optional() }))
      .min(3, 'mínimo 3 salidas')
      .max(5, 'máximo 5 salidas'),
    ideaDeFondo: texto.max(300),
    otroCaso: z.strictObject({ titulo: texto, area: slug, detalle: texto }),
    seguridad: z.array(texto), // obligatoria la clave; ≥1 si una salida toca electricidad, gas, altura, remedios o comida (lo revisa quien contrasta)
    fuentes: z.array(esquemaFuente).min(1),
    fechaVerificacion: z.coerce.date(),
    ejemplo: z.boolean().default(false),
  })
  .superRefine((p, ctx) => {
    const mal = (path: (string | number)[], message: string) => ctx.addIssue({ code: 'custom', path, message });
    if (new Set(p.temas).size !== p.temas.length) mal(['temas'], 'hay temas repetidos');
    if (new Set(p.fuentes.map((f) => f.id)).size !== p.fuentes.length) mal(['fuentes'], 'hay ids de fuente repetidos');
    if (!p.fuentes.some((f) => !f.verMas)) mal(['fuentes'], 'hace falta ≥1 fuente que no sea "para ver más"');
  });
export type ProblemaReal = z.infer<typeof esquemaProblema>;
