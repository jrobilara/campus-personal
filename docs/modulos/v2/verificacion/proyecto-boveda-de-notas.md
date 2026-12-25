# Proyecto: boveda-de-notas
Verificador distinto del autor · 2026-12-25 · método: `diseno/ENCARGO-VERIFICADOR.md` · sobre `ed11964`.

## Qué hice
Carpeta vacía y bloques tal cual. **No instalé `cryptography` 51.0.1**: corrí con la 41.0.7 del sistema (AES-GCM real) y `Argon2id` puenteado a `libargon2` del sistema, solo para la prueba. `venv` y `pip` no corridos.

| Qué | Resultado |
|---|---|
| 7 pruebas | ✅ 7 `ok` en 127 s; con `bytes(12)` en `sellar` falla la del nonce |
| crear, pisar, agregar, listar, ver, byte final y byte 20, cambiar clave, `.anterior` | ✅ corrido en una terminal de verdad (pty); mensajes iguales a los pegados; contraseña sin eco; archivo 0600 |
| Argon2id t=3, p=4, 64 MiB, sal 128, clave 256 | RFC 9106 §4 leído ✅; supera el mínimo de OWASP (19 MiB, t=2, p=1), leído |
| `Argon2id` desde 44.0.0; 51.0.1 existe, sin avisos en PyPI | leído ✅ |
| 2^32 cifrados (SP 800-38D), `AESGCM`, `getpass` | no releídos |

Contraseña olvidada: se dice en «Seguridad», que la página muestra antes de los pasos ✅. Nonce nuevo, archivo alterado detectado, nada de la contraseña en el historial ✅. Coherente con criptografía.

## Hallazgos
**H1 (menor, oficio):** `guardar` no sincroniza la carpeta: tras un corte puede volver la versión anterior aunque dijo «guardado» (no se destruye). En `s-comandos-1`, debajo de `os.replace(...)` agregar, con 4 espacios (no corrido):
```
    d = os.open(os.path.dirname(os.path.abspath(ARCHIVO)), os.O_RDONLY)
    os.fsync(d)
    os.close(d)
```
**H2 (menor):** `amenazas.md`, que el lector escribe primero, no lista el olvido. En `s-amenazas`, actual: «que te cambien el archivo por una versión vieja tuya» → «que olvides la contraseña (las notas se pierden, sin recuperación); que te cambien el archivo por una versión vieja tuya».

Estado del proyecto: OBSERVADO · 2 abiertos (0 graves, 0 medios, 2 menores)

## Cierre de ronda 2
Sobre `58abf48`. H1 y H2: **cerrados**. Bloques sacados con `textoCorto`: el `guardar` nuevo quedó bien sangrado y crear, agregar, ver, alterar y cambiar clave corrieron en una terminal de verdad con los mismos mensajes (misma salvedad: `cryptography` 41 y Argon2id de `libargon2`). Las 7 pruebas no se repitieron: no usan `guardar` y `nucleo.py` no cambió. El corte de luz no se simuló.

Estado del proyecto: APROBADO · 0 abiertos
