# FUENTES — Refuerzo · analisis-datos
- Escritor: v2 refuerzo (letra b) · Fecha: 2026-12-24
- Solo lista lo agregado; lo de v1 sigue en `docs/modulos/v1/fuentes/`.

## limpieza-y-eda

| # | Afirmación clave (paráfrasis) | Dónde está | Fuente (id) | Ubicación exacta | Cómo la verifiqué |
|---|---|---|---|---|---|
| 1 | MCAR, MAR, MNAR (Rubin) | Profundizar, q-mnar-reconocer | vanbuuren | §1.2 | Leí la página |
| 2 | Borrado por filas: sin sesgo bajo MCAR, sesga si no; crece con diferencia y proporción | Profundizar | vanbuuren | §1.3.1 (cita a Little y Rubin) | Leí |
| 3 | Media real 84 contra 60 | Profundizar, e-media-con-faltantes-lentos | vanbuuren | cuenta propia | Python |
| 4 | Orden del flujo | e-orden-flujo-limpieza | (tema v1) | Formal, "Un orden de trabajo posible" | El criterio está fijado en el enunciado |
| 5 | Un valor fijo puede representar un faltante | q-cero-por-faltante | r4ds-faltantes | §18.2.2 | Leí la página; la cuenta 45/30 es propia |
| 6 | Vallas 1,5 IQR | q-valla-que-marca | nist-eda | §1.3.3.7 | Ya verificado en v1; números propios |
| 7 | La mediana resiste extremos | q-media-o-mediana-error-unidad | nist-ubicacion | §1.3.5.1 | Leí la página; cuenta con Python |
| 8 | drop_duplicates compara todas las columnas | q-mismo-id-distinto-valor | pandas-docs | drop_duplicates | Ya verificado en v1 |

### Fuentes agregadas
- `vanbuuren`, `nist-ubicacion`, `r4ds-faltantes`. El plan proponía Little y Rubin (libro no accesible).

### Números inventados o cuentas propias
- 180/20 tickets, 60 y 300 min, y todos los números de la trivia.

## elegir-el-grafico

| # | Afirmación clave (paráfrasis) | Dónde está | Fuente (id) | Ubicación exacta | Cómo la verifiqué |
|---|---|---|---|---|---|
| 1 | Paletas cualitativa, secuencial, divergente | Profundizar, e-paleta-sobre-bajo-promedio, q-paleta-sin-orden | wilke | cap. 4, §4.1-4.2 | Leí la página |
| 2 | 8 % / 0,5 %; divergentes rojo-verde; más de ~8 categorías, etiquetar; arcoíris no monótono | Profundizar, e-paleta-sobre-bajo-promedio | wilke | cap. 19 | Leí |
| 3 | Eje log: paso multiplicativo, razones, sin cero, rotular | Profundizar, q-recta-en-log | wilke | cap. 3, §3.2 | Leí; "recta = mismo factor" es consecuencia directa |
| 4 | Doble eje: cruce sin sentido; dos gráficos o índice porcentual | Profundizar, q-cruce-en-doble-eje | few-doble-eje | pp. 5-6 | Leí el PDF |
| 5 | Pedido y gráfico | e-parejas-pregunta-grafico | wilke | cap. 5 | Ya verificado en v1 |
| 6 | Área rellena desde cero | q-area-rellena-desde-cero | wilke | cap. 13, §13.1 | Ya verificado en v1 |
| 7 | Barras antes que torta | q-torta-ocho-parejas | wilke | cap. 10, §10.2 | Ya verificado en v1 |

### Fuentes agregadas
- `few-doble-eje` (artículo sin referato, sin marca académica). El plan proponía Cleveland y McGill 1984 (de pago, no lo abrí).

## sql-analitico

| # | Afirmación clave (paráfrasis) | Dónde está | Fuente (id) | Ubicación exacta | Cómo la verifiqué |
|---|---|---|---|---|---|
| 1 | generate_series con timestamp e intervalo; con enteros | Profundizar, q-serie-de-dias-filas, q-promedio-con-dia-faltante | pg-series | Table "Series Generating Functions" | Leí la página |
| 2 | 700 contra 1066,67 | Profundizar | (tabla del tema) | cuenta propia | Ejecutado en PostgreSQL 17.12 (contenedor descartable); la consulta publicada es la que corrió |
| 3 | Orden lógico FROM→…→LIMIT; ventanas después de HAVING | e-orden-logico-consulta, q-limit-sin-order | pg-select | Description | Leí; la posición de las ventanas sale de §7.2.5 (v1) |
| 4 | row_number, rank, dense_rank, lag, ntile | e-parejas-funciones-ventana | pg-funciones | §9.22 | Leí |
| 5 | count(*) contra count(columna) | q-count-columna-nulos | pg-agregados | §9.21 (PostgreSQL 18) | Leí la tabla de agregados en /docs/18/ |
| 6 | WHERE antes de la ventana | q-where-antes-de-ventana | pg-ventana | §3.5 | Ya verificado en v1 |

### Fuentes agregadas
- `pg-series`, `pg-select`, `pg-agregados`. El plan proponía Tanimura (libro no accesible): las cohortes quedan solo como mención, sin método.

## regresion-y-causalidad

| # | Afirmación clave (paráfrasis) | Dónde está | Fuente (id) | Ubicación exacta | Cómo la verifiqué |
|---|---|---|---|---|---|
| 1 | Simpson: la comparación se invierte al separar | Profundizar, q-simpson-por-que-se-invierte | levin-stat340 | "Simpson's paradox" | Leí la página |
| 2 | Diagrama causal; causa común; mediadora; colisionadora | Profundizar, e-parejas-roles-causales, q-filtrar-por-colisionadora, q-controlar-mediadora | hernan | §6.1-§6.3 y §7.1 | Leí el PDF (versión 19-08-2026) |
| 3 | 81/87, 192/263, 234/270, 55/80 | e-simpson-tasa-global | levin-stat340 | misma sección | Leí; recalculado con Python |
| 4 | Totales 273/350 (78 %) y 289/350 (83 %), 350 pacientes cada uno | e-simpson-tasa-global, q-simpson-por-que-se-invierte | charig | resumen (PubMed 3083922) | Leí el resumen; el texto completo no lo pude abrir |
| 5 | R² alto no garantiza ajuste; la estructura en los residuos indica que la forma se puede mejorar | q-residuos-con-curva | nist-residuos, nist-residuos-forma | §4.4.4 y §4.4.4.1 | Leí las dos páginas |
| 6 | No extrapolar | q-cual-es-extrapolar | openintro | §8.2 | Ya verificado en v1 |

### Fuentes agregadas
- `hernan`, `charig`, `levin-stat340`, `nist-residuos`, `nist-residuos-forma`. La nota de Levin llama "drugs" a los tratamientos y da 0,84 para B; el resumen de Charig dice que son cirugías y 83 %: usé 289/350 = 82,6 %.

### Números inventados o cuentas propias
- La tabla de las dos mesas de ayuda es inventada. El ejemplo de talento, suerte y capacitación es ilustrativo.
