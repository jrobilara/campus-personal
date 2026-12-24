# Plan · Software y gestión (6 temas)

> Lo escribió el planificador de contenido (2026-12-24). Slugs, orden y materias los fija `CONTRATO-V2.md` §4.1; la forma de los campos, sus §2, §3 y §9. Reglas comunes: `BRIEF-ESCRITORES-V2.md`.
> **Todo es propuesta a contrastar.** Los números de los casos son ilustrativos y las fuentes son candidatas: el escritor las abre, confirma capítulo y sección, y corrige lo que no coincida.

**Ángulo.** Es lo que menos le interesa al dueño, así que va corto: cuerpo de 600 a 900 palabras por tema (los mínimos de práctica no bajan), cero teoría de escuelas de administración y todo atado a un error caro y concreto. Junta muchas materias: el tema nombra lo esencial de cada una y remite a la bibliografía para el resto.

| Orden | Slug | Título | Materias |
|---|---|---|---|
| 1 | `requisitos` | Requisitos que sirven | 3630*, 3647*, 3637* |
| 2 | `diseno-y-patrones` | Diseño de software: cohesión, acoplamiento y patrones | 3648, 3642* |
| 3 | `pruebas-y-calidad` | Pruebas y calidad: encontrar el error antes que el cliente | 3667, 3626* |
| 4 | `git-e-integracion-continua` | Git e integración continua | 3665 |
| 5 | `gestion-de-proyectos` | Gestión de proyectos: lo esencial | 3632, 3661*, 3659* |
| 6 | `plata-normas-y-leyes` | Plata, normas y leyes para quien hace software | 3655, 3644*, 3669* |

`*` = programa sin leer: va solo por nombre.

## 1. Requisitos que sirven

`software-gestion/requisitos` · orden 1 · nivel `basico`

- **Caso real:** "Que sea rápido y fácil de usar". Tres meses después, el sistema anda y nadie lo quiere. Cumple todo lo que estaba escrito.
- **No puede faltar:** sistema, partes interesadas y contexto; necesidad contra solución pedida; entrevista y observación; requisito funcional y no funcional con número; historia de usuario y criterio de aceptación verificable; caso de uso con camino alternativo; modelo del dominio y diagrama de clases en un ejemplo; priorizar; cambios y trazabilidad.
- **Errores típicos:** anotar la solución que pidió el usuario como si fuera la necesidad; "rápido" sin número; confundir caso de uso con pantalla; congelar requisitos y no volver a hablar.
- **Materias:** ninguna verificada.
- **Solo por nombre (programa sin leer):** 3630 Introducción a la Gestión de Requisitos; 3647 Requisitos Avanzados; 3637 Análisis de Sistemas. No decir qué contenidos pide.
- **Prerrequisitos:** ninguno.
- **Simulador:** SimMaquinaEstados `incidente-itil` (el simulador es un sistema: escribile los requisitos).
- **Fuentes candidatas:**
  - ISO/IEC/IEEE 29148 (citada por un libro o curso)
  - Sommerville, *Software Engineering*, 10.ª ed., cap. 4
  - Larman, *UML y patrones* (casos de uso y dominio)
  - NASA, *Systems Engineering Handbook*, apéndice de cómo escribir un buen requisito

## 2. Diseño de software: cohesión, acoplamiento y patrones

`software-gestion/diseno-y-patrones` · orden 2 · nivel `intermedio`

- **Caso real:** Cambiás cómo se calcula el IVA y se rompe el envío de mails. Nadie entiende qué tiene que ver. Justamente.
- **No puede faltar:** modularidad, ocultamiento de información; cohesión y acoplamiento con un antes y después; interfaz contra implementación; inversión de dependencias; tres patrones que se usan de verdad: Strategy, Observer y State; antipatrones (objeto dios, copiar y pegar); deuda técnica; interfaz de usuario contra experiencia de uso en un párrafo.
- **Errores típicos:** aplicar patrones porque sí; confundir muchas clases con buen diseño; tratar SOLID como ley; abstraer antes del segundo caso.
- **Materias:** 3648 Diseño de Software.
- **Solo por nombre (programa sin leer):** 3642 Principios de Diseño de Sistemas. No decir qué contenidos pide.
- **Prerrequisitos:** `informatica/paradigmas-de-programacion`.
- **Simulador:** SimMaquinaEstados `circuit-breaker` (patrón State a la vista) ; SimGrafo `microservicios-tienda` modo `propagar-falla` (acoplamiento).
- **Fuentes candidatas:**
  - Parnas, "On the Criteria To Be Used in Decomposing Systems into Modules", CACM 1972, DOI 10.1145/361598.361623
  - Gamma y otros, *Design Patterns*, 1994
  - MIT OCW 6.005 *Software Construction*
  - Sommerville, cap. 6 y 7

## 3. Pruebas y calidad: encontrar el error antes que el cliente

`software-gestion/pruebas-y-calidad` · orden 3 · nivel `intermedio`

- **Caso real:** La función de descuentos tiene 100 % de cobertura y todas las pruebas en verde. Con una compra de exactamente 10.000 pesos cobra de más.
- **No puede faltar:** error, defecto y falla; verificar contra validar; unidad, integración y sistema; partición en clases y valores límite; cobertura y lo que no dice; prueba primero; dobles de prueba; regresión; métricas útiles; costo de la no calidad; ciclo de Deming, ISO 9001 y modelos de madurez en un cuadro corto.
- **Errores típicos:** "cobertura 100 % es sin errores"; probar solo el camino feliz; pruebas atadas a la implementación; confundir control con aseguramiento de la calidad.
- **Materias:** 3667 Gestión de la Calidad en Procesos de Sistemas.
- **Solo por nombre (programa sin leer):** 3626 Principios de Calidad de Software. No decir qué contenidos pide.
- **Prerrequisitos:** ninguno.
- **Simulador:** SimAlgoritmo `buscar` (valores límite: primero, último y uno que no está).
- **Fuentes candidatas:**
  - ISTQB, *Certified Tester Foundation Level Syllabus* v4.0
  - MIT OCW 6.005, lectura de pruebas
  - Sommerville, cap. 8 y 24
  - Inozemtseva y Holmes, "Coverage Is Not Strongly Correlated with Test Suite Effectiveness", ICSE 2014, DOI 10.1145/2568225.2568271

## 4. Git e integración continua

`software-gestion/git-e-integracion-continua` · orden 4 · nivel `basico`

- **Caso real:** Viernes, 18:10. "En mi máquina anda." El arreglo está en una carpeta que se llama `final_v3_ahora_si`.
- **No puede faltar:** commit como foto y no como diferencia; grafo de commits, rama como puntero; merge y rebase; conflicto; revertir contra reescribir historia; ramas cortas y revisión; integración continua: construir y probar en cada cambio; entrega y despliegue continuos; gestión de configuración y versiones; mantenimiento correctivo, adaptativo y perfectivo; volver atrás; las cuatro métricas de DORA.
- **Errores típicos:** `push --force` en una rama compartida; guardar claves en el repositorio y creer que borrarlas en otro commit alcanza; confundir Git con GitHub; "tener un pipeline es hacer integración continua".
- **Materias:** 3665 Gestión Aplicada al Desarrollo de Software II.
- **Prerrequisitos:** `software-gestion/pruebas-y-calidad`.
- **Simulador:** SimGrafo `dependencias-paquetes` modo `orden-topologico` (etapas de un pipeline).
- **Fuentes candidatas:**
  - Chacon y Straub, *Pro Git*, 2.ª ed. (libre), cap. 2, 3 y 10
  - Humble y Farley, *Continuous Delivery*, cap. 1 a 5
  - DORA, guías de métricas
  - MIT, *The Missing Semester*, clase de Git

## 5. Gestión de proyectos: lo esencial

`software-gestion/gestion-de-proyectos` · orden 5 · nivel `basico`

- **Caso real:** "Falta poco, 90 % listo", semana cuatro. "90 % listo", semana nueve.
- **No puede faltar:** alcance, tiempo y costo; partir el trabajo; estimar con rango y no con número; camino crítico en un ejemplo de seis tareas; riesgo con dueño; iterativo contra cascada; Scrum y Kanban en un cuadro; limitar el trabajo en curso; ley de Brooks; acordar con proveedores; reunión que sirve; cierre.
- **Errores típicos:** tomar la estimación como promesa; sumar gente tarde; confundir avance con horas gastadas; Scrum como lista de reuniones.
- **Materias:** 3632 Introducción a Proyectos Informáticos.
- **Solo por nombre (programa sin leer):** 3661 Gestión de Proyectos; 3659 Gestión Aplicada al Desarrollo de Software I. No decir qué contenidos pide.
- **Prerrequisitos:** `software-gestion/requisitos`.
- **Simulador:** SimGrafo `dependencias-paquetes` modo `orden-topologico` (tareas con dependencias) ; SimFlujo `cola` con `etiquetas="tickets"` (trabajo en curso).
- **Fuentes candidatas:**
  - *The Scrum Guide* (2020)
  - Brooks, *The Mythical Man-Month*, cap. 2
  - Sommerville, cap. 22 y 23
  - Little, 1961, DOI 10.1287/opre.9.3.383 (trabajo en curso)
- **Ojo:** Tema único y corto para cinco materias: es a propósito.

## 6. Plata, normas y leyes para quien hace software

`software-gestion/plata-normas-y-leyes` · orden 6 · nivel `basico`

- **Caso real:** Publicás una app con una librería gratis, guardás los DNI de los usuarios y cobrás en dólares a tres meses. Hay tres problemas distintos y ninguno es de código.
- **No puede faltar:** costo fijo, variable y punto de equilibrio; valor actual y por qué la plata tiene fecha; costo total de propiedad; licencias de software (permisivas y copyleft) y derecho de autor (ley 11.723); datos personales (ley 25.326) con principios y derechos; delitos informáticos (26.388); firma digital y electrónica (25.506); auditoría y evidencia; ISO/IEC 27001 y gobierno de TI en un cuadro; modelo de negocio en cinco preguntas.
- **Errores típicos:** "está en internet, es gratis"; confundir firma digital con electrónica; sumar pesos de fechas distintas; creer que un aviso legal copiado cumple la ley.
- **Materias:** 3655 Auditoría y Legislación.
- **Solo por nombre (programa sin leer):** 3644 Gestión de las Organizaciones; 3669 Innovación y Emprendedorismo. No decir qué contenidos pide.
- **Prerrequisitos:** ninguno.
- **Simulador:** SimFuncion `tangente` con `exponencial` (interés compuesto continuo).
- **Fuentes candidatas:**
  - InfoLEG, textos actualizados de las leyes 11.723, 25.326, 25.506 y 26.388
  - Agencia de Acceso a la Información Pública, guías
  - Open Source Initiative, licencias aprobadas
  - OpenStax *Principles of Finance*, valor del dinero en el tiempo
- **Ojo:** Hay proyectos de reforma de la 25.326 en el Congreso: confirmar el texto vigente el día que se escribe y ponerle fecha. No es asesoramiento legal: decirlo.
