# Verificación F4: Forensia digital: juntar evidencia sin arruinarla

- **Tema:** `redes-seguridad/forensia-digital` (commit 71c281c)
- **Fecha:** 2026-12-24
- **Verificador:** F4 (agente distinto del autor, Sonnet 5.6)
- **Veredicto:** OBSERVADO (ronda 2; ver el cierre). Sin graves.

**Método.** Leídos o buscados en el original: RFC 3227 (leída), NIST SP 800-86 y 800-61r3, SWGDE 17-F-002 y 20-F-005, Wei et al., man fstrim e inode(7), Anderson cap. 26, revisión de la British Library, Resolución 232/2023 (anexo), fichas de argentina.gob.ar de la 232 y la 117/2025, y texto actualizado del Código Penal en argentina.gob.ar. CISA: fragmentos por WebFetch. La URL citada de la Ley 26.388 (servicios.infoleg) me respondió 403 y no la esquivé. No consulté el Boletín Oficial. Los tres bloques bash y la variante de `p-imagen-juguete` corridos sin sudo sobre archivos de prueba. SimCripto leído en el componente: la consigna se contesta con el estado inicial y editando los textos. No hay pasos para atacar ni evadir; la práctica es sobre archivos, pendrive y máquina virtual propios.

## Afirmaciones revisadas

| # | Afirmación | Fuente | Ubicación | Resultado | Nota |
|---|---|---|---|---|---|
| 1 | Evidencia digital y forensia | nist-800-86 | §3 | ⚠️ | ver H4 |
| 2 | Orden de volatilidad (7 niveles) | rfc3227 | §2.1 | ✅ | pasaje leído |
| 3 | No trabajar sobre el original; notas y UTC | rfc3227 | §2 | ✅ | pasaje leído |
| 4 | No apagar hasta recolectar; riesgo al desconectar; privacidad | rfc3227 | §2.2, §2.3 | ✅ | pasaje leído |
| 5 | Apagar solo si no se puede desconectar | cisa-ransomware | guía web | ✅ | fragmento (WebFetch) |
| 6 | Disco cifrado | anderson | §26.5.1 | ✅ | pasaje leído |
| 7 | Decidir por riesgo y procedimiento; preservar por defecto | nist-800-86 | §3.1.3, §3.1.2 | ✅ | pasaje leído |
| 8 | Cadena de custodia | rfc3227 | §4.1 | ✅ | pasaje leído |
| 9 | Lógica vs imagen; un bit cambia el hash; MD5 y SHA-1; tiempos de archivo; archivo borrado | nist-800-86 | §4.2.1-§4.2.3, §4.1.3 | ✅ | pasaje leído |
| 10 | Bloqueador; verificación incompleta; algoritmo aprobado | swgde-adq | §7 a §9 | ✅ | pasaje leído |
| 11 | ctime; TRIM | man-inode, man-fstrim | | ✅ | pasaje leído |
| 12 | Garbage collection puede volver irrecuperable | swgde-movil | "estado sólido" | ⚠️ | ver H3 |
| 13 | El SSD puede conservar copias viejas | wei | resumen, §1 | ✅ | pasaje leído |
| 14 | SP 800-61r3, funciones, RS.AN-06/07, RS.MI-01 | nist-800-61 | §2.1 | ✅ | pasaje leído |
| 15 | Registros borrados; punto de entrada incierto | bl-informe | pp. 6 y 8 | ✅ | pasaje leído |
| 16 | Informe reproducible con herramientas, hashes e interpretación | rfc3227 | §3.1 | ⚠️ | ver H5 |
| 17 | Art. 153 bis, incorporado por Ley 26.388 art. 5 | ley-26388 | | ✅ | pasaje leído (Código Penal actualizado en argentina.gob.ar) |
| 18 | Res. 232/2023: 1.2 (PFA, GNA, PSA, PNA), 3.3, 5.10 | res-232 | | ✅ | pasaje leído; vigencia, ver H6 |
| 19 | Bloques bash: hash `543615c75ef7`, ctime actual, grep = 1 | corrida | | ✅ | salidas iguales a las descriptas |
| 20 | 02:15 UTC del 10 = 23:15 del 9 | cálculo | | ✅ | |

**Práctica.** Claves coincidentes. `e-reloj-adelantado`: 60 s (errores 190 y 320 bien). `e-orden-volatilidad` y `e-orden-imagen`: probé cada intercambio de vecinos y ninguno es defendible según la fuente que nombra el enunciado. Trivia: sin opciones incorrectas defendibles. `p-imagen-juguete`: el hash cambia y `grep` sigue dando 1.

## Hallazgos abiertos

**H1 (medio, el más importante): el caso pregunta qué hacer antes de tocar y el tema no lo contesta.** `tema.mdx`: en ningún lado dice que un equipo apagado no se prende, que es justo el error del caso. Corrección, párrafo nuevo después de "¿Apagar o no apagar?…": "Y si ya está **apagado, no lo prendas**: al arrancar escribe en el disco y cambia fechas y registros. Desconectalo de la corriente, anotá marca, modelo y número de serie, guardalo bajo llave y empezá la custodia. El protocolo para fuerzas federales, con un equipo apagado, pasa directo a desconectar, documentar y embalar<Cita f="res-232" loc="5.12 y 5.16" />." (La explicación de por qué es de oficio; la Res. 232 describe el procedimiento, no usa la frase "no prender".)

**H2 (medio): desconectar no frena el cifrado local.** `practica.yaml`, `e-ransomware-red`. Si el programa corre en ese servidor, sin red sigue cifrando sus propios discos. La clave se sostiene por el "procedimiento pide conservar la memoria", pero "Frena la propagación" sola confunde (juicio de oficio). Corrección de la explicación correcta: "Frena la propagación a otros equipos y conserva la memoria. Ojo: lo que está en sus propios discos se puede seguir cifrando, y la desconexión puede disparar un borrado; vigilalo." Y en la de "Apagarlo de inmediato": "Frena también el cifrado local, pero se pierde la memoria…".

**H3 (medio): guía de móviles presentada como de SSD, con ubicación que no existe.** El pasaje está en la sección 12, *Artifact Analysis*, y habla del almacenamiento de estado sólido **dentro de un móvil**. Corrección: `<Cita f="swgde-movil" loc="§12, Artifact Analysis (almacenamiento de estado sólido en móviles)" />` y en el texto: "…lo que puede volver irrecuperable lo borrado (la guía que lo dice es de teléfonos; el mecanismo, limpieza interna de la memoria flash, es el de un SSD)".

**H4 (menor): la definición no está en §3.** La definición de forensia digital (identificar, juntar, examinar, analizar, cadena de custodia) está en la introducción de la sección 2, antes de §2.1; la de "evidencia digital" del texto no la encontré en 800-86. Corrección: `loc="§2"`, poniendo la cita después de la segunda oración.

**H5 (menor): RFC §3.1 no pide versiones, hashes ni separar interpretación.** Pide métodos transparentes y reproducibles. Corrección: dejar la RFC en la primera parte y agregar `<Cita f="nist-800-86" loc="§3.1.2 y §3.4" />` (registro de cada herramienta usada e informe); o cortar la cita tras "repita tus pasos".

**H6 (menor): la frase sobre modificaciones no tiene fecha y ya se puede precisar.** Corrección, reemplazar "No verifiqué si se modificó después.": "Al 24/12/2026, argentina.gob.ar registra una sola norma que la complementa o modifica, la Resolución 117/2025 (criptoactivos), que remite a este protocolo; no revisé más allá de esa ficha." (https://www.argentina.gob.ar/normativa/nacional/resoluci%C3%B3n-232-2023-382307/normas-modifican). Opcional: el caso es de una notebook y la regla equivalente a 5.10 para portátiles es 5.15.

Resultado de la ronda 1: observado, 6 hallazgos.

## Cierre de ronda 2 (be3eb6e, 2026-12-24)

Releído el diff y cotejado con el original. Cerrados: H1 (equipo apagado; 5.16 lo respalda), H2, H4 (definición fiel a 2.11 de la Res. 232; forensia digital en §2 de 800-86), H5 (§3.1.2 y §3.4 leídos) y H6. H3: la ubicación y el alcance quedaron bien, con un dedazo (H7). 5.15 y 5.16 dicen lo que el tema les atribuye. Coincide con Amenazas sobre reiniciar, aislar y conservar.

**H7 (menor): falta un espacio y la cita quedó después del paréntesis.** `tema.mdx`, "Borrado no siempre es destruido". Reemplazar "lo borrado(la guía … el de un SSD)<Cita … />." por:
`lo que puede volver irrecuperable lo borrado<Cita f="swgde-movil" loc="§12, Artifact Analysis, almacenamiento de estado sólido en móviles" /> (la guía que lo dice es de teléfonos; el mecanismo, la limpieza interna de la memoria flash, es el de un SSD).`

**H8 (medio): "le corta la energía" queda sin explicar.** `tema.mdx`, "Hasta dónde llegás vos". El tema enseña que apagar pierde la memoria y puede dejar inaccesible un disco cifrado, y el caso premia dejar la portátil alimentada. El 5.15 ordena la captura (e) antes del corte (f), pero el texto no lo dice ni aclara para quién es. Reemplazar desde "y, con una portátil encendida" hasta `loc="5.15" />.` por:
`y, con una portátil encendida, supedita la captura de memoria o la imagen a la autoridad judicial; recién después, para secuestrarla, le corta la energía<Cita f="res-232" loc="5.15" />. El orden importa: al cortar se pierde la memoria y un disco cifrado puede quedar inaccesible, así que lo que haga falta capturar se captura antes. Es el procedimiento de quien secuestra, no el tuyo: si la encontrás encendida y puede haber denuncia, no la apagues; aislala y llamá al perito.`

Estado del tema: OBSERVADO · 2 abiertos

## Cierre final (2026-12-24, director)
H7 y H8: aplicados con el texto exacto del verificador.

Estado del tema: APROBADO · 0 abiertos
