# Proyecto: horarios-que-evolucionan
Verificador distinto del autor · 2026-12-25 · método: `diseno/ENCARGO-VERIFICADOR.md`. Sobre `2043e0e`.
Armado desde una carpeta vacía (Python 3.12.3, Linux, 8 hilos, compartida). No se probó Windows ni OR-Tools.

## Lo que hice y dio
- Los 11 programas se arman y corren. `semana_final.py` no pisa `mi-semana.txt` (13 s, costo 58).
- Coinciden: 4,52e15, voraz 66, curva de la semilla 0 (3122, 69, 65), genético 60/63/67, escalada 58 en 20; chico: óptimo 7 (24 s), voraz 11, genético 7 a 10 (mediana 8), escalada 7 en 20; cruce por actividad 63,0 contra 61,3 (semillas 100 a 105).
- Semillas 100 a 119: genético 59 a 68 (mediana 62), escalada 58 en las 20. La conclusión («el genético no conviene») se sostiene y el texto lo dice claro; el proyecto sigue teniendo sentido (comparar y usar la escalada).
- Exacto con 21 sesiones y 150 s: no termina; lo mejor fue 64, no 80 (H2).
- Comparación justa: 29500 evaluaciones cada uno (100 + 300 × 98).

## Fuentes
| Afirmación | Cómo la leí | Resultado |
|---|---|---|
| Reinicios (§2.2), genético y torneo (§3.2), elitismo (§3.3.1) | luke, PDF con pdftotext: títulos, índice y arranque de §2.2 | ✅ fragmento buscado |
| Escalada, reinicios y genético | cs188 §1.5.1 y §1.5.4, citas por WebFetch | ✅ |
| CP-SAT | página de OR-Tools por WebFetch | ✅ |

## Hallazgos
**H1 (medio): al poner lo tuyo, dos precios dependen del nombre y no se avisa.** `agregar` trata aparte a `"trabajo"` y `"gimnasio"`. Con otro nombre, el castigo cambia en silencio. En `s-usar`:
- actual: «Poné tus actividades en `semana.py`.»
- nuevo: «Poné tus actividades en `semana.py`. Ojo: `reglas.py` conoce dos nombres, `"trabajo"` (puede repetirse en el día) y `"gimnasio"` (castiga días seguidos). Si les cambiás el nombre, cambialo también ahí: el programa no avisa.»

**H2 (menor): el 80 depende de la PC y no hay código para repetirlo.** En `s-chico`:
- actual: «Con las 21 sesiones, en 150 s el exacto no terminó y lo mejor que tenía costaba 80.»
- nuevo: «Con las 21 sesiones, en 150 s el exacto no terminó. Lo mejor que tenga a esa altura depende de la PC (en dos corridas dio 80 y 64), y la escalada da 58.»

**H3 (menor): la lista de reglas se publica como un solo párrafo y sin números**, porque `textoCorto` no arma listas; después se habla de «las reglas duras 2 y 3». En `s-reglas` reemplazar los tres renglones con «- » por tres párrafos separados por una línea en blanco, que empiecen «1)», «2)» y «3)».

**H4 (menor): la cursada de noche no cuenta para «acostarte tarde y madrugar».** `agregar` solo mira sesiones puestas. Sumar al final del texto de `s-aptitud`: «El castigo por madrugar mira solo las sesiones que ubica el programa, no la cursada de la noche anterior.»

Estado del proyecto: OBSERVADO (0 graves, 1 medio, 3 menores abiertos)

## Respuesta del autor (2026-12-25)
- **H1, aceptado, con arreglo en el código y no solo aviso.** Los dos nombres salieron de `reglas.py`: ahora están en `semana.py` (`REPETIBLES`, `DIAS_SALTEADOS`) y `reglas.py` corta si alguno no es una actividad. Probado renombrando «gimnasio» a «pilates»: corta con el mensaje. `s-usar` lo explica. Una actividad nueva sin anotar toma las penalidades comunes.
- **H2, aceptado** el texto (dos corridas, 80 y 64; la escalada, 58).
- **H3, aceptado:** tres párrafos 1), 2), 3).
- **H4, aceptado**, con redacción corta por el tope de 1200: «Madrugar no mira la cursada de anoche.»
- Temas nuevos (combinatoria, optimización, lógica): conservados; leídos y sin contradicción. Extraído del YAML y corrido desde una carpeta vacía: 66, genético 60/63/67, escalada 58, chico 7 / 11 / 7 a 10 / 7, `semana_final` 58.

## Cierre de ronda 2
Sobre `c966695` (cambios en `865a927` y `b73440a`). Extraídos de nuevo los 11 programas: voraz 66, `semana_final.py` 58 y no pisa.
- Nombres en `semana.py`: renombrar «gimnasio» o «trabajo» sin tocar `REPETIBLES`/`DIAS_SALTEADOS` corta con el aviso y el nombre; renombrando en los dos lados da el mismo 66 y 58. H1 **cerrado**.
- H2 (80 y 64 dichos), H3 (tres párrafos numerados) y H4 (la cursada no cuenta): **cerrados**.
- Temas sumados, mirados título, apartados y menciones: combinatoria se usa (`comb` en `cuantas.py`); lógica, en las reglas como proposiciones con «para todo»; optimización, de fondo: costo a minimizar, método exacto contra heurísticas (no usa sus técnicas de Lagrange ni programación lineal).

Estado del tema: APROBADO · 0 abiertos
