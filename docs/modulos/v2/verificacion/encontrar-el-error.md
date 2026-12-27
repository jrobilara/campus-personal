# Verificación: Encontrar el error: depurar con método

- **Tema:** `informatica/encontrar-el-error`
- **Fecha:** 2026-12-27
- **Verificador:** agente distinto del autor

**Método.** Bajé las nueve páginas citadas y las leí como texto (MIT 6.005 caps. 11 y 19, Python 3.12, GDB, GCC 13.3, git-bisect). Extraje y corrí todo el código: Python, `pdb`, la traza, `gcc -Wall -Wextra` con y sin sanitizers, `gdb`, los hilos con `-O0` y `-O2`. Leí `SimGrafo.tsx` y calculé dónde caen sus dos primeras fallas. Probé `git bisect` en repos de juguete. No rehíce el repo de 16 versiones del texto. Sin build ni app.

| # | Afirmación | Fuente | Ubicación | Resultado | Nota |
|---|---|---|---|---|---|
| 1 | Método científico, reproducir y achicar | mit-debug | Understand…, Reproduce the Bug | ✅ | pasaje leído en el original |
| 2 | Partir por la mitad; compilador al final; prueba y "parientes" del error | mit-debug | Other tips, Fix the Bug | ✅ | pasaje leído |
| 3 | Totales 1270.0 y 1171.75; debía dar 2420,50 | código | | ✅ | salida idéntica |
| 4 | Traza de `1.250,00` | py-errores | §8.2 | ✅ | traza idéntica salvo rutas |
| 5 | `logging` y su salida | py-logging | | ✅ | nivel por defecto leído; salida idéntica |
| 6 | `pdb`: comandos y corte condicional en `total.py:5` | py-pdb | | ✅ | ejecutado: `'1.250'` dos veces |
| 7 | `gdb`: SIGFPE, `bt` en líneas 7 y 13; `division by zero` | gdb, gcc-san | 8.2 | ✅ | ejecutado |
| 8 | Carrera con `-O0` y `-O2`; heisenbug | mit-concur | Hard to Test and Debug | ⚠️ H2 | pasaje leído; ejecutado |
| 9 | `git bisect start HEAD HEAD~15`, `run`, 0, 125, 1 a 127, `reset` | git-bisect | Bisect run, Bisect reset | ✅ orden y códigos; ⚠️ H1 | pasaje leído |
| 10 | El arreglo y el `assert` | código | | ✅ | antes `AssertionError`, después pasa |
| 11 | Simulador: 8 tramos, 3 pruebas, "Probar en la mitad" | componente | | ✅ | fallas 0 y 1 en los tramos 4 y 8 (contando desde 1) |
| 12 | Ejercicios, problemas, trivia y tarjetas | varias | | ✅ | resueltos; no encontré segunda respuesta ni otro orden válido |

## Hallazgos

**H1 (medio): `git bisect` sin avisar que el árbol tiene que estar limpio.** Los cambios sin guardar viajan con cada versión que se prueba (si el archivo difiere entre versiones, git aborta) y pueden señalar un commit inocente. Lo probé: cinco commits sanos, una línea sin commitear, y `bisect run` acusó a `v2`. El mismo riesgo con `probar.py`: si está commiteado después de la versión buena, desaparece al saltar. Corrección, antes del bloque de `git bisect start`: "Antes de empezar, `git status` tiene que estar limpio: commiteá lo que tengas a medias, porque esos cambios viajan a cada versión que probás y pueden acusar a un commit inocente. Y dejá `probar.py` sin agregar a git, así está en todas las versiones."

**H2 (menor): con `-O2` no siempre da 2000000.** Lo publicado son cinco corridas, pero el texto puede leerse como que así "se arregla". En 500 corridas, 494 dieron 2000000 y 6 dieron 1000000 (gcc 13.3 convierte el bucle en una sola suma de un millón). Corrección, después de "cinco veces 2000000": "No está arreglado: el compilador juntó el millón de sumas en una sola y la ventana para pisarse quedó chiquita; repetí cientos de veces y puede salir 1000000."

## Segunda vuelta (2026-12-27): control de `e9da49f`

Leí el diff, releí el tema, volví a extraer y correr el código (Python, división por cero con sanitizers, hilos con `-O0` y `-O2`). Sin build.

| Hallazgo | Estado | Cómo lo comprobé |
|---|---|---|
| H1 árbol sin limpiar | ✅ cerrado, con resto en H3 | El aviso pide commitear antes; no manda ningún comando que pise cambios |
| H2 `-O2` | ✅ cerrado | Coincide con el ensamblado (una sola suma) y con las 6 de 500 corridas; con sanitizers me dio 1000000 |

**H3 (menor): la cita del aviso no respalda lo que dice, y el párrafo quedó en el medio.** La página de git-bisect que leí no pide árbol limpio ni dejar la prueba sin agregar; dice que es más seguro tenerla fuera del repo. Además el aviso cayó entre los dos puntos de "Con un repo de juguete… :" y su bloque de comandos. Corrección: subir el párrafo antes de "Con un repo de juguete" y dejarlo así: "Antes de empezar, `git status` no tiene que mostrar cambios sin commitear en archivos seguidos por git: viajan con cada versión que probás y pueden acusar a un commit inocente. Y dejá `probar.py` sin agregar a git, así está en todas las versiones; el manual recomienda, todavía más seguro, tenerlo fuera del repo<Cita f="git-bisect" />."

**Cierre (`ebf7d9b`).** H3 ✅ cerrado: leí el diff, el aviso va antes de "Con un repo de juguete", que vuelve a preceder al bloque, y la cita queda junto a lo que el manual recomienda.

Estado del tema: APROBADO · 0 abiertos
