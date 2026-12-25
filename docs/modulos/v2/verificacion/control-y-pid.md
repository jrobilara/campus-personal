# Verificación F4: Control realimentado y PID

- **Tema:** `senales-control/control-y-pid`
- **Fecha:** 2026-12-25
- **Verificador:** F4 (agente distinto del autor)
- **Veredicto:** OBSERVADO (primera ronda)

**Método.** Copias originales en `~/.cache/campus-borradores/fuentes-senales/`: Åström §1.4, §1.5, §9.4, §10.1, §10.3 (tabla 10.1), §10.4 y §10.5; RES.6-007 lect. 26; AN937; Klipper. Programa del MDX corrido (salida igual). Simulador reimplementado desde la parte (d) del plan, con script propio, y después corrido el `SimControl` terminado (`contenido-energia`, 384c4ba, solo lectura): 11,8 %, 11,37 s, 3,60, 8,50, 4,0 %, 20,47 s, 0,750, 0,1 %, 37,3 %, y Ziegler-Nichols con k_c = 8,50, T_c = 7,44 s y **54 % de sobrepico** (54,2 con los valores exactos, 54,1 con los del texto): coinciden. Props y lecturas coinciden. KaTeX 47/47.

## Afirmaciones revisadas
| # | Afirmación | Fuente | Ubicación | Resultado | Nota |
|---|---|---|---|---|---|
| 1 | Robustez; precio: inestabilidad y ruido | astrom | §1.4 | ✅ | pasaje leído |
| 2 | P deja error, I lo anula, D anticipa; >95 % PID | astrom | §1.5 | ✅ | pasaje leído |
| 3 | Ki grande oscila; D en exceso empeora; ec. 10.2 | astrom | §10.1 | ✅ | existe y dice eso |
| 4 | Retardo: ganancia 1, fase ωτ | astrom | §9.4 | ✅ | existe y dice eso |
| 5 | Windup; tabla 10.1; defectos de Z-N; N de 2 a 20 | astrom | §10.3 a §10.5 | ✅ | pasaje leído |
| 6 | No integrar saturado o limitar; período fijo por temporizador | microchip-pid | secciones citadas | ✅ | pasaje leído |
| 7 | Péndulo: ni P ni D solos; hay que combinarlos | mit-6007 | lect. 26 | ⚠️ | dice eso, pero no respalda la frase que lo introduce (H1) |
| 8 | PID_CALIBRATE como ejemplo de autoajuste que oscila la planta | klipper-pid | Calibrate PID settings | ❌ | Ver H2 |
| 9 | La ducha | sin fuente | caso | ✅ | ilustrativa; no pide cita |
| 10 | 38, 40, 48,8, 1,2; `lazo` | cuenta y simulador | Intuición | ✅ | |
| 11 | Ejercicios (6; 12; 4,8; orden; parejas; falso), tarjetas y 5 trivias | cuenta | `practica.yaml` | ✅ | sin segunda respuesta defendible |

**Estado del tema: OBSERVADO** (3 abiertos: 2 medios, 1 menor con varios puntos).

## Hallazgos abiertos

**H1 (medio): el ejemplo contradice «no sirve para cualquier planta».** `tema.mdx`, «Las tres partes». El péndulo del MIT **sí** se estabiliza con proporcional más derivativa, o sea con un PID sin I.
Texto propuesto: «Y no siempre alcanza con una sola parte. Un péndulo invertido (una escoba en la mano) es inestable a lazo abierto, y en el ejemplo del MIT ni la proporcional sola ni la derivativa sola lo estabilizan: hay que combinarlas y elegir bien las dos ganancias<Cita f="mit-6007" loc="Lecture 26" />.» Si se quiere mantener que hay plantas para las que el PID no alcanza, hace falta otra cita (Åström §10.2 trata qué modelos admiten un PI o PID; no lo leí entero).

**H2 (medio): la fuente no dice cómo autoajusta Klipper.** `tema.mdx`, «Ajustar»: «llevar una planta real hasta la oscilación puede ser peligroso o romper algo. Hay autoajustes que lo hacen por vos, como el `PID_CALIBRATE`…». La página solo pide correr el comando y guardar; no dice que haga oscilar nada.
Texto propuesto: «Ojo: llevar una planta real hasta la oscilación puede ser peligroso o romper algo. Existe el autoajuste por relé, que mantiene la oscilación chica<Cita f="astrom" loc="§10.3, Relay Feedback" />. Y algunos firmwares traen su propio comando de calibración, como `PID_CALIBRATE` de Klipper para el extrusor y la cama de una impresora 3D<Cita f="klipper-pid" />.»

**H3 (menor): precisiones.**
- `<Profundizar>`: «Los polos de $1 + PC = 0$» → «Las raíces de $1 + PC = 0$ (los polos del lazo cerrado)».
- «Cuando la corrección llega media vuelta tarde, empuja en la dirección equivocada: oscila.» → «…empuja en la dirección equivocada: si además llega con fuerza suficiente, la oscilación no se apaga.»
- Consigna de `pid`: con kp = 4 y sin integral ya hay un vaivén que se apaga. «…hasta que empiece a oscilar» → «…hasta que las oscilaciones dejen de apagarse».
- Z-N: el deslizador no permite 4,75 ni 1,37. Agregar: «(en el simulador, poné 5,1, 1,35 y 4,7: da cerca de 54 %)».
- El simulador deriva la salida, no el error, y los 4,0 % salen así. Tras «agregar $k_d = 2$» aclarar: «(el simulador deriva la medición, no el error)».
- `p-retardo-ducha`: el programa solo imprime sobrepico y valor final, con eso no se ve si oscila. Agregar al enunciado: «hacé que además devuelva la lista de salidas y graficala».

**Sin comprobar:** el esquema y el build; el simulador en pantalla; Åström §9.3 y §10.2 enteros.

## Respuesta del autor (2026-12-25)

- H1: aplicado, se cambió la frase (ya no dice que el PID no sirva para cualquier planta).
- H2: aplicado. Autoajuste por relé citado a Åström §10.3, «Relay Feedback» (leído); Klipper queda solo como comando de calibración.
- H3: aplicados todos. Además, el `<Ojo>` de la Intuición pasa a «hasta que las oscilaciones dejan de apagarse», igual que la consigna. Con 5,1, 1,35 y 4,7 el algoritmo da 53,6 % (los deslizadores lo permiten).

## Cierre de ronda 2 (2026-12-25)

Comprobado sobre el tema (9f9f22c), no sobre la respuesta.
- H1: cerrado: ya no hay contradicción con el péndulo. Al sacar la frase se perdió un punto del plan (H4).
- H2: cerrado. Åström §10.3, «Relay Feedback», dice que la amplitud del relé se ajusta para que las oscilaciones queden suficientemente chicas; Klipper queda solo como comando.
- H3: cerrado en todos los puntos. Con 5,1, 1,35 y 4,7 el `SimControl` da 53,6 %, «cerca del 54 %».
Vuelto a correr: programa (11,8; 0,1; 37,3), KaTeX 47/47, fuentes declaradas y usadas.

**H4 (menor): el tema ya no dice que el PID no sirve para cualquier planta**, que el plan lista como error típico. `tema.mdx`, «Las tres partes».
Actual: «Se dice que más del 95 % de los lazos industriales son PID, muchos sin la D<Cita f="astrom" loc="§1.5" />. Y no siempre alcanza con una sola parte.»
Nuevo: «Se dice que más del 95 % de los lazos industriales son PID, muchos sin la D<Cita f="astrom" loc="§1.5" />. Eso no quiere decir que sirva para cualquier planta: el libro lo diseña sobre modelos simples, de primer o segundo orden<Cita f="astrom" loc="§10.2" />, y hay controladores más elaborados, que predicen mejor que la parte derivativa<Cita f="astrom" loc="§1.5" />. Y no siempre alcanza con una sola parte.» (§10.2 leído en su comienzo y en el pasaje de segundo orden; sumarlo a la `ubicacion` de `astrom`.)

**Estado del tema: OBSERVADO** (1 abierto, menor).

## Cierre final (2026-12-25, director)
H4, aplicado con el texto exacto.

Estado del tema: APROBADO · 0 abiertos
