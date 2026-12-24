# PROGRESO V2: delta sobre `PROGRESO-JSON.md`

> Sigue valiendo todo v1 (FSRS, repaso, métricas, reemplazo al importar) salvo lo de acá. Lo implementa el paquete A; B y C solo llaman a las acciones de §5. Los bloques de §2 y §3 se probaron con el Zod del repo y compilan en modo estricto.

## 1. Dónde se guarda: clave nueva

| Qué | Clave |
|---|---|
| Progreso v2 | IndexedDB `campus:progreso-v2` (pasa a ser `CLAVE_PROGRESO`) |
| Progreso v1 | IndexedDB `campus:progreso` (`CLAVE_PROGRESO_V1`): **se lee, no se escribe** |
| Copia antes de importar · copia de un progreso dañado | las de v1, sin cambios |
| Desafío del día congelado | `localStorage` `campus:desafio` → `{ "dia": "2026-12-24", "ids": ["…"] }` |
| Simulacro sin entregar | `sessionStorage` `campus:simulacro` (§6.3) |

**Por qué una clave nueva y no pisar la vieja.** Una pestaña que quedó abierta con la app v1 no entiende `version: 2`: lo toma como dañado, arranca vacía y en la próxima respuesta **escribe encima** un progreso casi vacío. Ese código ya está publicado y no se puede corregir. Con claves separadas, la pestaña vieja sigue escribiendo en la suya y no puede tocar la nueva. De paso, el progreso v1 queda intacto como respaldo si hubiera que volver atrás.

Costo aceptado: lo que se haga en una pestaña v1 **después** de la primera escritura de v2 no pasa a v2. Es una ventana de minutos, porque el service worker nuevo recarga las pestañas (`registerType: 'autoUpdate'`).

## 2. Esquema (`src/progreso/esquema.ts`)

`RE_ID_GLOBAL` pasa a `#[tecpq]-`. El cuerpo de `esquemaProgresoV1` se separa en `camposV1` (sus campos **sin** `version`) y `revisarPrefijosV1(p, ctx)` (su `superRefine`), y el esquema queda igual que hoy:

```ts
export const esquemaProgresoV1 = z.object({ ...camposV1, version: z.literal(1) }).superRefine(revisarPrefijosV1);
```

Después:

```ts
// ---------- v2 ----------
const RE_ID_TEMA = /^[a-z0-9]+(?:-[a-z0-9]+)*\/[a-z0-9]+(?:-[a-z0-9]+)*$/;
const RE_SLUG = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const RE_ID_PASO = /^s-[a-z0-9]+(?:-[a-z0-9]+)*$/;
const entero = z.number().int().nonnegative();
const cuenta = z.object({ aciertos: entero, total: z.number().int().min(1) }).refine((c) => c.aciertos <= c.total, 'aciertos no puede superar total');

export const MAX_SIMULACROS = 50;
export const MODOS_TRIVIA = ['10-reloj', '10-libre', '20-reloj', '20-libre'] as const;

const camposV2 = {
  trivia: z.object({
    /** por pregunta (id global con q-); la alimentan la trivia, el desafío del día y el simulacro */
    preguntas: z.record(
      idGlobal,
      z.object({ intentos: z.number().int().min(1), aciertos: entero, ultimoResultado: z.enum(['acierto', 'error']), ultimoEn: iso })
        .refine((e) => e.aciertos <= e.intentos, 'aciertos no puede superar intentos'),
    ),
    mejorRacha: entero, // aciertos seguidos dentro de una ronda
    rondas: entero, // rondas de trivia terminadas (no cuenta el desafío)
    records: z.partialRecord(z.enum(MODOS_TRIVIA), z.object({ aciertos: entero, total: z.number().int().min(1), en: iso })),
    /** día local → resultado del PRIMER intento de ese día */
    desafios: z.record(z.string().regex(RE_DIA), cuenta),
  }),
  /** del más viejo al más nuevo; al pasar MAX_SIMULACROS se caen los más viejos */
  simulacros: z.array(z.object({
    en: iso, // momento de la entrega
    entrega: z.enum(['usuario', 'tiempo']),
    minutos: z.number().int().min(1), // los elegidos
    segundosUsados: entero,
    total: z.number().int().min(1),
    aciertos: entero,
    sinResponder: entero,
    porArea: z.record(z.string().regex(RE_SLUG), cuenta),
    repasar: z.array(z.string().regex(RE_ID_TEMA)).max(40), // temas con ≥1 mal o sin responder
  })).max(MAX_SIMULACROS),
  /** slug del proyecto → pasos hechos */
  proyectos: z.record(z.string().regex(RE_SLUG), z.object({ hechos: z.array(z.string().regex(RE_ID_PASO)), actualizadoEn: iso })),
};

export const esquemaProgresoV2 = z
  .object({ ...camposV1, version: z.literal(2), ...camposV2 })
  .superRefine((p, ctx) => {
    revisarPrefijosV1(p, ctx);
    Object.keys(p.trivia.preguntas).forEach((id) => {
      if (!id.split('#')[1]?.startsWith('q-')) ctx.addIssue({ code: 'custom', path: ['trivia', 'preguntas', id], message: 'el id tiene que ser de una pregunta (empieza con "q-" después del #)' });
    });
    Object.entries(p.proyectos).forEach(([slug, x]) => {
      if (new Set(x.hechos).size !== x.hechos.length) ctx.addIssue({ code: 'custom', path: ['proyectos', slug, 'hechos'], message: 'hay pasos repetidos' });
    });
  });
export type ProgresoV2 = z.infer<typeof esquemaProgresoV2>;
/** El formato que usa la app. El resto del código importa ESTOS nombres, no los numerados. */
export type Progreso = ProgresoV2;
export const esquemaProgreso = esquemaProgresoV2;
export const VERSION_ACTUAL = 2;

export const camposNuevosV2 = (): Pick<ProgresoV2, 'trivia' | 'simulacros' | 'proyectos'> => ({
  trivia: { preguntas: {}, mejorRacha: 0, rondas: 0, records: {}, desafios: {} },
  simulacros: [],
  proyectos: {},
});
export const progresoVacio = (): Progreso => ({
  app: 'campus-personal', version: 2, exportadoEn: null,
  fsrs: { libreria: 'ts-fsrs@6.0.0', modelo: 'FSRS-7' },
  tarjetas: {}, revlog: [], ejercicios: {}, casos: {}, diasDeEstudio: {},
  ...camposNuevosV2(),
});
```

Todo el código que hoy importa `ProgresoV1` pasa a importar `Progreso`. `ProgresoV1` queda solo para la migración y sus tests.

### 2.1 Qué se guarda y qué no

| Pieza | Se guarda | No se guarda |
|---|---|---|
| Trivia | Por pregunta: intentos, aciertos, último resultado y fecha. Rondas terminadas, mejor racha y mejor puntaje por modo (10 o 20, con o sin reloj) | El detalle de cada ronda ni qué opción se eligió |
| Desafío | Por día: aciertos sobre 5 del **primer** intento | Los intentos siguientes de ese día (sí suman a `preguntas`) |
| Simulacro | Resumen de los últimos **50** | Respuestas una por una: la corrección detallada se ve al entregar y no vuelve |
| Proyecto | Ids de los pasos hechos y fecha. "Empezado" y "terminado" se calculan | Notas |

Tamaño: una pregunta ocupa unos 170 bytes, así que las ~550 son ~95 KB; 50 simulacros, ~40 KB; un año de desafíos, ~15 KB.

Récord por modo: gana el de más aciertos; si empatan, queda el más viejo. Solo cuentan las rondas de 10 o 20 preguntas completas (no la trivia de un tema, que puede tener 5).

`diasDeEstudio` suma 1 por cada pregunta de trivia o desafío respondida, por cada respuesta de un simulacro entregado (las que quedaron en blanco, no) y por cada paso de proyecto que se **marca** (desmarcar no resta).

**El dominio por área no cambia de fórmula**: la trivia va aparte. Meterla bajaría de golpe los números que ya tenés.

## 3. Migración: una sola puerta (`src/progreso/migrar.ts`)

```ts
import { camposNuevosV2, esquemaProgreso, esquemaProgresoV1, VERSION_ACTUAL, type Progreso } from './esquema';

type Crudo = Record<string, unknown>;
interface Migracion { valida: (x: unknown) => { success: boolean; error?: { issues: { path: PropertyKey[]; message: string }[] } }; migrar: (x: Crudo) => Crudo }

/** MIGRACIONES[n] lleva de la versión n a la n+1. Valida ANTES con el esquema viejo: el error nombra el campo que el usuario tiene en su archivo. */
export const MIGRACIONES: Record<number, Migracion> = {
  1: { valida: (x) => esquemaProgresoV1.safeParse(x), migrar: (x) => ({ ...x, version: 2, ...camposNuevosV2() }) },
};

export type Lectura =
  | { estado: 'vacio' } // no hay nada guardado
  | { estado: 'ok'; progreso: Progreso; migradoDesde?: number }
  | { estado: 'ajeno' } // no es un progreso del campus
  | { estado: 'futuro'; version: number } // lo escribió una app más nueva
  | { estado: 'invalido'; problemas: string[] };

const problemasDe = (e?: { issues: { path: PropertyKey[]; message: string }[] }) =>
  (e?.issues ?? []).slice(0, 5).map((i) => `${i.path.map(String).join('.') || '(archivo)'}: ${i.message}`);

/** Única puerta de entrada de un progreso crudo: la usan lo guardado, el import y el deshacer. Pura; no escribe. */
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
```

Quién la usa, y qué hace con cada estado:

| Estado | Leer lo guardado (`leerProgresoDe`, `store`) | Importar (`analizarImport`) |
|---|---|---|
| `vacio` | `progresoVacio()` | no aplica |
| `ok` | Usa el progreso. Si vino de v1 **no** reescribe: se guarda con la próxima escritura | Sigue a la confirmación |
| `invalido` | Vacío en memoria, aviso visible en Ajustes, y copia en `CLAVE_PROGRESO_DANADO` antes de escribir (como v1) | Error con hasta 5 problemas; no toca nada |
| `ajeno` | Igual que `invalido` | "Este archivo no es un progreso del campus." |
| `futuro` | **No escribe nunca**: `mutar` rechaza con `ErrorVersionFutura`; la pantalla dice "Tu progreso es de una versión más nueva de la app. Recargá la página" | "El archivo es de una versión más nueva de la app (vN). Actualizá la página e intentá de nuevo." |

Los mensajes de error de v1 no cambian de texto: hay e2e que los miran.

## 4. Lectura, escritura y concurrencia (`store.ts`, `importar.ts`)

- **Leer**: `(await leer(CLAVE_PROGRESO)) ?? (await leer(CLAVE_PROGRESO_V1))`, y después `interpretarProgreso`. Si hay v2 guardado, v1 ni se mira, aunque v2 esté dañado: volver a v1 sin avisar borraría lo de v2.
- **Escribir** (`mutar`): si no hay v2, lee v1 **antes** de abrir la transacción y la usa como base:

```ts
const base = (await get(CLAVE_PROGRESO)) === undefined ? await get(CLAVE_PROGRESO_V1) : undefined;
await update<unknown>(CLAVE_PROGRESO, (viejo) => { nuevo = fn(aProgreso(viejo ?? base)); return nuevo; });
```

  `aProgreso` interpreta y tira `ErrorVersionFutura` si corresponde; dentro de `update`, un error cancela la escritura. Si dos pestañas v2 migran a la vez, la segunda ya ve `viejo` y no usa su `base`: no se pierde nada.
- **Entre pestañas** sigue el `BroadcastChannel('campus-progreso')`. Un aviso que llega de una pestaña v1 solo provoca una relectura.
- `confirmarImport`: la copia previa es el progreso **interpretado** (v2 o v1 migrado). Con la lógica de hoy, quien importara antes de su primera escritura en v2 tendría un "Deshacer" que vuelve a vacío.
- `deshacerImportacion`: la copia puede ser un v1 guardado antes de actualizar; se interpreta y se escribe en la clave v2.
- `reiniciarProgreso`: borra v2 **y v1**, las dos copias, `campus:desafio` y `campus:simulacro`. ⚠️ Si no borrara v1, el progreso viejo reaparecería al recargar.
- `contarHuerfanos` y `limpiarHuerfanos`: suman `trivia.preguntas`, los slugs de `proyectos` y sus pasos que ya no existen. El historial (`simulacros`, `records`, `desafios`) no se limpia.
- `resumir` suma `preguntas`, `simulacros` y `proyectos`; el aviso de importación los nombra.
- **Exportar** no cambia: mismo nombre de archivo, con `version: 2`. Una app v1 lo rechaza con su propio mensaje de "versión más nueva" (riesgo aceptado en el spec).

## 5. Acciones (`src/progreso/store.ts`)

```ts
registrarPregunta(id: string, ok: boolean): Promise<Progreso>;                 // trivia y desafío, al responder cada una
registrarRonda(r: { modo: ModoTrivia | null; aciertos: number; total: number; racha: number }): Promise<Progreso>; // al terminar; modo null = no compite por récord
registrarDesafio(dia: string, r: { aciertos: number; total: number }): Promise<Progreso>; // si el día ya está, no hace nada
registrarSimulacro(s: ProgresoV2['simulacros'][number], respuestas: { id: string; ok: boolean; respondida: boolean }[]): Promise<Progreso>; // UNA escritura: resumen + preguntas + días
marcarPaso(proyecto: string, paso: string, hecho: boolean): Promise<Progreso>;
```

La lógica va en funciones puras `(p, …, ahora) => Progreso` en `src/progreso/acciones.ts`; `store.ts` solo las envuelve con `mutar`. Una pregunta sin responder en un simulacro no suma intento en `preguntas`. Quien llama maneja el rechazo de la promesa y avisa en pantalla, como `Ejercicio.tsx`.

## 6. Reglas de juego (puras, en `src/desafio/`; las implementa B)

### 6.1 Desafío del día

`elegirDesafio(banco, dia, porTema)`:

1. A cada pregunta le toca un puntaje: `fnv1a(dia + '|' + id)`, con `dia` = fecha **local** `AAAA-MM-DD`.
2. Se ordenan por puntaje (y por id si empatan) y se toman 5, a lo sumo una por área mientras haya áreas sin usar.

Mismo día y mismo banco dan las mismas 5 en cualquier dispositivo, sin servidor. Como cada pregunta se puntúa sola, publicar temas nuevos a mitad del día cambia poco la selección; para que no cambie nada, la primera vez del día se congelan los ids en `campus:desafio`. Si un id congelado ya no existe, se completa con la siguiente por puntaje. Si `localStorage` falla, se sigue sin congelar.

El día se fija al **empezar**: si la medianoche cae en el medio, el resultado va al día en que arrancó. Con menos de 5 preguntas en el banco, el desafío no se ofrece.

### 6.2 Trivia

`elegirRonda(banco, { areas, tema, cantidad, semilla }, preguntas)`: reparte por área lo más parejo posible, y dentro de cada una van primero las falladas la última vez, después las nunca vistas y después el resto, mezclando cada grupo con la semilla. Sin repetidas. La semilla es `Date.now()` en producción y fija en los tests.

El reloj es de 20 s por pregunta, calculado contra una hora de vencimiento y no contando *ticks* (una pestaña en segundo plano los atrasa). Vencer cuenta como error.

### 6.3 Simulacro

- Selección pareja por área, sin priorizar las falladas: tiene que medir, no entrenar.
- Vence a una **hora fija** (`venceEn`). `campus:simulacro` guarda `{ ids, respuestas, marcadas, minutos, empezoEn, venceEn }` en cada cambio: recargar la página retoma con el tiempo que quede. Si al volver ya venció, se entrega solo con `entrega: 'tiempo'` y `en = venceEn`.
- Entregar es **idempotente**: primero se borra `campus:simulacro` y después se registra una sola vez, aunque coincidan el botón y el reloj.
- `repasar`: temas con ≥1 mal o en blanco, de más a menos errores, máximo 40.

## 7. Tests exigidos (Vitest, con `TZ=America/Argentina/Buenos_Aires`)

Fixture: `tests/fixtures/progreso-v1.json`, **generado con el código de v1** (≥3 tarjetas con revlog, 2 ejercicios, 1 caso, 3 días) y nunca regenerado con código v2.

1. **Migrar**: v1 → v2 conserva `tarjetas`, `revlog`, `ejercicios`, `casos` y `diasDeEstudio` con `toEqual`; `calcularPanel` da los mismos números que antes; una tarjeta migrada se puede calificar.
2. **Leer lo guardado**: con v1 en `CLAVE_PROGRESO_V1` y nada en v2, `leerProgresoDe` devuelve lo migrado y no escribe. Después de una acción, v2 tiene lo viejo más lo nuevo, y v1 sigue **byte por byte igual**.
3. **Pestaña vieja**: con v2 guardado, escribir un v1 casi vacío en `CLAVE_PROGRESO_V1` no cambia lo que se lee.
4. **Dos pestañas v2** que migran a la vez (dos `mutar` sin esperar): quedan las dos acciones y todo lo de v1.
5. **Futuro**: con `version: 3` guardado, `mutar` rechaza y lo guardado no cambia.
6. **Dañado**: v2 inválido con v1 válido → vacío, no v1; hay copia antes de escribir.
7. **Importar**: v1 válido migra; v1 inválido, otra app, `version: 3`, `version: "1"`, v2 con un id sin `q-`, y texto que no es JSON → error y el almacén idéntico.
8. **Ida y vuelta**: exportar v2 e importar en vacío da lo mismo.
9. **Deshacer** con una copia v1 previa, e importar con solo v1 guardado y deshacer: vuelve el progreso real.
10. **Reiniciar** borra v2 y v1: volver a leer da vacío.
11. **Topes**: el simulacro 51 saca al más viejo; el segundo desafío del mismo día no pisa al primero; el récord solo sube.
12. **Desafío**: mismo día → mismos 5 ids aunque el banco venga en otro orden; días distintos → selección distinta; 23:59 y 00:01 locales son días distintos; ≥5 áreas → 5 áreas distintas; con ids congelados, agregar preguntas no cambia nada.
13. **Simulacro**: vencido mientras la página estaba cerrada se entrega una sola vez.
14. **Huérfanos**: cuenta y limpia preguntas, proyectos y pasos inexistentes.

⚠️ Se adaptan tests de v1, sin aflojar lo que comprueban: en `progreso.test.ts`, el caso "versión más nueva" que usa `version: 2` pasa a `version: 3` (igual que `futuro.json` en `e2e/progreso.spec.ts`), y los objetos de `Catalogo` pierden el HTML y suman las dos listas nuevas; en `store.test.ts` no cambia nada, porque usa las constantes.

En Playwright: sembrar en IndexedDB el fixture v1 en `campus:progreso`, abrir `/progreso/` y ver los números del panel; importar el mismo archivo desde Ajustes en un perfil limpio y ver los mismos.
