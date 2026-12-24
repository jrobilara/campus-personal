# CONTRATO V2: delta sobre v1

> Vale todo `docs/modulos/v1/diseno/CONTRATO-CONTENIDO.md` y `SIMULADORES.md` salvo lo que se cambia acá. Manda `docs/modulos/v2/SPEC.md`. Progreso: `PROGRESO-V2.md`. Reparto del trabajo: `BRIEF-CONSTRUCTORES-V2.md`.
> Los bloques de código de §2, §3 y §9 se probaron con el Zod del repo: compilan en modo estricto, los 24 temas de v1 y el ejemplo siguen validando y los 48 modos validan solo con sus valores por defecto.

## 1. Archivos de contenido

```
src/content/
  areas.yaml             ← 13 áreas (§4). Paquete A.
  materias.yaml          ← plan UNLaM (§5). Paquete A; después, el director.
  cobertura.yaml         ← qué está publicado y qué se exige (§6). SOLO el director.
  proyectos/<slug>.yaml  ← un archivo por proyecto (§3.3). Un escritor por archivo.
  temas/<area>/<slug>/   ← igual que v1: tema.mdx + practica.yaml, con `trivia` adentro.
```

Los proyectos son YAML y no MDX: todas sus partes son campos con validación, los pasos llevan id estable, y no necesitan simuladores. Sus textos usan el "texto corto" de v1 (§8.1), que admite bloques de código.

## 2. Tema y práctica: cambios en `src/contenido/esquemas.ts`

1. `idLocal` acepta además `'q'` (pregunta de trivia) y `'s'` (paso de proyecto).
2. En `esquemaTema`: `materias: z.array(esquemaMateria).default([])`. Vacío es válido: si ninguna materia corresponde, **no se inventa**. `PaginaTema` ya oculta la línea.
3. `fuenteCursoAbierto` y `fuenteArticulo` suman `academica: z.boolean().default(false)`.
4. Estos bloques van antes de `esquemaEjercicio`, y `ejercicioOrdenar` y `ejercicioEmparejar` se suman a su `discriminatedUnion`:

```ts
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
```

5. Trivia, antes de `esquemaPractica`:

```ts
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
```

6. En `esquemaPractica`: `trivia: z.array(esquemaTrivia).default([])`, y en el control de ids únicos `p.trivia.forEach((q, i) => anotar(q.id, ['trivia', i, 'id']))`. El mínimo de 5 **no** va en Zod: lo pone I18 (§7), así se puede construir por partes.

### 2.1 Cómo se ven

- **ordenar**: la app muestra los pasos mezclados con `mezclaEstable(idGlobal, n)` (`src/lib/mezcla.ts`: semilla = FNV-1a del id, mulberry32, Fisher-Yates; si sale el orden correcto, rota uno). Es la misma mezcla en el servidor y en el cliente, así que no hay error de hidratación. Está bien si **todos** quedan en su lugar.
- **emparejar**: un `<select>` por elemento de la izquierda, con las derechas y los distractores mezclados igual. No se corrige hasta que todos tengan algo elegido.
- Los dos guardan un intento con `registrarEjercicio`, como los de v1, y cuentan para el dominio.

```yaml
ejercicios:
  - id: e-orden-calculo-mediana
    tipo: ordenar
    enunciado: Ordená los pasos para sacar la mediana de una cantidad **par** de datos.
    pasos: # en el orden correcto: la app los mezcla
      - Ordenar los datos de menor a mayor.
      - Contar cuántos datos hay.
      - Ubicar los dos valores centrales.
      - Promediar esos dos valores.
    explicacion: Sin ordenar primero, "el del medio" no significa nada; con cantidad par hay dos centrales y se promedian.
    fuente: ross
  - id: e-parejas-medidas
    tipo: emparejar
    enunciado: Uní cada medida con lo que describe.
    pares:
      - { izquierda: Media, derecha: Reparte el total en partes iguales }
      - { izquierda: Mediana, derecha: Valor central de los datos ordenados }
      - { izquierda: Máximo, derecha: El peor caso observado }
    distractores: [El valor que más se repite]
    explicacion: El valor que más se repite es la **moda**, que no estaba en la lista.
    fuente: ross

trivia:
  - id: q-mediana-extremo
    pregunta: En 120, 125, 130, 135 y 140 ms cambiás el 140 por 2000. ¿Qué pasa con la **mediana**?
    opciones:
      - { texto: Queda en 130 ms, correcta: true }
      - { texto: Sube a 502 ms }
      - { texto: Sube a 135 ms }
      - { texto: Baja a 125 ms }
    explicacion: El valor del medio sigue siendo 130. Los 502 ms son la media, que sí se mueve.
    dificultad: basico
    fuente: ross
    ubicacion: §2.3
```

### 2.2 Reglas para escribir trivia

- Una idea por pregunta, contestable en menos de 20 segundos (es el reloj). Una cuenta larga va como ejercicio.
- Los distractores son errores reales (dividir mal, confundir unidades), no relleno, y tienen un largo parecido al de la correcta.
- Las opciones se mezclan: no hables de "la primera" ni de "las anteriores".
- La explicación dice por qué la correcta es correcta, y de paso desarma el error más común.
- Por tema: ≥5, con ≥2 dificultades distintas. No repitas el texto de una tarjeta ni de un ejercicio.

### 2.3 Fuente académica

`esAcademica(f)` (se exporta de `esquemas.ts`) es `!f.verMas && (f.tipo === 'libro' || ((f.tipo === 'articulo' || f.tipo === 'curso-abierto') && f.academica))`.

- `libro`: siempre cuenta.
- `articulo`: `academica: true` **solo** si tuvo referato (revista o actas de congreso). Un artículo de Fowler o un preprint van sin la marca.
- `curso-abierto`: `academica: true` **solo** si es de una universidad (MIT OCW, por ejemplo). Khan Academy va sin la marca.
- El verificador comprueba la marca como cualquier otra afirmación.

**Temas de v1 y temas nuevos.** `src/contenido/temas-v1.json` es una foto cerrada de los 24 temas publicados: `{ "<temaId>": { "ejercicios": n, "profundizar": n, "ids": ["t-…", "e-…", "c-…", "p-…"] } }`. La genera una sola vez el paquete A desde `main` y no se edita más. Todo tema que no esté ahí (y no sea el ejemplo) es nuevo, y se le exige fuente académica. Así, un tema nuevo no se puede escapar por olvidarse una marca. Hoy `backups-rpo-rto` y `contenedores-docker` no tienen ninguna: por eso no se les exige.

## 3. Esquemas nuevos (al final de `esquemas.ts`)

### 3.1 a 3.3 Materias, cobertura y proyectos

```ts
// ---------- Materias del plan (src/content/materias.yaml) ----------
export const esquemaMateriaPlan = z
  .object({
    codigo: z.string().regex(/^\d{3,4}$/),
    nombre: texto,
    carrera: z.enum(['ing-informatica', 'lic-gestion-tecnologia']),
    anio: z.number().int().min(1).max(5).nullable(), // null: transversal, sin año fijo
    cuatrimestre: z.union([z.literal(1), z.literal(2)]).nullable(), // null: transversal o anual
    exigeCobertura: z.boolean(),
    programa: url.optional(),
    motivo: z.enum(['idioma', 'computacion-transversal', 'practica', 'taller', 'electiva', 'proyecto-final', 'solo-por-nombre', 'programa-sin-relevar', 'programa-no-publicado']).optional(),
  })
  .superRefine((m, ctx) => {
    if (m.exigeCobertura && !m.programa) ctx.addIssue({ code: 'custom', path: ['programa'], message: 'una materia que exige cobertura lleva la URL de su programa' });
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
    materias: z.array(z.string().regex(/^\d{4}$/)).default([]), // solo las que NO salen ya de sus temas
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
    alimentacion: z.enum(['usb', 'pilas', 'fuente-hasta-12v', 'medidor-comercial']).optional(), // obligatoria si es hardware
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
```

Las magnitudes tienen horas cerradas: **chico** de 1 a 6 (una tarde), **mediano** de 5 a 20 (un fin de semana), **grande** de 20 a 200 (varias semanas).

`alimentacion` hace verificable el "fuera de alcance" del spec: no existe un valor para 220 V ni para litio suelto. `medidor-comercial` es un enchufe medidor comprado, sin abrirlo. El verificador lee igual los pasos buscando tensión de red.

La página del proyecto muestra la unión de las `materias` de sus temas y las del campo `materias`.

### 3.4 Proyecto de ejemplo: `src/content/proyectos/ejemplo-medir-latencia.yaml`

Solo se ve con `CAMPUS_INCLUIR_EJEMPLO=1`. Es el único que puede apuntar al tema de ejemplo.

```yaml
titulo: Medir la latencia de tu propia conexión
resumen: Juntar mediciones reales de red y ver con tus datos por qué el promedio solo no alcanza.
area: analisis-datos
temas: [ejemplo/media-y-mediana]
tipo: datos
magnitud: chico
horas: { min: 2, max: 4 }
costo: { usdMin: 0, usdMax: 0, fecha: "2026-12" }
dificultad: basico
materiales:
  - { nombre: Una PC con Python 3 }
prerrequisitos: [Saber abrir una terminal]
pasos:
  - id: s-juntar
    titulo: Juntá 200 mediciones
    detalle: Medí el tiempo de respuesta de tu router cada 5 segundos y guardá cada valor en un CSV.
  - id: s-resumir
    titulo: Calculá media, mediana y p95
    detalle: Hacelo a mano con 10 valores y después con el archivo entero. Tienen que coincidir.
    fuente: ross
  - id: s-graficar
    titulo: Dibujá el histograma
    detalle: Marcá las tres medidas con una línea vertical.
  - id: s-explicar
    titulo: Escribí la conclusión
    detalle: Tres renglones que diga alguien que no vio el gráfico y los entienda.
listoCuando: [Podés decir qué medida mostrarías en un tablero y por qué]
seguir: [Repetí la medición con una descarga grande en curso y compará]
fuentes:
  - id: ross
    tipo: libro
    autor: Sheldon M. Ross
    titulo: Introduction to Probability and Statistics for Engineers and Scientists
    edicion: 6.ª ed., 2021
    ubicacion: cap. 2, §2.3
fechaVerificacion: 2026-12-24
ejemplo: true
```

### 3.5 `src/content.config.ts`

```ts
const materias = defineCollection({
  loader: file('src/content/materias.yaml', { parser: (t) => (parse(t) as { codigo: string }[]).map((m) => ({ id: m.codigo, ...m })) }),
  schema: esquemaMateriaPlan,
});
const proyectos = defineCollection({
  loader: glob({ pattern: '*.yaml', base: './src/content/proyectos', generateId: ({ entry }) => entry.replace(/\.yaml$/, '') }),
  schema: esquemaProyecto,
});
```

`parse` viene de `yaml`, que hoy es dependencia de desarrollo: pasarla a `dependencies` con la misma versión (2.9.1). El slug del archivo cumple `RE_SLUG` (I20).

`cobertura.yaml` es **un objeto**, no una lista: no es una colección. `campus.ts` lo lee con `readFileSync` desde `process.cwd()`, `parse` y `esquemaCobertura.parse`.

## 4. Áreas nuevas (`areas.yaml`)

`esquemaArea.icono` suma: `chip`, `rayo`, `codigo`, `escudo`, `neurona`, `tablero`, `libro`. Las 6 de v1 no cambian.

```yaml
- id: electronica
  nombre: Electrónica
  orden: 7
  color: "#c2410c"
  colorOscuro: "#fb923c"
  icono: chip
  descripcion: De la ley de Ohm al microcontrolador, con lo que pasa de verdad cuando enchufás algo.
  exigeCasoDeGuardia: false
- id: energia
  nombre: Electricidad y energía
  orden: 8
  color: "#8a6100"
  colorOscuro: "#facc15"
  icono: rayo
  descripcion: Cómo se genera, se transporta y se cuida la electricidad, desde la central hasta tu térmica.
  exigeCasoDeGuardia: false
- id: informatica
  nombre: Informática
  orden: 9
  color: "#4338ca"
  colorOscuro: "#a5b4fc"
  icono: codigo
  descripcion: Bits, algoritmos, procesador, memoria y lenguajes, o sea qué hace la máquina con tu programa.
  exigeCasoDeGuardia: false
- id: redes-seguridad
  nombre: Redes y seguridad
  orden: 10
  color: "#0e7490"
  colorOscuro: "#22d3ee"
  icono: escudo
  descripcion: Cómo viaja un dato, quién lo puede mirar en el camino y qué hacer cuando algo salió mal.
  exigeCasoDeGuardia: true
- id: ia
  nombre: Inteligencia artificial
  orden: 11
  color: "#a21caf"
  colorOscuro: "#e879f9"
  icono: neurona
  descripcion: Qué es aprender de datos, cómo se mide si anda y qué hay adentro de un modelo de lenguaje.
  exigeCasoDeGuardia: false
- id: software-gestion
  nombre: Software y gestión
  orden: 12
  color: "#475569"
  colorOscuro: "#cbd5e1"
  icono: tablero
  descripcion: Lo esencial de requisitos, diseño, pruebas, entregas, proyectos, plata y leyes.
  exigeCasoDeGuardia: false
- id: cultura-general
  nombre: Cultura general
  orden: 13
  color: "#78350f"
  colorOscuro: "#d6a77a"
  icono: libro
  descripcion: Las ideas, las personas y las fallas que armaron la tecnología que usás todos los días.
  exigeCasoDeGuardia: false
```

Contraste WCAG calculado contra `tokens.css` (AA pide 4,5):

| Área | Claro: sobre `--papel` / `--superficie` | Oscuro: sobre `--papel` / `--superficie` |
|---|---|---|
| electronica | 4,73 / 5,18 | 8,19 / 7,52 |
| energia | 5,06 / 5,54 | 12,10 / 11,12 |
| informatica | 7,22 / 7,90 | 9,30 / 8,54 |
| redes-seguridad | 4,90 / 5,36 | 10,26 / 9,42 |
| ia | 5,78 / 6,32 | 7,53 / 6,92 |
| software-gestion | 6,93 / 7,58 | 12,48 / 11,47 |
| cultura-general | 8,29 / 9,07 | 8,53 / 7,84 |

⚠️ Sobre `--superficie-2`, `electronica` en claro da 4,40: ahí el color de área va en bordes e íconos, nunca en texto chico. Con 13 áreas hay tonos parecidos (naranjas y marrones): el color nunca es la única señal, siempre va con nombre o ícono.

Trazos para `Icono.astro` (mismo estilo: `viewBox 0 0 24 24`, línea de 1.8):

```ts
  chip: '<rect x="6" y="6" width="12" height="12" rx="2"/><path d="M10 10h4v4h-4zM9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4"/>',
  rayo: '<path d="M13 2 5 13.5h6L10 22l9-12h-6.5L13 2Z"/>',
  codigo: '<path d="m8 7-5 5 5 5M16 7l5 5-5 5M13.5 4l-3 16"/>',
  escudo: '<path d="M12 3 4.5 6v5.5c0 4.5 3 8 7.5 9.5 4.5-1.5 7.5-5 7.5-9.5V6L12 3Z"/><path d="m8.5 12 2.5 2.5 4.5-5"/>',
  neurona: '<circle cx="5" cy="7" r="2"/><circle cx="5" cy="17" r="2"/><circle cx="12" cy="12" r="2.3"/><circle cx="19" cy="7" r="2"/><circle cx="19" cy="17" r="2"/><path d="m6.8 8 3.2 2.6M6.8 16l3.2-2.6M14 10.6 17.2 8M14 13.4l3.2 2.6"/>',
  tablero: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M9 4v16M15 4v16M5.5 8h1M5.5 11h1M11.5 8h1M17.5 8h1M17.5 11h1M17.5 14h1"/>',
  libro: '<path d="M12 6c-2-1.6-5-2-9-2v14c4 0 7 .4 9 2 2-1.6 5-2 9-2V4c-4 0-7 .4-9 2ZM12 6v14"/>',
  // Navegación
  desafio: '<circle cx="12" cy="13" r="8"/><path d="M12 9v4l2.5 2.5M9.5 2h5M12 2v3"/>',
  proyectos: '<path d="M14.5 6.5a4 4 0 0 0-5.3 5.1L3 17.8 6.2 21l6.2-6.2a4 4 0 0 0 5.1-5.3L15 12l-3-3 2.5-2.5Z"/>',
  materias: '<path d="M2 9l10-5 10 5-10 5L2 9Z"/><path d="M6 11.5V17c3.5 2.5 8.5 2.5 12 0v-5.5M22 9v6"/>',
  mas: '<path d="M5 12h.01M12 12h.01M19 12h.01"/>',
```

`RUTAS_RESERVADAS` (I15) suma: `desafio`, `proyectos`, `materias`, `trivia`, `tarjetas`.

### 4.1 Los 79 temas nuevos: slug, orden y materias

Los slugs quedan **fijados**: proyectos y prerrequisitos apuntan a ellos. El orden es el de la lista; en las áreas de v1 arranca en 5. `†` = el programa de esa materia todavía no se leyó (§5): el código se pone **recién cuando esté leído y diga eso**; si no, se omite. `—` = sin materia, `materias: []`.

| Área | Temas en orden (materias) |
|---|---|
| electronica (13) | `ohm-y-kirchhoff` (3634) · `capacitores-rc-y-rl` (3634) · `alterna-y-rlc` (3634) · `diodos-y-fuentes` (—) · `transistores-como-llave` (3631†) · `amplificadores-operacionales` (—) · `logica-digital` (3631†) · `logica-secuencial` (3638) · `adc-dac-y-pwm` (3631†) · `microcontroladores-y-buses` (3660, 3631†) · `sensores-e-iot` (3660) · `del-esquema-a-la-placa` (—) · `medir-y-diagnosticar` (—) |
| energia (9) | `como-se-genera` (3634) · `solar-y-eolica` (—) · `transformadores-motores-generadores` (3634) · `trifasica-y-factor-de-potencia` (3634) · `red-electrica-argentina` (—) · `frecuencia-y-apagones` (—) · `almacenamiento-de-energia` (—) · `instalacion-y-protecciones` (—) · `energia-centro-de-datos` (—) |
| informatica (9) | `sistemas-de-numeracion` (3638, 3625†) · `complejidad-algoritmica` (3662, 3640†) · `estructuras-de-datos` (3640†) · `cpu-y-assembler` (3638) · `memoria-y-cache` (3638, 3649) · `planificacion-y-concurrencia` (3649, 3658) · `paradigmas-de-programacion` (3646†) · `automatas-y-gramaticas` (3621, 3657†) · `compiladores` (3663†) |
| redes-seguridad (7) | `tcp-ip` (3643) · `subredes-vlan-y-ruteo` (3643) · `dns-y-dhcp` (3643) · `http-y-tls` (3643, 3650) · `criptografia` (3662, 3650) · `amenazas-y-riesgo` (3650, 3655) · `forensia-digital` (3666) |
| ia (6) | `aprender-de-datos` (3670, 3664) · `evaluacion-y-sobreajuste` (3670) · `arboles-y-ensambles` (3670) · `busqueda-y-geneticos` (3664) · `redes-neuronales` (3664) · `modelos-de-lenguaje` (3668) |
| software-gestion (6) | `requisitos` (3630†, 3647†) · `diseno-y-patrones` (3648, 3642†) · `pruebas-y-calidad` (3667, 3626†) · `git-e-integracion-continua` (3665) · `gestion-de-proyectos` (3632, 3661†, 3659†) · `plata-normas-y-leyes` (3655, 3644†) |
| cultura-general (10) | `historia-de-la-computacion` · `del-transistor-al-chip` · `historia-de-internet` · `turing` · `shannon` (3662) · `matematica-que-cambio-el-mundo` · `fallas-famosas` · `ordenes-de-magnitud` · `radio-satelites-y-gps` · `ciencia-argentina` (los demás, —) |
| analisis-datos (+3) | `series-de-tiempo` (3670) · `modelo-relacional` (3636) · `warehouse-y-nosql` (3641) |
| arquitecturas (+2) | `apis` (3660) · `datos-distribuidos` (3641) |
| servidores (+2) | `scripting` (3654) · `virtualizacion-y-nube` (3654) |
| matematica-fisica (+7) | `logica-e-induccion` (3621) · `mecanica` (3628) · `integrales-y-edo` (3633, 3639) · `autovalores` (3645) · `campos-electromagneticos` (3634) · `metodos-numericos` (3662) · `optimizacion` (3639) |
| probabilidad-estadistica (+3) | `combinatoria` (3621, 3651) · `muestreo-anova-y-efecto` (3656) · `monte-carlo-markov-y-colas` (—) |
| soporte (+2) | `soporte-remoto-seguro` (3650) · `activos-y-capacidad` (—) |

## 5. `src/content/materias.yaml`

`exigeCobertura: true` quiere decir "Informática, con programa publicado **y leído**". Hoy son 30, las que tienen URL en el relevamiento. Otras 21 quedan `programa-sin-relevar`: el relevamiento de v1 no trae su enlace, y dice que los programas de 3635 y 3626 existen.

**Tarea del director, antes del tramo 2:** que un investigador lea esos 21 programas. Con cada uno: o pasa a `exigeCobertura: true` con su `programa`, o queda `programa-no-publicado`. Con `final: true` no puede quedar ninguno sin relevar (I25).

⚠️ Ocho de esas 21 no tienen un tema claro en el alcance: 3623, 3624, 3629, 3635, 3637, 3652, 3669 y 3676. Si su programa está publicado, el criterio 1 las exige. Con el programa leído se decide si algún tema las prepara de verdad (`estructuras-de-datos` y `paradigmas-de-programacion` para las de programación, `requisitos` para 3624 y 3637, `plata-normas-y-leyes` para 3669).

```yaml
# Plan de la UNLaM. Datos: docs/modulos/v1/investigacion/unlam-planes.md (relevado 2026-11-11).
# --- Ingeniería en Informática, plan 2023-2 ---
- { codigo: "3621", nombre: "Matemática Discreta", carrera: ing-informatica, anio: 1, cuatrimestre: 1, exigeCobertura: true, programa: "https://ingenieria.unlam.edu.ar/descargas/635_3621-MatematicaDiscreta.pdf" }
- { codigo: "3622", nombre: "Análisis Matemático I", carrera: ing-informatica, anio: 1, cuatrimestre: 1, exigeCobertura: true, programa: "https://ingenieria.unlam.edu.ar/descargas/636_3622_AnalisisMatematicoI.pdf" }
- { codigo: "3623", nombre: "Programación Inicial", carrera: ing-informatica, anio: 1, cuatrimestre: 1, exigeCobertura: false, motivo: programa-sin-relevar }
- { codigo: "3624", nombre: "Introducción a los Sistemas de Información", carrera: ing-informatica, anio: 1, cuatrimestre: 1, exigeCobertura: false, motivo: programa-sin-relevar }
- { codigo: "3625", nombre: "Sistemas de Numeración", carrera: ing-informatica, anio: 1, cuatrimestre: 1, exigeCobertura: false, motivo: programa-sin-relevar }
- { codigo: "3626", nombre: "Principios de Calidad de Software", carrera: ing-informatica, anio: 1, cuatrimestre: 1, exigeCobertura: false, motivo: programa-sin-relevar }
- { codigo: "3627", nombre: "Álgebra y Geometría Analítica I", carrera: ing-informatica, anio: 1, cuatrimestre: 2, exigeCobertura: true, programa: "https://ingenieria.unlam.edu.ar/descargas/641_3627_AlgebrayGeometriaAnaliticaI.pdf" }
- { codigo: "3628", nombre: "Física I", carrera: ing-informatica, anio: 1, cuatrimestre: 2, exigeCobertura: true, programa: "https://ingenieria.unlam.edu.ar/descargas/642_3628_Fisica1.pdf" }
- { codigo: "3629", nombre: "Programación Estructurada Básica", carrera: ing-informatica, anio: 1, cuatrimestre: 2, exigeCobertura: false, motivo: programa-sin-relevar }
- { codigo: "3630", nombre: "Introducción a la Gestión de Requisitos", carrera: ing-informatica, anio: 1, cuatrimestre: 2, exigeCobertura: false, motivo: programa-sin-relevar }
- { codigo: "3631", nombre: "Fundamentos de Sistemas Embebidos", carrera: ing-informatica, anio: 1, cuatrimestre: 2, exigeCobertura: false, motivo: programa-sin-relevar }
- { codigo: "3632", nombre: "Introducción a Proyectos Informáticos", carrera: ing-informatica, anio: 1, cuatrimestre: 2, exigeCobertura: true, programa: "https://ingenieria.unlam.edu.ar/descargas/646_3632_IntroduccionalosProyectosInformaticos.pdf" }
- { codigo: "3633", nombre: "Análisis Matemático II", carrera: ing-informatica, anio: 2, cuatrimestre: 1, exigeCobertura: true, programa: "https://ingenieria.unlam.edu.ar/descargas/647_3633_AnalisisMatematicoII.pdf" }
- { codigo: "3634", nombre: "Física II", carrera: ing-informatica, anio: 2, cuatrimestre: 1, exigeCobertura: true, programa: "https://ingenieria.unlam.edu.ar/descargas/648_3634_FisicaII.pdf" }
- { codigo: "3635", nombre: "Tópicos de Programación", carrera: ing-informatica, anio: 2, cuatrimestre: 1, exigeCobertura: false, motivo: programa-sin-relevar }
- { codigo: "3636", nombre: "Bases de Datos", carrera: ing-informatica, anio: 2, cuatrimestre: 1, exigeCobertura: true, programa: "https://ingenieria.unlam.edu.ar/descargas/650_3636_BasedeDatos.pdf" }
- { codigo: "3637", nombre: "Análisis de Sistemas", carrera: ing-informatica, anio: 2, cuatrimestre: 1, exigeCobertura: false, motivo: programa-sin-relevar }
- { codigo: "3638", nombre: "Arquitectura de Computadoras", carrera: ing-informatica, anio: 2, cuatrimestre: 1, exigeCobertura: true, programa: "https://ingenieria.unlam.edu.ar/descargas/652_3638-ArquitecturadeComputadoras.pdf" }
- { codigo: "3676", nombre: "Responsabilidad Social Universitaria", carrera: ing-informatica, anio: 2, cuatrimestre: 1, exigeCobertura: false, motivo: programa-sin-relevar }
- { codigo: "3639", nombre: "Análisis Matemático III", carrera: ing-informatica, anio: 2, cuatrimestre: 2, exigeCobertura: true, programa: "https://ingenieria.unlam.edu.ar/descargas/654_3639_AnalisisMatematicoIII.pdf" }
- { codigo: "3640", nombre: "Algoritmos y Estructuras de Datos", carrera: ing-informatica, anio: 2, cuatrimestre: 2, exigeCobertura: false, motivo: programa-sin-relevar }
- { codigo: "3641", nombre: "Bases de Datos Aplicada", carrera: ing-informatica, anio: 2, cuatrimestre: 2, exigeCobertura: true, programa: "https://ingenieria.unlam.edu.ar/descargas/656_3641-BasesdeDatosAplicada.pdf" }
- { codigo: "3642", nombre: "Principios de Diseño de Sistemas", carrera: ing-informatica, anio: 2, cuatrimestre: 2, exigeCobertura: false, motivo: programa-sin-relevar }
- { codigo: "3643", nombre: "Redes de Computadoras", carrera: ing-informatica, anio: 2, cuatrimestre: 2, exigeCobertura: true, programa: "https://ingenieria.unlam.edu.ar/descargas/658_3643_RedesdeComputadoras.pdf" }
- { codigo: "3644", nombre: "Gestión de las Organizaciones", carrera: ing-informatica, anio: 2, cuatrimestre: 2, exigeCobertura: false, motivo: programa-sin-relevar }
- { codigo: "3680", nombre: "Taller de Integración", carrera: ing-informatica, anio: 2, cuatrimestre: 2, exigeCobertura: false, motivo: taller }
- { codigo: "3645", nombre: "Álgebra y Geometría Analítica II", carrera: ing-informatica, anio: 3, cuatrimestre: 1, exigeCobertura: true, programa: "https://ingenieria.unlam.edu.ar/descargas/661_3645_AlgebrayGeometriaAnaliticaII.pdf" }
- { codigo: "3646", nombre: "Paradigmas de Programación", carrera: ing-informatica, anio: 3, cuatrimestre: 1, exigeCobertura: false, motivo: programa-sin-relevar }
- { codigo: "3647", nombre: "Requisitos Avanzados", carrera: ing-informatica, anio: 3, cuatrimestre: 1, exigeCobertura: false, motivo: programa-sin-relevar }
- { codigo: "3648", nombre: "Diseño de Software", carrera: ing-informatica, anio: 3, cuatrimestre: 1, exigeCobertura: true, programa: "https://ingenieria.unlam.edu.ar/descargas/664_3648-DisenodeSoftware.pdf" }
- { codigo: "3649", nombre: "Sistemas Operativos", carrera: ing-informatica, anio: 3, cuatrimestre: 1, exigeCobertura: true, programa: "https://ingenieria.unlam.edu.ar/descargas/665_3649-SistemasOperativos.pdf" }
- { codigo: "3650", nombre: "Seguridad de la Información", carrera: ing-informatica, anio: 3, cuatrimestre: 1, exigeCobertura: true, programa: "https://ingenieria.unlam.edu.ar/descargas/666_3650-SeguridaddelaInformacion.pdf" }
- { codigo: "3675", nombre: "Práctica Profesional Supervisada", carrera: ing-informatica, anio: 3, cuatrimestre: 1, exigeCobertura: false, motivo: practica }
- { codigo: "3651", nombre: "Probabilidad y Estadística", carrera: ing-informatica, anio: 3, cuatrimestre: 2, exigeCobertura: true, programa: "https://ingenieria.unlam.edu.ar/descargas/668_3651_ProbabilidadyEstadistica.pdf" }
- { codigo: "3652", nombre: "Programación Avanzada", carrera: ing-informatica, anio: 3, cuatrimestre: 2, exigeCobertura: false, motivo: programa-sin-relevar }
- { codigo: "3653", nombre: "Arquitecturas de Sistemas Software", carrera: ing-informatica, anio: 3, cuatrimestre: 2, exigeCobertura: true, programa: "https://ingenieria.unlam.edu.ar/descargas/670_3653-ArquitecturadeSistemasSoftware.pdf" }
- { codigo: "3654", nombre: "Virtualización de Hardware", carrera: ing-informatica, anio: 3, cuatrimestre: 2, exigeCobertura: true, programa: "https://ingenieria.unlam.edu.ar/descargas/671_3654-VirtualizaciondeHardware.pdf" }
- { codigo: "3655", nombre: "Auditoría y Legislación", carrera: ing-informatica, anio: 3, cuatrimestre: 2, exigeCobertura: true, programa: "https://ingenieria.unlam.edu.ar/descargas/672_3655-AuditoriayLegislacion.pdf" }
- { codigo: "3656", nombre: "Estadística Aplicada", carrera: ing-informatica, anio: 4, cuatrimestre: 1, exigeCobertura: true, programa: "https://ingenieria.unlam.edu.ar/descargas/678_3656_EstadisticaAplicada.pdf" }
- { codigo: "3657", nombre: "Autómatas y Gramática", carrera: ing-informatica, anio: 4, cuatrimestre: 1, exigeCobertura: false, motivo: programa-sin-relevar }
- { codigo: "3658", nombre: "Programación Concurrente", carrera: ing-informatica, anio: 4, cuatrimestre: 1, exigeCobertura: true, programa: "https://ingenieria.unlam.edu.ar/descargas/680_3658_ProgramacionConcurrente.pdf" }
- { codigo: "3659", nombre: "Gestión Aplicada al Desarrollo de Software I", carrera: ing-informatica, anio: 4, cuatrimestre: 1, exigeCobertura: false, motivo: programa-sin-relevar }
- { codigo: "3660", nombre: "Sistemas Operativos Avanzados", carrera: ing-informatica, anio: 4, cuatrimestre: 1, exigeCobertura: true, programa: "https://ingenieria.unlam.edu.ar/descargas/682_3660_SistemasOperativosAvanzados.pdf" }
- { codigo: "3661", nombre: "Gestión de Proyectos", carrera: ing-informatica, anio: 4, cuatrimestre: 1, exigeCobertura: false, motivo: programa-sin-relevar }
- { codigo: "3662", nombre: "Matemática Aplicada", carrera: ing-informatica, anio: 4, cuatrimestre: 2, exigeCobertura: true, programa: "https://ingenieria.unlam.edu.ar/descargas/684_3662_MatematicaAplicada.pdf" }
- { codigo: "3663", nombre: "Lenguajes y Compiladores", carrera: ing-informatica, anio: 4, cuatrimestre: 2, exigeCobertura: false, motivo: programa-sin-relevar }
- { codigo: "3664", nombre: "Inteligencia Artificial", carrera: ing-informatica, anio: 4, cuatrimestre: 2, exigeCobertura: true, programa: "https://ingenieria.unlam.edu.ar/descargas/686_3664InteligenciaArtificial.pdf" }
- { codigo: "3665", nombre: "Gestión Aplicada al Desarrollo de Software II", carrera: ing-informatica, anio: 4, cuatrimestre: 2, exigeCobertura: true, programa: "https://ingenieria.unlam.edu.ar/descargas/687_3665GestionAplicadaalDesarrollodeSwII.pdf" }
- { codigo: "3666", nombre: "Seguridad Aplicada y Forensia", carrera: ing-informatica, anio: 4, cuatrimestre: 2, exigeCobertura: true, programa: "https://ingenieria.unlam.edu.ar/descargas/688_3666-SeguridadAplicadaForensia.pdf" }
- { codigo: "3667", nombre: "Gestión de la Calidad en Procesos de Sistemas", carrera: ing-informatica, anio: 4, cuatrimestre: 2, exigeCobertura: true, programa: "https://ingenieria.unlam.edu.ar/descargas/689_3667GestiondelaCalidadenProcesosdeSistemas.pdf" }
- { codigo: "3668", nombre: "Inteligencia Artificial Aplicada", carrera: ing-informatica, anio: 5, cuatrimestre: 1, exigeCobertura: true, programa: "https://ingenieria.unlam.edu.ar/descargas/690_3668.pdf" }
- { codigo: "3669", nombre: "Innovación y Emprendedorismo", carrera: ing-informatica, anio: 5, cuatrimestre: 1, exigeCobertura: false, motivo: programa-sin-relevar }
- { codigo: "3670", nombre: "Ciencia de Datos", carrera: ing-informatica, anio: 5, cuatrimestre: 1, exigeCobertura: true, programa: "https://ingenieria.unlam.edu.ar/descargas/692_3670_CienciadeDatos.pdf" }
- { codigo: "3672", nombre: "Electiva I", carrera: ing-informatica, anio: 5, cuatrimestre: 1, exigeCobertura: false, motivo: electiva }
- { codigo: "3673", nombre: "Electiva II", carrera: ing-informatica, anio: 5, cuatrimestre: 2, exigeCobertura: false, motivo: electiva }
- { codigo: "3674", nombre: "Electiva III", carrera: ing-informatica, anio: 5, cuatrimestre: 2, exigeCobertura: false, motivo: electiva }
- { codigo: "3671", nombre: "Proyecto Final de Carrera", carrera: ing-informatica, anio: 5, cuatrimestre: null, exigeCobertura: false, motivo: proyecto-final }
- { codigo: "3677", nombre: "Lenguaje Orientado a Negocios", carrera: ing-informatica, anio: null, cuatrimestre: null, exigeCobertura: false, motivo: electiva }
- { codigo: "3678", nombre: "Tecnologías en Seguridad", carrera: ing-informatica, anio: null, cuatrimestre: null, exigeCobertura: false, programa: "https://ingenieria.unlam.edu.ar/descargas/698_3678_ELECTIVAII-TecnologiasenSeguridad.pdf", motivo: electiva }
- { codigo: "3599", nombre: "Redes Móviles e IoT", carrera: ing-informatica, anio: null, cuatrimestre: null, exigeCobertura: false, motivo: electiva }
- { codigo: "3679", nombre: "Visión Artificial", carrera: ing-informatica, anio: null, cuatrimestre: null, exigeCobertura: false, motivo: electiva }
- { codigo: "901", nombre: "Inglés Transversal Nivel I", carrera: ing-informatica, anio: null, cuatrimestre: null, exigeCobertura: false, motivo: idioma }
- { codigo: "902", nombre: "Inglés Transversal Nivel II", carrera: ing-informatica, anio: null, cuatrimestre: null, exigeCobertura: false, motivo: idioma }
- { codigo: "903", nombre: "Inglés Transversal Nivel III", carrera: ing-informatica, anio: null, cuatrimestre: null, exigeCobertura: false, motivo: idioma }
- { codigo: "904", nombre: "Inglés Transversal Nivel IV", carrera: ing-informatica, anio: null, cuatrimestre: null, exigeCobertura: false, motivo: idioma }
- { codigo: "911", nombre: "Computación Transversal Nivel I", carrera: ing-informatica, anio: null, cuatrimestre: null, exigeCobertura: false, motivo: computacion-transversal }
- { codigo: "912", nombre: "Computación Transversal Nivel II", carrera: ing-informatica, anio: null, cuatrimestre: null, exigeCobertura: false, motivo: computacion-transversal }
# --- Licenciatura en Gestión de Tecnología, plan 2011-1: contenidos no publicados, solo por nombre ---
- { codigo: "1314", nombre: "Ingeniería de Software", carrera: lic-gestion-tecnologia, anio: 1, cuatrimestre: 1, exigeCobertura: false, motivo: solo-por-nombre }
- { codigo: "1315", nombre: "Gerenciamiento de Proyectos", carrera: lic-gestion-tecnologia, anio: 1, cuatrimestre: 1, exigeCobertura: false, motivo: solo-por-nombre }
- { codigo: "1316", nombre: "Investigación Operativa", carrera: lic-gestion-tecnologia, anio: 1, cuatrimestre: 1, exigeCobertura: false, motivo: solo-por-nombre }
- { codigo: "1317", nombre: "Tópicos Avanzados de Redes", carrera: lic-gestion-tecnologia, anio: 1, cuatrimestre: 1, exigeCobertura: false, motivo: solo-por-nombre }
- { codigo: "1318", nombre: "Inglés I", carrera: lic-gestion-tecnologia, anio: 1, cuatrimestre: 1, exigeCobertura: false, motivo: idioma }
- { codigo: "1319", nombre: "Arquitectura de Software", carrera: lic-gestion-tecnologia, anio: 1, cuatrimestre: 2, exigeCobertura: false, motivo: solo-por-nombre }
- { codigo: "1320", nombre: "Explotación y Administración de BD", carrera: lic-gestion-tecnologia, anio: 1, cuatrimestre: 2, exigeCobertura: false, motivo: solo-por-nombre }
- { codigo: "1321", nombre: "Gestión del Conocimiento", carrera: lic-gestion-tecnologia, anio: 1, cuatrimestre: 2, exigeCobertura: false, motivo: solo-por-nombre }
- { codigo: "1322", nombre: "Elementos de Economía", carrera: lic-gestion-tecnologia, anio: 1, cuatrimestre: 2, exigeCobertura: false, motivo: solo-por-nombre }
- { codigo: "1323", nombre: "Inglés II", carrera: lic-gestion-tecnologia, anio: 1, cuatrimestre: 2, exigeCobertura: false, motivo: idioma }
- { codigo: "1324", nombre: "Programación Avanzada I", carrera: lic-gestion-tecnologia, anio: 2, cuatrimestre: 1, exigeCobertura: false, motivo: solo-por-nombre }
- { codigo: "1325", nombre: "Inteligencia de Negocios", carrera: lic-gestion-tecnologia, anio: 2, cuatrimestre: 1, exigeCobertura: false, motivo: solo-por-nombre }
- { codigo: "1326", nombre: "Modelos de Calidad", carrera: lic-gestion-tecnologia, anio: 2, cuatrimestre: 1, exigeCobertura: false, motivo: solo-por-nombre }
- { codigo: "1327", nombre: "Legislación Aplicada a la Tecnología", carrera: lic-gestion-tecnologia, anio: 2, cuatrimestre: 1, exigeCobertura: false, motivo: solo-por-nombre }
- { codigo: "1328", nombre: "Programación Avanzada II", carrera: lic-gestion-tecnologia, anio: 2, cuatrimestre: 2, exigeCobertura: false, motivo: solo-por-nombre }
- { codigo: "1329", nombre: "Gestión de Procesos de Negocios", carrera: lic-gestion-tecnologia, anio: 2, cuatrimestre: 2, exigeCobertura: false, motivo: solo-por-nombre }
- { codigo: "1330", nombre: "Gestión de RR.HH.", carrera: lic-gestion-tecnologia, anio: 2, cuatrimestre: 2, exigeCobertura: false, motivo: solo-por-nombre }
- { codigo: "1331", nombre: "Trabajo Final", carrera: lic-gestion-tecnologia, anio: 2, cuatrimestre: null, exigeCobertura: false, motivo: proyecto-final }
```

## 6. `src/content/cobertura.yaml`: publicar por tramos sin romper el CI

El CI corre con `CAMPUS_ESTRICTO=1` y cada push a `main` publica. Lo que se exige en estricto **no depende de lo que está escrito, sino de lo que dice este archivo**. Por eso un área nueva y vacía en `areas.yaml` no rompe nada.

| Clave | Qué prende |
|---|---|
| `visibles` | Áreas que se ven en todo el sitio. I12 (≥3 temas) e I13 (≥2 simuladores) corren **solo** sobre estas. |
| `trivia` | Áreas donde todo tema tiene ≥5 preguntas (I18). |
| `proyectos` | Áreas donde todo tema está en ≥1 proyecto (I21) y hay ≥3 con las tres magnitudes (I22). |
| `profundizadas` | Áreas de v1 cuyos temas ya sumaron el bloque y los 2 ejercicios (I24). |
| `materias` | Toda materia exigida tiene ≥1 tema visible (I23). |
| `final` | El candado: exige que todo lo anterior esté completo (I25). |

**Qué pasa con un área que no está en `visibles`:** sus temas se validan igual (Zod e I1-I11, I16, I17, I19), pero no tienen página ni aparecen en portada, menú, catálogo, trivia, materias, proyectos ni buscador. Se pueden mergear a `main` borradores de un tramo futuro. Un proyecto se ve si su área está en `visibles`.

### 6.1 Valores por momento

`V1` = las 6 áreas de v1.

| Momento | visibles | trivia | proyectos | profundizadas | materias | final |
|---|---|---|---|---|---|---|
| Paquete A en `main` | V1 | `[]` | `[]` | `[]` | false | false |
| Publicar tramo 1 | V1 + electronica | V1 + electronica | `[]` | V1 | false | false |
| Publicar tramo 2 | + energia, informatica, redes-seguridad, ia | igual que visibles | `[]` | V1 | false | false |
| Publicar tramo 3 | + software-gestion | igual que visibles | `[]` | V1 | false | false |
| Publicar tramo 4 | las 13 | las 13 | las 13 | V1 | true | **true** |

Si los proyectos de un área están completos antes, el director la suma a `proyectos` en ese tramo. Desde el tramo 1, un tema nuevo en un área de v1 tiene que llegar con su trivia: el área ya está en la lista.

### 6.2 Cómo se publica un tramo

1. Se mergean las ramas de contenido. El sitio sigue igual, porque las áreas nuevas no están en `visibles`.
2. El director edita `cobertura.yaml` según la tabla.
3. Corre `npx astro check && CAMPUS_ESTRICTO=1 npm run build && CAMPUS_ESTRICTO=1 npm test && CAMPUS_ESTRICTO=1 npx playwright test`. Si algo falta, falla acá, con archivo y regla.
4. En verde, commitea **`cobertura.yaml` junto con el tramo** y hace push. Nunca se pushea la lista antes que el contenido.
5. Si algo se rompe en vivo, sacar el área de las listas la esconde sin borrar nada.

Con `final: true`, el paquete A deja un test que se activa solo (`tests/publicacion.test.ts`): las 13 áreas en todas las listas y ≥99 temas visibles. Desde ahí, sacar un área o agregar un tema sin trivia o sin proyecto rompe el CI.

### 6.3 Para los escritores: `CAMPUS_BORRADOR`

`CAMPUS_BORRADOR=electronica,ia` (o `todas`) hace de cuenta, en esa corrida, que esas áreas están en `visibles` y en `trivia` (y en `profundizadas` si son de v1). No toca el archivo.

⚠️ **Es obligatorio para validar un tema nuevo.** Las props de los simuladores y las fórmulas se validan al dibujar la página, y un área oculta no se dibuja: sin la variable, el build da verde con un simulador roto adentro.

```bash
CAMPUS_BORRADOR=electronica npm run build                     # mientras escribís: lo que falta sale como aviso
CAMPUS_BORRADOR=electronica CAMPUS_ESTRICTO=1 npm run build   # antes de entregar el área completa
```

El CI no la define nunca. `campus.ts` tira error si están `CAMPUS_BORRADOR` y `CI` a la vez.

## 7. Reglas de integridad nuevas

`verificarIntegridad` pasa a recibir un objeto, para no seguir sumando parámetros:

```ts
export interface EntradaProyecto { id: string; archivo: string; data: Proyecto }
export interface MundoContenido {
  areas: Area[]; temas: EntradaTema[]; practicas: EntradaPractica[];
  materias?: MateriaPlan[]; proyectos?: EntradaProyecto[]; cobertura?: Cobertura; temasV1?: FotoV1;
}
export function verificarMundo(m: MundoContenido, op: OpcionesIntegridad): Problema[];
/** Firma de v1, para que sus tests sigan sin cambios: sin cobertura, todas las áreas cuentan como visibles y I16-I27 no corren. */
export function verificarIntegridad(areas, temas, practicas, op): Problema[];
```

I1-I15 no cambian de significado. I12 e I13 miran solo las áreas visibles. I5 e I11 también cuentan las fuentes de la trivia y de las props `f` (I27).

"Estricto" = aviso en normal, error con `CAMPUS_ESTRICTO=1`. El tema y el proyecto de ejemplo no cuentan en ninguna regla de cobertura.

| Regla | Qué verifica | Severidad |
|---|---|---|
| I16 | Cada materia de un tema, y cada código en `materias` de un proyecto, existe en `materias.yaml`; en los temas coinciden carrera y nombre. | error |
| I17 | Todo tema que no está en `temas-v1.json` tiene ≥1 fuente con `esAcademica`. | error |
| I18 | Todo tema de un área de `cobertura.trivia` tiene ≥5 preguntas, con ≥2 dificultades distintas. | estricto |
| I19 | La `fuente` de cada pregunta existe en el frontmatter y tiene `verMas: false`. | error |
| I20 | Proyecto: slug válido, `area` existe, ≥1 de sus `temas` es de su área (el de ejemplo queda exento) y no apunta al tema de ejemplo si él no lo es. | error |
| I21 | Todo tema de un área de `cobertura.proyectos` está en ≥1 proyecto visible. | estricto |
| I22 | Toda área de `cobertura.proyectos` tiene ≥3 proyectos propios, con las tres magnitudes. | estricto |
| I23 | Con `cobertura.materias: true`, toda materia con `exigeCobertura` está en ≥1 tema visible. | estricto |
| I24 | En las áreas de `profundizadas`, cada tema de `temas-v1.json` tiene ≥2 ejercicios y ≥1 `<Profundizar` más que en la foto. | estricto |
| I25 | `cobertura.yaml`: las listas nombran áreas existentes; `trivia` y `proyectos` están dentro de `visibles`; las 6 de v1 están en `visibles`; `profundizadas` solo tiene áreas de v1. Con `final: true`: las 13 en `visibles`, `trivia` y `proyectos`, las 6 en `profundizadas`, `materias: true` y ninguna materia `programa-sin-relevar`. | error |
| I26 | Un tema o proyecto **visible** no apunta (en `prerrequisitos` o `temas`) a un tema inexistente u oculto: el enlace daría 404. | estricto |
| I27 | Cada `f: "…"` dentro de `<SimEscala>` y `<SimLineaTiempo>` es una fuente del frontmatter con `verMas: false`; cuenta como uso para I11. | error |

I26 absorbe la parte de "existe" de I4 para no avisar dos veces: I4 sigue marcando el prerrequisito inexistente en los temas; I26 mira los ocultos y los proyectos.

I27 se resuelve con regex, como I6: dentro de cada etiqueta `<(SimEscala|SimLineaTiempo)\b[\s\S]*?/>` se buscan `/\bf:\s*["']([^"']+)["']/g`.

**Consecuencia de I26 para los escritores del tramo 1:** un prerrequisito hacia un tema de un tramo posterior no se pone; se agrega cuando ese tema se publica.

En `tests/publicacion.test.ts` (Vitest; los dos últimos corren solo con `CAMPUS_ESTRICTO=1`):

- Todos los ids de `temas-v1.json` siguen existiendo. Es el "no se renombra ni se borra" del spec, y corre siempre.
- Todo simulador usado en un tema visible está construido: su `src/simuladores/<Sim>.tsx` no importa `EnConstruccion`.
- Todo tema visible nuevo, y todo tema de `profundizadas`, tiene `docs/modulos/v2/verificacion/<slug>.md`, y su **última** línea con "Estado del tema" dice `APROBADO` y `0 abiertos`.

## 8. Datos para las islas

Con 103 temas, el `catalogo.json` de hoy (231 KB) pasaría de 1 MB, y lo baja **cada página** por el contador del menú. Se parte en tres:

| Archivo | Qué trae | Quién lo pide |
|---|---|---|
| `catalogo.json` | Áreas, temas con sus ids **locales** y proyectos. Sin HTML. Tope 200 KB. | Todas las páginas |
| `tarjetas.json` | `{ "<idGlobal>": [frenteHtml, dorsoHtml] }` | Solo `/repaso/` |
| `trivia.json` | Banco completo. Tope 1,5 MB. | Solo `/desafio/` |

```ts
// src/progreso/tipos.ts — lo que viaja
export interface CatalogoRed {
  areas: CatalogoArea[];
  temas: { id: string; titulo: string; orden: number; t: string[]; e: string[]; c: string[]; q: string[] }[]; // ids locales; el área sale del id
  proyectos: { id: string; titulo: string; area: string; magnitud: Magnitud; temas: string[]; pasos: string[] }[];
}
// lo que usan las islas (cargarCatalogo() expande; misma forma que v1 + dos listas)
export interface CatalogoTarjeta { id: string; tema: string; area: string } // sin HTML
export interface Catalogo { areas; temas; tarjetas; ejercicios; casos; preguntas: CatalogoPieza[]; proyectos: CatalogoProyecto[] }

// src/desafio/tipos.ts
export interface BancoTrivia {
  fuentes: Record<string, string>; // "<temaId>#<idFuente>" → "Ross, Introduction to Probability…, cap. 2"
  preguntas: { id: string; dif: 0 | 1 | 2; p: string; o: [string, string, string, string]; c: 0 | 1 | 2 | 3; x: string; f: string; u?: string }[];
}
```

- El área de un tema es la carpeta, **salvo el ejemplo**: con `CAMPUS_INCLUIR_EJEMPLO=1` va con un campo opcional `area: 'analisis-datos'`, que pisa al del id. En `BancoTrivia` pasa lo mismo.
- Las fórmulas de `trivia.json` se renderizan con `output: 'mathml'` de KaTeX (`textoCorto(fuente, { output: 'mathml' })`): pesan bastante menos que el HTML y las leen los lectores de pantalla.
- Las preguntas **no** se dibujan en la página del tema: ahí va el enlace "Jugá la trivia de este tema (N)" a `/desafio/?tema=<temaId>`.
- Sin conexión: el precache ya toma `**/*.json`. ⚠️ Un archivo de más de 5 MB (`maximumFileSizeToCacheInBytes`) queda afuera **sin romper el build**: por eso los topes se prueban.
- ⚠️ `ignoreURLParametersMatching` de `astro.config.mjs` suma `/^(tema|area|modo)$/`. Hoy no están, y sin red el precache no reconoce `/repaso/?tema=…`: es una falla que ya existe en v1 y que v2 repetiría en `/desafio/?tema=…`.

## 9. Los 15 simuladores nuevos

Valen todas las reglas de `SIMULADORES.md` §1 (consigna, lecturas con `data-lectura`, coma decimal, semilla, `prefers-reduced-motion`, 320 px). Cambios de v2:

- **Los valores por defecto están en el esquema** (`.default()`), no en la isla: la isla recibe las props completas. Se agregan al final de `props.ts` y a `ESQUEMAS_SIMULADORES`.
- Cada prop numérica o enumerada es también un control, con `data-control="<nombre de la prop>"`, salvo las que la tabla marca como fijas. El rango del control es el del esquema; si el máximo supera 100 veces al mínimo, la escala es logarítmica.
- La fórmula vive en `src/simuladores/<carpeta>/`, en funciones puras y sin redondear. Se redondea solo al mostrar.
- "Control" es el caso que prueba Vitest, con las props por defecto salvo que diga otra cosa. Todos los números se calcularon aparte con un script; tolerancia: la última cifra escrita.

### 9.1 Esquemas

```ts
const ent = (min: number, max: number) => z.number().int().min(min).max(max);
const semillaV2 = z.number().int().default(42);
const refF = z.string().max(30).regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, 'id de una fuente del frontmatter');

export const propsSimCircuito = z.discriminatedUnion('modo', [
  z.strictObject({ ...base, modo: z.literal('ohm'), tension: num(0.5, 24).default(12), resistencia: num(1, 1e6).default(4000) }),
  z.strictObject({ ...base, modo: z.literal('divisor'), tension: num(0.5, 24).default(12), r1: num(1, 1e6).default(1000), r2: num(1, 1e6).default(2000), carga: num(10, 1e6).nullable().default(null) }),
  z.strictObject({ ...base, modo: z.literal('serie-paralelo'), tension: num(0.5, 24).default(9), resistencias: z.array(num(1, 1e6)).min(2).max(4).default([100, 200, 300]), conexion: z.enum(['serie', 'paralelo']).default('serie') }),
  z.strictObject({ ...base, modo: z.literal('led'), tension: num(3, 12).default(5), caida: num(1.6, 3.6).default(2), corrienteMa: num(1, 30).default(10), resistencia: num(10, 10000).default(330) }),
]);

export const propsSimTransitorio = z.discriminatedUnion('modo', [
  z.strictObject({ ...base, modo: z.literal('rc'), tension: num(1, 12).default(5), resistencia: num(100, 1e6).default(10000), capacidadUf: num(0.01, 4700).default(100), fase: z.enum(['carga', 'descarga']).default('carga') }),
  z.strictObject({ ...base, modo: z.literal('rl'), tension: num(1, 12).default(12), resistencia: num(1, 10000).default(100), inductanciaMh: num(0.1, 10000).default(100), fase: z.enum(['carga', 'descarga']).default('carga') }),
  z.strictObject({ ...base, modo: z.literal('filtro'), tipo: z.enum(['pasa-bajos', 'pasa-altos']).default('pasa-bajos'), resistencia: num(10, 1e6).default(1000), capacidadNf: num(0.1, 1e5).default(100), frecuencia: num(1, 1e6).default(1000) }),
]);

export const propsSimAlterna = z.discriminatedUnion('modo', [
  z.strictObject({ ...base, modo: z.literal('rlc'), tensionEficaz: num(1, 24).default(10), resistencia: num(1, 10000).default(100), inductanciaMh: num(0.1, 10000).default(100), capacidadUf: num(0.01, 4700).default(10), frecuencia: num(1, 10000).default(50) }),
  z.strictObject({ ...base, modo: z.literal('potencia'), tensionEficaz: num(100, 400).default(220), frecuencia: z.union([z.literal(50), z.literal(60)]).default(50), potenciaKw: num(0.1, 20).default(2), factorPotencia: num(0.3, 1).default(0.7), capacitorUf: num(0, 1000).default(0) }),
  z.strictObject({ ...base, modo: z.literal('trifasica'), tensionFase: num(100, 400).default(220), resistencias: z.tuple([num(5, 1000).nullable(), num(5, 1000).nullable(), num(5, 1000).nullable()]).default([48.4, 48.4, 48.4]) }),
]);

export const propsSimSemiconductor = z.discriminatedUnion('modo', [
  z.strictObject({ ...base, modo: z.literal('diodo'), tension: num(-5, 12).default(5), resistencia: num(10, 10000).default(330) }),
  z.strictObject({ ...base, modo: z.literal('rectificador'), tensionEficaz: num(3, 12).default(12), tipo: z.enum(['media-onda', 'puente']).default('puente'), capacidadUf: num(0, 4700).default(1000), corrienteMa: num(1, 1000).default(100) }),
  z.strictObject({ ...base, modo: z.literal('mosfet'), tensionPuerta: num(0, 12).default(5), tensionUmbral: num(0.5, 4).default(2), k: num(0.01, 5).default(0.5), tensionFuente: num(3, 12).default(12), resistencia: num(1, 10000).default(100) }),
  z.strictObject({ ...base, modo: z.literal('opamp'), configuracion: z.enum(['inversor', 'no-inversor', 'seguidor', 'comparador']).default('inversor'), rEntrada: num(100, 1e6).default(1000), rRealimentacion: num(100, 1e6).default(10000), entrada: num(-5, 5).default(0.5), alimentacion: num(3, 12).default(12) }),
]);

export const propsSimLogica = z
  .discriminatedUnion('modo', [
    z.strictObject({ ...base, modo: z.literal('compuertas'), compuerta: z.enum(['and', 'or', 'not', 'nand', 'nor', 'xor', 'xnor']).default('and'), a: z.boolean().default(false), b: z.boolean().default(false) }),
    z.strictObject({ ...base, modo: z.literal('sumador'), bits: ent(1, 8).default(4), a: ent(0, 255).default(5), b: ent(0, 255).default(3), acarreoInicial: z.boolean().default(false) }),
    z.strictObject({ ...base, modo: z.literal('flip-flop'), tipo: z.enum(['sr', 'd', 'jk', 't']).default('d') }),
    z.strictObject({ ...base, modo: z.literal('contador'), bits: ent(2, 4).default(3), modulo: ent(2, 16).optional(), sentido: z.enum(['sube', 'baja']).default('sube') }),
  ])
  .superRefine((p, ctx) => {
    if (p.modo === 'sumador') (['a', 'b'] as const).forEach((c) => {
      if (p[c] >= 2 ** p.bits) ctx.addIssue({ code: 'custom', path: [c], message: `no entra en ${p.bits} bits (máximo ${2 ** p.bits - 1})` });
    });
    if (p.modo === 'contador' && p.modulo !== undefined && p.modulo > 2 ** p.bits) ctx.addIssue({ code: 'custom', path: ['modulo'], message: `con ${p.bits} bits el módulo máximo es ${2 ** p.bits}` });
  });

export const propsSimMuestreo = z.discriminatedUnion('modo', [
  z.strictObject({ ...base, modo: z.literal('adc'), bits: ent(1, 12).default(8), referencia: num(1, 5).default(5), entrada: num(0, 5).default(3.3) }),
  z.strictObject({ ...base, modo: z.literal('aliasing'), frecuencia: num(1, 40).default(10), frecuenciaMuestreo: num(2, 100).default(12) }),
  z.strictObject({ ...base, modo: z.literal('pwm'), cicloUtil: num(0, 100).default(25), frecuencia: num(1, 20000).default(1000), tension: num(1, 12).default(5) }),
]);

export const propsSimRedElectrica = z.discriminatedUnion('modo', [
  z.strictObject({ ...base, modo: z.literal('balance'), baseMw: num(100, 50000).default(20000), inerciaS: num(1, 10).default(5), escalonMw: num(-5000, 5000).default(1000), estatismo: num(0.02, 0.1).default(0.05), constanteTurbinaS: num(1, 20).default(8), corteAutomatico: z.boolean().default(false), umbralCorteHz: num(47, 49.8).default(49), porcentajeCorte: num(1, 20).default(5) }),
  z.strictObject({ ...base, modo: z.literal('transporte'), potenciaMw: num(1, 2000).default(100), tensionKv: z.union([z.literal(13.2), z.literal(33), z.literal(66), z.literal(132), z.literal(220), z.literal(330), z.literal(500)]).default(132), resistenciaOhm: num(0.1, 100).default(10), factorPotencia: num(0.7, 1).default(1) }),
  z.strictObject({ ...base, modo: z.literal('solar-bateria'), panelesKwp: num(0, 10).default(2), bateriaKwh: num(0, 20).default(5), rendimientoSistema: num(0.5, 1).default(0.75), eficienciaBateria: num(0.6, 1).default(0.9) }),
]);

export const propsSimBits = z
  .discriminatedUnion('modo', [
    z.strictObject({ ...base, modo: z.literal('entero'), bits: z.union([z.literal(8), z.literal(16)]).default(8), valor: ent(-32768, 32767).default(-5), sumando: ent(-32768, 32767).optional() }),
    z.strictObject({ ...base, modo: z.literal('flotante'), valor: num(-1e38, 1e38).default(0.1) }),
    z.strictObject({ ...base, modo: z.literal('subred'), ip: z.ipv4('dirección IPv4, ej. "192.168.10.77"').default('192.168.10.77'), prefijo: ent(8, 32).default(26) }),
    z.strictObject({ ...base, modo: z.literal('trama'), caracter: z.string().regex(/^[\x20-\x7e]$/, 'un solo carácter ASCII imprimible').default('A'), baudios: z.union([z.literal(9600), z.literal(19200), z.literal(57600), z.literal(115200)]).default(9600), paridad: z.enum(['ninguna', 'par', 'impar']).default('ninguna'), bitsParada: z.union([z.literal(1), z.literal(2)]).default(1) }),
  ])
  .superRefine((p, ctx) => {
    if (p.modo !== 'entero') return;
    const max = 2 ** (p.bits - 1);
    (['valor', 'sumando'] as const).forEach((c) => {
      const v = p[c];
      if (v !== undefined && (v < -max || v >= max)) ctx.addIssue({ code: 'custom', path: [c], message: `fuera del rango con signo de ${p.bits} bits (${-max} a ${max - 1})` });
    });
  });

const funcionCosto = z.enum(['1', 'log n', 'n', 'n log n', 'n²', '2ⁿ']);
export const propsSimAlgoritmo = z.discriminatedUnion('modo', [
  z.strictObject({ ...base, modo: z.literal('ordenar'), algoritmo: z.enum(['burbuja', 'insercion', 'mezcla', 'rapido']).default('burbuja'), datos: z.array(ent(1, 99)).min(3).max(12).default([5, 2, 8, 1, 9, 3]) }),
  z.strictObject({ ...base, modo: z.literal('buscar'), metodo: z.enum(['lineal', 'binaria']).default('binaria'), n: ent(8, 1000).default(64), objetivo: ent(1, 1000).default(50) }),
  z.strictObject({ ...base, modo: z.literal('crecimiento'), n: ent(1, 1000).default(20), funciones: z.array(funcionCosto).min(2).max(6).default(['log n', 'n', 'n log n', 'n²', '2ⁿ']) }),
  z.strictObject({ ...base, modo: z.literal('estructura'), estructura: z.enum(['pila', 'cola', 'arbol-binario', 'tabla-hash']).default('arbol-binario'), datos: z.array(ent(1, 99)).min(1).max(12).default([50, 30, 70, 20, 40, 60, 80]), cubetas: ent(3, 13).default(7) }),
]);

export const propsSimMemoria = z.discriminatedUnion('modo', [
  z.strictObject({ ...base, modo: z.literal('cache'), lado: z.union([z.literal(8), z.literal(16), z.literal(32)]).default(16), lineas: z.union([z.literal(4), z.literal(8), z.literal(16), z.literal(32)]).default(8), bytesPorLinea: z.union([z.literal(8), z.literal(16), z.literal(32), z.literal(64)]).default(16), vias: z.union([z.literal(1), z.literal(2), z.literal(4)]).default(1), recorrido: z.enum(['filas', 'columnas']).default('filas') }),
  z.strictObject({ ...base, modo: z.literal('paginas'), algoritmo: z.enum(['fifo', 'lru', 'optimo']).default('fifo'), marcos: ent(1, 7).default(3), secuencia: z.array(ent(0, 9)).min(4).max(24).default([1, 2, 3, 4, 1, 2, 5, 1, 2, 3, 4, 5]) }),
  z.strictObject({
    ...base, modo: z.literal('planificador'), algoritmo: z.enum(['fcfs', 'sjf', 'srtf', 'round-robin']).default('fcfs'), quantum: ent(1, 10).default(4),
    procesos: z.array(z.strictObject({ nombre: z.string().min(1).max(4), llegada: ent(0, 30), rafaga: ent(1, 20) })).min(2).max(6)
      .default([{ nombre: 'P1', llegada: 0, rafaga: 8 }, { nombre: 'P2', llegada: 1, rafaga: 4 }, { nombre: 'P3', llegada: 2, rafaga: 9 }, { nombre: 'P4', llegada: 3, rafaga: 5 }]),
  }),
]);

export const propsSimAprendizaje = z.discriminatedUnion('modo', [
  z.strictObject({ ...base, semilla: semillaV2, modo: z.literal('sobreajuste'), grado: ent(1, 11).default(3), ruido: num(0, 1).default(0.25) }),
  z.strictObject({ ...base, modo: z.literal('arbol'), criterio: z.enum(['entropia', 'gini']).default('entropia'), profundidadMax: ent(0, 3).default(1) }),
  z.strictObject({ ...base, semilla: semillaV2, modo: z.literal('red'), problema: z.enum(['and', 'or', 'xor']).default('xor'), neuronas: ent(1, 6).default(4), tasa: num(0.1, 10).default(2) }),
  z.strictObject({ ...base, semilla: semillaV2, modo: z.literal('genetico'), poblacion: ent(4, 50).default(20), largo: ent(8, 32).default(20), mutacion: num(0, 0.5).default(0.02), elitismo: z.boolean().default(true) }),
  z.strictObject({
    ...base, semilla: semillaV2, modo: z.literal('temperatura'), temperatura: num(0.1, 3).default(1), topP: num(0.1, 1).default(1),
    opciones: z.array(z.strictObject({ texto: z.string().trim().min(1).max(20), puntaje: num(-10, 10) })).min(2).max(8)
      .default([{ texto: 'mate', puntaje: 2 }, { texto: 'café', puntaje: 1 }, { texto: 'té', puntaje: 0.5 }, { texto: 'nafta', puntaje: 0 }]),
  }),
]);

export const propsSimCripto = z.discriminatedUnion('modo', [
  z.strictObject({ ...base, modo: z.literal('hash'), textoA: z.string().max(60).default('hola'), textoB: z.string().max(60).default('holb') }),
  z.strictObject({ ...base, modo: z.literal('diffie-hellman'), p: z.union([z.literal(23), z.literal(47), z.literal(97)]).default(23), secretoA: ent(2, 95).default(6), secretoB: ent(2, 95).default(15) }),
  z.strictObject({ ...base, modo: z.literal('rsa'), clave: z.enum(['61x53', '11x13', '17x11']).default('61x53'), mensaje: ent(2, 142).default(65) }),
]);

export const propsSimMovimiento = z.discriminatedUnion('modo', [
  z.strictObject({ ...base, modo: z.literal('proyectil'), velocidad: num(1, 50).default(20), angulo: num(5, 85).default(45), gravedad: num(1.6, 25).default(9.81), rozamientoAire: z.boolean().default(false) }),
  z.strictObject({ ...base, modo: z.literal('plano'), angulo: num(0, 60).default(30), mu: num(0, 1).default(0.2), masa: num(0.1, 20).default(1), largo: num(1, 20).default(5) }),
  z.strictObject({ ...base, modo: z.literal('oscilador'), masa: num(0.1, 10).default(1), rigidez: num(1, 200).default(25), amortiguamiento: num(0, 40).default(1), amplitud: num(0.05, 1).default(0.5) }),
]);

export const propsSimEscala = z.strictObject({
  ...base,
  unidad: z.string().trim().min(1).max(12), // "s", "m", "W", "bytes"
  items: z.array(z.strictObject({ nombre: z.string().trim().min(1).max(50), valor: z.number().positive(), f: refF, nota: z.string().trim().max(160).optional() })).min(3).max(14),
});

export const propsSimLineaTiempo = z
  .strictObject({
    ...base,
    eventos: z.array(z.strictObject({
      id: z.string().max(40).regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, 'id en kebab-case'),
      anio: ent(-3000, 2100), fecha: z.string().trim().max(30).optional(), // "20 de julio de 1969"
      titulo: z.string().trim().min(1).max(70), detalle: z.string().trim().min(1).max(280),
      conecta: z.array(z.string()).max(3).default([]), f: refF,
    })).min(4).max(16),
  })
  .superRefine((p, ctx) => {
    const anios = new Map(p.eventos.map((e) => [e.id, e.anio]));
    if (anios.size !== p.eventos.length) ctx.addIssue({ code: 'custom', path: ['eventos'], message: 'hay ids de evento repetidos' });
    p.eventos.forEach((e, i) => {
      if (i > 0 && e.anio < p.eventos[i - 1]!.anio) ctx.addIssue({ code: 'custom', path: ['eventos', i, 'anio'], message: 'los eventos van en orden cronológico' });
      e.conecta.forEach((c, j) => {
        const a = anios.get(c);
        if (a === undefined || c === e.id || a > e.anio) ctx.addIssue({ code: 'custom', path: ['eventos', i, 'conecta', j], message: `"${c}" tiene que ser el id de un evento anterior` });
      });
    });
  });
```

### 9.2 `SimCircuito` (carpeta `circuito/`)

| Modo | Muestra y lecturas | Fórmula | Control |
|---|---|---|---|
| `ohm` | Fuente, resistencia y puntos que circulan más rápido con más corriente. `corriente-ma`, `potencia-mw` | $I=V/R$; $P=V\cdot I$ | 3,00 mA; 36,0 mW |
| `divisor` | Dos resistencias y la salida; con `carga`, una tercera en paralelo con R2. `v-salida`, `v-sin-carga`, `corriente-ma` | $V_s=V\,\frac{R_p}{R_1+R_p}$, $R_p=R_2\parallel R_L$ | 8,00 V; `carga` 2000 → 6,00 V; `carga` 10000 → 7,50 V |
| `serie-paralelo` | Circuito con caída y corriente en cada una. `r-equivalente`, `corriente-ma`, y por resistencia `v-1…`, `i-1…` | serie $\sum R_i$; paralelo $1/\sum\frac1{R_i}$ | serie 600 Ω y 15,0 mA; paralelo 54,55 Ω y 165,0 mA |
| `led` | LED que brilla según la corriente; se marca si pasa `corrienteMa`. `r-minima`, `corriente-ma`, `potencia-resistencia-mw`, `estado` (`apagado`, `bien`, `se pasa`) | $R=\frac{V-V_{LED}}{I}$; $I=\max(0,\frac{V-V_{LED}}{R})$ | R mínima 300 Ω; con 330 Ω, 9,09 mA y 27,3 mW, `bien` |

```mdx
<SimCircuito modo="led" consigna="Bajá la resistencia hasta que el LED se pase de corriente. ¿Con cuántos ohms pasó?" tension={5} caida={2} resistencia={330} />
```

### 9.3 `SimTransitorio` (`transitorio/`)

| Modo | Muestra y lecturas | Fórmula | Control |
|---|---|---|---|
| `rc` | Curva de tensión de 0 a 5τ, con marcas en cada τ y un cursor de tiempo (control `tiempo`, en τ, 0-6, arranca en 1). `tau-ms`, `v`, `porcentaje` | $\tau=RC$; carga $V(1-e^{-t/\tau})$; descarga $Ve^{-t/\tau}$ | τ = 1000 ms; en 1τ 3,161 V (63,2 %); en 5τ 4,966 V |
| `rl` | Igual, con la corriente. `tau-ms`, `i-ma`, `porcentaje` | $\tau=L/R$; $I=\frac VR(1-e^{-t/\tau})$ | τ = 1,000 ms; en 1τ 75,85 mA |
| `filtro` | Bode de amplitud (log-log) y las dos senoidales. `fc-hz`, `ganancia`, `ganancia-db`, `fase-grados` | $f_c=\frac1{2\pi RC}$; pasa-bajos $\lvert G\rvert=\frac1{\sqrt{1+(f/f_c)^2}}$, fase $-\arctan(f/f_c)$; pasa-altos $\lvert G\rvert=\frac{f/f_c}{\sqrt{1+(f/f_c)^2}}$, fase $90°-\arctan(f/f_c)$ | fc = 1591,55 Hz; en `frecuencia` = fc: 0,707, −3,01 dB, −45,0°; en 10·fc: −20,04 dB |

```mdx
<SimTransitorio modo="rc" consigna="Duplicá la capacidad y mirá qué le pasa a τ." resistencia={10000} capacidadUf={100} />
```

### 9.4 `SimAlterna` (`alterna/`)

| Modo | Muestra y lecturas | Fórmula | Control |
|---|---|---|---|
| `rlc` | Tensión y corriente en el tiempo, y fasores. Botón "Ir a resonancia". `xl`, `xc`, `z`, `i-ma`, `fase-grados`, `f0-hz` | $X_L=2\pi fL$; $X_C=\frac1{2\pi fC}$; $Z=\sqrt{R^2+(X_L-X_C)^2}$; $\varphi=\arctan\frac{X_L-X_C}R$; $f_0=\frac1{2\pi\sqrt{LC}}$ | 50 Hz: XL 31,42, XC 318,31, Z 303,82 Ω, I 32,91 mA, φ −70,8°; f0 = 159,15 Hz, y ahí Z = 100 Ω, I = 100 mA |
| `potencia` | Triángulo de potencias; carga inductiva con capacitor en paralelo. `s-va`, `q-var`, `fp`, `corriente-a`, `capacitor-ideal-uf` (para llegar a 0,95) | $S=P/fp$; $Q=P\tan\varphi$; $Q_C=2\pi fCV^2$; $Q'=Q-Q_C$; $fp'=P/\sqrt{P^2+Q'^2}$ | S 2857,1 VA, Q 2040,4 var, I 12,99 A; capacitor ideal 90,96 µF; con ese valor fp 0,950 e I 9,57 A |
| `trifasica` | Tres senoidales y fasores a 120°; cada carga resistiva en estrella se puede cortar (`null` = abierta). `v-linea`, `i-1`, `i-2`, `i-3`, `i-neutro`, `potencia-w` | $V_L=\sqrt3V_F$; $I_N=\lvert I_1+I_2+I_3\rvert$ fasorial; $P=\sum V_F^2/R_i$ | VL 381,05 V; 4,545 A por fase; neutro 0,000 A; 3000 W. Con la tercera abierta, neutro 4,545 A |

```mdx
<SimAlterna modo="potencia" consigna="Sumá capacitor hasta que la corriente deje de bajar. ¿Qué pasa si te pasás?" potenciaKw={2} factorPotencia={0.7} />
```

### 9.5 `SimSemiconductor` (`semiconductor/`)

| Modo | Muestra y lecturas | Fórmula | Control |
|---|---|---|---|
| `diodo` | Curva I-V con la recta de carga y el punto donde se cruzan. `v-diodo`, `i-ma`, `conduce` (`sí` si I > 0,1 mA) | $I=I_s(e^{V/V_T}-1)$ con $I_s=10^{-12}$ A y $V_T=25{,}85$ mV (fijos, a la vista); el cruce con $I=\frac{V_f-V}R$ por bisección | 0,603 V y 13,33 mA; con −5 V no conduce |
| `rectificador` | Entrada, salida rectificada y salida con capacitor. `v-pico`, `v-pico-salida`, `ondulacion-v` | $V_p=\sqrt2V_{ef}$; cada diodo cae 0,7 V (2 en puente, 1 en media onda); $\Delta V\approx\frac I{f_rC}$, con $f_r$ = 100 Hz en puente y 50 Hz en media onda | 16,97 V; 15,57 V; 1,00 V. Media onda: 16,27 V y 2,00 V. Con C = 0, la ondulación es el pico entero |
| `mosfet` | Llave de lado bajo con su carga, y las curvas con la recta de carga. `i-ma`, `v-ds`, `p-mosfet-mw`, `region` (`corte`, `saturación`, `óhmica`) | corte si $V_{GS}\le V_T$; saturación $I=\frac k2(V_{GS}-V_T)^2$; óhmica $I=k[(V_{GS}-V_T)V_{DS}-\frac{V_{DS}^2}2]$, cruzada con $I=\frac{V-V_{DS}}R$ | Puerta 5 V: 119,19 mA, VDS 0,081 V, óhmica. 2,5 V: 62,50 mA, 5,75 V, saturación. 1 V: 0 mA, 12 V, corte |
| `opamp` | Circuito con las tensiones y la recta entrada-salida recortada. `ganancia`, `salida-v`, `saturado` | inversor $-\frac{R_f}{R_e}$; no inversor $1+\frac{R_f}{R_e}$; seguidor 1; comparador: signo de la entrada por la alimentación. La salida se recorta a ± alimentación (ideal) | inversor: −10, −5,00 V; entrada 2 V: −12,00 V, `sí`; no inversor: 11 |

```mdx
<SimSemiconductor modo="mosfet" consigna="Subí la tensión de puerta despacio: ¿en qué momento el MOSFET disipa más?" tensionPuerta={2.5} />
```

### 9.6 `SimLogica` (`logica/`)

| Modo | Muestra y lecturas | Algoritmo | Control |
|---|---|---|---|
| `compuertas` | Símbolo, entradas como interruptores y tabla de verdad con la fila actual marcada. `salida` | Tabla de verdad. `not` ignora `b` y oculta su control | xor(1,1) = 0; nand(1,1) = 0; xnor(0,0) = 1 |
| `sumador` | Cadena de sumadores completos con el acarreo viajando. `suma-binario`, `suma-decimal`, `acarreo-final` | $s_i=a_i\oplus b_i\oplus c_i$; $c_{i+1}=a_ib_i+c_i(a_i\oplus b_i)$ | 5+3 → 1000, acarreo 0; 9+8 en 4 bits → 0001, acarreo 1 |
| `flip-flop` | Entradas, botón "Flanco de reloj" y diagrama de tiempos de los últimos 16 flancos. `q`, `q-negada`, `flancos` | Por flanco: D: Q←D; T: Q←Q⊕T; JK: 00 mantiene, 10 pone, 01 borra, 11 invierte; SR: igual, y 11 muestra `no válido` y mantiene Q. Arranca en 0 | T = 1, 3 flancos → 1; JK = 11, 2 flancos → 0; cambiar D sin flanco no cambia Q |
| `contador` | Bits como LED, valor y diagrama de tiempos. `valor`, `binario`, `vueltas` | valor ← (valor ± 1) mod M, con M = `modulo` o $2^{bits}$ | 3 bits, 8 flancos → 000 y 1 vuelta; módulo 6, 6 flancos → 0; baja desde 0 → 7 |

```mdx
<SimLogica modo="sumador" consigna="Sumá 9 y 8 con 4 bits. ¿Dónde quedó el 16 que falta?" bits={4} a={9} b={8} />
```

### 9.7 `SimMuestreo` (`muestreo/`)

| Modo | Muestra y lecturas | Fórmula | Control |
|---|---|---|---|
| `adc` | Escalera de cuantización y una senoidal cuantizada. `lsb-mv`, `codigo`, `reconstruida-v`, `error-mv` | $LSB=\frac{V_{ref}}{2^N}$; código = $\min(\lfloor V/LSB\rfloor,2^N-1)$; reconstruida = código·LSB. Entrada recortada a [0, Vref] | LSB 19,531 mV; código 168; 3,281 V; error 18,75 mV. Entrada 5 V → código 255 |
| `aliasing` | Señal real, muestras y señal aparente. `nyquist-hz`, `aparente-hz`, `alcanza` | $f_a=\lvert f-f_s\cdot\mathrm{round}(f/f_s)\rvert$; alcanza si $f_s>2f$ | 10 Hz a 12 Hz → aparente 2,0 Hz, `no`; 7 a 10 → 3,0; 10 a 25 → 10,0, `sí` |
| `pwm` | Onda cuadrada, promedio y un LED que cambia de brillo. `v-media`, `v-eficaz`, `periodo-us`, `alto-us` | media $=D\,V$; eficaz $=V\sqrt D$; $T=1/f$ | 1,250 V; 2,500 V; 1000 µs; 250 µs |

```mdx
<SimMuestreo modo="aliasing" consigna="Subí el muestreo hasta que la señal aparente coincida con la real." frecuencia={10} frecuenciaMuestreo={12} />
```

### 9.8 `SimRedElectrica` (`red-electrica/`)

| Modo | Muestra y lecturas | Algoritmo | Control |
|---|---|---|---|
| `balance` | Frecuencia en 60 s después de perder `escalonMw` de generación (negativo: se pierde demanda). `rocof` (Hz/s inicial), `minima-hz` (máxima si es negativo), `t-minima-s`, `final-hz`, `cortada-mw` | Euler, dt = 0,01 s, desde f = 50 y Pm = 0: $P_o=\frac{S(50-f)}{R\cdot50}$; $P_m\mathrel{+}=dt\frac{P_o-P_m}{T}$; $f\mathrel{+}=dt\frac{50}{2HS}(P_m-\Delta P+P_{cortada})$. Con `corteAutomatico`, cada vez que f baja del umbral (y otra vez cada 0,5 Hz más abajo) se corta `porcentajeCorte` % de la base | 1000 MW: −0,250 Hz/s; mínima 49,47 Hz a los 3,4 s; a los 60 s, 49,89 Hz. 2000 MW: 48,94 Hz; con corte automático, `cortada-mw` = 1000 y final más alta que sin corte |
| `transporte` | Línea trifásica con el calor que pierde, y comparación entre tensiones. `corriente-a`, `perdidas-mw`, `perdidas-pct`, `viable` (`no` si pierde ≥100 %) | $I=\frac P{\sqrt3V\,fp}$; pérdidas $=3I^2R$ | 132 kV: 437,4 A, 5,74 MW, 5,74 %. 500 kV: 115,5 A, 0,40 %. 13,2 kV: `viable` = no |
| `solar-bateria` | Un día por hora: sol, consumo, batería y red. `generado-kwh`, `consumido-kwh`, `de-la-red-kwh`, `inyectado-kwh`, `autonomia-pct` | Generación en la hora h (6 a 17): $kWp\cdot rend\cdot\sin(\pi\frac{h+0{,}5-6}{12})$. Consumo fijo (kWh por hora): `[.3,.25,.25,.25,.25,.3,.5,.6,.4,.3,.3,.4,.6,.5,.3,.3,.4,.6,.9,1.2,1.3,1.1,.8,.5]`. El sobrante carga, el resto sale a la red; el faltante sale de la batería y después de la red; cada sentido rinde $\sqrt{ef}$. Se simulan 3 días desde batería vacía y se muestra el **tercero** | 11,49; 12,60; 3,39; 1,76; 73,1 %. Sin batería: 8,13; 7,03; 35,4 % |

⚠️ `balance` es un modelo de un solo bloque, y lo dice en pantalla: "Modelo simplificado: una sola máquina equivalente". Los valores por defecto **no** son los del sistema argentino; si el tema usa números reales, los cita y los pasa por props.

```mdx
<SimRedElectrica modo="balance" consigna="Bajá la inercia a 2 s y mirá cuánto más rápido se cae la frecuencia." escalonMw={1000} />
```

### 9.9 `SimBits` (`bits/`)

| Modo | Muestra y lecturas | Algoritmo | Control |
|---|---|---|---|
| `entero` | Bits que se tocan para invertirlos. `binario`, `hex`, `sin-signo`, `con-signo`; con `sumando`: `resultado`, `desborde` | Complemento a dos; hay desborde si el signo del resultado no coincide con el de dos sumandos de igual signo | −5 en 8 bits: 11111011, FB, 251. 100 + 50 → −106, desborde `sí` |
| `flotante` | Signo, exponente y mantisa de un `binary32`, en tres colores con etiqueta. `binario`, `exponente`, `guardado`, `error` | IEEE 754 con `DataView.setFloat32` | 0,1 → `00111101110011001100110011001101`, exponente −4, guardado 0,10000000149. −6,5 → `11000000110100000000000000000000`, error 0 |
| `subred` | La IP en bits, con la máscara superpuesta. `mascara`, `red`, `broadcast`, `primero`, `ultimo`, `hosts` | red = ip AND máscara; hosts $=2^{32-p}-2$; /31 → 2 y /32 → 1, sin broadcast (`—`) | 255.255.255.192; .64; .127; .65; .126; 62 (todas 192.168.10.x) |
| `trama` | Señal UART en el tiempo, bit por bit. `bits` (en el orden en que salen), `total-bits`, `bit-us`, `duracion-us`, `bytes-por-segundo` | Inicio 0; 8 datos con el **menos significativo primero**; paridad opcional; parada 1 | 'A' en 8N1: `0100000101`; 10 bits; 104,17 µs; 1041,7 µs; 960 B/s. Paridad par de 'A' = 0; impar = 1 |

```mdx
<SimBits modo="subred" consigna="Pasá de /26 a /27 y contá cuántos hosts perdiste." ip="192.168.10.77" prefijo={26} />
```

### 9.10 `SimAlgoritmo` (`algoritmo/`)

| Modo | Muestra y lecturas | Algoritmo | Control (con los datos por defecto) |
|---|---|---|---|
| `ordenar` | Barras; botones "Paso", "Auto" y "Reiniciar". `comparaciones`, `movimientos`, `estado` | burbuja con corte si una pasada no intercambia; inserción por intercambio con el anterior; mezcla de arriba abajo, partiendo en ⌊n/2⌋; rápido con pivote último y partición estable. `movimientos`: intercambios (burbuja, inserción), escrituras (mezcla), elementos repartidos (rápido) | Comparaciones: burbuja 14, inserción 10, mezcla 10, rápido 9. Intercambios: 7 en burbuja y en inserción |
| `buscar` | Lista 1…n con el rango que queda vivo. `comparaciones`, `encontrado`, `peor-caso` | binaria con medio ⌊(a+b)/2⌋; cada elemento mirado cuenta 1. Peor caso: ⌊log₂n⌋+1, o n en lineal | n = 1000: peor caso 10 y 1000; un objetivo mayor que n da `no` |
| `crecimiento` | Curvas en escala logarítmica y barras de tiempo a 10⁹ operaciones por segundo. `ops-<función>`, `tiempo-<función>` (claves `1`, `log-n`, `n`, `n-log-n`, `n2`, `2n`) | log en base 2 | n = 20: 4,32; 20; 86,44; 400; 1 048 576. n = 60: 2ⁿ tarda 36,5 años |
| `estructura` | La estructura dibujada; agregar, sacar y buscar (control `valor`). `tamano`, `pasos-ultima`, `altura` (árbol, en niveles), `cadena-mas-larga` (hash) | Árbol sin balancear, duplicados ignorados; hash: valor mod `cubetas`, con encadenamiento | Árbol: altura 3, buscar 60 → 3 pasos; 10, 20, …, 70 en orden → altura 7. Hash con 7 cubetas y 10, 3, 17, 24 → cadena de 4 |

```mdx
<SimAlgoritmo modo="estructura" consigna="Cargá los mismos números ordenados y compará la altura del árbol." estructura="arbol-binario" datos={[10, 20, 30, 40, 50, 60, 70]} />
```

### 9.11 `SimMemoria` (`memoria/`)

| Modo | Muestra y lecturas | Algoritmo | Control |
|---|---|---|---|
| `cache` | Matriz de enteros de 4 bytes y líneas de la caché, acceso por acceso. `aciertos`, `fallos`, `tasa-aciertos`. `lado`, `lineas`, `bytesPorLinea` y `vias` son selectores | Dirección (i·lado + j)·4; bloque ⌊dir/bytes⌋; conjunto = bloque mod (líneas/vías); reemplazo LRU | filas: 192 de 256, 75,0 %; columnas: 0 de 256, 0,0 % |
| `paginas` | Tabla de marcos por referencia, con el fallo marcado. `fallos`, `aciertos`, `tasa-fallos`. `secuencia` es fija | FIFO; LRU; óptimo: saca la que se usa más tarde (o nunca; en empate, la que está primera en los marcos) | 3 marcos: FIFO 9, LRU 10, óptimo 7. 4 marcos: 10, 8, 6 (FIFO **empeora**: anomalía de Belady) |
| `planificador` | Diagrama de Gantt y tabla por proceso. `espera-media`, `retorno-medio`, `cambios`. `procesos` es fijo | Paso de 1 unidad. Empates: orden de la lista. Round-robin: el que llega en el instante en que se vence el quantum entra a la cola **antes** que el desalojado | Espera media / retorno medio: FCFS 8,75 / 15,25; SJF 7,75 / 14,25; SRTF 6,50 / 13,00; round-robin de 4: 11,75 / 18,25 |

```mdx
<SimMemoria modo="paginas" consigna="Pasá de 3 a 4 marcos con FIFO. ¿Esperabas más fallos teniendo más memoria?" algoritmo="fifo" marcos={3} />
```

### 9.12 `SimAprendizaje` (`aprendizaje/`)

| Modo | Muestra y lecturas | Algoritmo | Control |
|---|---|---|---|
| `sobreajuste` | Puntos de entrenamiento y validación, curva ajustada y los dos errores según el grado. `error-entrenamiento`, `error-validacion` (RMSE) | x_i = −1 + 2(i+0,5)/n; y = sen(πx) + ruido·`normal(r)`, con un solo `mulberry32(semilla)`: primero los 12 de entrenamiento, después los 40 de validación. Mínimos cuadrados en base de Legendre | RMSE (entrenamiento / validación): grado 1: 0,421 / 0,585; 3: 0,279 / 0,365; 9: 0,117 / 0,996; 10: 0,009 / 3,464. El de entrenamiento nunca sube con el grado; el mínimo de validación está en 3 |
| `arbol` | Árbol que se parte y tabla de ganancia por atributo. `impureza-raiz`, `mejor-atributo`, `ganancia`, `aciertos` | Dataset fijo de 14 días (cielo, temperatura, humedad, viento → ¿se juega?), en `presets/`, transcripto y **verificado** contra Quinlan (1986). Ganancia = impureza − promedio ponderado de las ramas | 9 sí y 5 no: entropía 0,940, Gini 0,459; mejor atributo `cielo`, ganancia 0,247 |
| `red` | Red de 2 entradas, una capa oculta y 1 salida, con pesos por color y grosor; frontera de decisión. "1 época", "100 épocas", "Reiniciar". `epoca`, `error` (MSE), `aciertos` (de 4) | Sigmoide; descenso por gradiente con los 4 casos juntos; pesos iniciales uniformes en [−1, 1): primero la capa oculta neurona por neurona (w1, w2, sesgo), después la salida y su sesgo | A mano: oculta (20, 20, −10) y (−20, −20, 30), salida (20, 20, −30) da XOR: 0,000; 1,000; 1,000; 0,000. Gradiente contra diferencias finitas: error < 1e−6. Por defecto, tras 5000 épocas: error < 0,001 y 4 aciertos. Con 1 neurona, XOR no baja de 0,15 |
| `genetico` | Población de tiras de bits y curva del mejor y del promedio. "1 generación", "20 generaciones". `generacion`, `mejor`, `promedio` | Aptitud = cantidad de unos; torneo de 2; cruce de un punto; mutación por bit; el elitismo copia al mejor | Con elitismo, `mejor` nunca baja. Misma semilla, misma historia. Con los valores por defecto llega a 20 en ≤100 generaciones. (No se fija el número exacto: depende del orden en que se pide el azar.) |
| `temperatura` | Barras de probabilidad, las descartadas en gris, y "Sortear palabra". `prob-1`…`prob-8`, `candidatas`, `entropia-bits`. `opciones` es fijo | $p_i=\frac{e^{z_i/T}}{\sum e^{z_j/T}}$; top-p: las de mayor probabilidad hasta que la suma alcanza `topP`, renormalizadas | T = 1: 0,579; 0,213; 0,129; 0,078. T = 0,5: 0,831 la primera. T = 2: 0,409. `topP` 0,9 con T = 1 → 3 candidatas |

```mdx
<SimAprendizaje modo="sobreajuste" consigna="Subí el grado hasta 10. ¿Cuál de los dos errores te avisa que algo anda mal?" grado={3} />
```

### 9.13 `SimCripto` (`cripto/`)

| Modo | Muestra y lecturas | Algoritmo | Control |
|---|---|---|---|
| `hash` | Dos textos y sus resúmenes, con los bits distintos marcados. `hash-a`, `hash-b`, `bits-distintos`, `porcentaje` | SHA-256 propio (FIPS 180-4) sobre UTF-8, síncrono | `abc` → `ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad`; `hola` y `holb` difieren en 129 de 256 bits |
| `diffie-hellman` | Lo que calcula cada parte y lo que ve quien escucha. `publico-a`, `publico-b`, `compartido-a`, `compartido-b` | Generador 5 (raíz primitiva de 23, 47 y 97); potencia modular por cuadrados | 8; 19; 2; 2 |
| `rsa` | Claves, cifrado y descifrado paso a paso. `n`, `e`, `d`, `cifrado`, `descifrado` | 61×53: n 3233, e 17, d 2753. 11×13: 143, 7, 103. 17×11: 187, 7, 23 | 65 → 2790 → 65 |

En pantalla, siempre: "Números chicos para ver la cuenta: así no protege nada".

```mdx
<SimCripto modo="hash" consigna="Cambiá una sola letra y contá cuántos bits cambian." textoA="hola" textoB="holb" />
```

### 9.14 `SimMovimiento` (`movimiento/`)

| Modo | Muestra y lecturas | Fórmula | Control |
|---|---|---|---|
| `proyectil` | Trayectoria con vectores de velocidad; con aire, las dos trayectorias. `alcance-m`, `altura-m`, `tiempo-s` | $\frac{v^2\sin2\theta}g$; $\frac{(v\sin\theta)^2}{2g}$; $\frac{2v\sin\theta}g$. Con aire: $\vec a=-g\hat\jmath-0{,}02\lvert v\rvert\vec v$, RK4 con dt = 0,005 s | 40,77 m; 10,19 m; 2,88 s. A 30° y a 60°, igual alcance. Con aire, el alcance es menor |
| `plano` | Bloque con sus fuerzas y animación. `aceleracion`, `normal-n`, `rozamiento-n`, `v-final`, `se-mueve` | $a=g(\sin\theta-\mu\cos\theta)$, con g = 9,81; si $\tan\theta\le\mu$ no se mueve y el rozamiento es $mg\sin\theta$; $v=\sqrt{2aL}$. El mismo μ para estático y dinámico: se aclara en pantalla | 3,206 m/s²; v 5,66 m/s; ángulo límite con μ = 0,2: 11,31° |
| `oscilador` | Masa, resorte y curva de posición, con su envolvente. `periodo-s`, `zeta`, `regimen` | $\omega_0=\sqrt{k/m}$; $\zeta=\frac c{2\sqrt{km}}$; $\omega_d=\omega_0\sqrt{1-\zeta^2}$; $T=2\pi/\omega_d$, o `—` si $\zeta\ge1$. Parte del reposo en `amplitud` | ω0 5 rad/s; ζ 0,100; ωd 4,975; T 1,263 s, `subamortiguado`; con c = 10, `crítico` |

```mdx
<SimMovimiento modo="oscilador" consigna="Buscá el amortiguamiento más chico que no rebota." masa={1} rigidez={25} amortiguamiento={1} />
```

### 9.15 `SimEscala` (`escala/`) y `SimLineaTiempo` (`linea-tiempo/`)

Los dos muestran **datos del escritor**, no del constructor: cada ítem lleva `f`, el id de una fuente principal del tema (I27), y la isla la muestra como enlace a `#fuente-<f>`.

- **`SimEscala`**: eje $\log_{10}$ con los ítems ordenados por valor. Dos selectores ("Comparar" `a` y "con" `b`; arrancan en el menor y el mayor) y zoom con botones. Lecturas: `cociente` (mayor / menor; notación científica desde 10⁵), `ordenes` ($\log_{10}$ del cociente, 1 decimal). Control: 10⁻⁹ contra 1 → `cociente` 1,0 × 10⁹, `ordenes` 9,0. Valores iguales → 1 y 0,0.
- **`SimLineaTiempo`**: eventos sobre un eje proporcional a los años; a 390 px, lista vertical. "Anterior" y "Siguiente", y tocar un evento abre su detalle y resalta los `conecta`. Años negativos: "300 a. C.". Lecturas: `evento` (n de N), `anio`, `anios-desde-anterior`. Control: con 1936, 1945, 1947 y 1958, en el segundo → `anios-desde-anterior` 9.

```mdx
<SimEscala consigna="Compará un acceso a caché con uno a disco. ¿Cuántos ceros hay en el medio?" unidad="s"
  items={[
    { nombre: "Acceso A", valor: 1e-9, f: "id-de-fuente" },
    { nombre: "Acceso B", valor: 1e-7, f: "id-de-fuente" },
    { nombre: "Acceso C", valor: 5e-3, f: "id-de-fuente", nota: "Valor típico, no un máximo" },
  ]} />

<SimLineaTiempo consigna="Seguí las flechas: ¿qué hizo falta antes de cada paso?"
  eventos={[
    { id: "primero", anio: 1936, titulo: "…", detalle: "…", f: "id-de-fuente" },
    { id: "segundo", anio: 1945, titulo: "…", detalle: "…", conecta: ["primero"], f: "id-de-fuente" },
    { id: "tercero", anio: 1947, titulo: "…", detalle: "…", f: "id-de-fuente" },
    { id: "cuarto", anio: 1958, titulo: "…", detalle: "…", conecta: ["tercero"], f: "id-de-fuente" },
  ]} />
```

## 10. Mínimos de v2 para los escritores

| Pieza | Tema nuevo | Tema de v1 que se profundiza |
|---|---|---|
| Lo de v1 (tarjetas, ejercicios, problemas, caso si el área lo exige) | igual | ya está; no se toca |
| Trivia | ≥5, con ≥2 dificultades | ≥5, con ≥2 dificultades |
| Bloque nuevo | — | ≥1 `<Profundizar>` más, dentro de `<Formal>` y con su `<Cita>` |
| Ejercicios | ≥3 de ≥2 tipos; conviene ≥1 `ordenar` o `emparejar` si calza | ≥2 más, con ids nuevos |
| Fuentes | ≥2 principales, ≥1 académica | las nuevas se agregan; las que están no cambian de id |
| Informe | `docs/modulos/v2/verificacion/<slug>.md` | ídem, solo de lo agregado |

`fechaVerificacion` de un tema de v1 no se toca al escribir: la actualiza el integrador cuando el informe queda aprobado.

## Ajustes del director (2026-12-24; mandan sobre lo de arriba)
1. Las 21 materias con programa sin leer (`PROGRAMAS-FALTANTES.md`) se vinculan solo por nombre: `exigeCobertura: false` y rótulo "programa sin verificar" en `/materias/`. Con `final: true` es aviso, no error. No se afirma qué contenidos piden.
2. `alimentacion` suma `manual`.
3. Un proyecto se ve con su área principal visible y ≥1 tema visible; los temas ocultos se omiten de su página.
4. §4.1 suma, solo por nombre: 3629 → `paradigmas-de-programacion`, 3637 → `requisitos`, 3669 → `plata-normas-y-leyes`, 3631 → `sensores-e-iot`. Sin tema: 3623, 3624, 3635, 3652, 3676.
5. `SimLogica` modo `flip-flop`, tipo `sr`: con S=R=1 muestra Q=0 y /Q=0 con el rótulo "no válido" (NOR), y al volver a 00 dice "impredecible" (no elige un valor). Reemplaza lo que dice §9 para ese caso.
6. Los simuladores `SimSenal` y `SimControl` siguen los esquemas de `PLAN-spec2.md`, parte (d); `SimSenal` lleva el cuarto modo `linea`.
