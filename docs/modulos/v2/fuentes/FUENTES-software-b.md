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

## plata-normas-y-leyes

Leyes miradas en InfoLEG el 2026-12-25.

| Afirmación (paráfrasis) | Dónde está | Fuente | Ubicación |
|---|---|---|---|
| Equilibrio = fijos / (precio − variable); supuestos | Formal, t-equilibrio, e-punto-equilibrio, q-costo-fijo | openstax-costos | §3.2 |
| Valor actual, VAN, criterio, tasa | Formal, t-fecha-plata, e-valor-actual, q-van-negativo | openstax-van | §16.2 |
| Interés continuo e^(rt) contra discreto | Intuicion y simulador | openstax-exp | §6.1 |
| Costo de todo el ciclo de vida | Formal, t-costo-total | nasa-glosario | Life Cycle Cost |
| Programas protegidos; titular empleador; licencia; art. 72 | Formal, t-software-obra, q-dependencia | ley-11723 | arts. 1, 4, 55 bis, 72 |
| MIT conserva el aviso; copyleft, misma licencia | Formal, e-librerias, q-copyleft, t-copyleft | osi-mit, osi-faq | licencia y FAQ |
| Dato personal, consentimiento y excepciones, información, calidad, seguridad, plazos, registro | Formal, t-derechos-titular, q-acceso-plazo, p-inventario-datos | ley-25326 | arts. 2, 4, 5, 6, 9, 14, 16, 21, 24 |
| Digital contra electrónica | Formal, t-firma-electronica, q-firma-digital | ley-25506 | arts. 2, 3, 5, 7, 9 |
| Acceso indebido, daño, fraude, bancos de datos | Formal, t-acceso-indebido, e-parejas-leyes | codigo-penal, ley-26388 | arts. 153 bis, 157 bis, 173 inc. 16, 183 |
| ISO 27001 y auditorías; función Govern | cuadro | nqa-27001, nist-csf | página; CSF 2.0 (pdftotext) |

### Vigencia: qué se confirmó y qué no
- 11.723: el texto actualizado cita como último cambio la ley 27.588 (2020). La lista de normas que la modifican o complementan muestra los decretos 736/2023 y 972/2024, por título ajenos a los artículos citados; no los abrí.
- 25.326: el texto actualizado no tiene notas posteriores a 2008; en la lista de normas no vi ley ni decreto de 2023 a 2026 que la cambie (la lista solo da títulos).
- 25.506: el texto actualizado no tiene notas posteriores a 2018; el decreto 743/2024 cambia el decreto reglamentario 182/2019, no la ley. Una búsqueda mostró avisos de 2025 sobre ese mismo decreto (no abiertos).
- Código Penal: el art. 157 bis figura sustituido por la ley 27.759 (B.O. 14/10/2024); 153 bis, 173 inc. 16 y 183 sin notas posteriores a 2008.
- Reforma de la 25.326 y del Código Penal: proyectos según resultados de búsqueda (fuentes secundarias); no se comprobó en Diputados.
- No consultado: Boletín Oficial.

- Cuentas con script: 75 y 150 abonados; VAN −132,23; 2.826,97; e^0,7 = 2,01 y e^−0,7 = 0,50.
- Inventado: el caso, los precios, las tasas. Criterio propio (el texto lo dice): las cinco preguntas; «evidencia» como lo que otro puede revisar.
- No abiertas: iso.org (la letra a ya vio 403), gnu.org no respondió y la guía PDF de NQA 27001 excedía el tamaño: se usó la página de NQA y la FAQ de OSI.
