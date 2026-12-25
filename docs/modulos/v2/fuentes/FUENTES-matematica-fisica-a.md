# FUENTES — Matemática y física aplicadas (ampliación, escritor a)
- Fecha: 2026-12-24 · Temas 5 a 7

## logica-e-induccion
| # | Afirmación clave | Dónde está | Fuente (id) | Ubicación exacta | Cómo la verificaste |
|---|---|---|---|---|---|
| 1 | Proposición: verdadera o falsa; conectivos definidos por tabla; "o" inclusivo y XOR aparte. | Intuición, Formal, t-o-inclusivo | mcs | cap. 1, §1.1 y §1.1.1 (pp. 5-7) | Texto del PDF. |
| 2 | La implicación solo es falsa con antecedente V y consecuente F. | Intuición, t-implicacion-falsa, q-implicacion-antecedente-falso | openstax-cm | §2.4 | Página leída (también MCS §1.1.2). |
| 3 | Equivale a la contrarrecíproca y no a la recíproca; la equivalencia es la doble implicación. | Formal, t-contrarreciproca, q-equivalente-a-implicacion | mcs | §1.1.5 (pp. 9-10) | PDF; tabla regenerada con script. |
| 4 | Inversa equivale a recíproca. | Formal, e-parejas-implicacion | openstax-cm | §2.5 | Página leída; script. |
| 5 | Cuantificadores, negación y orden. | Formal, e-negar-backups, t-negar-para-todo, q-negacion-existe | mcs | §1.3.3, §1.3.4, §1.3.6, §1.3.8 | PDF. |
| 6 | Unión, intersección, diferencia; propiedades de relaciones; equivalencia y orden parcial; "divide a" no compara 3 y 5. | Formal, tarjetas, q-divide-orden | mcs | §2.6, §7.3, §7.4, §7.5 | PDF. |
| 7 | Directa, contrarrecíproca, absurdo, inducción, invariante. | Formal | mcs | §2.3, §2.5, §3.2, §3.3 | PDF. |
| 8 | Falsa prueba de los caballos: falla de 1 a 2. | Profundizar, p-caballos, q-caballos-eslabon | mcs | §3.2.6 (pp. 54-56) | PDF. |
| 9 | Divisibilidad, congruencia, Euclides. | Formal, e-mcd-euclides, q-congruencia | mcs | §4.1, §4.2.3, §4.5 | PDF; mcd con script. |

Fuentes: `mcs`, PDF de OCW 6.042J Fall 2010 (abierto y leído). `openstax-cm`, páginas 2.4 a 2.6.
Inventado: el caso del panel de acceso y sus tests; los conjuntos X e Y. Las leyes de De Morgan y la negación de la implicación: openstax-cm §2.6 (leída), y tablas con script.
Ejecutado: `suma_impares` (imprime 100).

## mecanica
| # | Afirmación clave | Dónde está | Fuente (id) | Ubicación exacta | Cómo la verificaste |
|---|---|---|---|---|---|
| 1 | Incertidumbre por rango o desvío; péndulo: T = 2π√(L/g), ángulo chico. | Medir, p-medir-g | openstax-up1 | §1.6 y §15.4 | Página leída; cuenta con script. |
| 2 | g estándar 9,80665 m/s². | Medir | nist-g | página gn | Leída. |
| 3 | Ecuaciones de aceleración constante; ejemplo de −7 m/s² en hormigón seco. | Caso, Formal, e-frenada-noventa | openstax-up1 | §3.4 | Página leída; script. |
| 4 | Velocidad cero con aceleración no nula. | Ojo, t-punto-mas-alto | openstax-up1 | §3.3 y §3.5 | Leída. |
| 5 | Proyectil: ejes independientes, alcance, ángulos complementarios. | Formal, q-proyectil-angulos | openstax-up1 | §4.3 | Leída. |
| 6 | Primera y tercera ley; peso y normal no son par; centrífuga como fuerza ficticia; diagrama de cuerpo libre. | Formal, tarjetas | openstax-up1 | §5.2, §5.5, §5.7, §6.3 | Leídas. |
| 7 | Rozamiento y rampa. | Formal, e-rampa-con-roce | openstax-up1 | §6.2 | Leída. |
| 8 | Trabajo y energía cinética, potenciales, potencia, conservación. | Formal, trivia | openstax-up1 | §7.3, §7.4, §8.1, §8.3 | Leídas. |
| 9 | Cantidad de movimiento y choques. | Formal, e-choque-pegados | openstax-up1 | §9.3, §9.4 | Leídas. |
| 10 | Torque, ΣT = Iα, rodadura. | Formal, Profundizar | openstax-up1 | §10.6, §10.7, §11.1 | Leídas. |
| 11 | Período del oscilador y regímenes de amortiguamiento. | Formal, q-critico | openstax-up1 | §15.1, §15.5 | Leídas. |

Fuentes: OpenStax University Physics vol. 1 (versión web, leída por página); NIST CODATA.
Inventado: las cinco mediciones de caída, los autos y carros de los choques, las consignas. El ángulo de 11° y 12° sale de arctan 0,2 = 11,31°.
Para el verificador: §9.4 dice "se conserva en todo sistema cerrado"; el texto usa la condición de §9.3.

## integrales-y-edo
| # | Afirmación clave | Dónde está | Fuente (id) | Ubicación exacta | Cómo la verificaste |
|---|---|---|---|---|---|
| 1 | Integral como límite de sumas, área con signo y total, valor promedio. | Intuición, Formal, e-caudal-neto, q-seno-un-periodo | openstax-calc1 | §5.2 | Leída; Simpson propio. |
| 2 | Teorema fundamental; primitivas y ln abs x; sustitución. | Formal, q-primitiva-inversa | openstax-calc1 | §5.3, §4.10, §5.5 | Leídas; derivada numérica. |
| 3 | Partes; impropias. | Formal, Profundizar, q-partes, q-impropia-diverge | openstax-calc2 | §3.1, §3.7 | Leídas. |
| 4 | Área entre curvas, discos, doble y orden de integración. | Profundizar, e-area-entre-curvas | openstax-calc1, openstax-calc3 | §6.1, §6.2; §5.1 | Leídas; Simpson. |
| 5 | Separables y soluciones constantes; enfriamiento. | Formal, t-solucion-constante, p-cafe | openstax-calc2 | §4.3 | Leída; RK4 propio. |
| 6 | Lineal de primer orden y factor integrante. | Formal, e-orden-lineal | openstax-calc2 | §4.5 | Leída; sustitución. |
| 7 | Campo de pendientes, equilibrio, Euler. | Formal, p-euler-paso, q-equilibrio-tanque | openstax-calc2 | §4.2 | Leída; código ejecutado (420,8). |

Fuentes: OpenStax Calculus vol. 1, 2 y 3 (versión web, leída por página).
Inventado: el caso de la sala de bombas, el tanque (pérdida proporcional: hipótesis del modelo, declarada) y los caudales.
Probabilidad como área: `openstax-stats` §5.1 (normal y continuas; autores y año en el prefacio) y `openstax-calc2` §3.7, ejemplo 3.49 (exponencial).

## Pedidos al director
- Sin pedidos. Sin sympy ni pip en la PC: las cuentas se verificaron con Simpson, RK4 y derivada numérica en Python puro.
