# Proyecto: mensaje-escondido
Verificador distinto del autor · 2026-12-25 · método: `diseno/ENCARGO-VERIFICADOR.md`. Sobre `635c899`.
Armado desde una carpeta vacía copiando los bloques del YAML (extraídos por script, concatenados como dice el texto). Python 3.12.3, Pillow 13.0.0, cryptography 51.0.1, imagen sintética de 800×600. El `python3 -m venv` del sistema falló por falta de ensurepip, justo como avisa el paso: usé `--without-pip`. La clave se ingresó por `getpass` en un pseudoterminal. No se probó Windows, ni una foto de celular, ni otra persona en otra PC.

## Lo que hice y dio
Todos los pasos corren y las salidas coinciden (145 bytes, `entraban 180000`, carta con tildes y 🚂 idéntica, clave errada, foto sin mensaje, máxima 1, JPEG 95: máxima 4 y «Acá no hay un mensaje»). Los conteos de canales cambian en cada corrida, como avisa el texto. Extremos: PNG con transparencia, gris de 8 y 16 bits, imagen chica, mensaje que no entra, carta en cp1252, archivo que no existe.

## Fuentes
| Fuente | Qué miré | Resultado |
|---|---|---|
| RFC 3629 (1 a 4 bytes) | cita | ✅ |
| PNG sin pérdida | cita | ✅ |
| T.81 §4.2 | texto del PDF | ✅ |
| Pillow, calidad JPEG | resumen de la página | ✅ |
| AESGCM: nonce, InvalidTag | cita | ✅ |
| Scrypt | resumen: recomienda r=8, p=1; n entre 2¹⁴ y 2²⁰ | ✅ (2¹⁷ dentro del rango) |
| venv, PowerShell | cita | ✅ (ver H2) |

Cifrado: biblioteca reconocida, AES-GCM + scrypt, sal y nonce nuevos, la clave no se guarda. El texto dice que esconder no es cifrar. Sin datos de esta máquina en las salidas. YAML sin textos cortados.

## Hallazgos
**H1 (medio): el programa promete una capacidad que no tiene.** `preparar.py` dice `entran 179996 bytes`; una carta de 179996 da `No entra: son 180044 bytes`. Faltan los 44 de sal, nonce y etiqueta. En `s-foto`:
- actual: `print(f"{destino}: {img.width}×{img.height}, entran {img.width * img.height * 3 // 8 - 4} bytes")`
- nuevo: `print(f"{destino}: {img.width}×{img.height}, entran {img.width * img.height * 3 // 8 - 48} bytes de texto")`
- actual: «la salida fue `foto.png: 800×600, entran 179996 bytes`»
- nuevo: «la salida fue `foto.png: 800×600, entran 179952 bytes de texto` (48 menos que la capacidad: el largo, la sal, el nonce y la etiqueta que vas a ver más adelante)»

Probado: una carta de 179952 bytes entra justo.

**H2 (medio): una orden cambia la configuración del usuario de Windows de forma permanente.** En `s-entorno`:
- actual: «Si PowerShell no te deja activar: `Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser`.»
- nuevo: «Si PowerShell no te deja activar: `Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope Process`, que vale solo para esa ventana.»

(La doc de venv usa `CurrentUser`; `-Scope Process` es de oficio y no se probó en Windows.)

**H3 (menor): puntuación doble.** En `s-cifrar`: actual «(128 MiB; 1,9 s en la prueba),, así probar claves sale caro»; nuevo «(128 MiB; 1,9 s en la prueba), así probar claves sale caro».

**H4 (menor): la transparencia y los 16 bits se pierden sin avisar.** Un PNG transparente muestra el color escondido bajo lo transparente; uno gris de 16 bits sale **todo blanco**. En `s-foto`, después de «los píxeles que guardás son los que vas a leer.» agregar: «Usá una foto común: el programa quita la transparencia y no sirve para imágenes de 16 bits. También quita el perfil de color, así que los colores pueden cambiar apenas respecto del original.» (lo del perfil es de oficio, no probado).

**H5 (menor): la clave se pide una sola vez al esconder.** Un error de tipeo deja el mensaje irrecuperable, y se acepta la clave vacía. En `s-leer`, antes de `if __name__ == "__main__":` agregar:
```python
def clave_nueva():
    clave = getpass("Clave: ")
    if not clave or getpass("Repetila: ") != clave:
        sys.exit("Clave vacía o distinta las dos veces")
    return clave
```
y cambiar `esconder(foto, f.read(), salida, getpass("Clave: "))` por `esconder(foto, f.read(), salida, clave_nueva())`. En `s-probar`, «Pide la clave sin mostrarla.» → «Pide la clave sin mostrarla (dos veces al esconder).» Probado: iguales, distintas y vacía.

**H6 (menor): dos errores comunes terminan en una pantalla de Python.** Carta guardada en ANSI (`UnicodeDecodeError`) y nombre mal escrito (`FileNotFoundError`). En `s-probar`, al final agregar: «Si sale `UnicodeDecodeError`, la carta no quedó en UTF-8: guardala de nuevo eligiendo esa codificación. `FileNotFoundError` es un nombre de archivo mal escrito.»

Estado del proyecto: OBSERVADO (0 graves, 2 medios, 4 menores abiertos)

## Cierre de ronda 2
Sobre `bec87cf` (2026-12-25). Armado de nuevo desde una carpeta vacía y corrido: `entran 179952 bytes de texto`; 179952 entran justo y 179953 no; 145 bytes, lectura, clave errada, claves distintas o vacías, máxima 1 y JPEG 95 dan lo que dice el texto. Windows sin probar.
`-Scope Process`: leído en la doc de Microsoft (Set-ExecutionPolicy): «Affects only the current PowerShell session», se borra al cerrarla; una directiva de grupo se impone. ✅ `python`/`python3`: coherente (explicado en `s-entorno`).
H1 a H6: **cerrados**.

**H7 (menor, nuevo): `s-leer` ya no dice a qué archivo agregar el código.** actual «Al final, agregá:»; nuevo «Sumá a `esconder.py`:» (el detalle queda en 1197 caracteres, tope 1200).

Estado del proyecto: OBSERVADO (0 graves, 0 medios, 1 menor abierto)

## Cierre final (2026-12-25, director)
Los hallazgos menores de la ronda 2: aplicados con el texto exacto del verificador.

Estado del proyecto: APROBADO · 0 abiertos
