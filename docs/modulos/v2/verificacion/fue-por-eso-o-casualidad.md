# Verificación: ¿Fue por eso o fue casualidad?

- **Tema:** `analisis-datos/fue-por-eso-o-casualidad`
- **Fecha:** 2026-12-27
- **Verificador:** agente distinto del autor

**Método.** Bajé y leí los originales (Levin y Lane en HTML completo, sin resumen; Cameron y Gelman en PDF a texto; NIST §5.3.3.2). Ejecuté los dos bloques de Python y las variantes del problema. Corrí `inferencia/ab.ts` con la semilla del simulador (42). Sin navegador ni build.

| # | Afirmación | Fuente | Ubicación | Resultado | Nota |
|---|---|---|---|---|---|
| 1 | Contrafáctico, confusión, causa inversa, selección, azar, experimentos naturales | levin-causal | notas completas | ✅ | pasaje leído en el original |
| 2 | Regresión a la media; grupo de control | lane-regresion | la sección | ✅ | leído |
| 3 | Diferencias en diferencias; tendencias paralelas; niveles contra logaritmos | cameron-did | dos períodos y paralelas | ✅ | leído; "en porcentaje sale distinto" coincide |
| 4 | Decidir el análisis después de ver los datos | gelman-loken | resumen y §1 | ✅ | leído |
| 5 | Bloquear y sortear | nist-bloques | §5.3.3.2 | ✅ | leído |
| 6 | El dibujo causal está en el tema de regresión | lectura | `regresion-y-causalidad` | ✅ | |
| 7 | Código: 1024 36.0 49.9; sorteo con semilla 2026 | script | | ✅ idénticos | umbrales 60, 45, 40 y 30: 63,8→49,8; 40,1→50,1; 36,0→49,9; 28,0→50,8 |
| 8 | DiD 9 Mbps contra 17 | script | | ✅ | en proporción daría 14,3 |
| 9 | `SimInferencia` ab: 10 experimentos, desvío de unos 4 puntos | componente | | ✅ | con 100 por grupo B gana por 3 o más en 2 de 10; con 5.000, en ninguno; desvío 4,2 |
| 10 | Ejercicios (1,2; emparejar; orden; opciones), trivia, tarjetas, problemas | script y lectura | | ✅ | el orden queda forzado porque las rondas se deciden antes de sortear; no encontré otra opción defendible |
| 11 | Materia 3656 | unlam-planes | Estadística Aplicada | ✅ | |

## Hallazgos

Ninguno que cambie algo para quien lee.

Estado del tema: APROBADO · 0 abiertos
