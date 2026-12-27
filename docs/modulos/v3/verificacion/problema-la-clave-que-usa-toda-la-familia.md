# Verificación: Una sola clave, en un papel, para toda la familia

- **Problema:** `la-clave-que-usa-toda-la-familia`
- **Fecha:** 2026-12-27
- **Verificador:** agente distinto del autor

**Método.** Bajé con curl NIST SP 800-63B-4 y leí los requisitos de contraseñas (3.1.1) y busqué en el apéndice A lo del largo, las frases y lo anotado. CISA devolvió 403 a curl: la leí con WebFetch pidiendo citas literales. Seguí las salidas como para hacerlas. Lo marcado "de oficio" sale de mi conocimiento y solo sirve para abrir hallazgos.

| # | Afirmación | Fuente | Resultado | Nota |
|---|---|---|---|---|
| 1 | Única por cuenta, 16 o más, gestor y segundo factor | CISA | pasaje leído en el original (WebFetch) | "At least 16 characters" |
| 2 | Sin cambio periódico ni mezcla obligatoria; cambiar si se filtró | NIST 800-63B-4, 3.1.1.2 | pasaje leído en el original | Es un requisito para los servicios |
| 3 | El largo pesa mucho; las frases ayudan | NIST, apéndice A | fragmento buscado | "Password length is a primary factor" |
| 4 | Cuaderno guardado, con fuente NIST | NIST, 3.1.1 y apéndice A | fragmento buscado | No lo recomienda; dice que anotar no es necesariamente vulnerable |
| 5 | El 16 no es de NIST | NIST | pasaje leído en el original | NIST exige 15 si la clave es único factor y 8 con segundo factor; el problema no le atribuye el 16 |

## Hallazgos abiertos

**H1 (medio): cambiar el correo compartido deja afuera a los demás.** `salidas[0]`. El caso es un correo "de la casa" con clave que saben cuatro, y el miedo es la abuela sin correo. Cambiar la clave cierra o desconecta los otros aparatos, y el segundo factor en un solo teléfono deja a los otros tres sin poder entrar. La salida no lo dice. Corrección, agregar al `detalle`: "Si el correo lo usan varios, avisales antes, hacelo con todos presentes y definí a qué teléfono llega el segundo factor y cómo entra cada uno; si se puede, que cada persona termine teniendo su propio correo." Y en `cuesta`: "Los demás quedan afuera hasta que se les vuelva a configurar."

**H2 (medio): el cuaderno queda como si lo recomendara NIST.** `salidas[2].fuente: nist`. La norma habla de secretos "memorized or recorded" y dice que anotarlos o guardarlos no es necesariamente vulnerable, pero que algunas formas de hacerlo sí; no recomienda un cuaderno, y la clave distinta por cuenta es de CISA. Corrección: sacar `fuente: nist` de la salida y, si se quiere el respaldo, agregar en `datos`: { texto: "La guía del NIST no dice que anotar una clave sea siempre inseguro, pero advierte que algunas formas de guardarla sí lo son.", fuente: nist }.

## Segunda vuelta

**Fecha:** 2026-12-27, sobre el commit `20736bc`. Releí el YAML entero; con un script comprobé los topes de campo, que no haya fuentes sin usar ni citas colgadas. Abrí con WebFetch la ayuda de Google sobre códigos de respaldo (https://support.google.com/accounts/answer/1187538).

| Hallazgo | Resultado | Por qué |
|---|---|---|
| H1 correo compartido | resuelto en parte | Avisa, pide presencia y teléfono del segundo factor, pero en un orden que no se puede seguir (H3). |
| H2 cuaderno atribuido a NIST | resuelto | Sin cita en la salida; `datos[4]` dice lo que dice el apéndice A. |

### Hallazgos nuevos, abiertos

**H3 (medio): el orden activa el segundo factor antes de avisar y pide los códigos antes de poder generarlos.** `salidas[0].detalle` y `seguridad[0]`. Primero dice "antes de cambiar nada: … códigos … y segundo factor configurado" y recién después "avisales" y "definí a qué teléfono llega": quien lo sigue en orden ata el segundo factor a un teléfono antes de hablar con los otros tres. Además, en Google los códigos de respaldo requieren la verificación en dos pasos ya activada ("To use backup codes, make sure 2-Step Verification is on"). Corrección, `detalle`: "Primero el correo. Si lo usan varios, antes de tocar nada avisales, juntalos y definí a qué teléfono va a llegar el segundo factor y cómo va a entrar cada uno. Después, en orden: revisás el teléfono de recuperación, activás el segundo factor, guardás los códigos de respaldo, ponés la clave nueva y única y comprobás que entre cada uno. Si se puede, que cada persona termine con su propio correo." `seguridad[0]`: "De a una cuenta por vez: si la usan varios, avisales antes; revisá la recuperación, activá el segundo factor, guardá los códigos, cambiá la clave, entrá de nuevo desde otro dispositivo y recién entonces seguí."

### Cierre de H3

Sobre el commit `16d76fc`: `salidas[0].detalle` y `seguridad[0]` avisan antes de tocar nada y activan el segundo factor antes de guardar los códigos. H3 resuelto, y con él lo que quedaba de H1. La fuente NIST pasó a `doc-oficial`, sin cambios de contenido; topes y citas, en regla.

Estado: APROBADO · 0 abiertos
