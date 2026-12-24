# Verificación del refuerzo: Regresión y causalidad

- **Tema:** `analisis-datos/regresion-y-causalidad`
- **Fecha:** 2026-12-24
- **Verificador:** agente distinto del autor (refuerzo v2)
- **Veredicto:** OBSERVADO (ronda 2; el detalle de la ronda 1 queda abajo)
- **Alcance:** solo lo agregado desde `3fd6e9d`: un Profundizar, 2 ejercicios y 5 trivias. `git diff --numstat` da cero líneas borradas y la comparación por id de `practica.yaml` no muestra ningún ítem de v1 cambiado. Sin builds ni Playwright.

**Método.** PDF de Hernán y Robins (19-08-2026) §6.1-§6.3 y §7.1, resumen de Charig por la API de PubMed, clase de Levin y LibreTexts §8.2. El libro de EMC no está a mi alcance. Los originales se bajaron con `curl` y se leyeron como texto (PDF con `pdftotext`). Los números se rehicieron con Python.

## Afirmaciones

| Ítem | Afirmación | Fuente y ubicación | Qué leí | Resultado |
|---|---|---|---|---|
| Profundizar / e-simpson | 81/87, 192/263, 234/270, 55/80 | levin-stat340 | pasaje leído en el original | ✅ coinciden |
| Profundizar | 350 pacientes en cada tratamiento | charig, resumen | pasaje leído en el original | ✅ |
| e-simpson-tasa-global | Totales 273/350 y 289/350 | charig, resumen (la cita del ejercicio es levin) | pasaje leído en el original | ✅ número; ❌ hallazgo 1 |
| q-simpson-por-que-se-invierte | Inversión por la composición | levin-stat340 | pasaje leído en el original | ✅ |
| e-parejas / Profundizar | Confusora (encendedor), mediadora (plaquetas), colisionadora (haplotipo) | hernan §6.1-§6.3, §7.1 | pasaje leído en el original | ✅ |
| q-filtrar-por-colisionadora | Condicionar en el efecto común asocia las causas | hernan §6.3 | pasaje leído en el original | ✅ |
| q-controlar-mediadora | Fijar la mediadora bloquea el camino | hernan §6.3 | pasaje leído en el original | ✅ |
| q-residuos-con-curva | Patrón en residuos | emc-ds §6.1.3 | no verificado (libro no disponible) | ⚠️ hallazgo 2 |
| q-cual-es-extrapolar | No extrapolar | openintro §8.2 | fragmento buscado | ✅ |

## Cálculos y respuestas

289/350 = 82,57 %; 273/350 = 78 %; chicos 93,1 contra 86,7; grandes 73,0 contra 68,8; promedio simple de B 77,7. Tabla de las mesas: 90/85, 60/50, 66/78. Respuesta al autor: los números por tamaño de Levin suman exactamente los totales del resumen de Charig (81+192 = 273, 234+55 = 289, 350 y 350). El resumen no trae el desglose por tamaño.

## Hallazgos abiertos

1. **[medio]** `e-simpson-tasa-global` cita solo `levin-stat340`, y esa clase dice que B tiene 0,84 (dividió 289 por 263+80 = 343 en lugar de 350) y llama «drugs» a las cirugías. Quien abra la fuente ve que contradice la respuesta. Arreglo: aclarar en la `explicacion` que la nota tiene ese error de cuenta y que el total 289 de 350 (83 %) es el del resumen de Charig.
2. **[sin verificar]** `q-residuos-con-curva` (emc-ds §6.1.3, pp. 173-175): no llegué al original. El informe de v1 (`docs/modulos/v1/verificacion/regresion-y-causalidad.md`, fila 8) lo registra leído en un PDF local que no encontré.

## Notas que no bloquean

- «compara dos tratamientos»: el estudio de Charig comparó además la litotricia extracorpórea; «el caso real más citado» lo respalda apenas el «especially famous» de Levin.

Estado al cierre de la ronda 1: OBSERVADO · 2 abiertos

## Cierre de ronda 2

Solo lo cambiado en `fbe60ee`. Sin builds ni Playwright.

- Hallazgo 1, cerrado: la `explicacion` avisa que la clase escribe 0,84 por dividir 289 por 343 (263 + 80). Coincide con el original leído en la ronda 1.
- Hallazgo 2, cerrado: NIST §4.4.4 (pasaje leído en el original: un R² alto no garantiza que el modelo ajuste) y §4.4.4.1 (pasaje leído: una estructura sistemática en los residuos indica que la forma de la función se puede mejorar) respaldan `q-residuos-con-curva`.
- La frase nueva del Profundizar sobre residuos queda respaldada por §4.4.4.1.
- «El ejemplo clásico real sale de un estudio…»: coherente con el resumen de Charig.

### Hallazgo nuevo

1. **[menor]** Fuente `nist-residuos-forma`: el `titulo` dice «Is the functional part of the model adequate?», pero la página se titula «How can I assess the sufficiency of the functional part of the model?» (leído en el original). Arreglo: copiar el título real.

Estado del tema: OBSERVADO · 1 abierto

## Cierre final (2026-12-24, director)
Corregido el título de `nist-residuos-forma` con el que dio la ronda 2. Sin otros cambios.

Estado del tema: APROBADO · 0 abiertos
