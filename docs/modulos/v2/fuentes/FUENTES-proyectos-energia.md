# Fuentes · proyectos de energía (consultadas el 24/12/2026)

## radiografia-electrica-de-tu-casa

| id | Qué se leyó | Qué respalda | Notas |
|---|---|---|---|
| openstax-potencia | UP2 §9.5 (fragmentos sobre kWh y E = Pt) | cuenta de energía y costo | |
| enre-consumo | tabla completa | heladera con freezer 90 Wh por hora | la página no trae fecha |
| enre-consejos | pasajes sobre prolongadores, zapatillas y humedad | conexión directa del medidor | |
| srt-900 | pasaje de prueba mensual | botón de prueba | |
| brennenstuhl | Technical data | ±1 % o ±0,2 W, mínimo 0,2 W | versión británica: ejemplo de ficha, no recomendación |

Precios (24/12/2026): ARS 47.200,75 (gamaleds; visto en el título de un buscador, el sitio falló el certificado y no se abrió) y ARS 68.569,04 (resultado de buscador). Dólar BNA billete venta 1.655 (bna.com.ar, abierto ese día).
No usada: standby.lbl.gov (HTTP 403).
Inventado o supuesto: nada de números de medición; 2.000 W y 2.450 W son ejemplos. Los consejos de no medir motores grandes y de la heladera son de oficio. No se probó con un medidor.

## generador-a-mano

| id | Qué se leyó | Qué respalda | Notas |
|---|---|---|---|
| openstax-faraday | UP2 §13.1 (abierta; la usa también el tema) | inducción y signo | |
| openstax-generador | UP2 §13.6, ec. 13.16 | ε = NBAω sen ωt | |
| openstax-resistividad | UP2 §9.3 (pasaje sobre resistividad y cobre) | R de la bobina | cuenta con 1,72e-8 Ω·m, valor de oficio |
| tlhr5400 | hoja TLH.54 (copia de RS): máximos y características | VR 6 V, IF 30 mA, VF 2 V típ., 3 V máx. | |
| 1n5817 | hoja Vishay 88525 | VRRM 20 V, IF(AV) 1 A, banda = cátodo | |
| cpsc-imanes | centro de seguridad | ingestión de imanes | |

Ronda 2: cuatro bobinas de 400 e imanes de 20 × 5 mm. Φ calculado con script (imán como lámina de corriente, Br 1,17 a 1,2 T, inductancia mutua entre espiras coaxiales; no es medición): 52, 45 y 34 µWb a 2, 3 y 5 mm; 29 con 18 mm a 5 mm. Pico 0,57 a 1,04 V por vuelta/s; 69 Ω; 5 y 25 mA en los LED a 4 y 12 V.
Precios (12/2026): LED Adafruit 299 (25) USD 4; multímetro Adafruit 2034 USD 17,50; alambre 0,18 mm 22 m ARS 6.470 (resultado de buscador; seis rollos, unos USD 23). Imanes, diodos, capacitor, madera y taladro: estimados, sin relevar.
**El circuito no se armó.**

## cargador-solar

| id | Qué se leyó | Qué respalda | Notas |
|---|---|---|---|
| p126 | hoja completa, agosto de 2026 | 2,62 W, 7,48 V, 0,35 A, 8,74 V, 0,37 A | |
| pveducation | IV Curve (pasaje sobre MPP) | curva y punto de máxima potencia | |
| sparkfun-10w | hoja PRT-16835 | 10 W nominales, unos 3 W medidos | producto discontinuado |
| solar-atlas | API del punto -34,77, -58,62 | 163 kWh/kWp en enero, 99 en julio | |
| enre-consumo | tabla | heladera 2.160 Wh por día | |

Las tensiones de la curva salen de un modelo de un diodo ajustado a los cuatro datos de la hoja (script): 2,2 Ω 0,81 V; 10 Ω 3,70 V; 22 Ω 7,58 V y 2,61 W; 47 Ω 8,45 V; a un quinto de sol el máximo cae cerca de 100 Ω. No son mediciones.
Precios (12/2026): P126 USD 21 (voltaicsystems.com); medidor USB Adafruit 4232 USD 24,95; panel USB de 10 W entre USD 14 y 92 en un resultado de buscador, sin abrir publicaciones ni confirmar regulación (máximo del proyecto: 21 + 24,95 + 92 + resistencias y conector estimados = 145). Power bank no relevado.
**El circuito no se armó.** Los 8 Wh y 6 de 10 Wh son ejemplos.

## tablero-red-argentina

| id | Qué se leyó | Qué respalda | Notas |
|---|---|---|---|
| cammesa-api | PDF completo y Swagger; endpoints de demanda y generación usados el 24/12/2026 | parte abierta sin trámite | sin licencia explícita; la API no publica robots.txt (respuesta vacía) |
| cammesa-2025 | tabla de potencia instalada | 25.105 / 9.639 / 7.678 / 1.755 MW | |
| factor-co2 | XLSX 2013-2023 (CC BY), solapas resumen y 4 a) | 34.024.515 t, 73.018 GWh térmicos, 0,429 OM simple | 0,466 es cuenta propia |
| fiuba-2019 | §4.2 a §4.5, figura 39 (vista como imagen) | secuencia y frecuencia | puntos leídos a ojo |
| nerc | índice y pasajes de inercia y droop (la usa el tema) | estatismo e inercia | |

datos.energia.gob.ar: robots.txt prohíbe `/api/`; no se usó. El dataset "publicaciones-cammesa" termina en febrero de 2020: no sirve para esto.
Código: corrido con Python 3.12 en esta PC contra la API real; la página se miró en Chromium sin cabeza. No probados: cron ni teléfono. Ronda 2: el proyecto ya no publica la página; cammesaweb.cammesa.com cierra con «Todos los derechos reservados».
Parámetros del modelo elegidos a mano (H = 5 s, reserva 600 MW, cortes 2.300 MW, segunda salida 600 MW a los 21 s).

## Pedidos al director
Enlaces a temas que no están en esta rama:
- generador: `matematica-fisica/campos-electromagneticos`
- tablero: `servidores/scripting`
