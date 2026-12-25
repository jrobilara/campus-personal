# Verificación: La instalación de tu casa y sus protecciones

- **Tema:** `energia/instalacion-y-protecciones`
- **Fecha:** 2026-12-24
- **Verificador:** agente distinto del autor
- **Veredicto:** OBSERVADO

**Método.** SRT y ABB: PDF bajados y leídos con `pdftotext` ("pasaje leído"; de SRT, los tramos usados). OpenStax, AEA, Schneider y CDC: citas cortas devueltas por WebFetch ("fragmento"). Cuentas y respuestas con script. Simuladores: leí el código de `app/d` (solo lectura); nada visto en pantalla. Sin build. Texto copiado: no lo comparé de forma sistemática.

## Afirmaciones revisadas
| # | Afirmación | Fuente / ubicación | Lectura | Res. | Nota |
|---|---|---|---|---|---|
| 1 | Térmica en serie con el vivo; dos mecanismos | openstax-sistemas; abb | fragmento; pasaje leído | ✅ | |
| 2 | Curvas B 3-5, C 5-10, D 10-20; C16 = 80-160 A | abb | pasaje leído; script | ✅ | |
| 3 | 20,5 A sobre 16 A hace saltar "a los pocos minutos" | script; Schneider FA369327 | fragmento | ⚠️ | H2 |
| 4 | Diferencial compara vivo y neutro | openstax §23.8 | fragmento | ✅ | |
| 5 | No protege con vivo y neutro a la vez; no corta sobrecarga | deducción | oficio | ⚠️ | Correcta, sin rótulo (H3) |
| 6 | ≤30 mA en iluminación y tomas hasta 32 A; la guía cita AEA 2006 | srt-900 | pasaje leído | ✅ | El texto lo dice así |
| 7 | 300 ms a IΔn; 40 ms a 150 mA | srt-900, cinco ensayos | pasaje leído | ✅ | Son máximos de ensayo |
| 8 | Prueba mensual del botón | srt-900, Art. 4 | pasaje leído | ✅ | |
| 9 | Tabla 1 / 10-20 / 100-300 mA; 60 Hz, 1 s, tronco, hombre; mujeres 60-80 % | openstax §20.6 | fragmento | ✅ | |
| 10 | Piel seca y mojada | openstax §20.6 | fragmento | ✅ | |
| 11 | Verde y amarillo | srt-900 | pasaje leído | ✅ | |
| 12 | TT, falla típica 20 A, térmica no dispara al instante, protege el diferencial | srt-900 | pasaje leído | ✅ | |
| 13 | Sin tierra el diferencial corta recién con la persona en contacto | deducción | oficio | ⚠️ | Razonable, sin rótulo y citada a srt-900 en q-tierra-falta (H3) |
| 14 | 770 edición 2026; 771 edición 2006; vigencia sin confirmar | aea-770, tienda (primeros 100 000 caracteres) | fragmento | ✅ | La ficha solo da fecha de entrega (15/01/2026). Título de la 771: H8 |
| 15 | Zapatillas y alargues | sin cita | oficio | ⚠️ | H3, H8 |
| 16 | Qué hacer ante una descarga | sin cita | CDC, fragmento | ❌ | H1 |
| 17 | Ejercicios (18,2 A; emparejar; opción múltiple; V/F), 8 tarjetas, 5 trivias, 2 problemas, caso | — | resueltos; script | ⚠️ | Opciones incorrectas: no pude defender ninguna. Caso: H6 |
| 18 | SimCircuito serie-paralelo | código `app/d` | leído; sin pantalla | ❌ | H4, H5 |
| 19 | SimAlterna potencia, 2 → 4,5 kW pasa de 16 A (20,45 A) | código `app/d`; script | leído | ✅ | Pendiente de ver en pantalla |

**Estado del tema: OBSERVADO** (8 abiertos).

## Hallazgos abiertos

**H1 (grave): ante una descarga o agua falta cortar la corriente.** Hoy dice "no lo toques y llamá al 911": la persona puede seguir en contacto mientras se espera. Y "cosquilleo", "entró agua" u "olor/chispas" solo mandan a llamar.
Reemplazar la frase del 911 por:
> Si alguien está recibiendo una descarga, **no lo toques**. Cortá la corriente si podés hacerlo sin riesgo: bajá la llave general (solo la palanca, sin abrir nada) o desenchufá el aparato, con las manos secas y sin pisar agua. Llamá al 911 o a emergencias médicas. La tiene que ver un médico aunque parezca estar bien<Cita f="cdc-electricidad" />.

Reemplazar la viñeta **Llamar** por:
> - **Cortar y llamar:** si sentís un cosquilleo al tocar un aparato, hay olor a quemado, calor o chispas, o entró agua, no lo toques más; si podés llegar seco, bajá la llave general; y no vuelvas a conectar hasta que lo revise un matriculado. Si hay fuego, salí y llamá a los bomberos; no le tires agua.
> - **Llamar** si el diferencial no salta con el botón, no se puede volver a subir o salta seguido, o si la térmica salta seguido.

Fuente a sumar: CDC, "Qué hacer para protegerse de peligros eléctricos", https://www.cdc.gov/natural-disasters/es/response/que-hacer-para-protegerse-de-peligros-electricos.html (pasajes: "Primero observe. No toque.", "Apague la fuente de electricidad si es posible."). Lo de fuego, agua y manos secas es oficio: el autor tiene que respaldarlo.

**H2 (medio): la térmica no tiene por qué saltar con 20,5 A.** Es 1,28 veces la nominal. Según Schneider (IEC 60898-1), la corriente convencional de disparo es 1,45×In dentro de 1 h (23,2 A) y la de no disparo 1,13×In. Puede tardar muchísimo o no saltar, y el lector puede creer que "si no salta, está bien".
Agregar después de "sin que nadie se entere.":
> Y ojo al revés: con 20,5 A una térmica de 16 A puede tardar mucho, incluso más de una hora, en saltar. Que no salte no quiere decir que esté todo bien: estas llaves recién garantizan el corte dentro de la hora a 1,45 veces la nominal (23,2 A)<Cita f="se-60898" />.

Fuente: https://www.se.com/za/en/faqs/FA369327. En el caso real, cambiar "A los pocos minutos" por "Al rato".

**H3 (medio): deducciones sin rótulo.** Vivo y neutro, sin tierra y alargues son correctas como razonamiento, pero se leen como citadas. Agregar al final de "Lo que **no** hace…", del párrafo "Sin tierra…" y del de alargues: "(Esto sale de cómo funciona el circuito; no es una cita.)". Y falta una advertencia del mismo tipo; agregar tras "la corta rápido":
> Tampoco limita la corriente: hasta que abre, por el cuerpo pasa la que deje pasar la resistencia de tu piel, que puede ser mucho más que 30 mA. (Deducción, no cita.)

**H4 (medio): la consigna de SimCircuito no se puede contestar.** En `serie-paralelo` no se agregan ni se sacan resistencias (solo cambia su valor). Reemplazar por: `consigna="Con las mismas tres resistencias, pasá de «en serie» a «en paralelo»: ¿en cuál sale más corriente de la fuente? Es baja tensión: para entender, no para tu pared."`

**H5 (menor): las resistencias elegidas "se queman".** 12 Ω a 12 V disipa 12 W y el simulador avisa que una de 1/4 W se quema. Usar `resistencias={[1200, 2400, 3600]}` (serie 1,7 mA; paralelo 18,3 mA; máximo 0,12 W).

**H6 (medio): el caso califica "regular" reponer la térmica varias veces.** En `c-termica-del-domingo`, la opción "La subo varias veces hasta que aguante." tiene que ir a `final-mal` (o a un desenlace `mal` propio): texto "Reponés una y otra vez sin saber la causa y el cable o una conexión se siguen calentando". Si `final-regular` queda sin uso, borrarlo.

**H7 (menor): "Una zapatilla no crea tomas"** es literalmente falso. Poner: "Una zapatilla suma enchufes, no capacidad". Agregar: "Horno, pava y estufas van directo a la pared, no a una zapatilla ni a un alargue (oficio)."

**H8 (menor): título de la 771.** La tienda dice "Reglamentación para la ejecución de instalaciones eléctricas en inmuebles". Cambiar "(viviendas, oficinas y locales)" por "(instalaciones eléctricas en inmuebles)".

**Cruce con el área:** no vi contradicciones con almacenamiento ni con centro de datos en "no abrir".

## Cierre de ronda 2 (2026-12-24, `git diff c190868..928fdd2`)

**Lectura.** CDC, ENRE (hoy ENReGE) y la guía de emergencias de gub.uy: HTML bajado y leído. **OSHA no lo pude leer (403)** y no insistí. SimCircuito: código de `app/d`, sin pantalla. Sin build.

| Hallazgo | Estado | Evidencia |
|---|---|---|
| H1 cortar la corriente | PARCIAL | El orden "no tocar → cortar si es seguro → si no, distribuidora → emergencias" no manda a acercarse ni a pisar agua (CDC: "No se meta en agua estancada o acumulada para llegar al interruptor principal"). Faltan cosas: H9. La cita a OSHA: H10 |
| H2 térmica 20,5 A | CERRADO (8ea6728) | Texto y fuente se-60898; 23,2 A ✓ |
| H3 rótulos y límite de corriente | CERRADO (8ea6728) | Cuatro rótulos presentes |
| H4, H5 SimCircuito | CERRADO (8ea6728) | Opciones "En serie"/"En paralelo" existen; 1,7 y 18,3 mA; máximo 0,12 W. Pendiente de ver en pantalla |
| H6 caso | CERRADO (8ea6728) | Va a `final-mal`; no quedan referencias a `final-regular` |
| H7, H8 | CERRADO (8ea6728) | ENRE respalda no juntar consumos altos en un adaptador |

**H9 (medio): el párrafo de la descarga está escondido e incompleto.** Queda al final de "La norma y el electricista", sin título. No dice qué hacer si la persona no respira (CDC: empezar RCP; **lo omití en mi corrección de la ronda 1**), manda a llamar al 911 al final, y "La tiene que ver" no tiene antecedente. Borrar el párrafo "Si alguien está recibiendo una descarga…" y poner esto como primera sección de `<Formal>`, antes de "### La térmica":
> ### Si alguien recibe una descarga
>
> 1. **No toques a la persona**: puede seguir en contacto y pasarte la corriente<Cita f="cdc-electricidad" />.
> 2. Que alguien llame **ya** al 911 o a emergencias médicas; si no hay nadie más, llamá vos<Cita f="cdc-electricidad" />.
> 3. Cortá la corriente **solo si llegás sin riesgo**, seco, calzado y sin pisar agua: bajá la llave general, solo la palanca, sin abrir nada<Cita f="cdc-electricidad" />. Desenchufá el aparato solo si la ficha y el cable están sanos, secos y lejos de la persona (oficio).
> 4. Si no llegás así, no te acerques: avisá a emergencias y a la distribuidora.
> 5. Cuando ya no esté en contacto con la corriente, fijate si respira y tiene pulso; si no, empezá reanimación (RCP) y seguí lo que te indiquen por teléfono<Cita f="cdc-electricidad" />.
> 6. A la persona la tiene que ver un médico aunque parezca estar bien<Cita f="cdc-electricidad" />.
>
> Si el cable caído está en la calle, no te acerques: llamá a la distribuidora y a emergencias<Cita f="cdc-electricidad" />.

**H10 (medio): "no le tires agua" cita una fuente que no pude abrir.** Reemplazar `osha-matafuegos` por (pasaje leído: "si el fuego es de origen eléctrico (…) no se debe intentar apagar con agua"):
```yaml
  - id: sinae-incendios
    tipo: doc-oficial
    autor: "Sistema Nacional de Emergencias (Uruguay)"
    titulo: "Incendios en estructura"
    url: https://www.gub.uy/sistema-nacional-emergencias/politicas-y-gestion/incendios-estructura
```
y en la viñeta, `<Cita f="sinae-incendios" />`.

**H11 (menor): la viñeta "Cortar y llamar" no dice qué hacer si no se llega seco.** Después de "bajá la llave general<Cita f="cdc-electricidad" />" agregar: "; si no llegás así, no te acerques y llamá a un electricista o a la distribuidora".

**H12 (menor): nombre del organismo.** La página dice "ENReGE - Sector Electricidad (ex ENRE)". `autor: "ENReGE, Sector Electricidad (ex ENRE), en argentina.gob.ar"`.

**Estado del tema: OBSERVADO** (4 abiertos).

## Cierre final (2026-12-24, director)
Los arreglos de este informe se aplicaron en `ccd208e` con el texto exacto, y la validación Opus del área comprobó que están bien (`VALIDACION-energia.md`).

Estado del tema: APROBADO · 0 abiertos
