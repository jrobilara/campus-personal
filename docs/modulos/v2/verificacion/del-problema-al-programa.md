# Verificación: Del problema al programa

- **Tema:** `informatica/del-problema-al-programa`
- **Fecha:** 2026-12-27
- **Verificador:** agente distinto del autor

**Método.** Código de la página extraído y corrido tal cual con Python 3.12.3. `saldar` probado con 30.000 repartos al azar de enteros (1 a 7 personas). PDF de MIT 6.0001 (clases 2, 4 y 7) pasados a texto con `pdftotext`; Cornell y tutorial de Python leídos con WebFetch pidiendo cita literal. Componentes `SimBits` y `SimAlgoritmo` leídos. Sin build.

| # | Afirmación | Fuente | Resultado | Nota |
|---|---|---|---|---|
| 1 | Cuentas a mano de la juntada | cuenta | ✅ | 46 500, 11 625, saldos y pagos dan |
| 2 | Salida del programa (tres renglones) y `cada uno: 15500.0` | ejecución | ✅ | idénticas |
| 3 | A lo sumo n − 1 pagos; con restos que no dividen justo los saldos siguen sumando cero | cuenta | ✅ | sin fallas en 30.000 casos; `repartir(2, 3)` da `[1, 1, 0]` |
| 4 | Traza, `e-traza`, `e-cuota-resto`, trivias | cuenta | ✅ | no encontré segunda respuesta; en `e-casos-borde` solo la lista vacía lanza excepción |
| 5 | Invariante: definición y pasos, terminación | cornell-invariantes | ✅ | "true at the beginning and end of every iteration"; cantidad que decrece |
| 6 | 0,1 + 0,1 + 0,1 == 0,3 da False; `decimal` para contabilidad | python-flotante | ✅ | literal; "enteros en la unidad más chica" es criterio de oficio, la página no habla de plata |
| 7 | Casos borde y caja negra | mit-pruebas | ✅ | "designed without looking at the code", "empty lists, singleton list" |
| 8 | Bucles y acumulador; descomposición y abstracción | mit-control, mit-funciones | ✅ | `mysum += i` en clase 2 |
| 9 | Resolver a mano antes de escribir (tarjeta) | mit-funciones | ❌ H3 | |
| 10 | "las pruebas te dicen si sigue igual" | ejecución | ❌ H1 | |
| 11 | Simuladores: botones 0,1 y 0,5; búsqueda binaria con 50 y 1000 | código | ✅ | las consignas se contestan con lo que muestran |

## Hallazgos

**H1 (medio): las cuatro pruebas no miran ningún pago.** Las dos de `saldar` esperan lista vacía: una función que devuelva siempre `[]` las pasa, y un `sumar` que devuelva solo el último monto también pasa las cuatro. La sección 6 promete que, al cambiar `sumar`, "las pruebas te dicen si sigue igual". No es cierto, y enseña que alcanza con probar casos borde. Corrección: sumar al bloque de `assert` (verificado contra la salida de la página):

```python
assert saldar({"Ana": 30000, "Beto": 12500, "Caro": 0, "Dani": 4000}) == [
    ("Caro", "Ana", 11625), ("Dani", "Ana", 6750), ("Dani", "Beto", 875)]
```

**H2 (medio): con un monto con decimales el programa no termina nunca.** `saldar({"Ana": 12500.5, "Beto": 0, "Caro": 0})` queda en el `while`: los saldos no suman cero, agrega pagos de 0.0 sin parar y la lista `pagos` crece hasta llenar la memoria (reproducido con tope). El programa rechaza negativos pero no esto, y alguien que cargue centavos lo hace. Corrección, en `saldar`, después del control de negativos:

```python
    if any(not isinstance(monto, int) for monto in gastos.values()):
        raise ValueError("los montos van en pesos enteros")
```

Y en la lista de casos borde de la sección 1, agregar "un monto con centavos".

**H3 (medio): la tarjeta `t-primero-a-mano` cita una fuente que no lo dice.** La clase 4 de 6.0001 trata descomposición, abstracción, funciones y alcance; no habla de resolver un ejemplo a mano. Corrección, con lo que sí dice la clase 7 ("have a set of expected results: an input set, for each input, the expected output"): frente "¿Qué tenés que tener anotado antes de probar un programa?", dorso "Un conjunto de entradas y, para cada una, la salida esperada.", `fuente: mit-pruebas`.

## Segunda vuelta (cambio incluido en `4cfa3b7`)

La tabla y los hallazgos de arriba son los de la primera vuelta. Releídos el tema y la práctica enteros; código extraído de la página y corrido con `timeout` y `ulimit`.

| Hallazgo | Estado | Cómo lo comprobé |
|---|---|---|
| H1 pruebas sin pagos | ✅ cerrado | Las cinco pruebas pasan con el programa de la página y con `sum(gastos.values())`; un `saldar` que devuelve `[]` falla con `AssertionError`. Con un `sumar` que devuelve el último monto, el programa no termina (lo cortó el `timeout`), así que tampoco pasa. Corrijo mi nota de la primera vuelta: ese mutante ya no terminaba al importar |
| H2 decimales | ✅ cerrado | `12500.5`, `100.0`, `0.1` y `-0.5` dan `ValueError`; los enteros dan lo mismo que antes. El párrafo nuevo de la sección 5 es cierto |
| H3 tarjeta | ✅ cerrado | `t-conjunto-pruebas` coincide con la diapositiva de la clase 7 ("an input set", "for each input, the expected output"), leída en el PDF. No queda referencia al id viejo en `src/` |

Sin errores nuevos.

Estado del tema: APROBADO · 0 abiertos
