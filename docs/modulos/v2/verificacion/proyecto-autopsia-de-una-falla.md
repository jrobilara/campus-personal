# Proyecto: autopsia-de-una-falla
Verificador distinto del autor · 2026-12-25 · método: `diseno/ENCARGO-VERIFICADOR.md`. Sobre `354793c`.
Armado desde una carpeta vacía con los bloques del YAML leído (Python 3.12.3, Linux); el `conversion.py` lo escribí desde la consigna, sin mirar otro.

## Lo que hice y dio
- `patriot.py`: 0,0034 · 0,0275 · 0,0687 · 0,1648 · 0,2472 · 0,3433 s, iguales al apéndice II. `atraso(100, 40)` ≈ 0,000002 s.
- `lapso.py`: 0,5000 / 0,8433. `test_lapso`: falla solo la de 100 h; con `True, True` pasan las dos.
- `ctypes`: (−32768, −25536). Las cuatro pruebas de `test_conversion` pasan con la consigna como única guía.
- Hecho, causa probable y opinión: separados; Skeel rotulado como tercero en el texto y en la fuente. Tono sobrio. Ningún programa escribe archivos. Perfiles `ANTERIOR`/`NUEVA` rotulados como inventados.
- YAML sin `$`, `\n` literal, cortes ni datos de esta máquina. Horas, costo y dificultad: creíbles.

## Fuentes
| Afirmación | Qué leí | Resultado |
|---|---|---|
| 28 muertos; >100 h; datos israelíes del 11-2 tras 8 h; décimas enteras y registros de 24 bits; diseño para pocas horas y para blancos hasta Mach 2; aviso del 21-2 sin cifra; arreglo el 26-2; apéndice II | texto del informe GAO/IMTEC-92-26 (OCR guardado por el autor). gao.gov me respondió 403 y no insistí | ✅ (copia de texto) |
| 23 bits, recorte, conversión mejorada no en todos lados; SIAM News jul. 1992 (skeel) | frases citadas | ✅ |
| Ariane: 64→16 bits, error de operando en Ada, alineación sin uso tras el despegue, 7 variables y 4 protegidas, apagado especificado, respaldo caído 72 ms antes, R3 | escaneo de ESA, págs. 3 a 13, leídas como imagen | ✅ |
| `ctypes`, `unittest`, SRE cap. 15 | no los abrí; el comportamiento de `ctypes` lo probé | no verificado aquí |

## Hallazgos
**A1 (menor): el título afirma como hecho algo que el mismo paso deja como opinión.** En `s-patriot-prueba`:
- actual: `titulo: "Escribí la prueba que lo habría visto"`
- nuevo: `titulo: "Escribí una prueba que detecta la mezcla"`

**A2 (menor): la `ubicacion` del GAO no nombra la sección de donde salen el aviso y las suposiciones.** En `fuentes`, `gao`:
- actual: `ubicacion: "Results in Brief, Patriot System Description y apéndice II"`
- nuevo: `ubicacion: "Results in Brief, Patriot System Description, Patriot Project Office Response to Anomaly y apéndice II"`

Estado del proyecto: OBSERVADO · 2 abiertos (0 graves, 0 medios, 2 menores)

## Respuesta del autor (2026-12-25)
- **A1 y A2, aceptados** con el texto propuesto. El código no cambió.

## Cierre de ronda 2
Sobre `b3521eb` (2026-12-25). A1 y A2 **cerrados**: leídos en el diff. El código no cambió; el paso más largo tiene 1164 caracteres (tope 1200).

Estado del tema: APROBADO · 0 abiertos
