# FUENTES — Ampliación, escritor f
- Escritor: Sonnet · Fecha: 2026-12-25 · Cálculos: Python 3.12.3, solo biblioteca estándar

## probabilidad-estadistica/monte-carlo-markov-y-colas
| # | Afirmación | Dónde | Fuente | Ubicación | Cómo se verificó |
|---|---|---|---|---|---|
| 1 | Monte Carlo estima probabilidades o áreas con puntos al azar; error menor que 1/√n al menos 95 % de las veces (para una proporción) | Intuición, Formal | grinstead-snell | §2.1, ejemplo 2.2 | PDF leído |
| 2 | Misma semilla, misma secuencia de `random()` | Formal, t-semilla | python-random | Notes on Reproducibility | página leída |
| 3 | Definición de cadena, vP, Pⁿ | Formal | grinstead-snell | §11.1, teoremas 11.1 y 11.2 | PDF |
| 4 | Irreducible (= ergódica): π única y positiva; la fracción de tiempo tiende a π aun sin ser regular | Formal | grinstead-snell | §11.3, def. 11.4 y 11.5, teoremas 11.10 a 11.12 | PDF |
| 5 | Convergencia: un solo grupo recurrente y no periódico; un lazo propio rompe la periodicidad; dos grupos: el arranque decide; ecuaciones de balance | Formal, ejercicios, q-periodica | mit6041-l17 | transcripción | PDF |
| 6 | Poisson: intervalos disjuntos independientes, P(k) con media λt, entre llegadas exponencial sin memoria | Formal, t-sin-memoria | mit6041-l14 | diapositivas | PDF |
| 7 | M/M/1: hipótesis, π_n = (1−ρ)ρⁿ, L, W, Wq; no hay régimen si λ ≥ μ | Formal | stanford-colas | The M/M/1 Queue; Similarly for the M/M/1 queue | PDF |
| 8 | Orden de llegada, un servidor, ρ como fracción ocupada | Formal | adan-resing | cap. 4 y §3.2 | PDF |
| 9 | Little sin supuestos de distribución; exacta en período vacío-a-vacío | Formal, trivia | stanford-colas, little-2011, adan-resing | Little's Law; §2; §3.4 | PDF |
| 10 | Erlang C, Wq en M/M/c; tiempo total en M/M/1 exponencial de parámetro μ−λ | Profundizar | adan-resing | §5.1, §5.2, §4.4 | PDF |
| 11 | Servicio determinista reduce la espera | p-servicio-fijo | stanford-colas | Corollary: Determinism Minimizes Delay | PDF |

Simulaciones propias (no publicadas): ráfagas de 10 juntos y servicio fijo (10 semillas, 200 000 pedidos), M/M/c (10 semillas), Markov (20 semillas, 100 000 pasos). Simulador `cola`: motor corrido con las semillas 0 a 199; a los 60 s, con ρ = 0,9, la "espera media" va de 0,14 a 1,95 s (percentiles 10 y 90). Simulador `tcl` (semilla 42, 100 muestras): desvío 0,143 / 0,072 / 0,035.
Inventado: el servidor de reportes, las probabilidades de la cadena.
No abiertas y por eso no citadas: Metropolis y Ulam (1949), Little (1961), Harchol-Balter.
Materias: `[]`; el programa de 3651 no menciona colas, Markov ni simulación.

## soporte/soporte-remoto-seguro
| # | Afirmación | Dónde | Fuente | Ubicación | Cómo se verificó |
|---|---|---|---|---|---|
| 1 | Los titulares son responsables de no revelar sus secretos; un código copiado a mano no es resistente al engaño | Intuición, t-codigo-dictado | nist-800-63b | §1, §3.2.5 | PDF leído |
| 2 | Métodos de recuperación, otros métodos con análisis de riesgo, notificación al titular | Formal, caso, q-numero | nist-800-63b | §4.2, §4.2.1 | PDF |
| 3 | VPN, escritorio remoto (casos excepcionales), reautenticación a los 30 min | Formal | nist-800-46 | §2.2.1, §2.2.3, §3.3.1 | PDF |
| 4 | Activar RDP abre un puerto; redes de confianza; NLA | Formal, t-nla | ms-rdp | Introducción y NLA | HTML leído |
| 5 | Redirigir puerto no es recomendable; preferir VPN | Formal, q-rdp | ms-rdp-afuera | advertencia y Use a VPN | HTML |
| 6 | Código de tiempo limitado, permiso de ver y control aparte, sin registros en las PC, no contacta sin pedido | Formal, ejercicio de orden | ms-quick-assist | How it works, Working, Data and privacy, Report Abuse | HTML |
| 7 | Clave privada y pública, huella del servidor, -G | Formal, problemas | openssh-ssh | Authentication, Verifying host keys, -G | HTML del manual; -G corrido |
| 8 | Opciones de sshd y sus valores por defecto | tabla, q-password-no | openssh-sshd | cada opción | HTML del manual (sin sshd en la máquina: no se publica archivo) |
| 9 | Comandos de ssh-keygen; la frase perdida no se recupera | p-par-de-claves | openssh-keygen | descripción y opciones | corridos con OpenSSH 9.6p1 (con -N y -P, sin prompts) |
| 10 | Mínimo privilegio | Formal | saltzer-schroeder | §I.A.3 | HTML |
| 11 | Patrón del falso soporte: 60 llamadas, 81 %, 290,9 dólares, Visor de eventos y netstat | Formal, q-netstat | miramirkhani-2017 | §II y estudio de llamadas | PDF de arXiv |

Simulador SimBayes (prevalencia 1 %, sensibilidad 95 %, 10.000): VPP 16,1 % con especificidad 95 % y 49,0 % con 99 %.
No se pudieron abrir (403) y no se esquivaron: guía de CISA de acceso remoto, página de la FTC sobre falso soporte, InfoLEG (Ley 25.326); la copia de NDSS dio 404 y se usó arXiv.
Inventado: la escena de la llamada, los números de sesiones maliciosas, el caso de guardia.
Prerrequisito `redes-seguridad/amenazas-y-riesgo`: no existe en esta rama; queda como dice el plan.
Materias: 3650; no se sumó 3643 porque el tema apenas roza VPN.

## soporte/activos-y-capacidad
| # | Afirmación | Dónde | Fuente | Ubicación | Cómo se verificó |
|---|---|---|---|---|---|
| 1 | Activo de TI, ciclo de vida, costo total | Formal, t-para-que, q-inventario-util | atlassian-itam | What is ITAM, lifecycle | HTML leído |
| 2 | Elemento de configuración (cita de ITIL 4) y diferencia con activo | Formal, t-ci | atlassian-cmdb | definición y comparación | HTML |
| 3 | Clear, purge, destroy; desmagnetizado y SSD; verificación, validación, constancia | Formal, ejercicios de baja | nist-800-88 | §3.1, §4.5, §4.6 | PDF Rev. 2 |
| 4 | Curva de bañera y exponencial | Formal, t-banera | nist-ehandbook | §8.1.2.4, §8.1.6.1 | HTML |
| 5 | 0,88 % de hoja de datos, 2 a 4 % y hasta 13 % en campo, crece con la edad, rachas, Poisson ajusta mal | Formal, trivia | schroeder-gibson | Resumen, §4, §5, §7 | PDF |
| 6 | Disponibilidad como tiempo arriba sobre total | Formal | sre-riesgo | cap. 3 | HTML; la forma con MTBF y MTTR es la reescritura habitual, la fórmula del libro es una imagen |
| 7 | Pronóstico más allá del plazo, demanda no orgánica, pruebas de carga | Formal, t-plazo, q-salto | sre-intro | cap. 1 | HTML |
| 8 | Remuestreo para intervalos | Formal, t-rango | fpp3 | §5.5 | HTML |
| 9 | Poisson | ejercicio, repuestos | grinstead-snell | §5.1 | mismo PDF del tema 1 |

Corridas propias (Python 3.12.3): proy.py y cob.py publicados en el tema; repuestos λ=0,5 → 0,607/0,910/0,986; práctica p-proyectar corrida con salto 2,0 (p10=3, p50=4) y −1,0. SimSerieTemporal: 20:00 y 18:01 (lo mismo que series-de-tiempo).
Orden de la baja: probados los cambios de vecinos (listar/migrar, migrar/apagar, apagar/borrar, borrar/entregar); ninguno queda válido. El de asistencia remota (tema 2), igual.
Inventado: la escena, los 18 meses de crecimiento, MTBF/MTTR de los ejemplos, el caso de guardia.
Materias: [] (la "gestión de configuración" de 3665 es la de software, no el inventario). PeopleCert: el glosario abierto solo define la práctica de configuración, por eso se citó Atlassian.

## Correcciones de la ronda 1 (F4)
- Fuentes nuevas, leídas en HTML: `openssh-sshd8` (https://man.openbsd.org/sshd: SIGHUP, -t, -T; sin `sshd` en la máquina, no se probó) y `aws-disponibilidad` (definiciones de MTBF y MTTR; reemplaza la nota de la fila 6 de activos sobre la fórmula).
- Caso `c-codigo-ya-dictado`: la fuente pasa a `ms-quick-assist` (cortar y reportar; la recuperación de la cuenta es criterio propio). Trivia `q-admin-compartido` cambiada por una de mínimo privilegio.
- `ms-rdp`: fecha 2026-02-16 (metadato `updated_at` de la página).
- Colas separadas repartidas por turnos, rehecho (10 semillas de 200 000 pedidos, ρ=0,9): Wq 668, 543 y 481 ms con c = 2, 4 y 8, contra 900 al azar. El tema solo dice que mejora y sigue perdiendo.
