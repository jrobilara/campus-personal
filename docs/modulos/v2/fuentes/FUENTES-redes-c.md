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

## Pedidos al director
- SimMatrizPrioridad solo trae tickets de mesa de ayuda (impacto × urgencia): se usa como contraste con riesgo, no como matriz de riesgo.
