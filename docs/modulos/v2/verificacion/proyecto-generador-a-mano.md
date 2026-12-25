# Proyecto: generador-a-mano
Verificador distinto del autor · 2026-12-24 · método: `diseno/ENCARGO-VERIFICADOR.md`. El generador no se armó. El flujo lo calculé con un modelo propio (script: imán como solenoide equivalente, Br 1,17–1,2 T, flujo promediado sobre las espiras, cuatro imanes alternados). Es cálculo, no medición. Busqué datos publicados de bobinas e imanes parecidos y no encontré ninguno comparable.

## Afirmaciones
| Afirmación | Qué leí / hice | Resultado |
|---|---|---|
| Movimiento relativo, signo; ε = NBAω sen ωt | original, OpenStax §13.1 y §13.6 (fragmentos) | ✅ |
| 0,5 V de pico por vuelta/s con N = 800 y 50 µWb; 24 v/s para 12 V; Φ ≈ m/10.000 | script | ✅ aritmética |
| Φ = 50 µWb | modelo propio: 49 µWb con 20×5 mm a 2,5 mm; 33 con 20×3; 22–23 con 3 mm a 4–5 mm o imán de 18 | correcto solo con 5 mm; ver H1 |
| 17 / 21 / 11 Ω por bobina; «70 m o más» | script, ρ 1,72e-8 (oficio) | ✅ |
| TLHR5400: VF 2 V típ. (3 máx.), 30 mA, VR 6 V | original, hoja TLH.54 | ✅; además 3,5 mcd típ. a 10 mA: tenue |
| 1N5817: 20 V, VF 0,45 V a 1 A, banda = cátodo | original, hoja 88525 | ✅ |
| Puente D1–D4, serie de bobinas a 180°, antiparalelo, polaridad del electrolítico | seguidos pata por pata | ✅ |
| 5 mA a 4 V; 27 mA a 12 V; 53 mW; 0,55 W; ≈0,1 A en corto | script | ✅ |
| Ingerir dos o más imanes es urgencia | original, CPSC | ✅; la página no nombra marcapasos (oficio, correcto como precaución) |
| Precios Adafruit (imán 9, LED 299, multímetro 2034) | abiertos hoy | ✅ 2,50 · 4 · 17,50 |

### Rango razonable (pico en A–B, por vuelta/s del rotor)
| Caso | V por v/s | v/s para los LED en antiparalelo (≈2 V) | v/s para el LED tras el puente (≈2,5 V) |
|---|---|---|---|
| 20×5 mm, 2–2,5 mm | 0,45–0,48 | 4–4,5 | 5,5 |
| 20×3 mm, 2,5 mm | 0,31 | 6,5 | 8 |
| 20×3 o 18×3 mm, 4–5 mm (malo) | 0,21 | 9,5 | 12 |
| dos imanes de 3 mm apilados, 2 mm | 0,55 | 3,6 | 4,5 |

Con taladro de 3 o 4 a 1 (las relaciones que aparecen en el comercio; la de este taladro no se especifica) y 2–3 vueltas/s de manivela, el rotor va a 6–12 v/s. **En el caso malo el LED del puente no prende o apenas se ve.** Los umbrales de «apenas se ve» son de oficio.

## Hallazgos
**H1 (medio, el más importante): en el caso malo no prenden y el texto no dice cómo diagnosticar ni cómo arreglarlo.** La lista admite imanes de 3 mm, con los que el número del texto queda un 60 % alto. Tres cambios:
1. Material de imanes: «Imanes de neodimio en disco, de 20 × 5 mm, iguales (con 3 mm, comprá 8 y apilalos de a dos)», cantidad «4».
2. En `s-cuenta`, después de «(un **supuesto**: depende de tus imanes y de la separación)» agregar: «Con imanes de 5 mm de espesor a 2 mm es razonable; con 3 mm y las bobinas a 4 o 5 mm puede ser menos de la mitad.»
3. Al final de `s-puente` agregar: «Si no prende ninguno de los LED (acá o en el paso anterior): probá con la pieza a oscuras y mirando de frente. Sacá el LED, girá tan rápido como puedas y medí en tensión continua entre los rieles: con menos de 2 V no alcanza. En orden: acercá las bobinas a 2 mm sin que rocen; apilá un segundo imán igual en cada posición (con el mismo polo hacia afuera); usá un taladro que multiplique más. Si marca casi cero, revisá las puntas lijadas, la serie de las bobinas y que los imanes alternen.»

No propongo más vueltas: con 600 por bobina el diámetro pasa de unos 40 mm y el borde queda contra el eje.

**H2 (medio): `s-grafico` pide cinco puntos y da tres velocidades.** Cambiar «girá a 1, 2 y 3 vueltas de manivela por segundo» por «girá a 1, 1,5, 2, 2,5 y 3 vueltas de manivela por segundo (con el metrónomo en 60, 90, 120, 150 y 180 golpes por minuto, una vuelta por golpe)».

**H3 (medio): armado mecánico incompleto.** La bobina de 35 mm centrada a 22 mm llega a 4,5 mm del eje; una arandela M6 tiene unos 6 mm de radio y tuerca más arandela unos 6,5 mm de alto: con imanes de 3 mm rozan. No se dice el largo del bulón, y los dos apoyos de `s-freno` no están en materiales.
- Material del disco: «…y un bulón M6 de al menos 80 mm con tuercas y arandelas como eje».
- Material de la base: agregar «dos apoyos con un agujero de 7 mm para el eje».
- En `s-rotor`, después de «apretalo con tuercas»: «dejando del lado de los imanes solo la cabeza del bulón, sin arandela ni tuerca que sobresalgan hacia las bobinas».
- En `s-freno`, después de «sobre dos apoyos»: «con las bobinas otra vez a 2 o 3 mm de los imanes».

**H4 (medio): «Precios de tiendas» no es cierto para todo.** Según las fuentes, diodos, capacitor, taladro e imanes de 20 mm son estimados y el alambre salió de un buscador. `costo.nota`: «Alambre, imanes, LED y componentes; sin multímetro (desde USD 17,50) ni taladro de mano. Estimado: los imanes de 20 mm, los diodos y el capacitor no se relevaron, y el precio del alambre es de un resultado de buscador».

**H5 (menor): avisos en el paso.** Agregar al principio de `s-senal`: «Los imanes de neodimio, lejos de chicos y de personas con marcapasos: tragar dos o más es una urgencia médica.» Y al final de `s-rotor`: «Solo taladro de mano, nunca eléctrico.»

Estado del proyecto: OBSERVADO (0 graves, 4 medios, 1 menor abiertos)
