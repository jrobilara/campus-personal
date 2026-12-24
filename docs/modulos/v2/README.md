# v2 — ampliación del campus
- Estado: EN OBRA
- director: no
- Próximo paso: F1, contrato v2 y briefs (ver Tareas)

## Qué es
Segundo módulo: 7 áreas nuevas (electrónica, electricidad y energía, informática, redes y seguridad, IA, software y gestión, cultura general), 19 temas más en las áreas de v1, los 24 de v1 más hondos, vista por materias, trivia, simulacros, ejercicios nuevos y proyectos. Pedido del 2026-12-24. Plano: `SPEC.md`.

## Tareas
### Tramo 1: la app y electrónica
- [x] F1 Contrato v2, catálogo de simuladores nuevos y briefs
- [ ] F2 App: progreso v2, trivia, simulacro, ejercicios, materias, proyectos, simuladores
- [ ] F3 Electrónica (13 temas) y los 24 de v1 más hondos
- [ ] F4 Verificar, corregir y publicar
### Tramo 2: electricidad y energía, informática, redes y seguridad, IA
- [ ] F3 Escribir 31 temas
- [ ] F4 Verificar, corregir y publicar
### Tramo 3: software y gestión, y ampliación de las áreas de v1
- [ ] F3 Escribir 25 temas (software y gestión: 6 cortos, es lo que menos le interesa)
- [ ] F4 Verificar, corregir y publicar
### Tramo 4: cultura general y proyectos
- [ ] F3 Escribir 10 temas y completar los 39 proyectos
- [ ] F4 Verificar, corregir y publicar
### Tramo 5: señales, control y comunicaciones, y más electrónica (`SPEC-2.md`)
- [ ] Sellar `SPEC-2.md`
- [ ] F3 Escribir 11 temas y sus proyectos
- [ ] F4 Verificar, corregir y publicar
### Cierre
- [ ] Revisión de código y de UI, prueba en vivo, documentos al día

## Decisiones cerradas
- El dueño dio autorización completa y pidió no ser interrumpido (2026-12-24): el OK del spec se toma de ese pedido; puede vetar temas al volver.
- Módulo solo, como v1: esta sesión dirige subagentes, no escribe ni contrasta; da el veredicto final con informes cortos.
- Reparto de modelos (dueño, 2026-12-24): Sonnet hace el volumen; Opus, solo lo que pide criterio. Embudo por tema:
  1. Sonnet investiga y escribe (2-3 temas por agente).
  2. El build filtra lo mecánico (mínimos, citas, ids), sin gastar agentes.
  3. Otro Sonnet, distinto del autor, abre cada fuente y recalcula cada número. Informe por tema.
  4. Corrige el autor; re-verifica el del paso 3, solo lo cambiado.
  5. Un Opus por área valida: muestra al azar, lo más difícil (física, electrónica, cripto, IA) y seguridad de los proyectos. Si la muestra falla, el área entera vuelve al paso 3.
  6. Veredicto del director y publicación por tramo.
- La validación Opus de electrónica mira sí o sí los temas 10 a 13: su verificador tuvo que corregir un informe que decía haber leído más de lo que leyó.
- Hasta 5 subagentes a la vez; builds y Playwright, de a uno. Parte al dueño cada hora con el conteo.

## Pendientes y "te espera"
- Programas de 21 materias de Informática sin leer: el sitio de la UNLaM rechaza la lectura automática y no se fuerza. Se vinculan "solo por nombre" y no cuentan como cobertura verificada (criterio 1 queda parcial hasta tenerlos). El dueño puede bajar los PDF desde su navegador: lista y enlaces en `diseno/PROGRAMAS-FALTANTES.md`.
