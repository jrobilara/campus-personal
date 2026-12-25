# Validación final de seguridad: los 4 proyectos de energía

- **Fecha:** 2026-12-24
- **Validador:** Opus (no escribió ni verificó ninguno)
- **Commit mirado:** cd05f17
- **Pregunta:** qué puede lastimar a una persona sola que lo hace al pie de la letra, o qué puede romper, incluso con un descuido común; y si le va a salir.
- **Nadie armó ni midió nada, tampoco en esta validación:** es lectura y cuentas.

| Proyecto | Veredicto | Graves | Medios | Menores |
|---|---|---|---|---|
| radiografia-electrica-de-tu-casa | APROBADO CON ARREGLOS | 1 | 3 | 2 |
| generador-a-mano | APROBADO CON ARREGLOS | 0 | 3 | 4 |
| cargador-solar | APROBADO CON ARREGLOS | 1 | 3 | 0 |
| tablero-red-argentina | APROBADO CON ARREGLOS | 0 | 0 | 2 |

Ninguno pide abrir el tablero o un artefacto, ni usa litio suelto. Lo único que se hace en 220 V es enchufar un medidor comercial, mirar y apretar el botón de prueba del diferencial.

## Qué comprobé

- **Fuente abierta:** la página de consejos del ENRE en argentina.gob.ar, consultada por resumen automático: respalda manos y piso secos, tirar de la ficha y evitar prolongadores y zapatillas. No habla de estufas, heladera, diferencial ni tablero: lo que agrego sobre eso es criterio de oficio.
- **Marcapasos:** solo resultados de un buscador, sin abrir las páginas; la FDA pide alejar de los implantes los aparatos con imanes. Por eso G1 no da una distancia: dice no hacerlo.
- **Código del tablero:** extraje los bloques y corrí `pagina.py` con un día inventado, sin llamar a la API: genera la página. El modelo da 47,3 Hz de mínima con cortes y 38,8 sin cortes. `bajar.py` no lo corrí.
- Ningún sitio bloqueó el acceso.

### Cuentas rehechas

| Proyecto | Cuenta | Resultado |
|---|---|---|
| Radiografía | 2.000 W a 220 V; la misma resistencia con 235 V | 9,1 A; 9,7 A |
| Radiografía | 2.200 W a 220 V; con 235 V | 10,0 A; 10,7 A: pasa el máximo (R2) |
| Generador | Bobina: 400 vueltas de 0,2 mm, 15 a 35 mm, 3 mm de ancho | 31,4 m, 17,2 Ω; las cuatro, 126 m más puntas: los 130 m alcanzan justo. Ocupa el 55 % del carrete: entra |
| Generador | Bobinas a 27 mm del centro, cada 90° | 38,2 mm entre centros: sobran 3,2 mm |
| Generador | Imán en el disco; bobina y cabeza del bulón | llega a 37 de 40 mm; la bobina queda a 9,5 mm del eje y la cabeza ocupa unos 6 |
| Generador | Bulón de 100 mm y apoyos a 10 y 50 mm | quedan 94 mm detrás del disco; el apoyo lejano termina a 65: entra con sus dos tuercas |
| Generador | Eje a 50 mm de la base | el disco (40 mm) y las bobinas (44,5 mm) pasan |
| Generador | Fuerza que despega un imán de 12 g | 1,8 N a 12 vueltas/s; 31 N a 50, posible con un taladro eléctrico |
| Generador | Pico a 12 y a 15 vueltas/s del eje, a 1 V por vuelta/s | 12 y 15 V; LED con 25 y 33 mA (G4). El capacitor es de 25 V |
| Generador | 220 Ω a 11 y a 12 V | 0,55 y 0,65 W, contra 1 W |
| Solar | 22 Ω a 7,6 V | 2,6 W, contra 5 W: no se rompe, pero quema |
| Solar | Atlas y heladera | 13,8 y 8,4 Wh por día; 157 y 257 paneles |

## Arreglos

Van en los YAML de `src/content/proyectos/`. Cada «Actual» aparece una sola vez en su archivo, y los textos nuevos respetan los topes de largo del esquema (comprobado por script en una copia en memoria, sin build).

## radiografia-electrica-de-tu-casa

El límite de no abrir nada está bien puesto. Lo que falla es qué hacer cuando algo sale mal en un enchufe de 220 V, y el enchufe de la heladera, que casi siempre está detrás.

### R1 · GRAVE, descarga o quemadura · `s-preparar`
Manda sacar de la pared una ficha que puede estar derretida, con 220 V. Con plástico derretido o humo no se toca: se corta desde la llave, que se maneja por fuera, sin abrir nada.

- **Actual:** «Si el medidor o la ficha se calientan o huelen, apagá el aparato y sacalo sin tocar partes derretidas.»
- **Nuevo:** «Si el medidor o la ficha se calientan, apagá el aparato y desenchufalo. Si hay humo, chispas, olor a quemado o plástico derretido, **no toques la ficha**: bajá la llave general, sin abrir nada, y llamá a un matriculado.»

### R2 · MEDIO, recalienta el medidor o el toma · `s-preparar`
2.200 W a 220 V son 10,0 A justos, y con 235 V en la red una resistencia de esa potencia toma 10,7 A: el tope no deja margen. Tampoco distingue un hervor de una estufa prendida horas, ni nombra los alargues. El tope de 1.500 W para uso largo es criterio de oficio.

- **Actual:** «Nada de zapatillas ni adaptadores entre el medidor y la pared, ni dos medidores encadenados.»
- **Nuevo:** «Nada de zapatillas, alargues ni adaptadores, ni antes ni después del medidor (salvo la zapatilla de consumos chicos de más adelante), ni dos medidores encadenados.»

- **Actual:** «Una pava de 2.000 W son 9,1 A: entra justo en 10 A.»
- **Nuevo:** «Una pava de 2.000 W son 9,1 A: entra justo en 10 A, y solo por los minutos de un hervor. Una estufa de más de 1.500 W no se mide: son horas cerca del máximo.»

- **Actual:** «medilos solo si la chapa declara menos de 2.200 W.»
- **Nuevo:** «medilos solo si la chapa declara 2.000 W o menos.»

### R3 · MEDIO, golpe, cable aplastado o heladera parada · `s-heladera`
La regla de no arrastrar muebles pesados está dos pasos antes y acá dice «enchufala» sin más. Lo natural es correrla, usar un alargue o empujarla contra el medidor. Los 5 minutos de espera son criterio de oficio.

- **Actual:** «Enchufala a través del medidor y no la mires por un día entero:»
- **Nuevo:** «Hacelo solo si llegás al enchufe sin arrastrarla, sin alargue y sin que el medidor quede apretado contra la pared; si no, usá la referencia de abajo. Con manos y piso secos, desenchufala tirando de la ficha, esperá 5 minutos y enchufala a través del medidor. Al rato fijate que haya arrancado. Después no la mires por un día entero:»

### R4 · MEDIO, contacto con 220 V · `s-diferencial`
El paso anterior describe un tablero sin tapa o con olor a quemado, y este manda apretar un botón en ese mismo tablero sin excluirlo. Además, la prueba deja la casa a oscuras.

- **Actual:** «Con las manos secas, apretá el botón T»
- **Nuevo:** «Hacela solo si el tablero está sano: tapa puesta, sin cables a la vista, manchas ni olor a quemado. De día o con linterna, con manos y piso secos, apretá el botón T»

### R5 · MENOR · `s-medidor-calle` y `s-medir`
Para la foto del medidor falta decir desde dónde. Para intercalar el medidor hay que desenchufar diez aparatos, y el cuidado está solo en la lista general.

- **Actual:** «Sin abrir ninguna tapa ni tocar cables, sacale una foto»
- **Nuevo:** «Parado en el piso, sin lluvia, sin abrir ninguna tapa ni tocar nada, sacale una foto»

- **Actual:** «De cada uno anotá: W andando,»
- **Nuevo:** «Antes de intercalar el medidor, apagá el aparato (la PC, desde el sistema) y desenchufalo tirando de la ficha, con manos y piso secos. De cada uno anotá: W andando,»

### R6 · MENOR, empuja a tocar la instalación · `s-decidir`
Lo fijo (termotanque, bomba) suele quedar arriba en la planilla, y la conclusión «reemplazar un aparato» no dice quién lo hace.

- **Actual:** «cambiar un hábito o reemplazar un aparato.»
- **Nuevo:** «cambiar un hábito o reemplazar un aparato de enchufe. Si es algo fijo (termotanque, bomba, aire) o del tablero, la cuenta la hacés vos y el trabajo, un matriculado.»

## generador-a-mano

Las tensiones y la geometría cierran; el riesgo real son los imanes en la mano, no la electricidad. El aviso de separar los imanes llega un paso tarde.

### G1 · MEDIO, dedos y ojos · `s-senal`
Es la primera vez que se separan los imanes, y el pellizco, las astillas y los anteojos aparecen recién en `s-rotor`. Tampoco le habla a quien tiene el implante, que puede ser quien arma, ni dice cómo guardarlos.

- **Actual:** «Los imanes de neodimio, lejos de chicos y de personas con marcapasos: tragar dos o más es una urgencia médica.»
- **Nuevo:** «Los imanes de neodimio, lejos de chicos y de personas con marcapasos o desfibrilador implantado; si tenés uno, no hagas este proyecto. Tragar dos o más es una urgencia médica, aunque no duela: guardalos contados, en una caja cerrada. Ponete anteojos antes de separarlos y deslizá uno de costado, sin meter los dedos en el medio: se juntan de golpe, pellizcan y se astillan. Usá uno solo y dejá lejos los demás.»

### G2 · MEDIO, no sale y pellizca · `s-rotor`
Los vecinos van con polos opuestos, a 38 mm entre centros: se atraen con unos 0,3 N, casi tres veces lo que pesa cada imán (0,12 N). Sobre epoxi fresco patinan y se juntan. Falta también el cuidado con el epoxi.

- **Actual:** «pegalos con la marca hacia arriba, abajo, arriba, abajo.»
- **Nuevo:** «pegalos con la marca hacia arriba, abajo, arriba, abajo. Van de a uno: los vecinos se atraen y patinan sobre el epoxi fresco. Sujetá cada uno con cinta y esperá a que cure antes de acercar el siguiente.»

- **Actual:** «Pegá con epoxi, dejá curar lo que diga el envase y asegurá»
- **Nuevo:** «Usá el epoxi con guantes y ventilando, dejá curar lo que diga el envase y asegurá»

### G3 · MEDIO, capacitor al revés · `s-puente`
El texto cuida la polaridad del capacitor, pero no la de los rieles: con los cuatro diodos invertidos, el capacitor bien puesto igual queda al revés. Se descubre midiendo antes de ponerlo.

- **Actual:** «El capacitor va entre los rieles:»
- **Nuevo:** «Antes de poner el capacitor, girá despacio y medí en continua entre los rieles, punta roja en +: tiene que dar positivo. Si da negativo o casi cero, revisá las franjas de los diodos. Con el eje quieto, el capacitor va entre los rieles:»

### G4 · MENOR, LED por encima de su máximo · `s-antiparalelo` y `seguridad`
«3 vueltas por segundo» no dice si son de la manivela o del eje. Con un taladro 5 a 1, 3 de manivela son 15 del eje: hasta 15 V de pico y 33 mA, sobre los 30 mA del LED. Con 12 del eje el tope es 12 V y 25 mA.

- **Actual:** «sin pasar de 3 vueltas por segundo.»
- **Nuevo:** «sin que el eje pase de 12 vueltas por segundo (3 de manivela si tu taladro multiplica por 4).»

- **Actual:** «Usá solo el taladro de mano: uno eléctrico»
- **Nuevo:** «Usá solo el taladro de mano, sin pasar de 12 vueltas del eje por segundo: uno eléctrico»

### G5 · MENOR, cable enganchado · `s-estator`
Las bobinas tienen puntas sueltas de 15 cm a 2 o 3 mm de un disco que gira, y es la primera vez que se gira frente a ellas.

- **Actual:** «Con el taladro fijo, verificá a mano que nada roce.»
- **Nuevo:** «Sujetá los cables con cinta, lejos del rotor, para que no se enganchen. Con anteojos y el taladro fijo, verificá a mano que nada roce.»

### G6 · MENOR, corte · `materiales`
Nada dice cómo se hace un disco de 80 mm con el agujero centrado; en casa pide una sierra de copa y un taladro eléctrico. Si el agujero queda corrido, el rotor cabecea y roza a 2 mm.

- **Actual:** «bulón M6 de 100 mm con tuercas y arandelas como eje" }»
- **Nuevo:** «bulón M6 de 100 mm con tuercas y arandelas como eje", nota: "Pedí el disco ya cortado y con el agujero para el M6 bien centrado: si está corrido, cabecea y roza las bobinas" }»

### G7 · MENOR · `seguir`
Un imán más por pila suma 5 mm y las bobinas están a 2 o 3 mm: choca. Con agua o hélice, el tope de 12 V deja de depender de la mano.

- **Actual:** «Movelo con agua o con una hélice de cartón y anotá qué velocidad conseguís»
- **Nuevo:** «Movelo con agua (la parte eléctrica, lejos y seca) o con una hélice de cartón, sin pasar de 12 V, y anotá qué velocidad conseguís»

- **Actual:** «Agregá un imán a cada pila para acercar el flujo y medí cuánto cambia Φ»
- **Nuevo:** «Con anteojos, pegá un imán más en cada pila y medí cuánto cambia Φ; antes alejá las bobinas lo que mide ese imán, o chocan»

## cargador-solar

Las corrientes son chicas y el litio va siempre cerrado. Falta prohibir la conexión que el título del proyecto invita a hacer: el panel de 6 V directo al celular.

### C1 · GRAVE, daña o prende fuego una batería · `s-usb`
El resumen promete «cargar el celular con sol», el panel USB es opcional y en la mesa hay un panel de 6 V con cables sueltos. Nada prohíbe unirlos: sin carga da hasta 8,7 V, contra los 5 V que espera el USB.

- **Actual:** «Panel USB → medidor USB → power bank.»
- **Nuevo:** «**Nunca conectes el panel de 6 V a un celular ni a un power bank**: sin carga llega a 8,7 V, no a 5, y puede dañarlos o prender fuego la batería. Esto se hace solo con un panel que ya trae salida USB de 5 V: panel USB → medidor USB → power bank.»

### C2 · MEDIO, quemadura o principio de incendio · `s-curva` y `s-dia`
A 2,6 W una resistencia de 5 W queda muy caliente. `s-curva` permite apoyarla en madera, mientras la lista general pide algo que no arda, y nadie avisa del plástico de pinzas y cables. En `s-dia` son muchas horas y no dice qué hacer si uno sale.

- **Actual:** «Apoyalas sobre cerámica o madera, nunca papel ni tela, desconectá»
- **Nuevo:** «Apoyalas sobre cerámica, nunca sobre madera, papel, tela ni plástico, y que el cuerpo no toque cables ni fundas de pinzas. Desconectá»

- **Actual:** «(queda caliente horas), y anotá V una vez por hora»
- **Nuevo:** «(queda caliente horas). Si salís de casa, desconectala. Anotá V una vez por hora»

### C3 · MEDIO, caída a la calle · `s-condiciones` y `s-dia`
Pide probar con la ventana abierta y el aviso viene después de la instrucción. En `s-dia` el panel queda horas en «su mejor lugar», que suele ser el borde del balcón, y ahí no hay aviso.

- **Actual:** «Dejá puesta la de 2,2 Ω:»
- **Nuevo:** «Primero elegí dónde apoyar el panel: adentro o donde ni el viento lo pueda tirar, nunca en la mano por una ventana abierta. Dejá puesta la de 2,2 Ω, sobre la cerámica:»

- **Actual:** «Dejá el panel en su mejor lugar, con»
- **Nuevo:** «Dejá el panel en el mejor lugar de donde no se pueda caer (nunca en el borde de un balcón o alféizar), con»

### C4 · MEDIO, litio cargando sin nadie · `s-usb`
La carga dura horas y no dice dónde apoyar el power bank ni que haya alguien. El celular, que se carga en el paso siguiente, tampoco va al sol.

- **Actual:** «nunca al sol ni detrás del vidrio.»
- **Nuevo:** «nunca al sol ni detrás del vidrio. Apoyalo sobre algo que no arda y cargalo solo mientras estés en casa. El celular tampoco va al sol.»

## tablero-red-argentina

No hay riesgo físico. Uso personal, «no lo publiques», modelo y cuentas propias rotulados: todo está en el texto y también en la página que se genera.

### T1 · MENOR, uso de la API · `s-preguntas`
«Pocas consultas» no tiene número, y mientras se arma la página lo natural es volver a bajar. El script hace dos pedidos por corrida si el día es hoy, y la página se regenera sin pedir nada.

- **Actual:** «Usala para vos, con pocas consultas.»
- **Nuevo:** «Usala para vos, con pocas consultas: alcanza con una corrida por día (dos pedidos); para probar la página usá lo ya guardado.»

### T2 · MENOR, fuente · `s-pagina`
Los cinco números del ejemplo se leen en el campus sin decir de quién son.

- **Actual:** «el 24/12/2026 me dio pico de 24.153 MW a las 16:00:»
- **Nuevo:** «el 24/12/2026, con datos de CAMMESA, el script me dio un pico de 24.153 MW a las 16:00:»

## Avisos y honestidad del texto

- Ningún proyecto da a entender que el circuito se armó: el generador dice «mi cálculo (no una medición)» y el solar «No son mediciones».
- El «me dio» del tablero es una corrida de programa que el contraste repitió con el mismo resultado.
- Los tres de hardware muestran además el cartel de la ficha («nadie lo armó todavía», en `src/pages/proyectos/[slug].astro`).

## Lo que no comprobé

- El flujo de los imanes: me apoyo en los dos modelos del contraste, que coinciden.
- Las hojas del LED, del diodo y del panel: las abrió el contraste.
- La temperatura real de la resistencia, la relación del taladro que se compre, cron, precios ni la página en un navegador.

**Cierre:** aplicados los 19 con esta redacción, los cuatro quedan aprobados sin otra vuelta. Si se cambia el texto de un grave o de un medio, que lo mire otro agente.

Estado: APROBADOS CON ARREGLOS · 19 abiertos (2 graves, 9 medios, 8 menores)

## Cierre (2026-12-24, director)

Todos los arreglos quedaron aplicados con el texto exacto (por script, cada uno encontrado una sola vez).

Estado: APROBADOS · 0 abiertos
