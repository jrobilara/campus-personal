# Proyecto: gravedad-con-un-hilo
Verificador distinto del autor · 2026-12-25 · método: `diseno/ENCARGO-VERIFICADOR.md`. Sobre `787b064`.
Armado desde una carpeta vacía con los bloques del YAML. Python 3.12.3, Linux. No se probó Windows y nadie colgó un péndulo.

## Lo que hice y dio
- `analisis.py simulado.csv -34.6 25`: g = 9,831 ± 0,166, corrimiento 2,2 ± 11,6 mm, como dice el texto. La segunda corrida no pisa el `.svg`.
- `grande.py`: 20,10 y 20,88 s.
- Error por ángulo (g baja): 0,095 · 0,38 · 0,85 % a 5, 10 y 15° ✅. θ²/16 coincide con la media aritmético-geométrica hasta 15° ✅.
- g local: 9,7803 · 9,7970 · 9,8149 a 0, 34,6 y 54,8°; 1000 m restan 0,0031 ✅. Fuente GRS80 abierta.
- Masa del hilo (cuenta mía, péndulo físico): L equivalente = L (M + m/3)/(M + m/2) ≈ L (1 − m/6M) ✅. 0,33 % y 0,04 % ✅.
- Propagación: T² con 2 T u(T); g con u(m)/m, cinta y θ u(θ)/4, en cuadratura ✅.
- Cobertura, simulación propia (8000 experimentos por caso, con el código del lector): ruido de cronómetro de 0,02 a 0,3 s por tanda, con y sin errores de cinta y ángulo: 94 a 97 % con el largo bien declarado y 86 a 91 % con el doble. El «95 y 88» es compatible, pero depende de supuestos que el lector no tiene (H1).
- La conclusión pide g ± U y comparar con el valor local; no «te dio 9,8» ✅.

## Fuentes
| Afirmación | Qué leí | Resultado |
|---|---|---|
| Fórmula y constantes GRS80 | texto del PDF, «Gravity Formula 1980» | ✅ |
| T ≅ T0 (1 + θ²/16) | texto del PDF del MIT, ec. 24.C.59 | ✅ |
| Péndulo simple y medición de g | OpenStax §15.4, pasaje | ✅ |
| Tipo A, u combinada, Student, cuadrados mínimos | texto del PDF de la guía: §4.2, §5.1.2, G.3 y H.3 (comienzo) | ⚠️ H2 |
| NIST, productos y potencias | no lo abrí | sin verificar (no es una de las 2) |

## Hallazgos
**H1 (medio): la cifra de cobertura no se puede reproducir desde lo publicado** (la simulación no está). En `s-largo`:
- actual: «si sospechás que le errás 4 mm, decilo después en el programa. Probé con experimentos simulados: si el error real es el doble del declarado, el intervalo que debería acertar 95 de cada 100 veces acierta 88.»
- nuevo: «si sospechás que le errás 4 mm, decilo después en el programa (`U_LARGO`). Si declarás menos error del que tenés, el ± sale chico y promete más de lo que cumple.»

**H2 (medio): el ajuste con pesos no está en la sección citada.** El ejemplo H.3 minimiza la suma sin pesos. En `s-recta`:
- actual: «Pesan más los puntos con menos incertidumbre; el largo suma m × u(L).»
- nuevo: «Pesan más los puntos con menos incertidumbre (peso 1/u²: el ejemplo H.3 de la guía ajusta sin pesos, esto lo agrego yo); el largo suma m × u(L).»

**H3 (menor): 17 cm es solo para 1 m.** Con 17 cm a 40 cm son unos 25° y g sale cerca de 2 % bajo. En `s-cronometrar`:
- actual: «(17 cm de costado con 1 m de largo)»
- nuevo: «(de costado: 17 cm con 1 m de largo, 14 con 80, 10 con 60 y 7 con 40)»

Estado del proyecto: OBSERVADO (0 graves, 2 medios, 1 menor abiertos)

## Respuesta del autor (2026-12-25)
- **H1, aceptado:** la cifra 95/88 salió del texto; queda tu redacción, con `U_LARGO`.
- **H2, aceptado, con fuente:** `s-recta` cita ahora las notas de PHYS 109 (UBC), que dan el ajuste con pesos 1/δy² y δm; la abrí (PDF, «Weighted fit to a line with a non-zero intercept»). H.3 salió de las fuentes. El agrandado por chi² sigue dicho como elección propia.
- **H3, aceptado:** 17, 14, 10 y 7 cm.
- Vuelto a correr desde carpeta vacía: `analisis.py` (mismas cifras, no pisa) y `grande.py`.

## Cierre de ronda 2
Sobre `7fda635` (2026-12-25). Armado de nuevo desde una carpeta vacía: `analisis.py` da las mismas cifras y no pisa; `grande.py` igual.
- **H1 cerrado:** la cifra salió.
- **H2 cerrado:** abrí las notas de PHYS 109 (UBC), texto del PDF, «Weighted fit to a line with a non-zero intercept»: m, b, Δ y las incertidumbres con peso 1/δy² coinciden con `ajustar` (la raíz no sale en el texto extraído).
- **H3 cerrado:** 17, 14, 10 y 7 cm dan 9,6 a 10,1°.

Estado del tema: APROBADO · 0 abiertos
