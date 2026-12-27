# CHANGELOG — campus-personal

> Historia permanente. `/cierre` agrega una entrada AL TOPE en cada sesión. Orden descendente estricto, sin excepciones. Nada de versiones duplicadas en otros docs.

kit 3.0.0-rc.6: adopción — piezas settings, hook-arranque, hook-escritura, hook-git-seguro, hook-sensible, cambios-metodo, hooks-lib, candado, scripts, inicio, cierre, githooks, docs, estado, director-obrero

## 2026-12-27 — v3, etapa 4: la herramienta para analizar tus datos

### Added
- `herramientas/analizar/index.html`: una página que se abre con doble clic en la compu, sin instalar nada y sin internet. Le pasás las mediciones que baja el cuaderno, o cargás los consumos de tus facturas, y muestra gráfico, resumen, valores raros, si hay tendencia y qué no se puede concluir. También calcula panel y batería para un equipo chico.
- Si una línea del archivo está mal, dice cuál y no carga nada. La página tiene prohibido usar la red: los datos no salen de la máquina. Cómo se usa: `herramientas/README.md`.
- Técnico: contrato en `docs/modulos/v3/diseno/CONTRATO-HERRAMIENTA.md`. El sitio publicado no cambia. Con esto se cierra el módulo v3.

## 2026-12-27 — v3, etapa 3: análisis, programación y más problemas

### Added
- 10 temas (ahora son 133). De análisis: medir bien, ¿fue por eso o fue casualidad?, pronosticar con margen, detectar lo raro y decidir sin todos los datos. De programación: del problema al programa, recursividad, punteros y memoria en C, técnicas de algoritmos y encontrar el error.
- 2 proyectos (ahora son 62): una prueba al azar en tu cocina, para saber si algo funciona o te parece, y un programa en C que resuelve sudokus.
- 16 problemas reales (ahora son 24): parlantes que zumban, la luz del pasillo, el celular que no llega a la noche, la térmica que salta, el agua caliente que tarda, el árbol y la medianera, el robot que se traba, un horario para cinco, las llaves, llegar al examen, cuánta comida comprar, balanzas que no coinciden, dos planillas que no cierran, treinta mil fotos, una clave para toda la familia y el proceso que falla los lunes.

### Changed
- Dos proyectos publicados suman un paso, sin tocar los que había: el margen del pronóstico en clima y demanda, y encontrar lo raro en el termómetro con registro.
- Tres materias de Informática que no tenían tema ahora tienen, solo por nombre: Programación Inicial, Tópicos de Programación y Programación Avanzada.
- Técnico: plan en `docs/modulos/v3/diseno/PLAN-tramo3.md`.

## 2026-12-27 — v3, etapa 2: energía y electrónica aplicada

### Added
- 9 temas (ahora son 123): autos eléctricos, solar con batería para una casa, estaciones y protecciones, frío y calor, mover con precisión, ruido e interferencias, luz para medir y comunicar, robótica y automatización industrial.
- 6 proyectos (ahora son 60): tu casa sin red, un apagón en miniatura, la heladera por dentro, un brazo que dibuja, una embotelladora de escritorio y hablar con luz. Los de hardware, a pilas, USB o fuente de 5 V, y sin armar de verdad: cada uno lo avisa.

### Fixed
- Simulador de servicios de Linux: desde `failed` ahora se puede dar `start`, como en systemd; solo se niega mientras dura el límite de arranques. La analogía del tema dice lo mismo.
- Precio de la placa Arduino original en el semáforo y el probador de componentes.
- Problema de la heladera sin luz: con más de 32 °C, la comida fuera del frío tiene 1 hora.

### Changed
- Los temas nuevos no usan OpenStax: sus páginas piden no usar el libro en IA generativa sin permiso. Los 27 temas y 9 proyectos publicados antes que lo citan quedan como pendiente en `docs/TODO.md`.
- Técnico: encargo común de los escritores (`docs/modulos/v3/diseno/ENCARGO-ESCRITOR-V3.md`) y plan (`PLAN-tramo2.md`).

## 2026-12-27 — v3, etapa 1: repaso a gusto, problemas reales y cuaderno

### Added
- Áreas que te importan: en Ajustes, cada área va Primero, Normal o en Pausa. Las tarjetas nuevas salen antes de las áreas en Primero, turnándose; las que ya tocaba repasar aparecen siempre. Sin elegir nada, el repaso es el de antes.
- Problemas reales: 8 situaciones con más de una salida. Se anota una idea, se piden pistas de a una, se puede dejar en pausa, y al final se ven las salidas con lo que ganan y cuestan, la idea de fondo y otro caso de otro campo.
- Cuaderno en cada proyecto: qué esperás, mediciones y anotaciones, y al cerrar, previsto contra real. Las mediciones se descargan para una planilla.
- Inventá tu proyecto: guía de 6 pasos con control de seguridad. Lo que sale queda en "Tus proyectos", con su cuaderno.
- El buscador encuentra problemas y puede mostrar solo esos.

### Changed
- El progreso pasa a la versión 3: el de antes se migra solo. Un archivo exportado ahora no se abre en una versión vieja de la app. Reiniciar ya no borra un progreso más nuevo que la app abierta.
- Técnico: colección `problemas`, regla I28, y ningún problema se publica sin su informe aprobado (`tests/publicacion.test.ts`). Contrato: `docs/modulos/v3/diseno/CONTRATO-V3.md`.

## 2026-12-25 — v2: de 24 temas a 114, con trivia, simulacros y proyectos

### Added
- 90 temas nuevos: ahora son 14 áreas y 114 temas. Áreas nuevas: electrónica (17), electricidad y energía (9), informática (9), redes y seguridad (7), inteligencia artificial (6), software y gestión (6), cultura general (10) y señales, control y comunicaciones (6). Además, 20 temas más en las seis áreas de antes.
- Ponete a prueba: desafío del día (5 preguntas), trivia con reloj opcional y racha, y simulacro de examen que corrige al entregar y dice qué repasar. 640 preguntas.
- 54 proyectos para hacer (16 de una tarde, 24 de un fin de semana y 14 de varias semanas), con horas, costo, materiales, pasos para tildar y "está listo cuando". Las tres medidas en cada área; los de hardware, solo en baja tensión.
- Materias: los planes de Ingeniería en Informática (con correlativas), Ingeniería Electrónica y la Licenciatura, con los temas que preparan cada materia. Electrónica y la Licenciatura, solo por nombre.
- Dos tipos de ejercicio: ordenar pasos y emparejar.
- 17 simuladores nuevos (29 en total).
- En total: 1.064 tarjetas, 645 ejercicios, 274 problemas y 45 casos de guardia.

### Changed
- Los 24 temas de la v1 suman un bloque para profundizar, 2 ejercicios y su trivia.
- El progreso pasa a la versión 2: el de antes se migra solo, al abrir y al importar, y el guardado viejo queda de respaldo. Un archivo exportado ahora no se abre en una versión vieja de la app.
- La copia para usar sin conexión se baja de a 8 archivos, no de a uno. En el sitio publicado pasó de 122 s a entre 30 y 60 según la carga de la PC (524 archivos, 23,4 MB). Mediciones y opciones: `docs/modulos/v2/diseno/PESO-SIN-CONEXION.md`.
- Técnico: proyectos, materias y `cobertura.yaml` como archivos de contenido; reglas I16 a I27; el banco de tarjetas y de trivia sale en `tarjetas.json` y `trivia.json`; cada tema y cada proyecto, con informe de verificación en `docs/modulos/v2/verificacion/`.

### Fixed
- Sin conexión, los filtros del repaso por tema abren (antes la dirección con filtro no se reconocía).
- Los ejercicios no se pueden enviar antes de estar listos (un envío temprano recargaba la página).
- En el celular, una dirección larga en las fuentes ya no desborda.
- Limpiar datos de temas viejos ya no puede borrar progreso que una copia desactualizada de la app no conoce: consulta antes lo publicado, y sin internet no borra.
- Una versión nueva de la app ya no corta una trivia, un simulacro o un repaso empezados.
- Los ejercicios aceptan los miles con punto ("20.473"); deshacer una importación pide confirmación; los casos de guardia avisan si no se pudo guardar.
- "Antes conviene ver" muestra el título del tema, no su nombre interno.
- Chequeo final: `astro check` 0 errores, 673 pruebas de unidad y 405 del navegador en verde (1 salteada a propósito). Prueba en vivo: páginas, buscador y sin conexión, sin errores.

## 2026-11-12 — v1 publicada y cerrada (F6b, F7 y cierre del módulo)

### Added
- v1 publicada en https://jrobilara.github.io/campus-personal/: 24 temas en 6 áreas (284 tarjetas, 131 ejercicios, 61 problemas, 20 casos de guardia, 12 simuladores), cada tema con su informe de verificación en `docs/modulos/v1/verificacion/`.
- `docs/referencia/GUIA-DEL-PROYECTO.md`: guía completa (qué hay, cómo está hecho, procedimiento para cargar temas, áreas y simuladores, metodología, operación). Queda como base de la futura skill del repo para crear/actualizar módulos (ítem v2 del TODO).
- Prueba en vivo del cierre: service worker controlando a los ~43 s de la primera visita (160 archivos precacheados; una corrida justo post-deploy no llegó en 60 s) y búsqueda "varianza" sin red devuelve `variables-y-distribuciones`.
- Test e2e: si falla IndexedDB al registrar un ejercicio, se ve el resultado y el aviso de que no se guardó.

### Changed
- F6b: repo público, Pages y primer deploy; prueba en vivo de portada, temas, "varianza", offline y export/import. El `404.html` sale del precache (rompía la instalación del service worker solo en Pages) y el buscador anda sin red (wasm, filtro y `?ts=` de Pagefind al precache).
- F7 (commits `26ffebe`..`f6be9e8`): revisión de código y UI. Progreso con copia aparte si lo guardado está dañado y lecturas que no pisan escrituras nuevas; repaso que no se traba si falla el guardado, con foco y barra de progreso accesibles; buscador sin repoblar la lista tras vaciar el campo; importación que no se rompe si el archivo no se lee; desborde a 390 px corregido.
- Ejercicios: si el guardado del resultado falla, aviso discreto en lugar de perderlo en silencio (mismo patrón que Repaso).
- Cierre del módulo: SPEC y ficha de v1 en `COMPLETO 2026-11-12`; limpieza de los 6 worktrees `contenido/<area>` (ya mergeados) y sus ramas.

## 2026-11-11 — Nace campus-personal: entrevista, SPEC-0 sellado y montaje

### Added
- SPEC-0 (`docs/modulos/v1/SPEC.md`) sellado y READY: PWA estática en GitHub Pages, 6 áreas, repaso espaciado FSRS, simuladores, ejercicios, casos de guardia y fuentes verificadas.
- Investigaciones: `docs/modulos/v1/investigacion/unlam-planes.md` (planes UNLaM) y `docs/modulos/v1/investigacion/stack-verificado.md` (stack verificado hoy).
- Scaffolding Astro 7 (template minimal) y kit 3.0.0-rc.6 adoptado.
