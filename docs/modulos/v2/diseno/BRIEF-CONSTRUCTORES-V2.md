# BRIEF para los constructores de v2

> Seis paquetes. **A va primero y solo**; con A en `main`, los otros cinco van en paralelo, cada uno en su worktree. Contrato: `CONTRATO-V2.md` (C). Progreso: `PROGRESO-V2.md` (P). Pantallas: `docs/modulos/v2/prototipo/index.html`. Reglas de fondo: `CLAUDE.md` y `docs/modulos/v1/diseno/BRIEF-CONSTRUCTOR.md`.

```
A ──► main ──┬─► B  desafío y panel de progreso
             ├─► C  proyectos, materias, portada, menú, página de tema
             ├─► D  simuladores 1-5
             ├─► E  simuladores 6-10
             ├─► F  simuladores 11-15
             └─► los escritores ya pueden escribir (los simuladores se ven como "en construcción")
```

## 0. Para todos

- **Solo tus archivos.** Si necesitás tocar uno ajeno, no lo toques: anotalo en el informe. `props.ts`, `ui.tsx`, `sim.css`, `base.css`, `practica.css`, `esquemas.ts`, `integridad.ts` y `cobertura.yaml` nunca los cambian D, E ni F.
- `source ~/.nvm/nvm.sh && nvm use 24` antes de todo. En un worktree nuevo, `npm ci`.
- **Un proceso pesado por vez en toda la PC** (build, Playwright): dos juntos terminan en exit 137. Durante el desarrollo, Vitest con tu archivo y `npm run dev`; el e2e, con el turno que te dé el director y solo con tus specs. El puerto 4321 es uno: no reuses el servidor de otro worktree, porque estarías probando otro código.
- Las funciones de cálculo van en `.ts` sin React, con su test escrito primero.
- **390 px** en todo lo nuevo, y 320 px en los simuladores: `scrollWidth <= clientWidth`, con los `<details>` abiertos. Objetivos táctiles de ≥40 px.
- **Teclado y foco**: todo se opera con teclado y el foco se ve. Cuando cambia la pantalla (siguiente pregunta, entregar, resultado), el foco va al título nuevo con `tabIndex={-1}`. Los resultados se anuncian con `role="status"`. Ningún estado depende solo del color.
- **Menos movimiento**: con `prefers-reduced-motion`, sin transiciones ni reproducción automática; el resultado final se ve igual.
- Textos en criollo rioplatense, sin rayas largas, decimales con coma (`num` de `src/simuladores/formato.ts`).
- Fallas de red o de guardado: mensaje visible y la pantalla sigue usable (patrón de `Ejercicio.tsx` y `ParaHoy.tsx`).
- No commitees contenido ajeno ni toques `docs/modulos/v2/SPEC.md`.

**Listo, para todos:** `npx astro check` con 0 errores, tus Vitest y tus e2e en verde, los tests de v1 en verde sin aflojar lo que comprueban, y un informe de ≤15 renglones con los archivos, lo probado **y lo que no se probó**.

## A. Base (va primero)

Es grande: conviene en dos commits (A1 contenido y datos, A2 progreso y simuladores vacíos), con el mismo constructor.

### A1. Contenido y datos

| Archivo | Qué |
|---|---|
| `src/contenido/esquemas.ts` | C §2 y §3, `esAcademica`, íconos nuevos |
| `src/contenido/integridad.ts` | `verificarMundo`, I16-I27, I12 e I13 acotadas a visibles; `verificarIntegridad` como envoltorio |
| `src/contenido/temas-v1.json` | Foto de los 24 temas de v1, sacada de `main` con un script descartable |
| `src/contenido/cobertura.ts` | `leerCobertura()` y la función pura `conBorrador(cobertura, env, areas)` (C §6.3) |
| `src/contenido/campus.ts` | Junta todo. `campus.areas` y `campus.temas` traen **solo lo visible**; suma `campus.proyectos`, `campus.materias`, `campus.cobertura` y `campus.todasLasAreas` |
| `src/content.config.ts`, `package.json` | Colecciones nuevas; `yaml` a `dependencies`; `npm install` para el lock |
| `src/content/areas.yaml`, `materias.yaml`, `cobertura.yaml` | C §4, §5 y §6.1 (fila "Paquete A en `main`") |
| `src/content/temas/ejemplo/media-y-mediana/practica.yaml` | Un `ordenar`, un `emparejar` y 6 preguntas de trivia (≥5 para poder jugar en los e2e) |
| `src/content/proyectos/ejemplo-medir-latencia.yaml` | C §3.4 |
| `src/components/Icono.astro` | Trazos de C §4 |
| `src/lib/mezcla.ts` | `fnv1a(texto)`, `mezclar(xs, semilla)`, `mezclaEstable(id, n)` |
| `src/lib/texto-corto.ts`, `katex-render.ts` | Opción `{ output: 'mathml' }` |
| `src/pages/catalogo.json.ts`, `tarjetas.json.ts`, `trivia.json.ts` | C §8, con los tipos en `src/progreso/tipos.ts` y `src/desafio/tipos.ts` |
| `astro.config.mjs` | `/^(tema\|area\|modo)$/` en `ignoreURLParametersMatching` |
| `playwright.config.ts` | `webServer.timeout: 600_000` |

`/tarjetas.json`: `Repaso.tsx` la pide junto con el catálogo. Si falla, muestra el mismo mensaje que hoy cuando falla el catálogo.

### A2. Progreso, ejercicios y simuladores vacíos

| Archivo | Qué |
|---|---|
| `src/progreso/{esquema,migrar,importar,store,acciones,tipos,catalogo-cliente}.ts` | P entero, §6 excluido |
| `src/islas/{Repaso,PanelAjustes}.tsx` | HTML desde `tarjetas.json`; tipos nuevos; el aviso de versión futura; el resumen de importación nombra trivia, simulacros y proyectos |
| `src/islas/Ejercicio.tsx`, `src/styles/practica.css` | `ordenar` y `emparejar` (C §2.1) |
| `src/simuladores/props.ts` | Los 15 esquemas de C §9.1, pegados tal cual |
| `src/simuladores/Sim<X>.tsx` (15) | Isla mínima: recibe sus props tipadas y monta `EnConstruccion` |
| `src/components/mdx/Sim<X>.astro` (15), `mdx/index.ts` | Envoltorios iguales a los de v1, ya con `SimMarco`, `validarPropsSimulador` y `client:visible` |
| `src/components/ejemplo/Simuladores{D,E,F}.astro` y `src/pages/ejemplo/simuladores-{d,e,f}.astro` | Una instancia **por modo**, con las props de los ejemplos de C §9 y las demás por defecto. Solo salen con `CAMPUS_INCLUIR_EJEMPLO=1`, y no entran al buscador |

Con esto, D, E y F **llenan su propio `Sim<X>.tsx`** y no comparten ningún archivo. Las tres páginas de ejemplo ya quedan completas: son las que usan sus e2e.

Detalles de los ejercicios nuevos:

- **ordenar**: `<ol>` con botones "Subir" y "Bajar" por fila (nombre accesible "Subir: Contar cuántos datos hay"). Sin arrastrar: en celular choca con el scroll. Al mover, el foco sigue al paso movido y un `role="status"` dice "Quedó en el lugar 2 de 4". Al corregir, cada fila dice "Bien" o "Iba en el lugar 3".
- **emparejar**: `<select>` con `<label>` real y primera opción vacía "Elegí…". Si falta alguno, no corrige ni guarda: avisa y lleva el foco al primero vacío.

### Tests de A

- Vitest: cada esquema con un caso válido y uno inválido por regla (4 opciones, una correcta, "todas las anteriores", hardware sin seguridad o sin alimentación, horas fuera de magnitud, `$` en un `derecha`); **cada regla de I16 a I27 con un caso que pasa y uno que falla, en normal y en estricto**; `cobertura` con `CAMPUS_BORRADOR`; las cuatro primeras filas de C §6.1 no dan falsos errores con contenido de muestra; `mezclaEstable` nunca devuelve el orden correcto (n de 3 a 7, 1000 ids) y siempre lo mismo; los 14 puntos de P §7 salvo 12 y 13; los 48 usos de C §9 validan con sus valores por defecto; `tests/publicacion.test.ts` (C §7).
- Tope de tamaño de los JSON (C §8): test sobre la función que los arma, no sobre `dist/`.
- Playwright: los dos ejercicios con teclado y a 390 px; progreso v1 sembrado (P §7); `/repaso/?tema=…` **sin red**; `/ejemplo/simuladores-{d,e,f}/` cargan sin errores de consola.
- Tests de v1 que cambian por diseño: `navegacion.spec.ts` cuenta 6 áreas (pasa a contar las visibles de `cobertura.yaml`) y 3 ejercicios en el ejemplo (pasan a 5); `areasDelContrato()` de `e2e/util.ts` filtra por visibles; `movil.spec.ts` recorre solo temas de áreas visibles (con `CAMPUS_BORRADOR` si está); los de P §7. **Ninguno más**: si otro falla, es un error de A.

**Listo:** además de lo común, `CAMPUS_ESTRICTO=1 npm run build` en verde y el sitio publicado **se ve igual que antes** (6 áreas). `npm run build` sin `CAMPUS_INCLUIR_EJEMPLO` no deja rastro del ejemplo en los tres JSON ni en `dist/`.

## B. Ponete a prueba

**Archivos:** `src/pages/desafio/index.astro`, `src/desafio/{seleccion,reloj,simulacro}.ts`, `src/islas/desafio/*.tsx`, `src/styles/desafio.css`, `src/islas/PanelProgreso.tsx`, `src/pages/progreso/index.astro`, `tests/desafio-*.test.ts`, `e2e/desafio.spec.ts`, `e2e/simulacro.spec.ts`.

- Una página con tres modos (P §6). `?tema=<id>` y `?area=<id>` abren la trivia ya filtrada, y `?modo=simulacro` el simulacro. Un valor desconocido se ignora con un aviso, sin romper.
- `trivia.json` se pide al entrar, con estado de carga y botón "Reintentar".
- **Desafío**: 5 preguntas, corrección y explicación con fuente después de cada una. Si ya lo hiciste hoy, muestra el resultado y ofrece repetir "sin que cuente".
- **Trivia**: áreas (una, varias o todas), 10 o 20, con o sin reloj, racha en vivo. Si hay menos preguntas que las pedidas, juega con las que hay y lo dice.
- **Simulacro**: 10, 20 o 40 preguntas; 15, 30 o 60 minutos; mapa para saltar entre preguntas, marcar para revisar, confirmación al entregar con cuántas quedan en blanco. **No muestra ni guarda nada que delate la correcta antes de entregar.** Después: puntaje total y por área, temas a repasar con enlace, y la corrección pregunta por pregunta en `<details>`. Con el tiempo en pantalla, el lector de pantalla se entera a los 5 minutos, al minuto y al final, no cada segundo.
- Las opciones son `<input type="radio">` dentro de un `<fieldset>`: se eligen con flechas y se responden con Enter.
- Panel de progreso: bloque nuevo con trivia (acertadas la última vez sobre vistas, por área), récords, mejor racha, últimos simulacros y proyectos empezados. Lo de v1 no cambia ni de lugar ni de números. Los proyectos salen del catálogo; no dependas de la página de C.

**Tests.** Vitest: P §7 puntos 12 y 13; reparto por área y prioridad de las falladas; el récord. Playwright: ronda completa solo con teclado; el reloj vence y cuenta como error; simulacro entregado a mano y por tiempo, recargado a la mitad; el resultado aparece en `/progreso/`; todo a 390 px; **sin red**, el desafío y `/desafio/?tema=…`. ⚠️ Para el reloj usá `page.clock.install()` y `fastForward()`: `setFixedTime` congela la hora y el tiempo no vence nunca.

**Listo:** criterio 5 del SPEC y la parte de trivia del 7.

## C. Proyectos, materias y navegación

**Archivos:** `src/pages/proyectos/index.astro` y `[slug].astro`, `src/pages/materias/index.astro`, `src/islas/{FiltroProyectos,PasosProyecto}.tsx`, `src/pages/index.astro`, `src/layouts/Base.astro`, `src/styles/{base,proyectos}.css`, `src/components/PaginaTema.astro`, `src/pages/[area]/`, `src/pages/buscar/`, `e2e/{proyectos,materias,navegacion}.spec.ts`.

- **Menú.** Escritorio: los 8 enlaces en línea (Inicio, Repaso, Desafío, Proyectos, Materias, Progreso, Buscar, Ajustes); si no entran, los menos usados pasan a solo ícono con `aria-label`. Celular: Inicio, Repaso, Desafío, Proyectos y **Más**, un `<button aria-expanded>` que abre los otros cuatro, se cierra con Escape y devuelve el foco. Los e2e de v1 buscan Buscar, Ajustes y Progreso en la navegación "Principal": tienen que seguir ahí.
- **Portada**: las áreas visibles en grilla, "Para hoy", el desafío del día y la entrada a proyectos y materias. Con 6 áreas y con 13 se tiene que ver bien: probá las dos (`CAMPUS_BORRADOR=todas`).
- **`/proyectos/`**: lista en HTML del servidor, con filtros por área, magnitud, dificultad y tipo que solo esconden tarjetas. Sin JavaScript se ve todo. Con cero resultados, dice qué filtro sacar. Si no hay ningún proyecto visible, la página existe y dice que se están armando.
- **`/proyectos/<slug>/`**: ficha (horas, costo con su mes y "orientativo", dificultad), seguridad **arriba de los materiales** y destacada en los de hardware, materiales, prerrequisitos, pasos con casillas (`marcarPaso`), "está listo cuando", cómo seguir, temas, materias y fuentes. Las casillas son `<input type="checkbox">` reales; el avance se lee "3 de 8 pasos".
- **`/materias/`**: por carrera, año y cuatrimestre. Cada materia, con sus temas visibles. Sin temas: si su `motivo` es `programa-sin-relevar` dice "Falta leer su programa"; con otro motivo, el motivo en palabras; si exige cobertura, "Todavía no hay temas". La Licenciatura lleva el aviso "solo por nombre: la universidad no publica sus contenidos".
- **Página de tema**: al final de la práctica, el enlace a la trivia con la cantidad (si hay ≥1) y los proyectos visibles que usan el tema. El orden de las 5 partes no se toca.
- **Buscador**: los proyectos entran a Pagefind con filtro propio; `/materias/` y `/desafio/`, no.

**Tests.** Playwright: menú a 390 px y en escritorio, con teclado; filtros; marcar un paso, recargar y que siga marcado; materia con temas y sin temas; enlaces del tema a su trivia y a sus proyectos; buscar un proyecto; proyecto **sin red**. Vitest para lo puro (agrupar materias, unir materias de proyecto y temas).

**Listo:** criterios 1 y 6 cubiertos por la pantalla (el contenido llega después).

## D, E y F. Simuladores

| Paquete | Simuladores | Carpetas de `src/simuladores/` |
|---|---|---|
| D | `SimCircuito`, `SimTransitorio`, `SimAlterna`, `SimSemiconductor`, `SimLogica` | `circuito`, `transitorio`, `alterna`, `semiconductor`, `logica` |
| E | `SimMuestreo`, `SimRedElectrica`, `SimBits`, `SimAlgoritmo`, `SimMemoria` | `muestreo`, `red-electrica`, `bits`, `algoritmo`, `memoria` |
| F | `SimAprendizaje`, `SimCripto`, `SimMovimiento`, `SimEscala`, `SimLineaTiempo` | `aprendizaje`, `cripto`, `movimiento`, `escala`, `linea-tiempo` |

**Archivos por simulador:** `src/simuladores/Sim<X>.tsx` (reemplaza el vacío), `src/simuladores/<carpeta>/*`, `tests/sim-<nombre>.test.ts`, `e2e/sim-<nombre>.spec.ts`. El CSS propio va en su carpeta, se importa desde el `.tsx` y todas sus clases empiezan con `sim-<nombre>-`.

- Primero la función pura y su control de C §9; después la pantalla. **Si tu cálculo no da el control, no ajustes el número**: revisá la cuenta y, si creés que el contrato está mal, informalo con el desarrollo.
- Las props llegan completas, con los valores por defecto puestos. No los repitas en la isla.
- Cambiar una prop desde un control puede dar una combinación inválida para el esquema (un sumador de 2 bits con a = 9): el control se acota, no explota.
- Unidades siempre a la vista, y prefijos legibles (4,55 mA y no 0,00455 A).
- Gráficos: SVG propio, Plot o Mafs, sin librerías nuevas. Todo gráfico tiene su lectura en texto.
- Animaciones con `useBucle` y `useVisible` (se frenan fuera de pantalla). Con menos movimiento, arrancan quietas y con botón de paso.
- Cada isla, ≤25 KB comprimida sin contar librerías compartidas.
- Los avisos obligatorios de C §9 ("Modelo simplificado…", "Números chicos…") son parte del simulador.

**Tests por simulador.** Vitest: todos los controles de C §9 más los bordes (mínimo y máximo de cada prop sin `NaN` ni `Infinity` a la vista). Playwright, en `/ejemplo/simuladores-<d|e|f>/`: cada modo muestra su lectura de control; mover un control con el teclado cambia la lectura; a 320 y 390 px no desborda; con menos movimiento emulado, no se anima solo; sin errores de consola.

**Listo:** los 5 sin `EnConstruccion`, claro y oscuro revisados con capturas (el agente `capturas` las describe).

**Orden sugerido:** D primero si no entran los tres a la vez, porque el tramo 1 publica electrónica. `SimMuestreo` y `SimBits` (de E) también los usa electrónica: van primeros dentro de E.

## Integración (director)

1. Mergear A y publicar: es el momento de probar en vivo la migración, con un progreso v1 real y la app instalada.
2. B, C, D, E y F en el orden en que terminen. Son archivos disjuntos: un conflicto quiere decir que alguien se salió de lo suyo.
3. Chequeo completo con `CAMPUS_ESTRICTO=1`, en serie, y publicar.
4. Contenido por tramo, según C §6.2.

**Medir en cada tramo e informar al dueño:** tiempo del CI, tamaño de `dist/`, tamaño del precache y el archivo más grande (tope 5 MB). Con 103 temas, `movil.spec.ts` recorre todos los temas; si el CI pasa de 30 minutos, se parte Playwright con `--shard`, sin sacar temas de la prueba.

## Reglas del director para trabajar a la vez (2026-12-24)
- Cada paquete en su worktree `.claude/worktrees/app-<paquete>` (rama `app/<paquete>`), con `npm ci` propio.
- Todo comando pesado (`astro build`, `astro check`, `playwright`, `vitest` completo) va con candado de la PC: `flock /tmp/campus-pesado.lock <comando>`. Durante el desarrollo, solo los tests de lo tuyo; el chequeo completo, una vez al final.
- Firma: el `Co-Authored-By` del modelo que escribe (Sonnet: `Claude Sonnet 5.6 <noreply@anthropic.com>`). Sin push ni merge: los hace el director.
- Valen los "Ajustes del director" al final de `CONTRATO-V2.md`.
