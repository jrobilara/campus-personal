# FUENTES — Redes y seguridad (letra c: temas 6 y 7)
- Escritor: redes-c · Fecha: 2026-12-24

## amenazas-y-riesgo
| # | Afirmación clave | Dónde está | Fuente | Ubicación exacta | Cómo la verifiqué |
|---|---|---|---|---|---|
| 1 | Definiciones de amenaza, vulnerabilidad, probabilidad (con plazo), impacto; riesgo como función de impacto y probabilidad; pérdida de C, I y D | Intuición; tarjetas t-amenaza-vs-vulnerabilidad, t-riesgo-factores, t-triada-integridad; e-parejas-conceptos; q-que-es-vulnerabilidad, q-disponibilidad | nist-800-30 | §2.3 | PDF bajado y leído |
| 2 | Hay redes maliciosas que barren internet buscando equipos vulnerables | Intuición | anderson | cap. 2, botnets (Mirai) | PDF del capítulo leído |
| 3 | Evaluación cualitativa, cuantitativa y semicuantitativa | Formal | nist-800-30 | §2.3, Assessment Approaches | PDF leído |
| 4 | Registro de riesgos 1 a 5 multiplicados; ALE = pérdida esperada por incidentes al año; las cifras de eventos raros son conjetura | Formal; e-ale-ransomware, e-neto-control, e-orden-ale; problemas | anderson | cap. 27, §27.2 | PDF leído. Las siglas SLE y ARO son las usuales; Anderson escribe ALE y describe los dos factores sin esas siglas |
| 5 | Cuatro respuestas: mitigar, transferir, evitar, aceptar | Formal; e-seguro | nist-csf | §5 | PDF leído |
| 6 | Phishing y spear phishing; instruir sobre URLs sirve poco, mejor opciones seguras por defecto; fraude interno | Formal | anderson | cap. 2, §2.3 y §2.3.4; cap. 3, §3.2.5 | PDF leídos |
| 7 | Ransomware y doble extorsión; copias desconectadas, cifradas y probadas | Formal | cisa-ransomware | guía web | WebFetch |
| 8 | Cadena de suministro | Formal | owasp-top10, nist-csf | A03:2025; GV.SC | WebFetch y PDF |
| 9 | Menor privilegio; defensa en profundidad | Formal; t-menor-privilegio | nist-glosario; nist-800-30 | glosario | curl y PDF |
| 10 | OTP y fuera de banda no son resistentes al phishing; WebAuthn sí; no forzar cambio periódico, sí ante indicios | Formal; t-codigo-phishing, t-cambio-periodico, q-mfa-resistente | nist-63b | §3.2.5; §3.1.1.2 ítem 6 | PDF leído |
| 11 | CVE: nombre único para fallas conocidas públicamente | Ojo; t-cve | nist-800-51 | §2.1 | PDF leído (es de 2011) |
| 12 | CVSS 4.0, noviembre 2023; escala; base mide severidad; no mide riesgo; BTE | Ojo; t-cvss-severidad, e-cvss-primero, q-cvss-bte, caso | first-cvss, first-guia | especificación y guía | WebFetch |
| 13 | Cuatro preguntas y STRIDE; método de Microsoft | Formal; p-stride-servicio | owasp-amenazas, anderson | cheat sheet; §27.3.5 | WebFetch y PDF |
| 14 | Seis funciones del CSF 2.0; Gobernar en el centro | Formal; q-funcion-centro | nist-csf | §2 | PDF leído |
| 15 | OWASP Top 10:2025, A01 control de acceso roto | Formal | owasp-top10 | portada | WebFetch |
| 16 | Caso British Library: comprobado y probable | Formal | bl-informe | pp. 4-8 y 17 | PDF del afectado leído |

ISO/IEC 27001: iso.org respondió 403 y no se esquivó; va solo por nombre.

### Números inventados
Oficina de 30 personas; toda la tabla de pérdidas, frecuencias, costos y efectos de los controles; los dos numéricos; el caso de guardia de las dos fallas; parámetros del SimBayes (1 %, 95 %, 98 %).

## forensia-digital
| # | Afirmación clave | Dónde está | Fuente | Ubicación exacta | Cómo la verifiqué |
|---|---|---|---|---|---|
| 1 | Evidencia, fases y cadena de custodia; preservar por defecto si hay duda | Intuición, Formal | nist-800-86 | §3 | PDF bajado y leído |
| 2 | Orden de volatilidad; no trabajar sobre el original | Formal; t-orden-volatilidad, e-orden-volatilidad, q-mas-volatil, q-que-copia | rfc3227 | §2 y §2.1 | RFC leída entera |
| 3 | No apagar hasta recolectar; riesgo al desconectar; apagar solo si no se puede desconectar; cifrado; decidir por procedimiento | Formal; e-ransomware-red, caso | rfc3227 §2.2, cisa-ransomware, anderson §26.5.1, nist-800-86 §3.1.3 | | RFC y PDF; CISA por WebFetch |
| 4 | Custodia, notas, desfase con UTC, transparencia, privacidad | Formal; t-custodia, e-reloj-adelantado | rfc3227 | §2, §2.3, §3.1, §4.1 | leída |
| 5 | Copia lógica vs imagen; hash (un bit); MD5/SHA-1 en 2006 | Intuición, Formal; t-imagen-vs-logica, t-hash-limite, q-hash-distinto, e-orden-imagen | nist-800-86 | §4.2.1, §4.2.2 | PDF |
| 6 | Bloqueador; verificación que puede no cubrir todo; algoritmo aprobado; copia de trabajo | Formal; t-bloqueador | swgde-adq | §7 a §10 | PDF |
| 7 | Tiempos de archivo y sus errores; ctime | Formal; e-fecha-sola, t-ctime | nist-800-86 §4.2.3; man-inode | | PDF y página de manual |
| 8 | Borrado marca libre; TRIM; limpieza interna; copias remanentes en SSD | Formal; t-trim, q-ssd-borrado | nist-800-86 §4.1.3, man-fstrim, swgde-movil, wei | | PDF. swgde-movil habla de dispositivos móviles: se extiende a estado sólido en general |
| 9 | SP 800-61r3, abril 2025 | Formal | nist-800-61 | §2.1, RS.AN-06/07, RS.MI-01 | PDF |
| 10 | Registros borrados en el ataque | Formal | bl-informe | pp. 6 y 8 | PDF |
| 11 | Art. 153 bis | Formal; q-acceso-argentina | ley-26388 | art. 5 | InfoLEG, texto de la ley (no el Boletín Oficial) |
| 12 | Protocolo 232/2023 | Formal | res-232 | 1.2, 3.3, 5.10 | PDF en argentina.gob.ar; no se revisaron modificaciones posteriores |

### Comandos
Los tres bloques se corrieron tal cual en carpetas temporales, sin sudo, sobre archivos de prueba (GNU coreutils, e2fsprogs 1.47.0).

### Sitios que bloquearon (403) y no se esquivaron
commons.erau.edu (Bell y Boddington, SSD) y dfrws.org (Garfinkel): reemplazados por Wei et al. (USENIX FAST 2011).

### Números inventados
Caso de la notebook, horas y adelanto del reloj, contenidos de los archivos de prueba, caso de guardia.

## Correcciones tras la verificación (ronda 1)
| Tema | Cambio | Fuente y ubicación |
|---|---|---|
| amenazas | spear phishing en §2.2.2; caso guarda registros antes de reiniciar; rango de factura falsa 0,1 a 0,5 (recalculado con script: doble factor 1 040; curso −570 / 1 230) | anderson; cálculo |
| forensia | evidencia digital desde el glosario del protocolo; equipo apagado no se prende (el porqué es propio) | res-232 2.11, 5.15, 5.16 |
| forensia | informe: herramientas y explicaciones alternativas | nist-800-86 §3.1.2, §3.4 |
| forensia | normas modificatorias de la Res. 232 (ficha en argentina.gob.ar, 24/12/2026) | argentina.gob.ar, normas-modifican |

## Pedidos al director
- SimMatrizPrioridad solo trae tickets de mesa de ayuda (impacto × urgencia): se usa como contraste con riesgo, no como matriz de riesgo.
- forensia-digital: el plan pedía SimLineaTiempo para la secuencia del incidente; solo maneja años, así que no sirve para horas. Se reemplazó por los dos ejercicios `ordenar` y el numérico de relojes.
