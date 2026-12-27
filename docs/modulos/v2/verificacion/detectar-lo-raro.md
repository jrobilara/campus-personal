# Verificación: Detectar lo raro sin gritar por todo

- **Tema:** `analisis-datos/detectar-lo-raro`
- **Fecha:** 2026-12-27
- **Verificador:** agente distinto del autor

**Método.** NIST §1.3.5.17, §6.3.2 y §6.3.2.2 bajados como HTML y pasados a texto; PDF de Leys y otros entero y §2.2 de Blázquez-García (arXiv) con `pdftotext`. El código se ejecutó y se comparó con `diff`. Falsas alarmas, ejercicios y límites rehechos con script. Simuladores: `series.ts` y `datasets.ts` del repo ejecutados con node. Sin build ni app.

| # | Afirmación | Fuente | Ubicación | Resultado | Nota |
|---|---|---|---|---|---|
| 1 | Punto, contexto, tramo | blazquez | §2.2 | ⚠️ H2 | pasaje leído en el original |
| 2 | Techo del z: (n−1)/√n; 2,27 con 7 datos | nist-atipicos | §1.3.5.17 | ✅ | pasaje leído |
| 3 | Mediana y MAD aguantan casi la mitad | leys | An alternative | ✅ | leído |
| 4 | z modificado 0,6745 y corte 3,5 | nist-atipicos | §1.3.5.17 | ✅ pero H1 | pasaje leído |
| 5 | Código y salida | ejecución | | ✅ idéntica | |
| 6 | Rango móvil, 3 y 1,128 | nist-carta | §6.3.2.2 | ✅ | pasaje leído |
| 7 | WECO, 8 seguidos; 371 y 91,75 | nist-weco | §6.3.2 | ✅ | pasaje leído |
| 8 | 33, 9, 2 y 0,3 por mes; 117 por minuto | script | | ✅ 32,8 · 8,9 · 1,94 · 0,33 · 116,6 | |
| 9 | Números del agua (41, 34, límites, tabla de reglas) | datos del autor | | sin verificar: H3 | 288 L/día, los límites (559 ± 359) y el día 24 son coherentes entre sí |
| 10 | No borrar sin investigar | nist-atipicos | §1.3.5.17 | ✅ | pasaje leído |
| 11 | `SimSerieTemporal`: 4 alertas, 1 con 3 min, 2 min más tarde | `series.ts` | | ✅ | disparos 13:00 y 13:02 |
| 12 | `SimDatos` latencias: 116,3→116,7; 134→430; 72→2961; 349→9312 | `datasets.ts` | | ✅ | |
| 13 | Ejercicios, tarjetas, trivia | varias | | ✅ | resueltos; no encontré segunda respuesta válida |

Materia 3670: el plan no nombra anomalías; se apoya en "minería de datos" y la unidad "Data Mining y Machine Learning". La doy por sostenida (que detectar atípicos es minería de datos es criterio de oficio).

## Hallazgos

**H1 (medio): falta el factor 1,4826, y sin él los límites con MAD salen mal.** Leys, citado para la MAD, la define ya multiplicada por 1,4826 (y sugiere cortar en 2,5); el tema usa la MAD cruda sin decirlo. `p-tu-serie` pide además "los límites con mediana y MAD" y el tema nunca explica cómo pasar de MAD a límites: el lector puede poner mediana ± 3·MAD, que equivale a unos 2 desvíos y marca de más. Corrección, después de la fórmula de M: "Acá la MAD es la mediana de las distancias, sin multiplicar. Algunos libros y programas (Leys, `mad()` de R) la entregan ya multiplicada por 1,4826 para que valga como un desvío si los datos son normales: no apliques además el 0,6745, que es la misma corrección (1/1,4826). Como límites, |M| > 3,5 es mediana ± 5,19 × MAD cruda".

**H2 (menor): la lista de tres tipos no es la de la fuente.** Blázquez-García distingue punto, tramo (*subsequence*) y serie entera; "local o de contexto" no es un tercer tipo, es una clase de punto (o de tramo) según con qué se compare. Corrección: "Acá importan dos tipos, punto y tramo, y cada uno puede ser global (frente a toda la serie) o local (frente a sus vecinos, su hora o su día)", y en la lista presentar "Contexto" como "Punto local".

**H3 (menor): los números del medidor de agua no se pueden rehacer.** `FUENTES-tramo3-2.md` dice "semilla 3" pero no guarda el generador ni los datos. Corrección: pegar en ese informe el script que genera los 30 días y cuenta cada regla.

Estado del tema: CON HALLAZGOS · 3 abiertos

## Segunda vuelta (2026-12-27): `9567735`

Releí el tema entero. Corrí los dos bloques de código (z modificado y medidor de agua) y comparé con sus salidas: idénticas. Sin build ni app.

| Hallazgo | Estado | Cómo lo comprobé |
|---|---|---|
| H1 factor 1,4826 | cerrado | El párrafo nuevo coincide con Leys (b = 1,4826, corte 2,5, `mad()` de R) y con 3,5 / 0,6745 = 5,19 |
| H2 tipos | cerrado | Punto y tramo, globales o locales, como en §2.2; ejercicio, tarjetas y trivia siguen de acuerdo |
| H3 datos del agua | cerrado | El generador publicado da 41 y 34 horas, 0 sobre 200, 13/10/9 días, 559, 135, 200 y 919, 5 días fuera y el día 24; comprobé aparte los 14 seguidos desde el día 17 |

No encontré errores nuevos.

Estado del tema: APROBADO · 0 abiertos
