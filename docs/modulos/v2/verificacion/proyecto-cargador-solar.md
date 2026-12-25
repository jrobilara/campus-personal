# Proyecto: cargador-solar
Verificador distinto del autor · 2026-12-24 · método: `diseno/ENCARGO-VERIFICADOR.md`. Ningún panel se midió. La curva la reajusté con un modelo de un diodo propio (script).

## Afirmaciones
| Afirmación | Qué leí / hice | Resultado |
|---|---|---|
| P126: 8,74 V, 0,37 A, 2,62 W, 7,48 V, 0,35 A; ficha 3,5 × 1,1 mm | original, hoja de agosto de 2026 | ✅ nominales; ver H2 |
| 2,2 Ω 0,8 V y 370 mA; 10 Ω 3,7 V; 22 Ω 7,6 V y 2,6 W; 47 Ω 8,5 V; a 1/5 de sol el máximo ≈100 Ω | script | ✅ coincide |
| Máximo de potencia | original, PVEducation «IV Curve» (fragmento) | ✅ |
| 163 y 99 kWh/kWp; 13,8 y 8,4 Wh/día | original, respuesta de la API del atlas; script | ✅ |
| Panel de 10 W que dio unos 3 W | original, hoja PRT-16835 | ✅ |
| Heladera 2.160 Wh/día; 157 y 257 paneles; FP 13 % | tabla del ENRE y script | ✅ |
| P126 USD 21; medidor USB Adafruit 4232 USD 24,95 | abiertos hoy | ✅ |
| Panel USB de 10 W, USD 14 a 92 | nadie abrió publicaciones | sin verificar |

**Lo armo de verdad:** se mide todo con un multímetro en tensión; 5 W sobran; el panel en corto no pasa de 0,37 A; litio solo en power bank cerrado y a la sombra, con el aviso en su paso. Coherente con `solar-y-eolica` y `almacenamiento-de-energia` (fragmentos).

## Hallazgos
**H1 (medio): «el modelo calcula» sin decir qué modelo.** En `s-curva` cambiar «Para el P126 a sol pleno el modelo calcula:» por «No son mediciones: ajusté un modelo de celda de un diodo a los cuatro datos nominales de la hoja del P126, y a sol pleno calcula:».

**H2 (medio): la hoja trae una columna «Expected» (con pérdidas reales) que el texto omite:** 2,21 W, 7,21 V, 0,31 A, 8,48 V y 0,31 A en corto. Con ella, 2,2 Ω da unos 0,7 V y 318 mA, no 0,8 V y 370. En `s-conectar`, después de «(7,48 V, 0,35 A).» agregar: «La misma hoja da aparte lo esperable con pérdidas reales: 8,48 V, 0,31 A en corto y 2,21 W (7,21 V, 0,31 A).»

**H3 (medio): `s-dia` deja una resistencia a potencia todo el día junto a la ventana y el aviso no está ahí.** Agregar tras «la resistencia del MPP»: «apoyada sobre un plato de cerámica, lejos de cortinas y papeles y fuera del alcance de chicos y mascotas (queda caliente horas)».

**H4 (medio): el máximo de USD 110 no sale de las cuentas** (21 + 24,95 + un panel USB de hasta 92 = 138, más resistencias) y el rango del panel USB no se relevó. Cambiar a `usdMax: 145` y la nota por: «Lo mínimo: panel de 6 V (USD 21) y resistencias. El medidor USB cuesta USD 25; el panel USB, entre USD 14 y 92 según un buscador, sin abrir publicaciones; el power bank, el que tengas».

**H5 (menor): la resistencia de 1 kΩ no se usa en ningún paso.** Sacar «; y 1 kΩ de 1/4 W o más» del material.

**H6 (menor): el P126 no termina en «dos cables» sueltos sino en una ficha.** Material: «Cables con pinzas y un conector hembra que reciba la ficha del panel (el P126 trae una macho de 3,5 × 1,1 mm)». El género de la ficha: mirarlo en la hoja o el panel antes de comprar.

**H7 (menor, oficio):** algunos medidores USB pierden el acumulado al quedarse sin alimentación. En `s-usb`, tras «al final del día»: «(antes de que se vaya el sol: muchos medidores se apagan y pueden perder la cuenta)».

Estado del proyecto: OBSERVADO (0 graves, 4 medios, 3 menores abiertos)

## Cierre de ronda 2
Sobre `d79c7f2` (2026-12-24). Leído el diff; ningún panel se midió.

H1 a H7: **cerrados** (modelo declarado; columna de pérdidas reales igual a la hoja: 8,48 V, 0,31 A, 2,21 W, 7,21 V; aviso de la resistencia en `s-dia`; USD 145 cubre 21 + 24,95 + 92 y unos 7 para resistencias y conector, estimados; 1 kΩ fuera; conector hembra; lectura antes del anochecer).

**H8 (menor): el multímetro está en la lista y el costo no dice que quedó afuera.** En `costo.nota`: «Panel 6 V USD 21; medidor USB USD 25; panel USB USD 14 a 92 (buscador, sin abrir); resistencias y conector estimados; sin power bank ni multímetro».

Estado del proyecto: OBSERVADO (0 graves, 0 medios, 1 menor abierto)

## Cierre final (2026-12-24, director)
H8: aplicado con el texto exacto del verificador.

Estado del proyecto: APROBADO · 0 abiertos
