# Verificación: El wifi no llega a la pieza del fondo

- **Problema:** `wifi-que-no-llega`
- **Fecha:** 2026-12-27
- **Verificador:** agente distinto del autor

**Método.** Bajé con curl las páginas de Apple 102319 y TP-Link FAQ 468 y leí el texto extraído. Seguí las cinco salidas como para hacerlas en una casa. No hay cuentas. Lo marcado "de oficio" sale de mi conocimiento y solo sirve para abrir hallazgos.

| # | Afirmación | Fuente | Ubicación | Resultado | Nota |
|---|---|---|---|---|---|
| 1 | Madera y vidrio poco, ladrillo más, hormigón mucho, metal muchísimo | Apple | tabla de materiales | pasaje leído en el original | "Low… wood, glass"; "Medium… bricks"; "High… plaster, concrete"; "Very high… metal" |
| 2 | 5 GHz llega menos y atraviesa peor que 2,4 | TP-Link | Key Takeaways | pasaje leído en el original | "shorter range, and is more sensitive to physical obstacles" |
| 3 | Router alto, central, lejos de microondas y motores | TP-Link | Placement / interference | pasaje leído en el original | "elevated, central location"; "microwaves, monitors, electric motors" |
| 4 | Canales 1, 6 u 11 con muchas redes vecinas | TP-Link | Configuration | pasaje leído en el original | Correcto para 2,4 GHz; 1/6/11 no se pisan y se usan en Argentina (esto último, de oficio) |
| 5 | Punto intermedio con buena señal | sin fuente | salida 4 | pasaje leído en el original (TP-Link lo dice, aunque no está citado) | "about halfway between your router and the area with a poor signal" |

## Hallazgos abiertos

**H1 (medio): mover el router sin avisar lo de la fibra ni lo del corte.** Salida 1 y `seguridad[0]`. En muchas casas argentinas el equipo del comedor es el módem u ONT del proveedor, con fibra óptica o coaxil (de oficio). La fibra se quiebra si se dobla o se tira de ella, y mover el equipo corta internet y teléfono a toda la casa. Ninguna fuente citada lo trata. Corrección, agregar a `seguridad`: "Antes de moverlo, avisá en casa y desenchufalo. Si entra una fibra óptica (cable fino, casi siempre con conector verde o azul), no la dobles, no tires de ella ni la desconectes, y nunca mires la punta; si no llega, pedile al proveedor que la corra o mové solo tu propio router."

**H2 (menor): el costo del repetidor está incompleto.** Salida 4, `cuesta`. De oficio: un repetidor inalámbrico usa el mismo aire para recibir y reenviar, así que suele bajar bastante la velocidad; y un router viejo usado como punto de acceso con su DHCP prendido genera conflictos (el tema `dns-y-dhcp`). Corrección: "Comprar y configurar. Si repite por wifi, suele perder velocidad; si usás un router viejo, apagale el DHCP. Si queda donde la señal ya es mala, repite una señal mala."

**H3 (menor): cambiar la configuración sin anotar lo anterior.** Salida 2, `detalle`. Dice que es reversible, pero solo lo es si se sabe cómo estaba. Corrección: agregar "Antes, anotá o sacale foto a lo que había; al guardar, la red se corta un momento para todos."

**H4 (menor): "El fabricante" sin decir cuál.** `datos[2]`. La fuente es TP-Link y el router del caso puede ser de cualquiera. Corrección: "TP-Link, que fabrica routers, recomienda ponerlo alto…".

Estado: CON HALLAZGOS · 4 abiertos
