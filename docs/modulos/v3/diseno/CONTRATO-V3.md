# CONTRATO v3, tramo 1: áreas, problemas, cuaderno e inventar

> Lo fija el Arquitecto (2026-12-26) para los constructores y escritores. Pantallas: `../prototipo/index.html`. Se suma a `docs/modulos/v2/diseno/CONTRATO-V2.md` y `PROGRESO-V2.md`; donde difieran, manda este. Si algo está mal, se informa: no se cambia por las tuyas.

## 1. Áreas que te importan
- `Ajustes` (`src/progreso/ajustes.ts`) suma `areas: Record<string, 'primero' | 'pausa'>`. Lo que no figura es "normal". Un valor desconocido se ignora. Vive en `localStorage`, como el resto de los ajustes.
- `construirCola(cat, p, ahora, nuevasPorDia, filtro = {}, areas = {})`. Solo cambian las **nuevas**, y solo sin filtro de tema ni de área (con filtro, todo como hoy, aunque el área esté en pausa):
  1. áreas en `primero`: una tarjeta por área y por vuelta, en el orden de las áreas; dentro de cada una, el orden de hoy;
  2. después las normales, en el orden de hoy;
  3. las de `pausa` no entran ni cuentan en `nuevasFuera`.
- Con `areas` vacío, la cola es idéntica a la de hoy (hay test que lo compara). Vencidas y `masTarde` no cambian nunca.
- Lo usan `Repaso`, `ParaHoy`, `ContadorHoy` y `calcularPanel`. Todos reaccionan al evento `campus:ajustes`.
- Si no quedan nuevas porque todo está en pausa, el final del repaso lo dice y enlaza a Ajustes.
- Pantalla: sección "Áreas que te importan" en `PanelAjustes`, un `fieldset` con radios por área, "Dejar todo en normal", y "Con esto, mañana te tocan" con cuántas nuevas por área (calculado con `construirCola`, sin escribir nada).

## 2. Progreso versión 3
Misma clave de IndexedDB (`campus:progreso-v2`): una pestaña vieja lee `version: 3` como "futuro" y no escribe. `VERSION_ACTUAL = 3`, `MIGRACIONES[2]` valida con `esquemaProgresoV2` y suma `camposNuevosV3()`. `Progreso` pasa a ser `ProgresoV3`.

```ts
cuadernos: Record<claveProyecto, {          // slug publicado o id propio "mio-…"
  esperado:   { id, que, valor, unidad }[]            // máx. 50
  mediciones: { id, fecha /* AAAA-MM-DD */, que, valor, unidad }[]   // máx. 1000
  notas:      { id, fecha, texto }[]                  // máx. 500
  horas: number | null; usd: number | null            // ≥ 0
  distinto: string; cambiaria: string
  creadoEn: iso; actualizadoEn: iso
}>
propios: Record<"mio-…", {
  titulo, problema, sabe, medir: string
  ideas: [string, string, string]; elegida: 0 | 1 | 2
  materiales: { nombre, usd, tengo }[]                // máx. 40
  criterio: { que, valor, unidad }
  seguro: true                                         // literal: sin el control de seguridad no se guarda
  creadoEn: iso; actualizadoEn: iso
}>
problemas: Record<slug, {
  ideas: { texto, en: iso, noEstaba: boolean }[]      // máx. 50
  pistas: number; vioSalidas: boolean
  estado: 'abierto' | 'pausa' | 'resuelto'
  actualizadoEn: iso
}>
```
- Topes de texto: `que` y `nombre` 120, `unidad` 20, `titulo` 80, lo demás 2000. `valor` es un número finito, puede ser negativo. La pantalla corta en el tope y avisa; nunca deja que el esquema rechace lo que Juan escribió.
- Ids nuevos: `mio-` más 8 caracteres `[a-z0-9]`; los de renglón, igual sin prefijo. Se generan fuera de la función pura.
- **`limpiarHuerfanos` y `contarHuerfanos` no tocan `cuadernos`, `propios` ni `problemas`**, aunque el proyecto o el problema ya no exista: son textos de Juan. Los pasos tildados de un proyecto (`proyectos`) siguen como hoy.
- Reiniciar borra todo, también el borrador de la guía. El resumen de importación nombra cuadernos, proyectos propios y problemas.
- Días de estudio: +1 por medición, por nota y al resolver un problema por primera vez. Editar o borrar no suma.
- Acciones puras en `acciones.ts`, envueltas en `store.ts`: `cambiarCuaderno(clave, cambio)` (agregar, borrar, cerrar campos), `guardarPropio`, `borrarPropio` (con su cuaderno), `anotarIdea`, `marcarIdea`, `pedirPista`, `pausarProblema`, `verSalidas`, `resolverProblema`. Cada cambio toca solo su campo, para que dos pestañas no se pisen.

## 3. Problemas: contenido
`src/content/problemas/<slug>.yaml`, colección `problemas`, `esquemaProblema` en `esquemas.ts` (strictObject):

```yaml
titulo: Se corta la luz 12 horas y tenés que mantener fría la heladera   # ≤ 90
resumen: …                     # 40 a 200
area: energia
temas: [energia/almacenamiento-de-energia]   # 1 a 4, visibles
minutos: 15                    # 10 a 20
caso: |-                       # ≤ 900, qué pasa y qué hay que lograr
  …
datos:                         # 2 a 6
  - { texto: "…", fuente: usda }   # fuente obligatoria si el dato es un hecho del mundo; sin ella, es parte del caso
pistas: ["…", "…", "…"]        # 3 a 5, de la más abierta a la más concreta; ninguna cuenta la solución
salidas:                       # 3 a 5, de verdad distintas
  - { titulo: "…", detalle: "…", ganas: "…", cuesta: "…", fuente: usda }   # fuente opcional
ideaDeFondo: "…"               # ≤ 300, la idea que se traslada
otroCaso: { titulo: "…", area: informatica, detalle: "…" }   # otra área que la del problema
seguridad: []                  # obligatoria (≥1) si una salida toca electricidad, gas, altura, remedios o comida
fuentes: [ … ]                 # misma forma que en los temas, ≥1 principal
fechaVerificacion: 2026-12-26
ejemplo: false
```
- Integridad **I28**: slug en kebab-case; área y temas existen; ≥1 tema de su área; `otroCaso.area` existe y es distinta; toda `fuente` citada es principal; toda fuente principal se usa. Error siempre. Un problema con temas ocultos no se ve.
- `RUTAS_RESERVADAS` suma `problemas`. Un proyecto no puede llamarse `inventar`, `mio` ni empezar con `mio-` (I20).
- Un problema de ejemplo (`ejemplo: true`, fuera del sitio salvo `CAMPUS_INCLUIR_EJEMPLO=1`) para los e2e.
- El catálogo suma `problemas: { id, titulo, area, minutos }[]`.

## 4. Problemas: pantallas
- `/problemas/`: lista en HTML del servidor, con minutos, área y estado (isla). Filtro por área y por estado, que solo esconde.
- `/problemas/<slug>/`: orden del prototipo. Pistas y salidas se habilitan con la primera idea. "Dejarlo para después" guarda y pasa a pausa. **Las salidas viajan en el HTML dentro de un bloque cerrado**: no se pueden buscar ni leer por accidente (fuera de Pagefind) y sin JavaScript se abren con un `<details>`.
- Al volver a un problema en pausa se ven las ideas y las pistas ya pedidas.
- No se promete que mejora el pensamiento. El texto de la pausa dice que suele ayudar y que no es garantía.
- Entrada en el menú ("Más"), tarjeta en la portada y en la página del tema ("Problemas que lo usan").

## 5. Cuaderno
- Isla `Cuaderno` en `/proyectos/<slug>/`, después de los pasos, y en `/proyectos/mio/`. Orden y textos del prototipo.
- Lo puro en `src/lib/cuaderno.ts`: `comparar(esperado, mediciones)` toma la última medición de igual `que` (sin mayúsculas ni espacios de más; por fecha y, si empatan, la última cargada); si la unidad difiere no compara y lo dice; con esperado 0 no da porcentaje. `contraPrevisto(real, min, max)`. `aCsv(mediciones)`: `fecha;que;valor;unidad`, decimal con coma, comillas dobladas, y un texto que empieza con `=`, `+`, `-` o `@` sale con un apóstrofo adelante.
- Los textos largos se guardan al salir del campo y al ocultarse la página; se ve "Guardado" o el error, y lo escrito no se pierde si falla.
- Números: se aceptan "1,7", "1.7" y "1.234,5"; usar el lector que ya tienen los ejercicios (`src/lib/correccion.ts`).
- Botones: "Exportar una copia" (el mismo archivo de Ajustes) y "Descargar mediciones".
- Aviso fijo: se guarda solo en este navegador.

## 6. Inventar
- `/proyectos/inventar/`: los 6 pasos del prototipo, uno por vez. Borrador en `localStorage` (`campus:inventar`), con "Empezar de nuevo".
- Seguridad: 220 V, litio suelto o más de 12 V **frenan**: no se puede terminar mientras esté marcado, y se muestra la alternativa. "Nada de eso" es obligatorio. Además, si el texto menciona 220, tablero, enchufe o litio, se pregunta antes de seguir.
- Al terminar, `guardarPropio` y a `/proyectos/mio/?id=<id>`: ficha, editar, borrar (con confirmación) y su cuaderno, con el criterio ya cargado en "qué esperás".
- `/proyectos/` muestra arriba "Tus proyectos" (si hay) y el botón "Inventá el tuyo". Un id desconocido lo dice y enlaza a la lista.
- `astro.config.mjs`: `id` se suma a `ignoreURLParametersMatching`, para que abra sin red.

## 7. Para todos los constructores
- Vale §0 de `docs/modulos/v2/diseno/BRIEF-CONSTRUCTORES-V2.md`: prueba en rojo primero, 390 px, teclado y foco, textos en criollo, fallas de guardado a la vista. Objetivos táctiles de 44 px.
- Comando pesado, siempre con turno: `flock /tmp/campus-pesado.lock <comando>`, y Node 24.
- Lo que escribe Juan nunca se inyecta como HTML.
- Los tests de antes no se aflojan. Los que cambian por diseño: los que comparan `version: 2` como la actual. Cualquier otro que falle es un error tuyo.
- Sin push, sin merge y sin `--no-verify`. Commits por rutas.

## 8. Paquetes
- **A, base** (primero, solo): §1 entero, §2 entero, §3 (esquema, colección, integridad, catálogo, ejemplo), íconos y rutas reservadas.
- **B, problemas**: §4. **C, cuaderno e inventar**: §5 y §6. A la vez, después de A, cada uno en su worktree. `Base.astro`, la portada y `PaginaTema.astro` son de B; `src/pages/proyectos/` y `astro.config.mjs`, de C.
- **Contenido**: 8 problemas en `src/content/problemas/`; informe de contraste en `docs/modulos/v3/verificacion/problema-<slug>.md`, de otro agente, con la última línea `Estado: APROBADO · 0 abiertos`.
