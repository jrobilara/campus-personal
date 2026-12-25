# Verificación F4: Amenazas, vulnerabilidades y riesgo

- **Tema:** `redes-seguridad/amenazas-y-riesgo` (commit 1047c6d)
- **Fecha:** 2026-12-24
- **Verificador:** F4 (agente distinto del autor, Sonnet 5.6)
- **Veredicto:** OBSERVADO (ronda 2; ver el cierre). Sin graves.

**Método.** PDF bajados y pasajes buscados y leídos: NIST SP 800-30r1, CSF 2.0, SP 800-63B-4, SP 800-51r1, revisión de la British Library, Anderson caps. 2, 3 y 27, NIST IR 8286A r1 (solo para SLE). FIRST, OWASP, CISA y glosario NIST: fragmentos por WebFetch. ISO/IEC 27001: va solo por nombre, no verificado. Tabla, numéricos y SimBayes recalculados con script. SimMatrizPrioridad y SimBayes leídos en `src/simuladores`: las dos consignas se contestan con el estado inicial. Enfoque: no hay pasos operativos de ataque ni de evasión; la práctica es sobre laboratorio propio.

## Afirmaciones revisadas

| # | Afirmación | Fuente | Ubicación | Resultado | Nota |
|---|---|---|---|---|---|
| 1 | Amenaza, vulnerabilidad, probabilidad con plazo, impacto, riesgo, C-I-D | nist-800-30 | §2.3 | ✅ | pasaje leído |
| 2 | Cualitativa, cuantitativa, semicuantitativa (1 a 10) | nist-800-30 | §2.3.2 | ✅ | pasaje leído |
| 3 | Defensa en profundidad | nist-800-30 | glosario | ✅ | pasaje leído |
| 4 | Mirai barre internet buscando equipos débiles | anderson | cap. 2, §2.3 | ✅ | pasaje leído (§2.3.1.1) |
| 5 | Registro 1 a 5 multiplicado; ALE; eventos raros, conjetura | anderson | cap. 27, §27.2 | ✅ | pasaje leído |
| 6 | Siglas SLE y ARO | (ninguna) | | ⚠️ | ver H4 |
| 7 | Cuatro respuestas al riesgo | nist-csf | §5 | ✅ | pasaje leído |
| 8 | Seis funciones, Gobernar al centro, GV.SC | nist-csf | §2, ap. A | ✅ | pasaje leído |
| 9 | Spear phishing | anderson | cap. 2, §2.3 | ❌ | ver H2 |
| 10 | Instruir sobre URL sirve poco; opciones seguras por defecto | anderson | cap. 3, §3.2.5 | ✅ | pasaje leído |
| 11 | Fraude interno | anderson | cap. 2, §2.3.4 | ✅ | pasaje leído |
| 12 | Doble extorsión; copias desconectadas, cifradas y probadas | cisa-ransomware | guía web | ✅ | fragmento (WebFetch) |
| 13 | Cadena de suministro, A03; A01 primero | owasp-top10 | 2025 | ✅ | fragmento (WebFetch) |
| 14 | Menor privilegio | nist-glosario | glosario | ✅ | fragmento (WebFetch) |
| 15 | Códigos tipeados no resisten phishing; WebAuthn sí; sin cambio periódico | nist-63b | §3.2.5; §3.1.1.2 ítem 6 | ✅ | pasaje leído |
| 16 | CVE: nombre único | nist-800-51 | §2.1 | ✅ | pasaje leído |
| 17 | CVSS 4.0, fechas, escala, severidad, BTE | first-cvss | especificación | ✅ | fragmento (WebFetch) |
| 18 | CVSS-B no debe usarse solo para el riesgo | first-guia | guía | ✅ | fragmento (WebFetch) |
| 19 | Cuatro preguntas y STRIDE | owasp-amenazas | cheat sheet | ✅ | fragmento (WebFetch) |
| 20 | Método de Microsoft por caminos de ataque | anderson | §27.3.5 | ✅ | pasaje leído |
| 21 | British Library: comprobado vs probable, 600 GB, sin pago, sin MFA | bl-informe | pp. 4-8 | ✅ | pasaje leído; la separación es fiel (H6) |
| 22 | Riesgo anotado en 2020, quizá subestimado; lección 7 | bl-informe | pp. 6 y 17 | ✅ | pasaje leído |
| 23 | Tabla ALE: rotulada "números inventados"; 4000/4000/3000, netos 3200/600/-1700 | cálculo | | ✅ | recalculado |
| 24 | Profundizar: 3040 y 1040 | cálculo | | ⚠️ | cuenta bien; conclusión, ver H3 |

**Práctica.** Ejercicios, caso y trivia resueltos: coinciden las claves y no encontré opciones incorrectas defendibles. `e-orden-ale`: los cuatro intercambios vecinos rompen la dependencia entre pasos. SimBayes: 32,4 % con 1 % y 4,5 % con 0,1 %. Numéricos 4000 y 600 correctos.

## Hallazgos abiertos

**H1 (medio): el caso parchea y reinicia sin guardar rastros antes.** `practica.yaml`, `c-dos-cve-viernes`. La falla "ya se está explotando" y el parche pide reiniciar, pero solo se guarda la configuración; los registros se miran después. `forensia-digital` enseña que lo volátil se junta antes y que los registros pueden desaparecer. Correcciones:
- Opción buena de `como`: "Aviso, guardo una copia de la configuración y de los registros del acceso remoto en otra máquina, aplico el parche y pruebo que se pueda entrar."
- Agregar a la `leccion`: "Si ves señales de que ya entraron, no sigas tocando: aislá, conservá lo que haya y avisá (ver Forensia digital)."

**H2 (medio): ubicación errada de spear phishing.** `tema.mdx`, "Cómo llega el daño". La definición está en cap. 2, §2.2.2 (espías, China), no en §2.3 (§2.3.1.5 usa el término pero no lo define). Corrección: `<Cita f="anderson" loc="cap. 2, §2.2.2" />` y en `ubicacion`: "cap. 2, §2.2.2 y §2.3; …".

**H3 (medio): el ejemplo de rangos no prueba lo que dice.** `tema.mdx`, "Cómo estimar sin historial". La regla es ver si el doble factor **gana** en los extremos, pero el ejemplo solo dice que da neto positivo y no usa el rango de la factura falsa que acaba de plantear. Con cuenta tomada 0,2 y factura falsa 0,5, el curso da 1 230 y el doble factor 1 040: **gana el curso**. Corrección, reemplazar desde "En el ejemplo:" hasta "dando neto positivo, 1 040.":
"En el ejemplo: si la cuenta tomada pasara 0,2 veces por año (y con doble factor 0,02), el doble factor daría 3 040 − 2 000 = 1 040. Con la factura falsa en 0,2, el curso da −120 y gana el doble factor. Pero si además la factura falsa fuera de 0,5 por año (y con curso 0,35), el curso daría 480 + 2 250 − 1 500 = 1 230 y pasaría adelante: ese es el dato que conviene salir a buscar."

**H4 (menor): SLE y ARO sin origen.** Anderson escribe ALE como pérdida esperada por cantidad de incidentes al año, sin esas siglas. NIST IR 8286A r1 usa SLE y ALE; en ese PDF no encontré ARO. Corrección, al final del texto de la `<Formula>`: "Anderson describe los dos factores sin estas siglas; SLE y ARO son la notación habitual de los cursos de seguridad."

**H5 (menor): "cosas que ya pasaron".** `tema.mdx`, antes de SimMatrizPrioridad. `mesa-lunes` incluye un alta de usuario para el viernes, que no es algo que pasó. Corrección: "ordena qué atender primero entre pedidos que **ya llegaron**".

**H6 (menor): páginas del caso.** El párrafo "da por comprobado" cita pp. 6-8, pero la fecha del 28 de octubre está en la p. 4. Corrección: `loc="pp. 4 y 6-8"`.

Resultado de la ronda 1: observado, 6 hallazgos.

## Cierre de ronda 2 (be3eb6e, 2026-12-24)

Releído el diff. H1 a H6 cerrados: el caso guarda los registros en otra máquina antes de reiniciar y la lección coincide con Forensia (aislar, conservar, avisar); spear phishing en §2.2.2; SLE y ARO aclarados; "ya llegaron"; páginas 4 y 6-8. Rangos rehechos con script: doble factor 1 040; curso −570 con factura falsa 0,1 y 1 230 con 0,5. Quedan dos detalles menores surgidos de la corrección.

**H7 (menor): las cuentas del rango no se pueden seguir.** `tema.mdx`, "Cómo estimar sin historial". Se fue el "1 440 + 1 600" y no se dice cuánto queda la frecuencia con curso (el texto lo tomó de mi propuesta de la ronda 1). Reemplazar desde "En el ejemplo:" hasta "salir a buscar." (la segunda vez) por:
"En el ejemplo: si la cuenta tomada pasara 0,2 veces por año (0,02 con doble factor y 0,14 con curso), el doble factor bajaría 1 440 + 1 600 = 3 040, un neto de 1 040. Con la factura falsa en 0,1 por año (0,07 con curso), el curso da 480 + 450 − 1 500 = −570 y gana el doble factor. Pero si la factura falsa fuera de 0,5 por año (0,35 con curso), el curso daría 480 + 2 250 − 1 500 = 1 230 y pasaría adelante: ese es el dato que conviene salir a buscar."

**H8 (menor): el desenlace contradice la opción nueva.** `practica.yaml`, `final-sin-mirar`. La opción buena ya "miró si entraron" y el desenlace dice "sin comprobar". `texto:` "Cerraste la puerta con una mirada rápida, sin revisar a fondo si ya había alguien adentro."

Estado del tema: OBSERVADO · 2 abiertos

## Cierre final (2026-12-24, director)
H7 y H8: aplicados con el texto exacto del verificador.

Estado del tema: APROBADO · 0 abiertos
