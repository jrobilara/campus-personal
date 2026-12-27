# Guía del proyecto — campus-personal

> Para dos lectores: vos dentro de unos meses (qué hay y cómo se toca) y una sesión futura de Claude que tenga que sumar o actualizar contenido. Todo lo de acá salió del repo; las rutas y los comandos están verificados. Si el repo dice otra cosa, manda el repo. Detalle fino: los documentos de `docs/modulos/v1/diseno/` (se nombran donde corresponde, no se copian).

## Índice

1. [Resumen](#1-resumen)
2. [Cómo está hecho](#2-cómo-está-hecho)
3. [Cómo se carga contenido](#3-cómo-se-carga-contenido)
4. [Cómo se arma un módulo nuevo](#4-cómo-se-arma-un-módulo-nuevo)
5. [Metodología](#5-metodología)
6. [Operación](#6-operación)
7. [Hacia una skill de módulos](#7-hacia-una-skill-de-módulos)

---

## 1. Resumen

**Qué es.** Un campus personal de repaso: una PWA estática, instalable, que anda sin internet, en PC y celular, **sin login** (el progreso vive en el navegador y se pasa entre dispositivos exportando e importando un JSON). Solo en español. Para qué y qué no hace: `docs/NORTE.md`.

**En vivo:** https://jrobilara.github.io/campus-personal/ — repo público `jrobilara/campus-personal`, rama `main`.

Cada tema va de un **caso real** a la **intuición** (con simulador), después a lo **formal**, y cierra con **práctica** y **fuentes**. Además: repaso espaciado, desafío del día, trivia, simulacros, proyectos y la vista por materias.

**Cuánto hay** (contado en la v3, etapa 3, sin el ejemplo): 14 áreas, 133 temas, 742 preguntas de trivia, 62 proyectos, 24 problemas reales, 29 simuladores. El detalle, en `docs/modulos/v2/verificacion/CRITERIOS-FINALES.md`; las áreas, en `src/content/areas.yaml`.

---

## 2. Cómo está hecho

### 2.1 Stack (versiones fijadas en `package.json`, nunca `latest`)

| Pieza | Versión | Para qué |
|---|---|---|
| Astro | 7.4.11 | Sitio estático, una página por tema, content collections |
| @astrojs/mdx + @astrojs/react | 8.1.5 / 7.1.8 | Lecciones en MDX; islas de React solo donde hace falta interacción |
| React | 19.3.1 | Islas: repaso, ejercicios, simuladores, paneles |
| Zod (el de `astro/zod`) | — | Valida frontmatter y práctica; el build rompe con archivo y campo |
| remark-math + rehype-katex / katex | 6.0.0 / 7.0.1 / 0.16.47 | Fórmulas |
| ts-fsrs | 6.0.0 | Repaso espaciado (FSRS) |
| idb-keyval | 6.3.0 | Progreso en IndexedDB |
| Mafs + Observable Plot + motion | 0.21.0 / 0.6.19 / 14.12.0 | Gráficos, simuladores y animaciones |
| Pagefind (+ astro-pagefind) | 1.6.0 / 2.0.1 | Buscador que funciona offline |
| @vite-pwa/astro | 2.0.2 | PWA: manifest y service worker (Workbox `generateSW`) |
| Vitest / Playwright | 5.1.0 / 1.65.0 | Tests unitarios y de navegador |

**Por qué este stack:** sitio estático gratis (GitHub Pages), anda offline, Astro valida el contenido y solo carga JavaScript donde hay interactividad. Sin backend ni Python: no hay cálculo del lado del servidor. Las trampas del stack (Astro 7 sin remark por defecto, ts-fsrs 6 con API nueva, el export nombrado de @vite-pwa/astro) están en `docs/modulos/v1/investigacion/stack-verificado.md`. **Node 24** (`.nvmrc`): esta PC trae Node 25, que Astro no soporta, así que `source ~/.nvm/nvm.sh && nvm use 24` antes de correr nada.

### 2.2 Arquitectura

```mermaid
flowchart LR
  C["src/content/<br/>areas, materias, cobertura<br/>temas y proyectos"] -->|"Zod (esquemas.ts)<br/>+ integridad I1-I27"| P["Páginas Astro"]
  P --> I["Islas React<br/>ejercicios, repaso,<br/>desafío, Sim*"]
  I --> G["Progreso v2 en IndexedDB"]
  P --> F["Pagefind"]
  P --> W["PWA: guarda todo<br/>para usar sin red"]
  F --> W
  P --> D["GitHub Pages<br/>push a main → Actions"]
  W --> D
  G -. "export / import" .-> J["archivo .json"]
```

`src/content/` es la única fuente de verdad: ninguna pantalla nombra un tema. Astro lo carga como colecciones (`src/content.config.ts`), Zod valida cada archivo, `src/contenido/integridad.ts` lo que cruza archivos y `cargarCampus()` (`src/contenido/campus.ts`) junta todo; un error corta el build con archivo y campo. `cobertura.yaml` no es colección: lo lee `src/contenido/cobertura.ts`. En `astro.config.mjs`, Pagefind va antes de la PWA: el índice tiene que existir cuando se arma la copia sin conexión.

### 2.3 Mapa de `src/`

| Carpeta | Qué tiene |
|---|---|
| `content/` | `areas.yaml`, `materias.yaml`, `cobertura.yaml`, `proyectos/<slug>.yaml`, `temas/<area>/<slug>/{tema.mdx,practica.yaml}` (más `temas/ejemplo/`) |
| `contenido/` | `esquemas.ts`, `integridad.ts`, `campus.ts`, `cobertura.ts`, `datos-islas.ts`, `temas-v1.json` (foto cerrada de los 24 temas de v1: no se edita) |
| `components/` | `PaginaTema.astro` y `mdx/` (lo que un `.mdx` puede usar) |
| `pages/` | portada, área, tema, `repaso/`, `desafio/`, `proyectos/`, `materias/`, `progreso/`, `buscar/`, `ajustes/`, `ejemplo/`, y `catalogo.json`, `tarjetas.json`, `trivia.json` |
| `islas/`, `desafio/`, `progreso/` | pantallas interactivas; selección y puntaje de trivia y simulacro; guardado, migración e import/export |
| `simuladores/` | los `Sim*.tsx`, su cálculo puro por carpeta y `props.ts` (props con Zod y catálogo de nombres) |
| `lib/`, `layouts/`, `styles/` | utilidades, layout y estilos |
| `herramientas/` (en la raíz, fuera de `src/` y del sitio) | `analizar/index.html`: se abre con doble clic y analiza mediciones o consumos propios sin salir a la red (ver `herramientas/README.md`) |

### 2.4 Cómo funciona el repaso espaciado (FSRS)

La memoria se olvida siguiendo una curva: justo después de estudiar te acordás de todo, y con los días la probabilidad de acordarte (*retrievability*, R) baja. FSRS modela esa curva con un número por tarjeta, la **estabilidad** (S): los días que tarda R en caer a 0,9. En la app, la curva es `R(t) = (1 + t / (9·S))^-1` (la dibuja `src/components/CurvaOlvido.astro` con las cuentas reales).

La idea: **repasás justo cuando R bajó a 0,9**. Si te acordás, la estabilidad sube y el próximo repaso llega más tarde (1, 2, 5, 12, 27 días en el dibujo de la portada); si te olvidás, vuelve a intervalos cortos. Calificás cada tarjeta con 1 (Again), 2 (Hard), 3 (Good) o 4 (Easy) y `ts-fsrs` calcula la próxima fecha.

Configuración real (`src/progreso/fsrs.ts`): modelo FSRS-7, retención deseada 0,9, sin *fuzz* (para que los tests con reloj fijo sean deterministas), pasos de aprendizaje 1 min y 10 min, reaprendizaje 10 min, intervalo máximo 36.500 días. Tope de tarjetas nuevas por día: 10 (ajustable en `/ajustes/`). Trampa conocida: un card que pasó por `JSON.parse` falla en `review()` hasta que se reconvierten `dueAt` y `lastReviewAt` a `Date` (lo hacen `serializarCard`/`deserializarCard`).

### 2.5 Progreso

Detalle: `docs/modulos/v3/diseno/CONTRATO-V3.md` §2, `docs/modulos/v2/diseno/PROGRESO-V2.md` y `docs/modulos/v1/diseno/PROGRESO-JSON.md`.

- IndexedDB, clave `campus:progreso-v2`. La de v1 (`campus:progreso`) se lee y no se escribe: queda de respaldo.
- `version: 3`: la 2 sumó trivia, simulacros y proyectos; la 3, cuadernos, proyectos propios y problemas, en la misma clave. Un progreso anterior guardado o importado se migra (`src/progreso/migrar.ts`); uno de una versión futura no se pisa ni se reinicia.
- Lo que escribe el dueño (cuadernos, proyectos propios, ideas) no lo toca "limpiar datos viejos". Las áreas elegidas para el repaso son un ajuste de cada dispositivo: no viajan en el archivo exportado.
- Un import inválido avisa y no toca nada; antes de reemplazar se guarda una copia para deshacer.
- Los ids globales son `<area>/<slug>#<id>`: **un id publicado no se renombra ni se borra**. Cambiar el formato exige subir `version` y escribir su migración.

### 2.6 Qué controla el build

Zod mira cada archivo solo; `verificarMundo` (`src/contenido/integridad.ts`) lo que cruza archivos, reglas I1-I28. El detalle está en `docs/modulos/v1/diseno/CONTRATO-CONTENIDO.md` §4 y `docs/modulos/v2/diseno/CONTRATO-V2.md` §7. Las que más aparecen al sumar contenido:

| Regla | Pide | Cuándo corta |
|---|---|---|
| I5, I10, I11, I19 | Toda fuente citada existe; toda fuente principal se usa | siempre |
| I6, I8, I9 | Caso real, intuición (simulador y `<Analogia>`) y formal, en orden | siempre |
| I16 | Toda materia existe en `materias.yaml` con la misma carrera y nombre | siempre |
| I17 | Un tema que no es de v1 cita ≥1 fuente académica | siempre |
| I12, I13 | Área visible: ≥3 temas y ≥2 usos de simulador | estricto |
| I18 | ≥5 preguntas de trivia, con ≥2 dificultades | estricto |
| I21, I22 | Todo tema está en ≥1 proyecto; cada área, ≥3 con las tres magnitudes | estricto |
| I23 | Toda materia con `exigeCobertura` tiene un tema visible | estricto |
| I28 | Un problema: temas de su área, el otro caso en otra área, fuentes citadas y usadas | siempre |
| I26 | Nada visible apunta a un tema oculto o inexistente | estricto |

Variables de entorno:

- `CAMPUS_ESTRICTO=1`: lo marcado "estricto" pasa de aviso a error. **Lo usa el CI**: corré las pruebas internas siempre con esto, porque sin la variable se saltean dos controles de publicación.
- `CAMPUS_BORRADOR=<area>[,<area>]` o `todas`: muestra en esa corrida un área que no está en `visibles`. No se puede usar en el CI.
- `CAMPUS_INCLUIR_EJEMPLO=1`: suma el tema, el proyecto y las páginas de ejemplo (la usa Playwright).

**`src/content/cobertura.yaml`** dice qué está publicado y qué se exige: `visibles` (áreas que se ven), `trivia`, `proyectos`, `profundizadas`, `materias` y `final`. Hoy está todo prendido y `final: true`, así que sacar un área de las listas rompe el build.

### 2.7 Tests y CI

- **Vitest** (`npm test`, fija la zona horaria): esquemas, integridad, progreso y migración, desafíos, el cálculo de cada simulador y `tests/publicacion.test.ts`.
- **Playwright** (`npm run e2e`, `e2e/`): arma el sitio con el ejemplo y lo sirve en el puerto 4321.
- **CI** (`.github/workflows/deploy.yml`), en cada push a `main`, con `CAMPUS_ESTRICTO=1`: `astro check`, build y Vitest por un lado; Playwright en 4 partes por otro. Solo si todo pasa, se publica.

---

## 3. Cómo se carga contenido

La forma exacta de cada campo está en `docs/modulos/v1/diseno/CONTRATO-CONTENIDO.md` y en `docs/modulos/v2/diseno/CONTRATO-V2.md` (manda este). **No se inventan campos ni props.** Plantillas: `src/content/temas/ejemplo/media-y-mediana/` y `src/content/proyectos/ejemplo-medir-latencia.yaml`. Voz y largos: `docs/modulos/v1/diseno/GUIA-ESTILO.md`.

### 3.1 Un tema

1. Elegir área, slug (kebab-case, sin tildes, único en todo el campus, porque el informe lleva ese nombre) y `orden` libre en el área.
2. Abrir y leer las fuentes: ≥2 principales, ≥1 académica (libro; o artículo con referato o curso universitario con `academica: true`). Videos y blogs, solo `verMas: true`.
3. Escribir `src/content/temas/<area>/<slug>/tema.mdx` (frontmatter, `<CasoReal>`, `<Intuicion>` con ≥1 `<Analogia>` y ≥1 simulador, `<Formal>` con ≥1 `<Cita>`; sin `import` ni `#`/`##`) y `practica.yaml`:
   - ≥6 tarjetas, ≥3 ejercicios de ≥2 tipos (`numerico`, `opcion-multiple`, `verdadero-falso`, `ordenar`, `emparejar`), ≥2 problemas, ≥1 caso si el área tiene `exigeCasoDeGuardia: true`;
   - ≥5 preguntas en `trivia` (ver 3.4);
   - ids `t-`, `e-`, `c-`, `p-`, `q-` que describan la idea.
4. `materias`: código, carrera y nombre tal como están en `materias.yaml`; si ninguna corresponde, `[]`.
5. Sumarlo a `temas:` de un proyecto de su área (3.3).
6. Registro de fuentes en `docs/modulos/<modulo>/fuentes/FUENTES-<area>.md`.
7. Validar, verificar e integrar (3.6 y 3.7).

El informe de un tema nuevo va en **`docs/modulos/v2/verificacion/<slug>.md`** (el de un refuerzo a un tema de v1, en `refuerzo-<slug>.md`) y su última línea de estado dice `Estado del tema: APROBADO · 0 abiertos`. `tests/publicacion.test.ts` busca ahí, así que un módulo futuro escribe en esa carpeta o cambia la prueba.

### 3.2 Un área

1. Es un cambio de alcance: va por el Arquitecto (§4).
2. Bloque nuevo en `src/content/areas.yaml` (`id`, `nombre`, `orden`, `color`, `colorOscuro`, `icono`, `descripcion`, `exigeCasoDeGuardia`). El `id` no puede ser una ruta de la app (I15). Revisar el contraste de los dos colores.
3. Un ícono nuevo se suma en `src/components/Icono.astro` y en la lista `icono` de `src/contenido/esquemas.ts`.
4. ≥3 temas (con ≥2 usos de simulador entre todos) y ≥3 proyectos, uno de cada magnitud.
5. Mientras no esté completa, queda fuera de `cobertura.yaml` y se mira con `CAMPUS_BORRADOR`. Para publicarla, sumarla a `visibles`, `trivia` y `proyectos` en el mismo commit que la completa.

Ninguna pantalla se toca. `AREAS_FINAL` (`integridad.ts`) es la lista mínima que exige `final: true`: un área nueva no necesita estar ahí.

### 3.3 Un proyecto

Un archivo `src/content/proyectos/<slug>.yaml`:

- `titulo`, `resumen`, `area`, `temas` (1 a 8, ≥1 de su área), `tipo` (`software`, `hardware`, `datos`, `simulacion`);
- `magnitud` con sus horas: `chico` 1 a 6, `mediano` 5 a 20, `grande` 20 a 200;
- `costo` en USD con el mes del relevamiento, `dificultad`, `materiales`, 4 a 15 `pasos` (ids `s-`, no se renombran), `listoCuando`, `seguir`, `fuentes`, `fechaVerificacion`;
- hardware: además `alimentacion` (`usb`, `pilas`, `fuente-hasta-12v`, `medidor-comercial`, `manual`) y `seguridad`.

**Seguridad:** solo baja tensión (≤12 V, USB o pilas), nada de 220 V ni litio suelto; el consumo de la casa, con enchufe medidor comercial; la seguridad informática, en laboratorio propio. El verificador sigue los pasos como si fuera a armarlo, y el texto dice qué no se probó. Informe: `docs/modulos/v2/verificacion/proyecto-<slug>.md`.

### 3.3 bis Un problema real

Un archivo `src/content/problemas/<slug>.yaml`, con la forma de `CONTRATO-V3.md` §3: caso, 2 a 6 datos, 3 a 5 pistas, 3 a 5 salidas con lo que ganan y cuestan, la idea de fondo y otro caso de otra área.

- Las salidas son de verdad distintas: una cambia la pregunta y una es barata o gratis. Ninguna pista cuenta una salida.
- `seguridad` es obligatoria si una salida toca electricidad, gas, altura, remedios o comida. El esquema no lo controla: lo mira quien contrasta.
- Sin números que venzan (tarifas, subsidios). Una sola regla cuando dos fuentes dan límites distintos, la más prudente.
- Informe: `docs/modulos/v3/verificacion/problema-<slug>.md`, de otro agente, con `Estado: APROBADO · 0 abiertos`. Sin eso no se publica (`tests/publicacion.test.ts`).

### 3.4 Trivia

Va en `practica.yaml`, lista `trivia`: `id` (`q-`), `pregunta`, 4 `opciones` con una `correcta`, `explicacion`, `dificultad`, `fuente` (principal, del frontmatter) y `ubicacion` si hace falta afinar.

- Se contesta en menos de 20 segundos; una cuenta larga es un ejercicio.
- Los distractores son errores reales y ninguno se puede defender.
- Las opciones se mezclan: nada de "la primera" ni "todas las anteriores".

Se junta sola en `trivia.json`: desafío del día, trivia y simulacro no se tocan.

### 3.5 Materias y simuladores

**Materias** (`src/content/materias.yaml`): `codigo` (4 dígitos; `E01` a `E37` en Electrónica), `nombre`, `carrera` (`ing-informatica`, `ing-electronica`, `lic-gestion-tecnologia`), `anio`, `cuatrimestre`, `exigeCobertura`, y `programa` o `motivo`; `correlativas` opcional. `exigeCobertura: true` solo con el programa **leído**; sin leer, `solo por nombre` y no se afirma qué pide.

**Usar un simulador:** `<SimXxx consigna="…" …props />`. La consigna es obligatoria y tiene que poder contestarse con su estado inicial y sus controles. Props: `docs/modulos/v1/diseno/SIMULADORES.md`, `CONTRATO-V2.md` §9 y `diseno/PLAN-spec2.md` (d) para `SimSenal` y `SimControl`; si difieren, manda `src/simuladores/props.ts`.

**Sumar un simulador** (cambio de la app, va con spec):

1. Cálculo puro en `src/simuladores/<carpeta>/`.
2. La isla `src/simuladores/Sim<Nombre>.tsx`.
3. Props con Zod en `src/simuladores/props.ts` y entrada en `ESQUEMAS_SIMULADORES` (de ahí sale el catálogo de I9).
4. Envoltorio `src/components/mdx/Sim<Nombre>.astro` y registro en `src/components/mdx/index.ts`.
5. Una instancia en `src/components/ejemplo/`, que se ve en `/ejemplo/simuladores-<letra>/`.
6. `tests/sim-<nombre>.test.ts` y `e2e/sim-<nombre>.spec.ts` (interacción, teclado y 390 px).
7. Documentar sus props.

### 3.6 Validar

```bash
source ~/.nvm/nvm.sh && nvm use 24
npm ci                                                 # la primera vez en un worktree
CAMPUS_BORRADOR=<area> npm run build                   # mientras se escribe
CAMPUS_BORRADOR=<area> CAMPUS_ESTRICTO=1 npm run build # antes de entregar
npm run dev                                            # http://localhost:4321/campus-personal/
```

Un área oculta no se dibuja: sin `CAMPUS_BORRADOR`, el build da verde con un simulador roto adentro. Si el área ya está publicada, alcanza con `CAMPUS_ESTRICTO=1 npm run build`. Ojo con el YAML: un texto con comas dentro de `{ }` va entre comillas (`tests/texto-cortado.test.ts`).

### 3.7 El embudo de validación

1. **Escribir** (Sonnet). Encargo: `docs/modulos/v2/diseno/ENCARGO-ESCRITOR.md` y `BRIEF-ESCRITORES-V2.md`.
2. **Build**: filtra lo mecánico sin gastar agentes.
3. **Contrastar** (otro agente, nunca el autor): abre cada fuente, resuelve y recalcula antes de mirar la respuesta, ataca las opciones incorrectas y deja el informe (`ENCARGO-VERIFICADOR.md`). Cada fila dice qué se leyó de verdad; lo no verificado es un hallazgo abierto.
4. **Corregir** el autor; re-verifica el mismo verificador, solo lo cambiado, hasta 0 abiertos.
5. **Validar el área** (Opus): muestra al azar, lo más difícil y la seguridad. Si la muestra falla, el área vuelve al paso 3. Informe `VALIDACION-<area>.md`, que dice qué no se comprobó.
6. **Publicar** (6.2).

Formato del informe de tema:

```markdown
# Verificación: <título>

- **Tema:** `<area>/<slug>`
- **Fecha:** AAAA-MM-DD
- **Verificador:** agente distinto del autor

**Método.** Qué abrió, cómo recalculó.

| # | Afirmación | Fuente | Ubicación | Resultado | Nota |
|---|---|---|---|---|---|

## Hallazgos abiertos
**H1 (grave | medio | menor): título.** Dónde, qué dice, qué dice la fuente, corrección.

Estado del tema: APROBADO · 0 abiertos
```

---

## 4. Cómo se arma un módulo nuevo

Una feature más que chica sobre la app que ya anda (lo que no es "chico, lo hago acá" según `CLAUDE.md`) va por el **Arquitecto, Modo B** (`/arquitecto`):

```mermaid
flowchart LR
  A["Pedido<br/>más que chico"] --> B["/arquitecto Modo B<br/>explora el código real"]
  B --> C["Spec delta<br/>docs/modulos/vN/SPEC.md<br/>(BORRADOR)"]
  C --> D["sello<br/>arquitecto.cjs sello"]
  D --> E["ready<br/>arquitecto.cjs ready"]
  E --> F["Ficha<br/>docs/modulos/vN/README.md<br/>Estado: EN OBRA"]
  F --> G["Ejecución por fases<br/>(subagentes)"]
  G --> H["Estado: COMPLETO fecha<br/>en ficha y spec"]
```

1. **Modo B:** el Arquitecto explora el código real, entrevista lo que haga falta y escribe un spec delta (`docs/modulos/<v>/SPEC.md`, `Estado: BORRADOR`) con criterios verificables.
2. **Sellar y marcar READY, solo con los scripts** (`node ~/.claude/skills/arquitecto/scripts/arquitecto.cjs`): `sello <spec>` calcula el hash y escribe la línea del sello; `tope <spec>` mide el tamaño; `ready <spec>` cambia BORRADOR por READY. El sello y el READY **nunca se escriben a mano**. `ready --pendientes` (parado en la raíz) lista los módulos con spec sin sello válido o tocado después del sello. El spec READY no se edita; un cambio aprobado va como `SPEC-2.md` en el mismo módulo.
3. **Ficha del módulo** `docs/modulos/<v>/README.md` con `Estado: EN OBRA`, `director`, `Próximo paso` y la lista de tareas (tope 5.000 bytes mientras está en obra).
4. **Ejecución por fases** con subagentes (§5). Al terminar: `Estado: COMPLETO <fecha>` en la ficha y en el spec, y la carpeta se queda en `docs/modulos/`.
5. Pendientes y decisiones del dueño van a `docs/TODO.md` (única fuente de pendientes).

---

## 5. Metodología

1. **Entrevista o pedido** → spec sellado y READY por script (`docs/modulos/v1/SPEC.md`, `docs/modulos/v2/SPEC.md` y `SPEC-2.md`).
2. **Contrato y briefs** antes de escribir nada (`docs/modulos/<v>/diseno/`).
3. **Sesión directora:** no escribe ni contrasta; lanza subagentes (Sonnet el volumen, Opus lo que pide criterio), cada área en su worktree `contenido/<area>`, y decide con informes cortos.
4. **Publicar por tramos**, prendiendo cada área en `cobertura.yaml` cuando está completa.

El kit del repo (`.claude/kit.md`) trae el candado documental, los githooks, las skills de sesión y los agentes. **Nunca `--no-verify`.**

### 5.3 Reglas de oro
- **El verificador no es el autor.** Un autor que se verifica a sí mismo confirma lo que ya cree.
- **Cero hallazgos abiertos** para dar un tema por terminado.
- **Lo que no se comprobó se escribe.**
- **El contenido lo valida el build**, no la buena voluntad: mínimos, ids, citas y forma salen de Zod e `integridad.ts`.
- **Un proceso pesado por vez** en esta máquina.

### 5.4 Política de fuentes
El conocimiento siempre gratis. **Fuentes abiertas primero** (MIT OpenCourseWare, documentación oficial, RFC, NIST, libros de Google SRE publicados online). **Libros pagos solo como refuerzo**, citados con edición y capítulo, y solo si se pudo consultar. **Nada citado de memoria**: cada ubicación se abre y se lee. **Videos y blogs solo como "para ver más"**, nunca respaldan un dato. Paráfrasis propia, nunca copiado.

### 5.5 Lecciones aprendidas (casos reales de este proyecto)
- **Un artículo no es documentación oficial.** Fowler, microservices.io, Brewer, Gilbert-Lynch, Shannon y Johari se retiparon a `articulo` (commit `0ca77cd`), y los datos bibliográficos se contrastaron con Crossref, Fowler y arXiv (`4526bf8`). En el tema de CAP, la verificación encontró que una cita de Brewer apuntaba a una sección distinta a la que decía la afirmación y que la ficha de Gilbert-Lynch no traía la edición exacta (IEEE Computer 45(2), feb. 2012): ambas cosas se corrigieron (`docs/modulos/v1/verificacion/resiliencia-y-cap.md`).
- **El `404.html` rompía el service worker, y solo en Pages** (`8907c90`). Workbox lo precacheaba como `404/`, una URL que en GitHub Pages responde 404: el precache fallaba y el service worker nunca se instalaba. En local no pasaba. Solución: `globIgnores: ['404.html', …]`. Por eso la prueba en el sitio vivo no es opcional.
- **El buscador no andaba offline** (`26ffebe`). Faltaban en el precache los `.wasm` y el filtro de Pagefind, y `pagefind.js` pide `pagefind-entry.json?ts=<reloj>`: sin `ignoreURLParametersMatching: [/^ts$/]` el precache no lo reconocía.
- **`ordenar` con dos órdenes válidos** fue el error grave más repetido en v2: probar intercambiar cada par de pasos vecinos.
- **Lo que se arma tiene que poder armarse** (alimentación, máximos, descargas, paso previo): la validación final encontró fallas que el primer contraste dejó pasar.
- **El peso sin conexión no era la demora:** eran cientos de pedidos de a uno. `parallel` en `astro.config.mjs` los baja de a 8.
- **`/tmp` vive en RAM** en esta PC: los borradores grandes van a `~/.cache`.
- **Memoria:** correr el build y Playwright juntos (o dos Playwright) mata el proceso por falta de memoria (exit 137). Un proceso pesado por vez; si da 137, esperar y reintentar.
- **rehype-katex ignora `throwOnError`:** deja un `<span class="katex-error">` y el build pasa con una fórmula rota. `src/lib/rehype-sin-katex-error.mjs` lo convierte en error de build, con test (`tests/rehype-katex-error.test.ts`).
- **Overflow a 390 px:** los temas se desbordaban en pantallas angostas (`9872b27`) y después la etiqueta del eje de un simulador de monitoreo se cortaba (`3f71d45`). Los e2e `movil.spec.ts` y los de cada simulador miden el ancho a 390 px.
- **El sello se rompe si se edita el spec** después de sellarlo: un cambio de ruta en el criterio 8 (F6b) dejó a `ready --pendientes` marcando "cambió después del sello"; se resuelve cerrando el módulo (`COMPLETO`), no editando a mano el sello.

---

## 6. Operación

### 6.1 Comandos

Siempre antes: `source ~/.nvm/nvm.sh && nvm use 24` (la PC trae Node 25, que Astro no soporta).

| Qué | Comando |
|---|---|
| Desarrollo | `npm run dev` |
| Build como el CI | `CAMPUS_ESTRICTO=1 npm run build` |
| Ver lo armado | `npm run preview` |
| Tipos | `npx astro check` |
| Unit | `CAMPUS_ESTRICTO=1 npm test` |
| E2E | `CAMPUS_ESTRICTO=1 npx playwright test`; una parte: `--shard=1/4`; un archivo: `e2e/practica.spec.ts` |
| Chequeo completo | `npx astro check && CAMPUS_ESTRICTO=1 npm run build && CAMPUS_ESTRICTO=1 npm test && CAMPUS_ESTRICTO=1 npx playwright test` |
| Candado | `node .claude/scripts/estructura.cjs todo` (tiene que salir 0) |
| Specs pendientes | `node ~/.claude/skills/arquitecto/scripts/arquitecto.cjs ready --pendientes` |

Un proceso pesado por vez: build y Playwright juntos se quedan sin memoria (exit 137).

### 6.2 Publicar

Chequeo completo en verde → commit (con `cobertura.yaml` junto al contenido que prende) → `git push origin main` → seguir el workflow con `gh run list --limit 3` y `gh run watch <id>` → **probar en vivo**: portada, un tema nuevo con su simulador, repaso, trivia, un proyecto, el buscador y sin conexión. Si algo se rompe, sacar el área de las listas la esconde (con `final: true` hay que revisar también ese candado).

### 6.3 Sin conexión

La primera visita guarda **todo el sitio** (en la v2, unos 520 archivos y 24 MB sin comprimir), de a 8 (`generateSW.parallel` en `astro.config.mjs`, una opción del paquete `@vite-pwa`, no del Workbox de Google). Un archivo de más de 5 MB queda afuera sin romper el build. Si una sola dirección de la lista no responde, no se instala: por eso se prueba en vivo. Guardar solo lo visitado es una idea en `docs/TODO.md`.

### 6.4 Documentos y límites

- Qué documento es cuál: `CLAUDE.md`. Pendientes, solo en `docs/TODO.md`.
- Sin sincronización entre dispositivos: se pasa con exportar e importar.
- Un id publicado no se renombra.
- Solo español y sin login (SPEC-0).

---

## 7. Hacia una skill de módulos

No construida (está en `docs/TODO.md`). Su insumo son §3 y §5 de esta guía y los encargos de `docs/modulos/v2/diseno/`. Lo que tiene que cuidar:

- El verificador corre en un contexto nuevo y abre las fuentes; rechazar un informe del mismo autor.
- Builds y Playwright, de a uno; cada escritor, solo sus carpetas en su worktree.
- No renombrar ids publicados.
- Iría en `.claude/skills/<nombre>/SKILL.md`, sin rutas absolutas, ramas ni SHAs (lo exige el candado); el cambio de método se anota con `node .claude/scripts/cambios.cjs nuevo …`.
