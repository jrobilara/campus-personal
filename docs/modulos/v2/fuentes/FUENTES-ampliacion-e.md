# FUENTES — Ampliación de v1 (escritor e)
- Fecha: 2026-12-25 · Temas: arquitecturas/apis (5), datos-distribuidos (6), servidores/scripting (5) y virtualizacion-y-nube (6)

## apis
| # | Afirmación clave | Dónde está | Fuente (id) | Ubicación exacta | Cómo la verifiqué |
|---|---|---|---|---|---|
| 1 | Recurso, representación, restricciones de REST, sin estado. | Formal, trivia | fielding-rest | §5.1, §5.2.1 | Página descargada y leída. |
| 2 | Seguros e idempotentes; reintento. | Formal, práctica | rfc9110 | §9.2.1, §9.2.2 | Texto del RFC. |
| 3 | PATCH ni seguro ni idempotente, puede hacerse idempotente. | Formal | rfc5789 | §2 | Texto del RFC. |
| 4 | Significado de 201, 202, 401, 403, 404, 405, 409, 422; Retry-After. | Intuición, Formal, práctica | rfc9110, rfc6585 | §15; 6585 §4 (429) | Textos de los RFC. |
| 5 | problem+json y sus campos; reemplaza al 7807. | Formal, trivia | rfc9457 | §3 | Texto del RFC. |
| 6 | Idempotency-Key: 400, 409, 422, resultado guardado. Es borrador (rev. 09), no norma. | Formal, práctica | idem-draft | §2.6, §2.7 | Borrador 09 leído; estado visto en datatracker. |
| 7 | OFFSET calcula y descarta lo salteado. | Paginar | sqlite-ventana | §3.1 | Leída. |
| 8 | Renombrar es sacar y agregar; cambios que rompen. | No romper | aip180 | Removing or renaming, defaults, required fields | Leída. |
| 9 | Deprecation y Sunset. | No romper | rfc9745, rfc8594 | §2; §3 | Textos de los RFC. |
| 10 | Autorización por objeto. | Formal, práctica | owasp-bola | página API1:2023 | Leída. |
| 11 | Token en URL desaconsejado y prohibido a clientes. | Formal, trivia | rfc6750, rfc9700 | §2.3; §4.3.2 | Textos de los RFC. |
| 12 | Flujo con código; PKCE; implícito desaconsejado; contraseña prohibido. | Formal, ordenar | rfc6749, rfc9700 | §4.1; §2.1, §2.4 | Textos de los RFC. |
| 13 | OpenAPI, gRPC, GraphQL, SOAP. | Formal | openapi, grpc-intro, graphql-learn, soap12 | intro de cada una | Leídas por encima. El recorte YAML validó (0 errores) contra el esquema oficial 3.2 (2025-11-23) con jsonschema 4.10.3. |

Código: Python 3.12.3, stdlib, servidor en 127.0.0.1. Corridos: la demo, los cuatro pasos con curl, el 409 con dos pedidos y una variante con sqlite3 para el problema de la transacción. Las salidas de paginación salen de un script propio. Simulador: esperas calculadas con `flujo/sincrono.ts`. Inventados: caso, facturas, fichas y montos.

## datos-distribuidos
| # | Afirmación clave | Dónde está | Fuente (id) | Ubicación exacta | Cómo la verifiqué |
|---|---|---|---|---|---|
| 1 | Asíncrona por defecto y pérdida; síncrona; remote_apply; commits que esperan. | Formal, práctica, trivia | pg-standby | §26.2.8 | Página de PostgreSQL 17 leída. |
| 2 | Dos principales: hay que aislar al viejo (STONITH). | Formal, caso | pg-failover | §26.3 | Leída. |
| 3 | R+W>N, leer lo propio, lecturas monótonas, sesiones. | Formal, práctica | vogels-eventual | Client/Server-side Consistency | Leída. |
| 4 | LWW depende de relojes; escrituras a todas, W solo espera; quórums que se cruzan. | Formal | cass-dynamo | Data Versioning, Tunable Consistency | Leída. |
| 5 | Lectura con reparación bloqueante: lecturas de quórum monótonas. | Formal | cass-repair | Expectation of Monotonic Quorum Reads | Leída. |
| 6 | Relojes vectoriales, quórum flojo, hinted handoff, anillo y nodos virtuales. | Formal, trivia | dynamo | §4.2, §4.4, §4.6 | PDF leído (§4.5 para R+W>N "tipo quórum"). |
| 7 | Consistencia atómica = como un solo servidor. | Formal | gilbert-lynch | §2 | La misma fuente y sección del tema resiliencia-y-cap; no la volví a abrir. |
| 8 | Clave creciente concentra altas. | Formal | mongo-clave | Monotonically Changing Shard Keys | Leída. |
| 9 | 2PC y bloqueo si cae el coordinador; preparada retiene bloqueos. | Formal, práctica | cs186-2pc, pg-prepare | nota 16; Description | Leídas. |
| 10 | Saga y compensación; sin aislamiento (inferido de que libera antes). | Formal, práctica | sagas | §1 | PDF leído (introducción). |
| 11 | Outbox y entrega al menos una vez. | Formal, trivia | azure-outbox | Context and problem y nota de duplicados | Leída. |
| 12 | Hipótesis de Raft, mayoría, elección, lecturas, números de serie. | Formal, práctica | raft | §2 (propiedades), §5, §8 | PDF leído. |
| 13 | "Pasó antes" es un orden parcial. | Formal, trivia | lamport-relojes | primeras secciones | PDF leído. |

Simulaciones (Python 3.12.3): quorum.py (semillas 1 a 5, unos 13 s), anillo y el ejemplo de relojes. El modelo es propio y simplificado: una sola escritura, sin fallas. No abrí el libro de Kleppmann y no lo cito. Simulador: `flujo/sincrono.ts`.

## scripting
| # | Afirmación clave | Dónde está | Fuente (id) | Ubicación exacta | Cómo la verifiqué |
|---|---|---|---|---|---|
| 1 | Separación de palabras sin comillas; pipefail; excepciones de -e; -u; ${p:?}; trap; SIGKILL no atrapable. | Formal, práctica | man-bash | Word Splitting, Pipelines, set, Parameter Expansion, trap, SIGNALS | `man bash` 5.2.21 local; la URL de man7 cargó. |
| 2 | rm con variable vacía y ${VAR:?}. | Formal, caso, tarjeta | sc2115 | página | Leída. |
| 3 | flock -n. Que los hijos heredan el candado lo medí (el sleep huérfano lo retenía). | Formal, trivia | man-flock | opciones | Leída y probada. |
| 4 | grep, awk, sed. | Formal | man-grep, posix-awk, man-sed | descripción | Recetas corridas con GNU grep 3.11, GNU sed 4.9 y mawk 1.3.4. |
| 5 | PowerShell pasa objetos. | Formal, tarjeta | ps-pipelines | about_Pipelines | Leída. PowerShell no está instalado: sin código. |
| 10 | Unidades de usuario sin sesión abierta: `loginctl enable-linger`. | Formal | man-loginctl | enable-linger | Leída. No la ejecuté. |
| 6 | Persistent=, OnCalendar. | Formal, tarjeta | systemd-timer | [Timer] | Leída; las unidades pasaron `systemd-analyze --user verify` (255). No las activé. |
| 7 | cron: SHELL=/bin/sh. | Formal, trivia | man-crontab | entorno | Leída. |
| 8 | Ansible: estado deseado, idempotencia, no todos los módulos. | Formal, trivia | ansible-playbooks | Desired state and idempotency | Leída. Ansible no está instalado. |
| 9 | Código 0 es éxito. | Formal, tarjeta | mit-shell | Shell Scripting | Leída. |

Código: limites.sh, archivar.sh y preparar.sh corridos (bash 5.2.21) con nombres con espacios y con guion, carpeta vacía, ruta vacía, "/", dos a la vez, .gz distinto y cortes TERM y KILL. ShellCheck no está instalado: **no se pasó**. El manual de gnu.org no respondió (tiempo agotado); usé las páginas man. Inventados: caso, logs y claves de ejemplo.

## virtualizacion-y-nube
Materia 3660 omitida: su única mención (herramientas cloud, en una unidad de web services) no respalda el tema.
| # | Afirmación clave | Dónde está | Fuente (id) | Ubicación exacta | Cómo la verifiqué |
|---|---|---|---|---|---|
| 1 | Tipo 1 y 2. | Formal, tarjeta | nist-800-125 | cap. 2 | PDF leído. |
| 2 | Atrapar y emular. | Formal, tarjeta | ostep-vmm | apéndice | PDF leído. |
| 3 | El x86 no atrapaba todo; VT-x y AMD-V; KVM con QEMU. | Formal, trivia | kvm-paper | introducción y modo invitado | PDF leído. |
| 4 | Sobreasignar CPU; balloon y OOM. | Formal | proxmox-qm | CPU, Memory | Leída. |
| 5 | Migración con copia previa. | Formal, trivia | clark-migracion | resumen y §diseño | PDF leído en parte. |
| 6 | Espacios de nombres y cgroups. | Formal, práctica | ns-man, cgroup-v2 | tabla; memory.max | Leídas; probadas (unshare, systemd-run). |
| 7 | Capas, backing file, convert. | Formal, práctica | qemu-img | create, convert, snapshot | Leída; disco.sh corrido con 8.2.2. |
| 8 | RAID 1, 5 y 10; RAID 6. | Tabla, ejercicios | ostep-raid, md-man | §38.5, §38.7; RAID6 | PDF y página leídos. |
| 9 | NAS da archivos; SAN es una red de almacenamiento, por lo general de bloques. | Formal, tarjeta | snia-dic | entradas NAS y SAN | Leídas. |
| 14 | Una falla del hipervisor puede dejar escapar a un invitado. | Formal | nist-800-125 | §3.1 | PDF leído. |
| 10 | Cinco características, IaaS/PaaS/SaaS. | Formal, práctica | nist-800-145 | definición | PDF leído. |
| 11 | Responsabilidad compartida; región y zona. | Formal, práctica | aws-responsabilidad, azure-responsabilidad, aws-zonas | secciones homónimas | Leídas. |
| 12 | Infraestructura como código. | Formal | terraform | intro | Leída. Terraform no está instalado. |
| 13 | Factura, apagado y disco, demora del aviso. | Formal, caso | aws-precios, aws-detener, aws-presupuestos | precios, stop, budgets | Leídas. Sin cifras reales: las del ejercicio son inventadas. |

Código: aislado.sh, el tope con systemd-run, disco.sh y raid.py corridos (systemd 255, qemu 8.2.2, Python 3.12.3). No probé máquinas virtuales completas ni P2V. Red Hat devolvió 403: usé Proxmox. No abrí Popek y Goldberg ni Barroso; no los cito. Simuladores: números calculados con `flujo/balanceador.ts` y `serie-temporal/series.ts`.

## Pedidos al director
- apis: prerrequisito `redes-seguridad/http-y-tls` no está en esta rama (queda como dice el plan).
- apis: 3653 (candidata) omitida: sus contenidos mínimos no nombran APIs.
