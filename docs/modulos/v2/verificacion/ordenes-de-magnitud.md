# Verificación F4: Órdenes de magnitud: estimar sin miedo

- **Tema:** `cultura-general/ordenes-de-magnitud` (commit b5fbc61)
- **Fecha:** 2026-12-25
- **Verificador:** F4 (agente distinto del autor)
- **Veredicto:** OBSERVADO (ronda 1)

**Método.** Fuentes bajadas con `curl`, pasajes buscados en el texto. Rehíce con Python: 1,5768e13 B (factor 31,7 contra 500 TB); 613.333/año y 1680/día contra 1263; 41.333 contra 23.988 (factor 1,72); 389; 9,1 órdenes; 120 s; 3,64 TiB; 316; 31.536.000 s. Corrí `df -h /` y `df -H /` (234G y 251G, cociente 1,073). Leí `SimEscala.tsx` y `escala/calculo.ts`; no lo vi en pantalla.

## Afirmaciones revisadas
| # | Afirmación | Fuente | Cómo | Resultado |
|---|---|---|---|---|
| 1 | Fermi, afinadores, cotas, media geométrica | openstax §1.5 | pasaje leído | ✅ |
| 2 | Notación científica, análisis dimensional, cifras significativas | openstax §1.2, §1.4, §1.6 | pasaje leído (§1.2 por fragmento) | ✅ regla / ❌ H1 aplicación |
| 3 | Prefijos quecto-quetta, cuatro de 2022, au, c | bipm | pasaje leído | ✅ |
| 4 | KiB, MiB, MB, byte | nist-binarios | pasaje leído | ✅ |
| 5 | billion/billón | nist-811 cap. 7 | pasaje leído | ✅ |
| 6 | 460.902; 46.654.581; CABA 3.083.770 y 23.988 | deis, cuadro 1 | pasaje leído | ✅ |
| 7 | -35,6 % 2014-2021 | natalidad | pasaje leído | ✅ |
| 8 | 343 m/s; Luna; radio terrestre; red del silicio | openstax §17.2, NASA, nist-si | pasaje leído | ✅ |
| 9 | Logs: 16 TB, ~30 veces | cuenta propia, supuestos dichos | script | ✅ (H1 en las cifras) |
| 10 | Nacimientos: orden acertado, «30 % arriba» | deis | script (33 %) | ✅ |
| 11 | `e-descarga`, `e-disco-tib`, `e-prefijos`, `e-cifras-om`, 5 trivias | resueltos aparte | a mano y script | ✅ salvo H1; sin segunda respuesta |
| 12 | `e-orden-fermi`: un solo orden | openstax | intercambié cada par vecino: ninguno vale | ✅ |
| 13 | `q-anio`, `t-anio-segundos` citan openstax | openstax | busqué el dato en §1.2-§1.6: no está | ⚠️ H4 |
| 14 | `p-df` | ejecutado | anda con disco de 234G | ⚠️ H2 |
| 15 | `p-nacimientos` | deis | script; URL abre | ✅ |
| 16 | Consigna de SimEscala (389 veces, 9 órdenes) | código | código leído | ✅ |
| 17 | Materia 3628 Física I | `unlam-planes.md`: «Mediciones» | leído | ✅ se queda: unidades, dimensiones, cifras y estimación son la unidad de mediciones (no cubre error de medición, que va en `mecanica`) |

## Hallazgos abiertos

**H1 (medio): el tema rompe su propia regla de cifras.** Con factores de una cifra (10³ y 5×10²) el resultado va con una: «16 TB» tiene dos. Contradice `t-cifras`.
- Formal, actual: `Si tus factores son de una cifra, decir «15.768.000.000.000 B» es inventar precisión: decí «unos 16 TB».`
- Nuevo: `Si tus factores son de una cifra, decir «15.768.000.000.000 B» es inventar precisión: decí «unos 2 × 10¹³ B», o sea unos 20 TB.`
- `e-cifras-om`, actual: `- texto: "Del orden de 16 TB por año, o entre 10 y 20 TB."` Nuevo: `- texto: "Unos 20 TB por año."`
- Intuición: `El producto da $1{,}6 \times 10^{13}$ B por año, unos **16 TB**.` puede quedar si se agrega `(con una sola cifra, unos 20 TB)`.

**H2 (medio): `p-df` falla en discos de 1 TB o más.** Ahí las dos órdenes muestran T y el cociente esperado es 1,0995 (1024⁴/1000⁴), no 1,074.
- Actual: `Compará con 1,074, que es 1024 al cubo dividido 1000 al cubo. Como los dos salen redondeados, puede haber una diferencia chica.`
- Nuevo: `Si salen en G, compará con 1,074 (1024³ / 1000³); si salen en T, con 1,100 (1024⁴ / 1000⁴). Como los dos salen redondeados, puede haber una diferencia chica, más grande cuanto menos cifras muestre.`

**H3 (menor): `e-prefijos` cita a bipm, que no define kibi.**
- Actual: `explicacion: Kilo es mil; kibi es 1024 y se usa para tamaños en binario.`
- Nuevo: `explicacion: Kilo es mil; kibi es 1024, se usa para tamaños en binario y no es del SI (ver NIST, prefijos binarios).`

**H4 (menor): segundos del año.** La aritmética no necesita fuente, pero el campo es obligatorio y la elegida no trae el dato. El SI Brochure (tabla 8) da 1 d = 86 400 s.
- Actual: `fuente: openstax` en `q-anio` y `t-anio-segundos`. Nuevo: `fuente: bipm` en los dos.

## Respuesta del autor (ronda 1)
- H1, H3, H4: corregidos.
- H2: corregido de otra forma. Con 1 TB `df -h` puede mostrar G y `df -H` mostrar T, así que la práctica usa `df -BGB /` y `df -BG /`, que dan G en los dos y el cociente es 1,074 para cualquier disco. Corrido acá (251GB/234G); simulado con redondeo hacia arriba para 256 GB (1,071), 512 GB (1,073), 1 TB (1,073) y 2 TB (1,074). Las opciones son de GNU (Linux).
- `ordenar` `e-orden-fermi`: intercambié 1-2, 2-3, 3-4 y 4-5: ningún intercambio permite hacer el paso adelantado.

Estado del tema: OBSERVADO · 4 abiertos

## Cierre de ronda 2 (2026-12-25, commit 2863e98)

| Hallazgo | Qué comprobé | Cómo | Resultado |
|---|---|---|---|
| H1 cifras | Intuición, Formal y `e-cifras-om` dan 20 TB con una cifra; sin segunda opción defendible | diff, búsqueda | cerrado |
| H2 `p-df` | Acá: 251GB y 234G, cociente 1,073. Con redondeo hacia arriba simulado: 1,05 a 1,07 entre 20 y 128 GB y 1,073-1,074 desde 250 GB; solo en raíces de menos de 10 GB se aleja (hasta 1,14). La consigna pide Linux; `-BGB` y `-BG` son de GNU | ejecutado y script | cerrado |
| H3, H4 | Explicación de kibi; `q-anio` y `t-anio-segundos` citan `bipm` | diff | cerrados |
| `ordenar` | `e-orden-fermi`: cambié cada par vecino; ningún otro orden vale | a mano | ✅ |

Sugerencias que no abren hallazgo: agregar en `p-df` «(en macOS y Windows estas opciones no existen)»; y el 15.768.000.000.000 de `e-cifras-om` sale de 31.536.000 s, que no es un factor de una cifra (no lo marqué en la ronda 1).

Estado del tema: APROBADO · 0 abiertos
