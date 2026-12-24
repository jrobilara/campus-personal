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
| 5 | Faltante guardado como 0 | q-cero-por-faltante | emc-ds | §3.2.2 | Ya verificado en v1 |
| 6 | Vallas 1,5 IQR | q-valla-que-marca | nist-eda | §1.3.3.7 | Ya verificado en v1; números propios |
| 7 | La mediana resiste extremos | q-media-o-mediana-error-unidad | nist-ubicacion | §1.3.5.1 | Leí la página; cuenta con Python |
| 8 | drop_duplicates compara todas las columnas | q-mismo-id-distinto-valor | pandas-docs | drop_duplicates | Ya verificado en v1 |

### Fuentes agregadas
- `vanbuuren`, `nist-ubicacion`. El plan proponía Little y Rubin (libro no accesible).

### Números inventados o cuentas propias
- 180/20 tickets, 60 y 300 min, y todos los números de la trivia.
