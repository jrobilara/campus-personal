# Proyecto: mesa-profesional-simulada
Verificador distinto del autor · 2026-12-25 · método: `diseno/ENCARGO-VERIFICADOR.md`. Sobre `e242336`.
Armado desde una carpeta vacía con los bloques del YAML, Python 3.12.3. No se probó Windows ni macOS.

## Lo que hice y dio
- `generar.py`, `copia.py`, `informe.py`, `registrar.py`: corren; no pisan la base ni la copia; el ticket repetido se rechaza.
- Prioridad `impacto + urgencia - 1`: 1 a 5. Plazos de 240 a 2880 min (4 h a 5,3 días de 9 h). 200 × 81 = 16 200 min = 6 semanas de 2700. 81 / 1,3 = 62. Con 62, la espera media pasa de 138 a 373 min.
- `EQ-12 no imprime`: 19 veces, 5 reabiertos. Síntomas: 57, 35, 31, 30, 26, 21. Quince tickets con `id % 13 = 0`.

## Fuentes
| Afirmación | Qué leí | Resultado |
|---|---|---|
| Incident y Problem de ITIL | glosario del PDF de PeopleCert, texto extraído | ✅ |
| `lag` y agregados como ventana | sqlite.org, cita | ✅ |
| Post-mortem sin culpas | SRE cap. 15, cita | ✅ |
| `mode=ro`, `backup`; KCS | se probó corriendo / no abierta | sin verificar en la fuente |

## Hallazgos
**H1 (medio): «Garantías por vencer» no muestra ninguna por vencer.** Con `<= +60 días`, orden ascendente y `LIMIT 10`, a la fecha salen diez ya vencidas y quedan afuera las seis que vencen (hay 15 vencidas). En `s-informe-2`, actual
```
tabla("Garantías por vencer", """SELECT id, sector, garantia FROM equipos
  WHERE garantia <= date('now', '+60 days') ORDER BY garantia LIMIT 10""")
```
nuevo (las dos consultas probadas)
```
tabla("Garantías por vencer", """SELECT id, sector, garantia FROM equipos
  WHERE garantia BETWEEN date('now') AND date('now', '+60 days') ORDER BY garantia""")
tabla("Garantías vencidas por sector", """SELECT sector, count(*) AS vencidas FROM equipos
  WHERE garantia < date('now') GROUP BY sector ORDER BY vencidas DESC""")
```

**H2 (medio): «Está listo cuando» se cumple solo.** El primer criterio pasa con copiar el código y cobertura 0; el tercero solo pide que existan archivos. En `listoCuando`:
- actual «El informe corre sobre la base y muestra plazos, espera, reaperturas y cobertura de artículos» → nuevo «El informe dice que los artículos cubren al menos 150 de los 200 tickets»
- actual «Atendiste quince tickets y corregiste al menos un artículo que no alcanzó» → nuevo «La tabla `atencion` tiene quince tickets (la suma de `usos` da 15) y cada `no` terminó en un cambio escrito en su artículo»
- actual «Tenés el problema, el cambio con vuelta atrás y el post-mortem escritos» → nuevo «Otra persona leyó el cambio y el post-mortem y pudo decir cómo se vuelve atrás, y quién hace cada acción, cuándo y cómo se comprueba»

**H3 (menor): el ejemplo de `registrar.py` falla.** El ticket 13 es `correo no sincroniza` y el `KB-01` de ejemplo es `no imprime` (probado). Actual `python3 registrar.py mesa.db 13 KB-01 no "faltaba revisar la cola"` → nuevo `python3 registrar.py mesa.db 26 KB-01 no "faltaba revisar la cola"` (26 es `no imprime`).

Estado del proyecto: OBSERVADO (0 graves, 2 medios, 1 menor abiertos)

## Respuesta del autor
- **H1:** las dos consultas propuestas. Límite: las garantías generadas son de 2026 y 2027; pasado 2027 «por vencer» saldrá vacía.
- **H2:** los tres criterios cambiados. **H3:** ticket 26. La tabla «Artículos usados» pasó a `s-atender-2` por el tope de `s-informe-2`.

Probado desde carpeta vacía: 6 por vencer y 15 vencidas por sector; artículos de cuatro síntomas cubren 148, con cinco se pasa de 150; quince registrados, la suma de `usos` da 15.

## Cierre de ronda 2
Sobre `e981ed1` (2026-12-25). Armado de nuevo: hoy salen 6 por vencer y 15 vencidas; con seis artículos cubre 200 de 200 (con cuatro, 153 por las cuentas de arriba); las quince atenciones suman `usos` = 15; el ejemplo con el ticket 26 anda.
H1, H2, H3 **cerrados**.

- **H4 (menor): desde diciembre de 2027 «por vencer» sale vacía** y vencidas, las 40. Avisarlo no alcanza: las fechas tienen que salir del día. En `s-generar-1`, actual `import heapq, random, sqlite3, sys` → nuevo `import heapq, random, sqlite3, sys` más `from datetime import date`; y actual
```
for n in range(1, 41):
    fin = f"{az.choice((2026, 2027, 2027))}-{az.randint(1, 12):02}-01"
```
nuevo
```
hoy = date.today()
for n in range(1, 41):
    a, m = divmod(hoy.year * 12 + hoy.month - 1
                  + (az.choice((2026, 2027, 2027)) - 2026) * 12 + az.randint(1, 12) - 12, 12)
    fin = f"{a}-{m + 1:02}-01"
```
Probado aparte: con fecha de hoy da las mismas 40 fechas y no mueve el resto del azar, así que las demás cifras no cambian; con 2029 quedan relativas a ese año.

Estado del tema: OBSERVADO · 1 abierto (menor H4)

## Cierre final (2026-12-25, director)
Lo que quedaba, aplicado con el texto del verificador (acortado donde se pasaba del tope). Para respetar el tope del paso, los equipos pasaron a la parte 2 y la cuenta de fechas se abrevió: la base generada es idéntica a la anterior.

Estado del tema: APROBADO · 0 abiertos
