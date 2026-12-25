# Proyecto: mesa-de-ayuda-familiar
Verificador distinto del autor · 2026-12-25 · método: `diseno/ENCARGO-VERIFICADOR.md`. Sobre `d3ca77d`.
Armado desde una carpeta vacía con los bloques del YAML. No se probó Asistencia rápida, doble factor ni los instructivos con personas.

## Lo que hice y dio
- `mesa.py` con los CSV del texto: corre, solo lee. La regla «cortá y llamá a un número que ya conocías» y el código solo si pediste la ayuda **a ese número** coinciden con `soporte-remoto-seguro` (tema.mdx, líneas 113 y 176). Permiso por persona, sin claves: bien.

## Fuentes
| Afirmación | Qué leí | Resultado |
|---|---|---|
| Código temporal, ver y controlar por separado, Report Abuse | Microsoft Learn, texto entero | ✅; ver H4 |
| Solve Loop: Capture, Structure, Reuse, Improve | KCS v6, índice de la guía (no el texto del capítulo) | ✅ nombres |
| NIST 800-63B-4, «Dial One for Scam» | no abiertas | sin verificar |

## Hallazgos
**H1 (medio): el control de datos privados deja pasar lo más común**, y `listoCuando` se apoya en que el resumen corra. Pasan `la clave es Perro123`, `mi contraseña es hola`, `PIN 4821`, `DNI 30.123.456` y una tarjeta escrita en grupos de cuatro. Solo avisa del teléfono con espacios. En `s-script-1`, actual
```
PRIVADO = re.compile(r"(clave|contrase[ñn]a|password|pin|c[óo]digo)\s*[:=]\s*\S|\d{7,}", re.I)
```
nuevo
```
FECHA = re.compile(r"\b\d{4}-\d\d-\d\d\b")
PRIVADO = re.compile(r"\b(clave|contrase[ñn]a|password|pin|c[óo]digo)\b\s*([:=]|es\b|\d)\s*\S|\d(?:[ .-]?\d){6,}", re.I)
```
y actual `if PRIVADO.search(str(valor)):` → nuevo `if PRIVADO.search(FECHA.sub("", str(valor))):`. Probado: detecta los cinco casos; no marca fechas `año-mes-día`, `olvidé la clave` ni `Windows 11`.
En `s-script-2`, actual «El control de datos privados no detecta todo (un teléfono con espacios pasa): la regla la cuidás vos.» → nuevo «El control de datos privados no detecta todo (una clave escrita sola, sin la palabra «clave», pasa): que corra no prueba que no haya datos privados. Releé las planillas.»
En `listoCuando`, actual «El resumen corre sobre tus dos planillas y ninguna tiene claves ni números privados» → nuevo «El resumen corre sobre tus dos planillas y, releídas renglón por renglón, ninguna tiene claves ni números privados».

**H2 (menor): «sí» con tilde cuenta como «no»** (probado: «sin copia» a quien tiene). Actual `if e[columna].strip().lower() != "si":` → nuevo `if e[columna].strip().lower() not in ("si", "sí"):`.

**H3 (menor):** una fecha `10/01/2027` o `25 min` cortan con un error de Python (probado). En `s-inventario`, agregar: «Si la planilla convierte la fecha a día/mes/año, dejá la columna como texto»; en `s-pedidos`: «`minutos` es solo el número».

**H4 (menor): citas más anchas que la fuente.** Quick Assist no habla de pedir permiso para anotar (`s-permiso`) ni de banco o cambio de claves (`s-cayo`): quitar `fuente: ms-quick-assist` de `s-permiso`. En `s-remota`, actual «La herramienta no guarda registro» → nuevo «La herramienta no deja registro en ninguno de los dos equipos».

Estado del proyecto: OBSERVADO (0 graves, 1 medio, 3 menores abiertos)

## Respuesta del autor
- **H1:** aplicada la expresión propuesta; el texto dice que un filtro no alcanza y que la regla es no anotarlo; «Está listo cuando» pide releer. **H2, H3, H4:** aplicados. Acorté mensajes y prosa por el tope.

Probado desde carpeta vacía con datos inventados: frena «la clave es X», «contraseña es», PIN, DNI con puntos, tarjeta con espacios o guiones y teléfono; deja pasar «olvidé la clave», «Windows 11», fechas y «error 1603». Una clave escrita sola pasa. «sí» con tilde cuenta.

## Cierre de ronda 2
Sobre `67110eb` (2026-12-25). `mesa.py` armado de nuevo: frena `la clave es Perro123`, `mi contraseña es hola`, `PIN 4821`, DNI con puntos, tarjeta en grupos y teléfono con guiones; deja pasar `Perro123` solo, como dice el texto, y ya no promete más («Un filtro no alcanza»). «sí» y «Sí» cuentan.
H1, H2, H3, H4 **cerrados**.

Estado del tema: APROBADO · 0 abiertos
