# FUENTES — Proyectos de inteligencia artificial

- Escritor: v2-proyectos-ia · Fecha: 2026-12-25
- Todo el código publicado se extrajo del YAML a una carpeta vacía y se corrió con Python 3.12.3 en Linux (x86-64, 8 núcleos), solo biblioteca estándar. Nada se probó en Windows.
- Los tiempos son de esa PC. Las horas son estimación propia, sin cronometrar con un lector.

## el-arbol-que-adivina

| # | Afirmación clave | Dónde | Fuente (id) | Ubicación | Cómo |
|---|---|---|---|---|---|
| 1 | Datos de 344 pingüinos, licencia CC0 | s-datos | palmer | License | página abierta y CSV bajado (15241 bytes) |
| 2 | Impureza de Gini; árbol mínimo es NP-difícil, se crece en forma voraz | s-gini, s-crecer | cornell17 | Gini impurity | texto de la página |
| 3 | Sorteo con reposición; bosque aleatorio | s-bosque | cornell18 | Bagging, Random Forest | texto de la página |
| 4 | Limitar la profundidad evita sobreajuste | s-hondo | skl-arbol | 1.10.5 | WebFetch, cita literal |

- Números: salida de la corrida. El plan pedía scikit-learn: se reescribió en Python puro; la versión con biblioteca quedó en `seguir`, sin probar.
- ISLR cap. 8 (candidata del plan) no se usó: no se abrió.
- Temas del plan: todos existen.
