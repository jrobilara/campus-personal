# Validación final de la ampliación, parte B (matemática, probabilidad y soporte)

- **Fecha:** 2026-12-25
- **Validador:** Opus (no escribió ni verificó ninguno de los temas)
- **Commit mirado:** 1c63a96
- **Veredicto:** APROBADA CON ARREGLOS (lista cerrada: B1 a B7; 1 grave, 3 medios, 3 menores)

La matemática está sana: no encontré ninguna cuenta, signo, unidad ni clave de ejercicio mal. El grave está en soporte remoto: la regla para escribir un código de asistencia, leída sola, deja pasar la estafa que el mismo tema describe más abajo.

## Qué miré de verdad

- **Los 12 temas enteros**, con ejercicios, tarjetas, problemas y trivia. De los 12 informes del contraste leí solo el cierre.
- **Cuentas:** rehechas a mano o con script. Con Python: tabla de derivadas, Newton, Runge y Chebyshev, Euler y RK4, descenso por gradiente, umbrales de colisión de 16 y 32 bits, p-valor y críticos de F, t de grupos sueltos. A mano: potencias de matrices, proyección, mínimos cuadrados, Lagrange, vértices, dual y enteros, ANOVA, d de Cohen, odds ratio, estado estacionario, M/M/1, M/M/c, tandas, campos y capacitores. Todo coincide.
- **Código:** corrí los 8 programas publicados. Los 5 que traen salida la repiten igual; los otros 3 dan lo que dice su comentario.
- **Ejercicios:** todos los numéricos. En los `ordenar` probé los pasos vecinos: ninguno se puede cambiar. En la trivia no hay segunda respuesta defendible.
- **Prácticas para casa:** leídas y calculadas, no armadas. Brújula: 0,15 A, 0,23 W en la resistencia y unos 15 µT contra 17; capacitor: 14,7 nF, o 5,2 con aire; péndulo: ±0,15 m/s². Son seguras: una pila AA siempre con 10 Ω en serie, y nada de 220 V.
- **Enlaces internos:** los 6 tienen la forma correcta y el tema existe.

### Citas contrastadas

"Original" es el PDF pasado a texto. En casi todos los PDF busqué la sección y el dato puntual, sin leer el capítulo. "Fragmento" es lo que devuelve WebFetch, que recorta.

| Tema | Pasajes confirmados |
|---|---|
| lógica | Original: MIT 2010, §1.1.5 (contrarrecíproca) y numeración de las secciones citadas. Fragmento: Contemporary Mathematics §2.5 |
| mecánica | Fragmento: §3.4 (7 y 5 m/s²), §15.5 (amortiguamiento) |
| integrales | Fragmento: Calculus 1 §5.2 (área neta y promedio), Calculus 2 §4.5 (factor integrante) |
| autovalores | Fragmento: ILA §6.3. Original: Bryan y Leise §3.1 (0,15 y páginas sin salida) |
| campos | Fragmento: §12.6 (solenoide), tabla 8.1 (papel 3,7) |
| métodos | Fragmento: FNC §5.5 (paso óptimo). Original: 18.330 cap. 3 (trapecios h², Simpson h⁴, Runge) |
| optimización | Fragmento: Calculus 3 §4.7 (segunda derivada). Original: AMP cap. 9 (ejemplo entero) y títulos de Boyd §1.4.1, §3.1.4, §4.2.2, §5.2.2 y §5.6.3 |
| combinatoria | Original: MIT 2015, solo títulos y numeración de §14.2 a §14.10 y §16.4 |
| muestreo | Fragmento: §13.1 (supuestos e hipótesis), NIST §7.4.7.3 (Tukey y Bonferroni) |
| Monte Carlo | Original: Grinstead y Snell §2.1 (1/√n, 95 %), apunte de Stanford (Little, PASTA) |
| soporte remoto | Página entera: Quick Assist. Original: estudio de estafas (§II, 81 % y 290,9). Fragmento: sshd_config(5) |
| activos | Página entera: AWS (MTBF y MTTR). Original: Schroeder y Gibson (0,88 %, 2 a 4 %, 13 %, desgaste temprano) |

Ninguna cita dice algo distinto de lo que afirma el tema.

### Contradicciones entre temas

Ninguna. Crucé τ y la carga del capacitor con electrónica, autovalores y PCA con vectores y matrices, p-valor y Bonferroni con pruebas de hipótesis, Little y disponibilidad con prioridad y SLA. Lo único que puede confundir es que PageRank usa la matriz por columnas y Markov por filas (B7).

## Arreglos

Cada texto actual aparece una sola vez en su archivo. Rutas desde `src/content/temas/`.

### B1 · GRAVE · `soporte/soporte-remoto-seguro/tema.mdx`, «La sesión de asistencia» y «El falso soporte»
«El código se escribe solo si la ayuda la pediste vos» deja entrar al estafador del punto 1 del patrón: una página muestra un teléfono y **llama la víctima**, que entonces sí pidió la ayuda (§II del estudio citado). «Contacto que no iniciaste» tampoco lo detecta. Microsoft pide haber contactado directamente a su soporte o al de tu organización.

- **Actual:** «el código se escribe solo si la ayuda la pediste vos<Cita»
- **Nuevo:** «el código se escribe solo si la ayuda la pediste vos **a ese número conocido**. Haber llamado vos no alcanza si el teléfono salió de un cartel en la pantalla, un mensaje o un aviso<Cita»

- **Actual:** «Señales: urgencia, contacto que no iniciaste, pedido»
- **Nuevo:** «Señales: urgencia, contacto que no iniciaste, un teléfono que apareció en la pantalla (aunque hayas llamado vos), pedido»

### B2 · MEDIO · `soporte/soporte-remoto-seguro/tema.mdx`, «Orden para no quedarte afuera»
Siguiendo los pasos con `PermitRootLogin no`, alguien que administraba como `root` puede entrar con una cuenta común sin `sudo`, cerrar la sesión vieja y quedarse sin forma de administrar su servidor. Además, si la clave falla, `ssh` ofrece la contraseña y parece que anduvo. Y `AllowUsers` corta a las cuentas que no se nombran.

- **Actual:** «1. Copiá la clave pública y entrá **con ella desde una segunda terminal**.»
- **Nuevo:** «1. Copiá la clave pública a tu cuenta común (no `root`) y entrá **con ella desde una segunda terminal**. Si te pide la contraseña de la cuenta, y no la frase de paso, la clave no está funcionando. Comprobá ahí que `sudo` te anda, y averiguá cómo entrar por consola (física o la del proveedor) por si algo sale mal.»

- **Actual:** «incluí tu cuenta, que no sea `root`.»
- **Nuevo:** «incluí tu cuenta, que no sea `root`, y las de todos los que deban seguir entrando (personas y procesos, como los backups).»

- **Actual:** «Recién si entra, cerrá la que tenías.»
- **Nuevo:** «Recién si entra y `sudo` funciona, cerrá la que tenías.»

### B3 · MEDIO · `soporte/activos-y-capacidad/practica.yaml`, `p-ritmo-de-disco`
`df -h` redondea: en esta PC muestra gigas enteros (76G), y con más de 1 TB usado pasa a décimas de tera, o sea saltos de unos 100 GB. El crecimiento de una semana puede dar cero aunque el disco se esté llenando.

- **Actual:** «En Linux o macOS corré df -h . y anotá el espacio usado; en Windows miralo en Configuración, Sistema, Almacenamiento.»
- **Nuevo:** «En Linux o macOS corré df -k . y anotá el espacio usado, que sale en KiB (con -h el redondeo puede esconder lo que creció en una semana); en Windows miralo en las Propiedades del disco, que muestran los bytes.»

### B4 · MEDIO · `matematica-fisica/autovalores/practica.yaml`, `p-ranking-propio`
No dice cuánto vale cada enlace. Con un 1 por enlace (lo que sugiere «a quién enlaza») el puntaje no se estabiliza: con la web de cuatro páginas del tema pasa de 10¹² en 60 vueltas, y el enunciado manda repetir «hasta que dejen de cambiar».

- **Actual:** «armá la matriz $A$ (columna $j$: a quién enlaza la página $j$).»
- **Nuevo:** «armá la matriz $A$ (columna $j$: a quién enlaza la página $j$, con 1 dividido por su cantidad de enlaces salientes, así cada columna suma 1).»

### B5 · MENOR · `soporte/soporte-remoto-seguro/tema.mdx`, tabla de `sshd_config`
De oficio: el segundo factor por PAM (un código de una app) suele pedirse por ese mismo camino. Apagarlo sin saberlo quita el segundo factor o deja sin entrar.

- **Actual:** «Cierra el otro camino que suele terminar pidiendo contraseña»
- **Nuevo:** «Cierra el otro camino que suele terminar pidiendo contraseña. Si tu servidor pide un segundo factor por PAM, suele ir por acá: revisalo antes de apagarla»

### B6 · MENOR · `matematica-fisica/optimizacion/tema.mdx`, «Extremos libres»
Falta la hipótesis del criterio: §4.7 pide derivadas primeras y segundas continuas cerca del punto.

- **Actual:** «Para $f(x,y)$ se calcula $D»
- **Nuevo:** «Para $f(x,y)$ con derivadas segundas continuas cerca del punto se calcula $D»

### B7 · MENOR · `probabilidad-estadistica/monte-carlo-markov-y-colas/tema.mdx`, «Cadenas de Markov»
Quien viene de autovalores vio PageRank como $A\mathbf{x} = \mathbf{x}$, con columnas que suman 1. Acá es $\pi P = \pi$, con filas que suman 1, y nada avisa que es lo mismo traspuesto.

- **Actual:** «el de mañana es $vP$<Cita f="grinstead-snell" loc="§11.1" />.»
- **Nuevo:** «el de mañana es $vP$<Cita f="grinstead-snell" loc="§11.1" />. (En [PageRank](/campus-personal/matematica-fisica/autovalores/) es la misma idea con la matriz traspuesta: ahí suman 1 las columnas y el vector va a la derecha.)»

## Lo que no comprobé

- Ninguna práctica física armada, ningún cambio de `sshd` en un servidor real, nada en macOS ni Windows.
- Los simuladores en pantalla: solo miré el cálculo de `SimBits`, el escenario del disco y la matriz de la cizalla.
- Las tasas de falsos positivos de las comparaciones de a pares, las 300 semillas del genético, los 204 repartos de PageRank, y las simulaciones de tandas y M/M/c (estas dos, contra la teoría): me apoyo en el contraste.
- Las citas que no están en la tabla, entre ellas NIST 800-46, 800-63B y 800-88, ssh(1) y sshd(8).
- Materias y texto copiado.

Estado: APROBADA CON ARREGLOS · 7 abiertos (1 grave, 3 medios, 3 menores)

## Cierre (2026-12-25, director)

B1 a B7: aplicados con el texto exacto.

Estado: APROBADA · 0 abiertos
