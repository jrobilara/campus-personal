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

Estado: CON HALLAZGOS · 2 abiertos
