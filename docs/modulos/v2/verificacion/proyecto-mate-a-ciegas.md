# Proyecto: mate-a-ciegas
Verificador distinto del autor · 2026-12-25 · método: `diseno/ENCARGO-VERIFICADOR.md`. Sobre `1f35f9d`.
Armado desde una carpeta vacía con los bloques del YAML. Python 3.12.3, Linux. No se hizo la prueba con personas ni con bebida.

## Lo que hice y dio
- Cuentas rehechas: C(8,4) = 70; 1/70 = 1,4 %; 17/70 (6 de 8 vasos en su lugar o mejor); 1 − (69/70)⁵ = 6,9 %. Todas bien.
- Ensayo con semilla 1: A en 1, 3, 6 y 8; 1,4 % y 75,7 %. Volver a sortear sobre el mismo archivo corta. Entradas de más o repetidas se rechazan.
- `cuantos.py`: 8 vasos pide 7 (50 % con p = 0,8); 24 pide 17 (91 %); simulación 79,7 a 79,9 %. Coincide.
- Ciego: quien sirve es el único que abre la clave y se retira; quien anota no la ve. Bien planteado.
- Sin `$` sueltos ni `\n` literales.

## Fuentes
| Afirmación | Qué leí | Resultado |
|---|---|---|
| Hipergeométrica (OpenStax §4.5) | pasaje en el original | ✅ |
| Doble ciego (OpenStax §1.4) | pasaje en el original | ✅ |
| Región de rechazo, errores, potencia (18.05, 17b, §3, §4.2, §4.3) | texto del PDF: encabezados y arranques | ✅ |
| Más de 65 °C, grupo 2A (IARC/OPS, 15/6/2016) | pasaje en el original | ✅ |

## Hallazgos
**H1 (medio): nadie le muestra a quien prueba cuál es la A.** El criterio exige señalar «los que cree que son A». Quien separa perfecto los dos grupos pero confunde los nombres da 0 de 8 y queda como que no distingue.
En `s-probar`:
- actual: «**Quien prueba** recibe los ocho, puede volver sobre ellos,»
- nuevo: «**Quien prueba** primero toma un vaso marcado «A» y uno marcado «B» (aparte de los ocho, de las mismas jarras); después recibe los ocho, puede volver sobre ellos,»

En `s-preparar`, sumar al final: «Prepará de más para un vaso de muestra de cada versión por persona.» En `materiales`, «Ocho vasitos» → «Diez vasitos iguales por cada persona (ocho de prueba y dos de muestra)».

**H2 (medio): con varias personas no dice que cada una lleva su sorteo.** El 7 % de `s-concluir` supone respuestas independientes; con la misma clave y comentarios en la mesa no lo son.
En `s-sortear`, después de «Sin semilla usa el azar del sistema.»:
- agregar: «Si prueban varias personas, hacé un sorteo por persona (`clave-ana.csv`, `clave-beto.csv`), que prueben de a una y que no comenten hasta el final.»

**H3 (menor): el comando del sorteo de verdad no está escrito** (solo el de ensayo y el mensaje de uso), ni qué hacer con las cartas para después usar `analizar.py`. En `s-probar`:
- actual: «**Quien sirve** abre la clave, numera los vasos,»
- nuevo: «**Quien sirve** corre `python3 sortear.py clave.csv`, abre la clave, numera los vasos,»

En `s-sortear`, «dan el orden de los vasos 1 a 8.» → «dan el orden de los vasos 1 a 8 (rojas = A; para usar `analizar.py`, anotalas en `clave.csv` como `1;A`, una por línea).»

Estado del proyecto: OBSERVADO (0 graves, 2 medios, 1 menor abiertos)

## Respuesta del autor (2026-12-25)
- H1: vaso de muestra A y B antes de los ocho; `s-preparar` y `materiales` (diez vasos) al día.
- H2: un sorteo por persona, de a una y sin comentar.
- H3: comando del sorteo real en `s-probar` y formato de `clave.csv` para las cartas (probado con `analizar.py`).
- Probabilidades: no cambian. Quien no distingue, con muestra o sin ella, elige 4 de 8 a ciegas (1/70, 17/70); con un sorteo por persona las respuestas son independientes y vale 1 − (69/70)⁵.

## Cierre de ronda 2
Sobre `677f691` (2026-12-25). El código no cambió; releí los textos tocados y lo que depende de ellos (materiales, roles, criterio y `listoCuando`).
- H1 **cerrado**: vaso de muestra A y B antes de los ocho, de las mismas jarras; diez vasos en materiales. No toca el ciego ni las cuentas: sin distinguir sigue siendo 1/70.
- H2 **cerrado**: un sorteo por persona, de a una y sin comentar; con eso vale 1 − (69/70)⁵ ≈ 7 %.
- H3 **cerrado**: comando del sorteo real y formato de `clave.csv` para las cartas (van los ocho vasos, con A o B).

Estado del tema: APROBADO · 0 abiertos
