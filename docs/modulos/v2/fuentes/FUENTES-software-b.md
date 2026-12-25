# FUENTES · software-gestion (letra b)
- Escritor: v2 software-gestion b · Fecha: 2026-12-25

## requisitos

| Afirmación (paráfrasis) | Dónde está | Fuente | Ubicación |
|---|---|---|---|
| Entrevista, observación, partes interesadas con requisitos en conflicto | Intuicion, t-necesidad-solucion, q-observacion | odu-relevar | página |
| Funcional dice qué; desempeño, qué tan bien; anotar el porqué; trazabilidad en los dos sentidos; proceso de cambios | Formal 2 y 6, t-funcional-desempeno, t-porque, t-trazabilidad, e-parejas-niveles | nasa-req | §4.2 |
| No usar «rápido», «amigable»; decir qué y no cómo; verificable | Formal 2, e-cual-se-verifica, e-tiempos-de-carga, q-no-verificable, p-pedido-propio | nasa-c | C.2 y C.4 |
| Historia «como… quiero… para…», criterios de aceptación, 3 C | Formal 3, t-criterio-aceptacion, q-tres-c | istqb | §4.5.1 y §4.5.2 |
| Caso de uso: camino básico y alternativos | Formal 4, t-camino-alternativo, q-basico-alternativo | odu-casos | página |
| Sustantivos como candidatos a clases | Formal 5, q-sustantivos | odu-dominio | página |
| El orden del backlog es del Product Owner | Formal 6 | scrum | Product Owner |

- Inventado para el ejemplo: el pedido, los 14 campos, los 60 segundos, los 9 de 10, las 20 mediciones y los identificadores R-07, N-02, P-07.
- Criterio propio (el texto lo dice): alcanza un identificador para trazar; priorizar por valor y riesgo.
- No abiertas: ISO/IEC/IEEE 29148, Sommerville y Larman (no van citadas). books.lib.uoguelph.ca respondió 403 y se dejó.

## gestion-de-proyectos

| Afirmación (paráfrasis) | Dónde está | Fuente | Ubicación |
|---|---|---|---|
| Ida y vuelta, margen, camino más largo, puede cambiar al acortar | Formal, t-camino-critico, t-margen, e-camino-critico, e-orden-cpm, q-atraso-no-critica | mit-cpm | diapositivas «Critical Path», «CP Algorithm», «Slack» (pdftotext) |
| Tres puntos y desvío; la estimación tiene supuestos y error | Formal, t-rango, e-tres-puntos | istqb | §5.1.4 (está dicha para esfuerzo de pruebas; el texto lo aclara) |
| L = λW; TH = WIP/CT; período finito, unidades, conservación | Formal, t-little, e-little-equipo, q-little-hipotesis | little | §2 y §4.2.2 (pdftotext) |
| Ley de Brooks; pares n(n−1)/2 | Formal, t-brooks, q-pares | odu-equipo | página |
| Sprints, roles, tamaño, Sprint Goal, Done, orden del backlog | Scrum y Kanban, t-terminado, q-orden-backlog, q-sprint-largo | scrum | guía 2020 |
| Sin cargos ni iteraciones fijas; límite de WIP y señal de capacidad; cuatro métricas | cuadro, t-limite-wip | kanban | v2025.5, mayo de 2025 |
| Cascada contra iterativo | cuadro y párrafo | istqb | §2.1 |
| Probabilidad e impacto; respuestas al riesgo | Sumar gente | istqb | §5.2 (dicho para riesgo de producto) |

- Cuentas con script (ida y vuelta de las dos redes, tres puntos, pares). Camino A-B-D-E = 12; margen 3 en C y F; D de 3 a 13 da de 10 a 20. Simulador de cola: motor del repo, semilla 42: con 8/h y 2 técnicos la cola fluctúa y crece (22 a las 15 h); con 3, se vacía casi siempre.
- Inventado: el caso, las seis tareas y sus duraciones, los ejercicios.
- Criterio propio (el texto lo dice): riesgo con nombre, proveedor por escrito, reunión, cierre.
- Libro de Brooks no abierto: se cita por el curso de ODU. La diapositiva de la Universidad de Washington pide inicio de sesión y la de Liverpool no respondió: se dejaron.
