# Verificación F4: Criptografía: esconder, firmar y comprobar

- **Tema:** `redes-seguridad/criptografia` (commit 31d1fda)
- **Fecha:** 2026-12-24
- **Verificador:** F4 (agente distinto del autor)
- **Veredicto:** OBSERVADO

**Método.** Originales pedidos con WebFetch (frase literal corta); PDF (Boneh-Shoup 0.6, IR 8547, SP 800-38D, FIPS 186-5, DH 1976, RSA 1978) pasados a texto con `pdftotext`. Cuentas recalculadas con Python; ejercicios y trivia contestados y luego contrastados. El código de Profundizar, extraído del MDX y corrido con Node 24.22.3: salida idéntica a la publicada. `SimCripto` y sus cuentas leídos en `src/simuladores`; no visto en pantalla. Sin build.

## Vigencias
- **IR 8547 final, octubre de 2026:** ✅ csrc.nist.gov: final, 27/10/2026. §4.1, tablas 2 y 4: ECDSA, EdDSA, RSA, DH/ECDH "Deprecated after 2030, Disallowed after 2035". §4.1.3: los simétricos aprobados de 128 bits o más "are believed to meet" la categoría 1. La prosa no dice "octubre" (H5).

## Afirmaciones revisadas
| # | Afirmación | Fuente | Ubicación | Resultado | Nota |
|---|---|---|---|---|---|
| 1 | Kerckhoffs: el método no necesita ser secreto | kerckhoffs | principio 2 | ✅ | pasaje leído |
| 2 | Base64 no da confidencialidad | rfc4648 | §12 | ✅ | pasaje leído |
| 3 | DES 56 bits quedó corto; retirado en 2005 | boneh-shoup; fips46 | §4.2.2; ficha | ✅ | pasaje leído |
| 4 | AES: bloque 128, claves 128/192/256 | fips197 | ficha | ✅ | pasaje leído |
| 5 | ECB deja ver patrones | boneh-shoup | §4.1.4, fig. 4.5 | ✅ | pasaje leído |
| 6 | AEAD junta confidencialidad e integridad | boneh-shoup | cap. 9 | ✅ | verificado por índice (§9.1, §9.5), no releí el texto |
| 7 | Repetir IV en GCM permite falsificar | sp38d | §8, apéndice A | ⚠️ | cierto e incompleto: H2 |
| 8 | Preimagen y colisiones; cumpleaños 2^128 | boneh-shoup | §8.11.1, §8.3 | ✅ | índice y encabezados; cuenta de oficio |
| 9 | HMAC para clave compartida | rfc2104 | §1-§2 | ✅ | pasaje leído |
| 10 | Sal, hash lento, 15/8, lista de filtradas, sin composición ni rotación, guardar costo | sp63b | §3.1.1.2 | ✅ | pasaje leído |
| 11 | La sal obliga a atacar cuenta por cuenta | boneh-shoup | §18.4.1 | ✅ | pasaje leído |
| 12 | SHA-256 es demasiado rápido; OWASP 19 MiB, 2, 1 | owasp-claves | Argon2id | ✅ | pasaje leído |
| 13 | RFC 9106: 2 GiB/1/4 y 64 MiB/3/4 | rfc9106 | §4 | ✅ | pasaje leído |
| 14 | Logaritmo discreto difícil | boneh-shoup | §10.4-10.5 | ✅ | pasaje leído |
| 15 | Miller-Rabin; DSA ya no genera firmas | fips186 | B.3, introducción | ✅ | pasaje leído |
| 16 | Diffie-Hellman 1976; intermediario | dh76; boneh-shoup | §10.7 | ✅ | DH fragmentos; §10.7 por índice |
| 17 | RSA; "firmar es cifrar con la privada" solo vale para el de libro | rsa78 | artículo | ✅ | fragmentos |
| 18 | OAEP y PSS | rfc8017 | §7, §8 | ✅ | pasaje leído |
| 19 | Menos de 2048 bits no es apropiado | rfc9846 | apéndice C.2 | ✅ | pasaje leído |
| 20 | Curvas: claves más cortas | boneh-shoup | cap. 15, introducción | ✅ | pasaje leído (2^256 ≈ AES-128) |
| 21 | ML-KEM, ML-DSA, SLH-DSA, 13/8/2024 | fips203-205 | fichas | ✅ | pasaje leído |
| 22 | 2030/2035; 128 bits; harvest now | ir8547 | §4.1 | ✅ | pasaje leído |
| 23 | Grover, raíz cuadrada | boneh-shoup | §4.3.4 | ⚠️ | cierto; omite lo que el libro concluye: H3 |
| 24 | DH 23/5/6/15: A=8, B=19, clave 2 | script | — | ✅ | |
| 25 | RSA 61×53: n=3233, d=2753, 65 → 2790 → 65 | script | — | ✅ | |
| 26 | e-dh 18; e-rsa-d 27; e-diccionario 1 millón; distractores numéricos | script | — | ✅ | |
| 27 | "hola"/"holb": 129 bits | script | — | ✅ | |
| 28 | Consigna RSA, paso a 11×13 | script | — | ⚠️ | H1 |
| 29 | e-orden-firma | — | — | ✅ | 4 intercambios vecinos probados: ninguno vale |
| 30 | e-parejas, e-vf-grover, 6 trivia, caso c-claves-viejas | varias | — | ✅ | una sola respuesta defendible |

**Confusiones pedidas.** Hash, cifrado, firma, MAC y codificación quedan bien separados; contraseñas con función lenta y sal en tema, caso y trivia.

## Hallazgos abiertos

**H1 (medio): en 11 × 13 el 65 no cambia al cifrarlo.** Con e = 7, `65^7 mod 143 = 65` (punto fijo): el simulador muestra "El 65 viaja como 65", que parece que RSA no cifró. `tema.mdx`, `SimCripto modo="rsa"`:
> consigna="Con 61 × 53, anotá e, d y el cifrado de 65. Pasá a 17 × 11: ¿qué cambia y qué vuelve a salir al descifrar? Juguete: no protege nada."

(17 × 11: e = 7, d = 23, 65 → 142 → 65.)

**H2 (medio): repetir el nonce en GCM también rompe la confidencialidad.** SP 800-38D, apéndice A: el modo contador puede no dar la confidencialidad esperada en los bloques que repiten contador. "Cifrado simétrico", reemplazar la última oración por:
> Si se repite una sola vez, quien mira puede sacar información de los dos mensajes y además falsificar otros<Cita f="sp38d" loc="§8 y apéndice A" />.

`t-nonce`, dorso: "El nonce (IV). Repetirlo una vez filtra información de los mensajes y permite falsificar."

**H3 (medio): sobre AES-128 y Grover falta la mitad.** El libro citado (§4.3.4) concluye que con una computadora cuántica capaz de ese cómputo AES-128 dejaría de ser seguro, y que para resistir la búsqueda hacen falta claves de 256 bits. NIST (IR 8547 §4.1.3) lo pone en categoría 1. Agregar al final de "Poscuántico":
> No todos lo ven igual de tranquilo: Boneh y Shoup recomiendan claves de 256 bits frente a la búsqueda cuántica<Cita f="boneh-shoup" loc="§4.3.4" />. Para datos que tienen que seguir secretos muchos años, AES-256 cuesta poco más.

**H4 (menor): ubicaciones amplias.** `cap. 4` (DES) → `§4.2.2`; `cap. 8` → `§8.11.1` (preimagen) y `§8.3` (cumpleaños); `cap. 9` → `§9.1 y §9.5`; `cap. 13` → `§13.1`; `cap. 15` → `cap. 15, introducción`. La `ubicacion` del frontmatter y las filas 3, 6 y 15 de `FUENTES-redes-b.md`, igual.

**H5 (menor): fechas y datos sueltos.**
- "La guía de transición de NIST (IR 8547, final de octubre de 2026) marca…"; agregar `ubicacion: "§4.1"` a `ir8547`.
- El título "(Node 24)" → "(Node 24.7 o posterior)": `argon2Sync` no existe antes.
- `minutos: 30` es alto para unas 1300 palabras, 3 simuladores y 6 ejercicios (la fórmula da 20).

**Estado del tema: OBSERVADO** · 5 abiertos (0 graves, 3 medios, 2 menores)

## Cierre de ronda 2 (2026-12-24, `192e8e6`)
Método: diff leído; cuentas rehechas con Python; §8.11.1 y §4.3.4 del libro releídas en el texto; el YAML parsea. Sin build.

| Hallazgo | Estado | Evidencia |
|---|---|---|
| H1 RSA 11×13 | CERRADO | consigna con 17 × 11: n = 187, φ = 160, e = 7, d = 23, 65 → 142 → 65; coincide con `CLAVES_RSA` |
| H2 nonce en GCM | CERRADO | tema y `t-nonce` dicen que filtra información y permite falsificar |
| H3 AES-128 y Grover | CERRADO | el párrafo nuevo es fiel a §4.3.4 |
| H4 ubicaciones | CERRADO | secciones concretas; §8.11.1 define preimagen ("one-way") y recuerda la definición de colisiones; §8.3 cumpleaños |
| H5 fechas y datos | CERRADO | IR 8547 con "octubre de 2026" y §4.1; "Node 24.7 o posterior"; `minutos: 20` |

Hallazgos nuevos: ninguno.

**Estado del tema: APROBADO** · 0 abiertos
