# Verificación F4: Series de tiempo: tendencia, estación y ruido

- **Tema:** `analisis-datos/series-de-tiempo` (commit 40a50d2)
- **Fecha:** 2026-12-25
- **Verificador:** F4 (agente distinto del autor; Claude Sonnet 5.6)
- **Veredicto:** OBSERVADO (ronda 1)

**Método.** Descargué las páginas de fpp3 y la de NIST §6.4.3.1 y busqué en el texto original los pasajes (NIST lo leí entero). Recalculé con un script propio la descomposición, la multiplicativa, la ACF, los errores, los ejercicios, los residuos de la recta, las 200 series y las correlaciones. Para el suavizado, que no pude reproducir a partir del texto, corrí después el script del autor. Corrí `datasets.ts` con Node 24 y leí `series.ts` y `SimSerieTemporal.tsx` (sin navegador).

## Afirmaciones revisadas
| # | Afirmación | Fuente | Ubicación | Resultado | Nota |
|---|---|---|---|---|---|
| 1 | Estación de período fijo y conocido; ciclo sin frecuencia fija | fpp3 | §2.3 | ✅ | pasaje leído en el original |
| 2 | Aditiva o multiplicativa | fpp3 | §3.2 | ✅ | pasaje leído |
| 3 | 2×4, pasos, índices a suma 0 (o m), puntas sin tendencia, estación constante, método no recomendado | fpp3 | §3.3, §3.4 | ✅ | pasajes leídos |
| 4 | Recta, residuos y desestacionalizar | fpp3 | §3.2 | ⚠️ | ver H7 |
| 5 | Fórmula y lectura de r_k | fpp3 | §2.8 | ✅ | fragmento buscado (la fórmula, por cálculo) |
| 6 | Ingenuo e ingenuo estacional; referencia mínima | fpp3 | §5.2 | ✅ | fragmento buscado; ver H6 |
| 7 | MAE, MAPE y su asimetría | fpp3 | §5.8 | ✅ | pasaje leído |
| 8 | Origen móvil | fpp3 | §5.10 | ✅ | fragmento buscado |
| 9 | Suavizado: fórmula | nist-ses | §6.4.3.1 | ⚠️ | NIST leído entero; ver H3 |
| 10 | SES pronostica plano; sin tendencia ni estación; alfa 1 = ingenuo | fpp3 | §8.1 | ✅ | pasaje leído |
| 11 | Deflactar | fpp3 | §3.1 | ✅ | pasaje leído |
| 12 | Regresión espuria; diferenciar | fpp3 | §7.3, §9.1 | ✅ | pasajes leídos |
| 13 | Tabla trimestral, índices, resto −1,4 a 1,3, r4 = 0,55, MAE/MAPE de la tabla, 11,5 | propio | — | ✅ | recalculado |
| 14 | Tabla de 200 series | propio | — | ✅ | cuatro filas reproducidas; la de SES (7,46 / 11,4 %) solo con el script del autor (H5) |
| 15 | Correlación de niveles 0,89 y de cambios −0,01 | propio | — | ✅ | recalculado (0,88 a 0,89; ≈0) |
| 16 | Ejercicios numéricos y errores comunes | — | — | ✅ | 117,5 · 3,7 · 73,3 · 106 |
| 17 | Trivia, opción múltiple, emparejar | — | — | ✅ | no encontré segunda respuesta defendible; la validación no mira el futuro |
| 18 | `ordenar` | — | — | ⚠️ | ningún par de vecinos admite el intercambio; ver H4 |
| 19 | Consigna SimDatos | — | — | ✅ | datos corridos: Norte sube, Centro pico en meses 6-7 y 18, Sur plana |
| 20 | Consigna y números de SimSerieTemporal (20:00, 18:01) | — | — | ✅ | leído el código y calculado a mano; no visto en pantalla |
| 21 | Caso: 40 % en tres años, 9,1 % y 10 % | — | — | ⚠️ | los porcentajes dan; ver H1 |
| 22 | YAML sin campos cortados; `$` pareados | — | — | ✅ | script |

**Estado del tema: OBSERVADO** (7 abiertos: 0 graves, 4 medios, 3 menores).

## Hallazgos abiertos

**H1 (medio): el salto no es "del mismo tamaño".** `tema.mdx`, CasoReal. Los saltos son 20, 22 y 24 millones: es igual la proporción, no el tamaño, y la diferencia es justo la de aditiva contra multiplicativa.
- Actual: `El salto de diciembre aparece las tres veces, del mismo tamaño.`
- Nuevo: `El salto de diciembre aparece las tres veces, en la misma proporción: 40 %.`

**H2 (medio): "El último" se lee como "Último valor".** `tema.mdx`, debajo de la tabla de 200 series. La primera fila es "Último valor", que es la peor; la que gana es la de la última fila.
- Actual: `El último ganó en las 200.`
- Nuevo: `El mismo mes × crecimiento tuvo el menor error en las 200 series.`

**H3 (medio): la fuente citada escribe otra fórmula y no se aclara.** `tema.mdx`, "Pronósticos de base". NIST §6.4.3.1 escribe `S_t = α y_{t−1} + (1−α) S_{t−1}`. Es la misma cuenta (su S_t es el F_t del tema), pero quien abre la fuente ve un y(t−1) donde el tema tiene y(t). La forma del tema es la "weighted average form" de fpp3 §8.1.
- Actual: `$F_{t+1} = \alpha\, y_t + (1-\alpha)\, F_t$, con $\alpha$ entre 0 y 1<Cita f="nist-ses" />.`
- Nuevo: `$F_{t+1} = \alpha\, y_t + (1-\alpha)\, F_t$, con $\alpha$ entre 0 y 1<Cita f="fpp3" loc="§8.1" />. El manual de NIST la escribe corrida un período, $S_t = \alpha\, y_{t-1} + (1-\alpha)\, S_{t-1}$, donde $S_t$ es nuestro $F_t$: es la misma cuenta<Cita f="nist-ses" />.`

**H4 (medio): la redacción del `ordenar` delata la cadena.** `practica.yaml`, `e-orden-descomposicion`. "esas diferencias" y "los cuatro promedios" apuntan cada uno al paso anterior.
- Actual: `- Promediar esas diferencias separando por trimestre.` / `- Correr los cuatro promedios para que sumen cero.` / `- Calcular el resto como dato menos tendencia menos índice estacional.`
- Nuevo: `- Promediar por trimestre la serie sin tendencia.` / `- Ajustar los valores estacionales para que sumen cero.` / `- Calcular el resto de cada trimestre.` (la fórmula del resto pasa a la explicación).

**H5 (menor): la fila de suavizado depende de una receta que no está escrita.** Con otras elecciones razonables de α me dio entre 7,4 y 8,1. La del autor: α de 0,1 a 1 en pasos de 0,1, el de menor suma de errores absolutos a un paso desde el mes 13, reelegido en cada corte, arrancando en el primer dato.
- Actual: `Suavizado exponencial simple ($\alpha$ elegido solo con el pasado)`
- Nuevo: `Suavizado exponencial simple ($\alpha$ de 0,1 a 1, el de menor error absoluto en el pasado de cada corte)`

**H6 (menor): la vara vale para series con estación.**
- Actual: `La lección es la vara: si tu modelo no le gana al ingenuo estacional, no aporta.`
- Nuevo: `La lección es la vara: en una serie con estación, si tu modelo no le gana al ingenuo estacional, no aporta.`

**H7 (menor): §3.2 no habla de ajustar una tendencia.** Define la serie desestacionalizada, no el método que se describe.
- Actual: `Se puede desestacionalizar primero (restar el índice) y ajustar la tendencia a lo que queda<Cita f="fpp3" loc="§3.2" />`
- Nuevo: `Se puede desestacionalizar primero (restar el índice)<Cita f="fpp3" loc="§3.2" /> y ajustar la tendencia a lo que queda`

**No comprobado:** los simuladores en el navegador; que no haya frases copiadas (no hice una comparación sistemática).

## Cierre de ronda 2 (2026-12-25, `git diff 22d932d..5ed7700`)

Re-corrí el `ordenar` (cada par de vecinos) y la fila de suavizado con cuatro lecturas de la receta publicada.

| Hallazgo | Estado | Evidencia |
|---|---|---|
| H1 salto de diciembre | CERRADO (5ed7700) | "en la misma proporción: 40 %" |
| H2 "El último" | CERRADO (5ed7700) | nombra "El mismo mes × crecimiento", igual que la tabla |
| H3 fórmula y NIST | CERRADO (5ed7700) | aclara el corrimiento; coincide con el original |
| H4 `ordenar` | CERRADO (5ed7700) | sin "esas" ni "los cuatro promedios"; ningún par admite intercambio |
| H5 receta del suavizado | ABIERTO (menor) | ver abajo |
| H6, H7 | CERRADOS (5ed7700) | "en una serie con estación"; la cita de §3.2 quedó donde corresponde |

**H5 (menor): falta desde qué mes se mide el error.** Midiendo desde el primer dato la fila da 7,94 y 12,5 %; los 7,46 y 11,4 % salen midiendo desde el mes 13. El texto que propuse en la ronda 1 omitía ese dato.
- Actual: `Suavizado exponencial simple ($\alpha$ de 0,1 a 1, el de menor error absoluto en el pasado de cada corte)`
- Nuevo: `Suavizado exponencial simple ($\alpha$ de 0,1 a 1, el de menor error absoluto desde el mes 13 hasta el corte)`

Estado del tema: OBSERVADO · 1 abierto (menor)

## Cierre final (2026-12-25, director)
Los menores de la ronda 2: aplicados con el texto exacto del verificador.

Estado del tema: APROBADO · 0 abiertos
