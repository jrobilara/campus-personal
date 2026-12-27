# Verificación: Solar con batería para una casa: hacer la cuenta

- **Tema:** `energia/solar-para-tu-casa`
- **Fecha:** 2026-12-27
- **Verificador:** agente distinto del autor

**Método.** Bajé Sandia, NASA CR-165352 (OCR flojo) y PNNL 2022 a texto y busqué los pasajes; MacKay cap. 22 y la API del Global Solar Atlas, completos. Recalculé cargas, batería, kWp, ejercicios y trivia con script, y corrí `red-electrica/calculo.ts` con las posiciones de la consigna. Leí `solar-y-eolica` y `almacenamiento-de-energia`. No abrí la app.

| # | Afirmación | Fuente | Ubicación | Resultado | Nota |
|---|---|---|---|---|---|
| 1 | 99 julio, 94 junio, 163 enero, 1 583 año; 3,2, 3,1, 5,2 y 4,3 por día | solar-atlas | API, mensual | ✅ 99,4, 93,5, 162,6, 1583,0 | |
| 2 | Coherencia con `solar-y-eolica` (99 julio, 163 enero, 12,8 y 21 kWh) | ambos temas | | ✅ no se contradicen | aquél no dice que julio sea el mínimo |
| 3 | Respaldo en corte pide almacenamiento; sin batería se apaga | sandia-pv | §2.1, §2.2 | ✅ «This feature is not available without storage» | |
| 4 | Aislado: el inversor entrega los golpes de arranque; puede sumar grupo | sandia-pv | §2.3 | ✅ pasaje leído | |
| 5 | Tablero de cargas críticas | sandia-pv | figura 2-4 | ✅ | |
| 6 | Pico de arranque ×5 | ninguna | | supuesto sin fuente | H3, hay fuente |
| 7 | 45 W = 1,1 kWh/día; de 4 a 2 kWh/día | mackay | cap. 22 | ✅ pasaje leído | |
| 8 | Reducir la carga antes de dimensionar | nasa-manual | §4.1.2 | parcial | H4 |
| 9 | Cuenta mensual, manda el peor mes | nasa-manual | §6.2.1, paso 11 | ✅ «The month requiring the largest value…»; vale hoy | |
| 10 | Días de reserva: sin nada de sol | nasa-manual | §7.2 | ✅ «in the complete absence of sunlight»; vale hoy | |
| 11 | DoD 0,8 | pnnl-2022 | §4.1 | ✅ pasaje leído | |
| 12 | Ida y vuelta 86 % AC-AC | pnnl-2022 | tabla 4.4 | ✅ cifra; es de sistemas de red | H1 |
| 13 | 1,8 kWh, 270 W, 870 W; 2,4 y 4,8 kWh; 0,48 y 0,67 kWp; 17 kWh, 4,7 kWp, ×7 | propia | script | ✅ dan las cuentas | les falta el inversor: H1 |
| 14 | Simulador: 35, 73, 86 %; 3,8 kWh/día/kWp | código | `calculo.ts` corrido | ✅ 35,4, 73,1, 85,6, 3,83 | H2 |
| 15 | Ejercicios, `ordenar`, trivia e incorrectas | script | | ✅ ninguna incorrecta defendible | |
| 16 | Nadie sale creyendo que puede instalarlo | lectura | `<Ojo>` | ✅ lo dice claro | |

## Hallazgos de la primera vuelta (historia; su estado está abajo)

**H1 (grave): falta el consumo propio del inversor y la batería sale corta.** Un inversor encendido gasta aunque no haya nada prendido, todo el día. El manual Samlex PST-3000-12 (abierto y leído, especificaciones) declara «DC input current at no load < 1.6 A» a 12 V, unos 19 W = 0,46 kWh/día, un cuarto de los 1,8 kWh esenciales (el de 600 W, < 0,6 A). Con eso: 2,26 kWh/día, batería de **3,0 kWh** (no 2,4) y **0,84 kWp** en junio (no 0,67). El 86 % de PNNL es de un sistema de red y no incluye este gasto de un inversor casi sin carga. Corrección: fila en la tabla «Inversor encendido (supuesto 20 W; pedí el dato) | 20 W en vacío | 0,48 kWh»; total 2,3 kWh/día; rehacer 2,4/4,8 kWh, 0,48/0,67 kWp, «unas 7 veces» y la frase de los 3 kW; sumar a «Qué pedir en el presupuesto»: «cuánto consume el inversor en vacío». Fuente: `https://s1.solacity.com/docs/Samlex/11001-PST-600-1000-12-24-0618_Lrez.pdf` y `https://cdn.shopify.com/s/files/1/0782/2077/files/11001-PST-3000-12-24-1221_Lrez.pdf` (copias de distribuidores; son inversores de 12 V a 120 V y 60 Hz, sirven como orden de magnitud).

**H2 (medio): «autonomía» con dos sentidos.** El simulador llama autonomía al porcentaje del consumo cubierto sin comprar; el texto, después, a los días sin sol. En un tema sobre cortes, «86 %» se lee como respaldo. `solar-y-eolica` ya lo advierte. Agregar bajo el simulador: «Ojo: la "autonomía" del simulador es qué parte del consumo cubrís sin comprarle a la red. No dice si vas a tener luz en un corte ni son los días de autonomía de más abajo».

**H3 (medio): el ×5 tiene fuente y hay que decir para qué sirve.** Manual Samlex PST-600/1000, §2, tabla 2.1 «Inverter sizing factor»: acondicionador, heladera y freezer con compresor, **5**; el factor se multiplica por la potencia de funcionamiento para elegir la potencia **continua** del inversor, y el mismo manual dice que la corriente de rotor trabado puede llegar a 10 veces. El pico declarado de esos modelos dura menos de 8 ms. Redacción: «Un fabricante de inversores aconseja contar 5 veces la potencia de funcionamiento para una heladera a compresor, y avisa que el arranque puede llegar a 10 veces<Cita f="samlex" loc="tabla 2.1" />. Con 150 W son unos 750 W de inversor solo para la heladera. Pedí el dato de la tuya».

**H4 (menor): §4.1.2 no dice «achica paneles y batería a la vez».** Habla de limitar el pico y de métodos para reducir lo que se pide, como paso previo al diseño. Corrección: «El manual de NASA pone buscar cómo reducir la carga antes de dimensionar<Cita …/>; y menos energía por día es menos panel y menos batería». Igual criterio en `t-reducir` y `q-reducir`.

**H5 (menor): falta el envejecimiento de los paneles.** El mismo manual (§6.2.2) agranda el arreglo suponiendo 10 % de pérdida en su vida (lo leí; es un supuesto de 1981). Agregar junto a la batería: «los paneles también pierden con los años: dejá margen».

## Segunda vuelta (2026-12-27): control de `4ca57de`

Leí el diff completo del tema, la práctica, el proyecto y `FUENTES-tramo2-1.md`, también lo que cambió sin pedido. Sin builds ni app. Las filas de la tabla de arriba describen la primera versión.

| Hallazgo | Estado | Cómo lo comprobé |
|---|---|---|
| H1 consumo del inversor | cerrado | Manuales del fabricante, bajados y leídos: PST-300-12 «DC input current at no load < 500 mA»; PST-3000-12 «< 1.6 A» (6 y 19 W). Script: 2,265 kWh/día; 3,04 y 6,09 kWh; 0,845 kWp (2,63 kWh en junio); promedio anual 0,61 kWp (1,9 kWh); casa entera 13,08 kWh, 17,6 kWh y 4,88 kWp; «casi 6 veces» (5,8). Fila en la tabla, punto en el presupuesto, caso y práctica |
| H2 «autonomía» | cerrado | Advertencia bajo el simulador |
| H3 ×5 | cerrado | PST-300, tabla 2.1: compresor, 5; arranque hasta 10 veces; el texto dice que es margen de elección |
| H4 §4.1.2 | cerrado | Redacción nueva en cuerpo y `t-reducir` |
| H5 paneles | cerrado | 10 %, §6.2.2, aclarado que es de 1981 |

Práctica rehecha con script: `e-bateria-2dias` 6,13 (errores 4,8, 4,6 y 3,4, cada uno reproduce su explicación); `e-paneles-junio` 0,97; `q-vacio` 0,48 kWh, incorrectas no defendibles; `t-vacio` 0,48. Busqué números viejos (1,8, 2,4, 4,8, 0,48, 0,67, 870, 17 kWh, 4,7, «unas 7»): los 1,8 que quedan son las cargas sin inversor y el 4,8 es un distractor. El proyecto da el mismo consumo (2,265; el tema lo redondea a 2,27 y el programa imprime 2,26). Ninguna fuente es OpenStax. No hay hallazgos nuevos.

Estado del tema: APROBADO · 0 abiertos
