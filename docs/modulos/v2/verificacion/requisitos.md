# Verificación F4: Requisitos que sirven

- **Tema:** `software-gestion/requisitos`
- **Fecha:** 2026-12-25
- **Verificador:** F4 (agente distinto del autor)
- **Veredicto:** OBSERVADO (ronda 1: 0 graves, 0 medios, 4 menores)

**Método.** Fuentes bajadas enteras (HTML y el PDF del ISTQB con pdftotext) y buscadas por pasaje. Ejercicios y trivias resueltos; porcentaje y promedio rehechos con Python; YAML parseado (sin campos cortados ni `$`); consigna contrastada con `maquina-estados/incidente-itil.ts`. Sin builds.

## Afirmaciones revisadas
| # | Afirmación | Fuente | Ubicación | Resultado | Cómo se miró |
|---|---|---|---|---|---|
| 1 | Entrevista, observación, interesados con requisitos en conflicto | odu-relevar | §3 | ✅ | pasaje leído en el original |
| 2 | Funcional qué, desempeño qué tan bien; porqué; trazabilidad en dos sentidos | nasa-req | §4.2 | ✅ | pasaje leído en el original |
| 3 | No usar términos no verificables; qué y no cómo | nasa-c | C.2 y C.4 | ✅ (H2 por el enunciado) | pasaje leído en el original |
| 4 | Formato de historia, 3 C, criterios con casos negativos | istqb | §4.5.1 y §4.5.2 | ✅ | pasaje leído en el original |
| 5 | Caso de uso: camino básico y alternativos | odu-casos | §2.1 | ✅ | pasaje leído en el original |
| 6 | Sustantivos como candidatos a clases | odu-dominio | §2 | ✅ | pasaje leído en el original |
| 7 | El orden del backlog es del Product Owner | scrum | Product Owner | ✅ | pasaje leído en el original |
| 8 | Priorizar por valor o riesgo | (criterio propio) | Formal 6 | ⚠️ H1 | no está atribuido |
| 9 | Estados y eventos del simulador; los 4 clics de la consigna son válidos en ese orden | código | incidente-itil.ts | ⚠️ H3 | código leído |
| 10 | `e-tiempos-de-carga`: 17 de 20, 85 %, promedio 50,25; errores 80 y 15 | cuenta | practica.yaml | ✅ | script |
| 11 | `e-parejas-niveles`, `e-cual-se-verifica`, 5 trivias: sin segunda respuesta | varias | practica.yaml | ✅ | resueltos |
| 12 | Materias 3630, 3647, 3637 | materias.yaml | — | ✅ código y nombre | fragmento buscado |
| 13 | Caso de uso: orden de los alternativos | — | Formal 4 | ⚠️ H4 | lectura |

## No comprobado

- Que «un caso de uso no es una pantalla» figure en odu-casos (no lo busqué como frase; no lo veo discutible).

## Hallazgos abiertos

**H1 (menor): prioridad presentada como hecho.** `tema.mdx`, §6. Es criterio del autor (así lo dice FUENTES) y el texto no lo marca.

Actual:
```text
Primero va lo que más valor o más riesgo tiene;
```
Nuevo:
```text
A mi criterio, primero va lo que más valor o más riesgo tiene;
```

**H2 (menor): la lista de claridad no cubre lo que se pide.** `practica.yaml`, `p-pedido-propio`. En C.4, los términos no verificables y la medición están en «Verifiability/Testability», no en «Clarity».

Actual:
```text
Pasalo por la lista de verificación de claridad del apéndice.
```
Nuevo:
```text
Pasalo por las preguntas de claridad y de verificabilidad del apéndice (C.4).
```

**H3 (menor): la consigna habla de rechazos que no ocurren.** `tema.mdx`, `SimMaquinaEstados`. Siguiendo los cuatro clics nada se rechaza: los eventos aparecen apagados.

Actual:
```text
Anotá una regla por cada cosa que no te dejó hacer.
```
Nuevo:
```text
Antes de cada clic, anotá una regla por cada evento apagado.
```

**H4 (menor): el alternativo 2a está antes que el 1a.** `tema.mdx`, bloque del caso de uso. Orden de lectura.

Actual:
```text
2a. No hay red: el aviso queda guardado y la pantalla dice "sin enviar".
1a. Ya hay un ticket abierto de ese equipo: ve ese número y se suma.
```
Nuevo:
```text
1a. Ya hay un ticket abierto de ese equipo: ve ese número y se suma.
2a. No hay red: el aviso queda guardado y la pantalla dice "sin enviar".
```

**Estado del tema: OBSERVADO** (4 abiertos).

## Cierre de ronda 2 (2026-12-25, `git diff 11da109..8cf2b2c`)

| Hallazgo | Estado | Evidencia |
|---|---|---|
| H1 | CERRADO (8cf2b2c) | «A mi criterio, primero va…». |
| H2 | CERRADO (8cf2b2c) | Pide claridad y verificabilidad, C.4; los dos apartados están en el apéndice. |
| H3 | CERRADO (8cf2b2c) | Consigna de 197 caracteres; antes del primer clic ya hay eventos apagados. |
| H4 | CERRADO (8cf2b2c) | 1a antes que 2a. |

Hallazgos nuevos: ninguno. YAML parseado, sin `$`. Sin builds.

Estado del tema: APROBADO · 0 abiertos
