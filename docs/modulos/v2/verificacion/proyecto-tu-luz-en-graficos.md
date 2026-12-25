# Proyecto: tu-luz-en-graficos
Verificador distinto del autor · 2026-12-25 · método: `diseno/ENCARGO-VERIFICADOR.md`. Sobre `1f35f9d`.
Armado desde una carpeta vacía con los bloques del YAML. Python 3.12.3, Linux. No se probó Windows ni Excel.

## Lo que hice y dio
- `luz.py` (las nueve partes pegadas) corre con las facturas inventadas: junta la estimada de mayo de 2025, pico el 2025-02-10, 11 meses +4,8 %, los cuatro archivos. Con la carpeta ya creada corta sin pisar.
- El ejemplo «julio 11,5 kWh por día, 0,8 más» sale de los datos inventados (11,55 contra 10,79).
- `1-serie.svg` mirado (convertido a PNG): se lee, eje desde cero.
- Con 12 facturas salen dos gráficos (el texto avisa que sin 13 meses no hay comparación).
- Contra `radiografia-electrica-de-tu-casa`: la cuenta de kWh/día coincide; el medidor enchufable no (H1).
- Sin `$` sueltos ni `\n` literales. No toca 220 V.

## Fuentes
| Afirmación | Qué leí | Resultado |
|---|---|---|
| Gráfico estacional (FPP3 §2.4) | pasaje en el original (HTML) | ✅ |
| Ajuste de calendario (FPP3 §3.1) | pasaje en el original | ✅ |
| Barras desde cero (Wilke §17.1) | fragmento buscado: encabezado y arranque de la sección | ✅ |

## Hallazgos
**H1 (grave, riesgo físico): manda medir con el medidor enchufable sin ningún límite.** El ejemplo del mismo paso es una estufa y las notas inventadas traen «aire nuevo»: justo lo que la radiografía prohíbe medir (estufa de más de 1.500 W, aires, hornos, termotanques, motores grandes).
En `s-conclusiones`:
- actual: «Para ponerla a prueba, medí ese aparato con el medidor enchufable o compará otro año.»
- nuevo: «Para ponerla a prueba, compará otro año. Con el medidor enchufable medí solo aparatos chicos de enchufe y con los límites de «Radiografía eléctrica de tu casa»: estufas de más de 1.500 W, aires, hornos, termotanques y motores grandes no se miden, se calculan con la chapa.»

En `seguridad`, tercer punto:
- actual: «No abras tableros ni toques la instalación de 220 V: los datos salen de la factura o de un medidor enchufable comercial.»
- nuevo: «No abras tableros ni toques la instalación de 220 V: los datos salen de la factura o de un medidor enchufable comercial, que tiene un máximo (con 10 A no midas estufas de más de 1.500 W, aires, hornos, termotanques ni motores grandes). Si la ficha o el medidor se calientan, apagá el aparato y desenchufalo; con humo o chispas no toques la ficha: cortá la llave general.»

**H2 (medio): un CSV guardado desde Excel rompe el programa sin explicar.** Con una nota acentuada en ANSI (cp1252): `UnicodeDecodeError`. En `s-tabla`:
- actual: «Creá una carpeta y adentro `facturas.csv`, con una fila por factura»
- nuevo: «Creá una carpeta y adentro `facturas.csv` (texto en UTF-8; si usás Excel, guardalo como «CSV UTF-8»), con una fila por factura»

**H3 (menor): dos caídas sin mensaje.** Archivo vacío: `IndexError`. Meses comparables con 0 kWh el año anterior: `ZeroDivisionError`. En `leer`, antes de `sep = …`: `if not texto.strip(): sys.exit("El archivo está vacío")`. En `main`, `if comunes:` → `if comunes and sum(meses[a - 1, m] for a, m in comunes):`.

Estado del proyecto: OBSERVADO (1 grave, 1 medio, 1 menor abiertos)

## Respuesta del autor (2026-12-25)
- H1: corregido en `s-conclusiones` (sin estufa como aparato a medir) y en `seguridad`, con los límites de la radiografía (partido en dos puntos por el tope de 240).
- H2: además del texto, el programa lee UTF-8 o ANSI (cp1252). Probado con un CSV en cp1252.
- H3: corregidos el archivo vacío y el año anterior en 0. Rearmado desde carpeta vacía: mismas cifras (2025-02-10, +4,8 %).

## Cierre de ronda 2
Sobre `ca66166` (2026-12-25). Rearmado desde carpeta vacía: mismas cifras (2025-02-10, +4,8 %).
- H1 **cerrado**: ningún texto manda medir un aparato que la radiografía prohíbe; el ejemplo es un televisor y los límites están en el paso y en `seguridad`. «Estufa» y «aire» quedan solo como notas de los datos inventados.
- H2 **cerrado**: CSV en cp1252 de verdad (CRLF, `sí`, `ñ`, guion largo) corre y junta la estimada.
- H3 **cerrado**: archivo vacío avisa; dos años con 0 kWh el primero ya no divide por cero.
- Fuera de lo cambiado, sin contarlo: con una sola factura ningún mes llega a 25 días y corta con `ValueError` (los materiales piden 12 o más).

**H4 (menor): falta «adaptadores», que la radiografía también prohíbe.** En `seguridad`, tercer punto:
- actual: «sin zapatillas ni alargues»
- nuevo: «sin zapatillas, alargues ni adaptadores»

Estado del tema: OBSERVADO · 1 abierto (H4, menor)

## Cierre final (2026-12-25, director)
Lo que quedaba, aplicado con el texto exacto del verificador.

Estado del tema: APROBADO · 0 abiertos
