# FUENTES — Informática (letra a: temas 1-3)
- Escritor: v2-informatica-a · Fecha: 2026-12-24
- Código ejecutado en una carpeta temporal: Python 3.12.3, gcc 13.3.0 (Ubuntu 24.04), x86-64.

## sistemas-de-numeracion
| # | Afirmación clave | Dónde está | Fuente | Ubicación exacta | Cómo se verificó |
|---|---|---|---|---|---|
| 1 | Hexadecimal: 4 bits por dígito; valor posicional | Intuición, Formal, t-hex-cuatro-bits, q-hex-ff | dive | §4.1, §4.2 | Página leída con WebFetch |
| 2 | Complemento a dos, peso negativo, negar = invertir y sumar 1, rango | Formal, t-negar-complemento, t-rango-8-bits, e-byte-con-signo, e-negar-en-bits, q-rango-16 | dive | §4.3 | Ídem |
| 3 | Desborde y regla de signos; analogía del cuentakilómetros | Intuición, Formal | dive | §4.5 | Ídem |
| 4 | int de Python sin límite de precisión; to_bytes; encode | Formal | python-tipos | Numeric Types, int.to_bytes, str.encode | Leída |
| 5 | Sin signo: módulo; con signo fuera de rango: indefinido; conversión a tipo con signo: definida por implementación | Formal, t-c-signo-ub, e-desborde-en-c | n1570 | §6.2.5 p9, §6.5 p5, §6.3.1.3 p3 | Texto del PDF (pdftotext) |
| 6 | 0.1 periódico en base 2; 3602879701896397/2^55; isclose, sum, fsum, decimal | Caso, Formal, t-decimal-desde-texto, e-comparar-flotantes, q-suma-flotante | python-flotante | cap. 15 y §15.1 | Leída; salidas propias |
| 7 | IEEE 754: campos, sesgo, casos especiales, NaN, redondeo | Formal, Profundizar, t-nan-igualdad | goldberg | Rounding Error; IEEE Standard; Special Quantities | Leídos los primeros 100 000 caracteres |
| 8 | Punto fijo | Formal | dive | §4.8 | Leída |
| 9 | numeric para montos | Formal | postgres | §8.1.2, §8.1.3 | Leída |
| 10 | BCD y paridad (detecta cantidad impar) | Formal, t-paridad-limite, q-bcd | kfupm-codigos | lección 1.7 | PDF leído |
| 11 | UTF-8 de 1 a 4 bytes, compatible con ASCII | Formal, t-codigo-vs-utf8, e-bytes-utf8, q-utf8-bytes | rfc3629 | §1, §3 | Leída |
| 12 | Little y big endian; orden de red | Formal, t-endianness, q-little | dive | §4.7 | Leída |

### Números inventados (ilustrativos)
- "Mil conceptos de $0,10". El total 99.9999999999986 es el medido.
- Demás valores: salen de ejecutar el código.

### No usadas
- Bryant y O'Hallaron (sin acceso): reemplazado por Dive into Systems.
