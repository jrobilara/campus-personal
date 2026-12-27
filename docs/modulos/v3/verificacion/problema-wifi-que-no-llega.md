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

## Segunda vuelta

**Fecha:** 2026-12-27, sobre el commit `4a32ae7` (HEAD `aa060c5`). Releí el problema entero. Abrí con curl FOA (safety) y TP-Link FAQ 1384 y leí los pasajes. Los topes del contrato §3 los conté con un script, y que no haya fuentes sin usar ni citas colgadas.

| Hallazgo | Resultado | Por qué |
|---|---|---|
| H1 fibra y corte | resuelto | `seguridad[0]` avisa del corte ("el teléfono si depende de él", correcto así), manda desenchufar y cuida la fibra. El dato nuevo está respaldado por FOA (luz infrarroja, no mirar). |
| H2 repetidor y DHCP | resuelto | Ya dice medir la velocidad y apagar el DHCP. La redacción trae un error nuevo (H5). |
| H3 anotar lo anterior | resuelto | Está en el `detalle` de la salida 2. |
| H4 "El fabricante" | resuelto | Dice TP-Link. |

### Hallazgos nuevos, abiertos

**H5 (medio): el router viejo como punto de acceso necesita cable.** Salida 4. El `detalle` habla de un equipo a mitad de camino que "vuelva a emitir" la señal (repetir por aire) y agrega que un router viejo usado como punto de acceso se configura apagando el DHCP. La fuente citada dice que ese modo "extends Wi-Fi coverage by connecting your router to an existing wired network": sin cable al router principal no emite nada. Además, en el método manual pide cambiar también la IP de LAN, fuera del rango DHCP. Corrección: "Si usás un router viejo como punto de acceso, va unido por cable al principal (no repite por aire): se le pone una IP libre fuera del rango del DHCP y se le apaga el DHCP, o se usa su modo punto de acceso."

## Tercera vuelta

**Fecha:** 2026-12-27, sobre el commit `0911cf7`. Leí su diff contra el resto del problema; no reabrí fuentes (uso los pasajes leídos antes).

| Hallazgo | Resultado | Por qué |
|---|---|---|
| H5 punto de acceso | resuelto | Separa repetidor o malla del router viejo, que va por cable, con IP libre fuera del rango y DHCP apagado, o en modo punto de acceso. Coincide con TP-Link 1384 y con la salida del cable. |

Estado: APROBADO · 0 abiertos
