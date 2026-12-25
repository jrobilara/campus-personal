# FUENTES — Proyectos de informática

- Escritor: v2-proyectos-informatica · Fecha: 2026-12-24
- Todo el código publicado se corrió en una PC con Linux (x86-64). Nada se probó en Windows ni en otro procesador.
- Los tiempos, tamaños y cantidades de bytes modificados son de esa PC y esas corridas. Las horas son estimación propia, sin haberlas cronometrado con un lector.

## mensaje-escondido

Probado con Python 3.12.3, Pillow 13.0.0 y cryptography 51.0.1, sobre una imagen sintética de 800×600 (no una foto). El código se volvió a extraer del YAML y se corrió. La clave se pasó por la entrada estándar; el pedido sin eco de `getpass` no se vio en una terminal interactiva.

| # | Afirmación clave | Dónde está | Fuente (id) | Ubicación exacta | Cómo la verificaste |
|---|---|---|---|---|---|
| 1 | UTF-8 usa de 1 a 4 bytes por carácter | s-bytes | rfc3629 | §3 | WebFetch (resumen de la página); ejemplos corridos |
| 2 | PNG no pierde información | s-foto | png | Abstract e Introduction | WebFetch |
| 3 | JPEG basado en DCT es con pérdida | s-jpeg | jpeg | §4.2 | Texto del PDF (pdftotext) |
| 4 | Calidad de JPEG de 0 a 95, por defecto 75 | s-jpeg (usa 95) | pillow | JPEG, quality | WebFetch |
| 5 | No repetir nonce; InvalidTag si cambian datos o clave; nonce de 96 bits | s-cifrar | aead | AESGCM | WebFetch |
| 6 | n, r, p de scrypt | s-cifrar | kdf | Scrypt | WebFetch; los 128 MiB son 128·r·n, cuenta propia |
| 7 | Activar el entorno en bash y PowerShell; política de ejecución | s-entorno | venv | How venvs work | WebFetch |

- Magnitudes: 2 a 4 h es la estimación del plan, para unas 100 líneas ya escritas en la guía; costo 0 (todo libre).
- Números propios: la carta de 97 bytes es inventada; 145, 180000, 591, 338349 y la máxima 1 y 4 son salida de la corrida.
- Sin fuente: que muchas aplicaciones de mensajería recomprimen las fotos (conocimiento general; el paso propone comprobarlo por el tamaño).

## Pedidos al director

- `mensaje-escondido`: el plan pone además `cultura-general/shannon` y `redes-seguridad/criptografia`, que no existen en esta rama. Se sacaron; agregarlos al integrar.
