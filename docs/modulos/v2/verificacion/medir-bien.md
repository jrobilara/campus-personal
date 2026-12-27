# Verificación: Medir bien: error, incertidumbre y calibración

- **Tema:** `analisis-datos/medir-bien`
- **Fecha:** 2026-12-27
- **Verificador:** agente distinto del autor

**Método.** Bajé los originales (GUM, VIM y MIT en PDF pasados a texto; NIST y Fluke en HTML completo, sin resumen) y leí los pasajes. Cuentas rehechas con Python. `SimMuestreo` adc comparado con `muestreo/calculo.ts`, sin navegador. No miré las figuras del MIT. Sin build.

| # | Afirmación | Fuente | Ubicación | Resultado | Nota |
|---|---|---|---|---|---|
| 1 | Incertidumbre; tipo A y B por cómo se evalúa | gum | §3.2, §3.3.3 a 3.3.5 | ✅ | pasaje leído en el original |
| 2 | Exactitud, precisión, errores aleatorio y sistemático, resolución | vim | §2.13, 2.15, 2.17, 2.19, 4.14 | ✅ | leído |
| 3 | Calibrar; no es ajustar | vim | §2.39 y nota 2 | ✅ | nota 2 leída: no confundir calibración con ajuste |
| 4 | Dardos y sesgo invisible; cuadratura; restas parecidas | mit16621 | diaps. 7, 8, 13, 14 | ✅ | leído |
| 5 | s/√n; a/√3; δ/√12; derivadas parciales; corrección | gum | §4.2.3, 4.3.7, F.2.2.1, 5.1.2, 3.2.3 | ✅ | leído |
| 6 | k y declararlo; una o dos cifras | gum | §6, §7.2.6 | ⚠️ H3 | leído |
| 7 | Las condiciones de la especificación | gum | §4.3.7, ejemplo 2 | ⚠️ H4 | leído |
| 8 | ±(% + dígitos) | fluke-exactitud | exactitud | ✅ | leído: su ejemplo ±(2 % + 2) coincide; también coincide con `medir-y-diagnosticar` |
| 9 | Punto de hielo | nist-hielo | ice melting point | ⚠️ H1, H5 | leído entero |
| 10 | 23,20; s 0,149; uA 0,047; 0,577; 0,029; uc 0,58; U 1,2; diferencia 0,82 y 1,6 | script | | ✅ | |
| 11 | ADC: 675 → 704; 3,44 V; 0,14 V | script y componente | | ✅ salvo H2 | |
| 12 | Ejercicios (0,154; 0,50; 2,89; orden; parejas; opciones), trivia, tarjetas, problemas | script y lectura | | ✅ | resueltos; no encontré segunda respuesta ni orden alternativo |
| 13 | Materia 3628 (Mediciones) | unlam-planes | Física I | ✅ | |

## Hallazgos de la primera vuelta (historia; su estado está abajo)

**H1 (medio): la fuente citada dice que no se corrija cuando el error excede lo declarado.** NIST, "What Do You Do If a Thermometer Fails Its Verification?": si el error supera la especificación o la tolerancia de uso, se saca de servicio y se recalibra, y "Do NOT correct the reading by the observed error" salvo que el fabricante lo recomiende. El tema enseña a corregir (párrafo de calibración, `p-punto-de-hielo`, `q-hielo`) sin ese límite. Corrección, al final del párrafo del punto de hielo: "Si el desvío es mayor que lo que declara el fabricante, no lo arregles restando a mano: puede estar roto. NIST pide sacarlo de uso y recalibrarlo, salvo que el fabricante indique cómo corregirlo<Cita f="nist-hielo" />". En la explicación de `q-hielo`, cambiar "La corrección es restar." por "Si entra en lo que declara el fabricante, podés anotarlo como su desvío ahí; si no, el aparato no sirve así."

**H2 (menor): "casi 29 escalones".** 0,1375 V son 28,2 escalones de 5/1024 V (29,3 de 4,8/1024); 29 es la diferencia de códigos. Corrección: "Se equivoca en 0,14 V, los 29 códigos de diferencia, mientras sigue mostrando…".

**H3 (menor): §6 no pide declarar k.** §6 define U = k·uc y dice que k suele ir de 2 a 3; declarar k está en §7.2.3 d). Corrección: en el texto, `loc="§6 y §7.2.3"`, y sumar §7.2.3 a `ubicacion` de `gum`.

**H4 (menor): el ejemplo 2 de §4.3.7 no habla de temperatura.** Da el rango y el tiempo desde la calibración, y el texto les suma la temperatura bajo la misma cita. Corrección: "Los números valen solo en las condiciones que declara el manual (rango, tiempo desde la calibración)<Cita …/>; suele declarar además un rango de temperatura: buscalas antes de creerle" (`medir-y-diagnosticar` ya cita un caso: 18 a 28 °C).

**H5 (menor): el punto de hielo queda flojo para hacerlo.** NIST pide trozos de hasta 1 cm, sonda sumergida 10 a 15 cm si se puede, y la punta a 2 cm de las paredes y unos 5 cm del fondo. "Varios centímetros" no alcanza. Corrección: "…con trozos de hielo de 1 cm o menos, y la sonda metida lo más hondo que permita (NIST pide 10 a 15 cm si se puede), sin tocar las paredes ni el fondo".

## Segunda vuelta (commit `4f60c85`)

Leí el diff y releí tema y práctica. La tabla de arriba es la de la primera vuelta. `consigna` contrastada con `SimMuestreo` adc: bajar la referencia a 4,8 V no mueve la entrada y el código se lee en pantalla (675 → 704). Sin navegador ni build.

| Hallazgo | Estado | Cómo lo comprobé |
|---|---|---|
| H1 corregir o no | ✅ cerrado | Párrafo nuevo, `p-punto-de-hielo`, `q-hielo` y la tarjeta `t-corregir-o-no` dicen lo mismo: si excede lo declarado no se resta a mano; coincide con el pasaje de NIST leído en la primera vuelta |
| H2 "casi 29 escalones" | ✅ cerrado | "los 29 códigos de diferencia" |
| H3 declarar k | ✅ cerrado | "§6 y §7.2.3", también en `ubicacion` |
| H4 temperatura | ✅ cerrado | Quedó fuera de la cita |
| H5 punto de hielo | ✅ cerrado | 1 cm, 10 a 15 cm, 2 y 5 cm: coinciden con NIST |

Estado del tema: APROBADO · 0 abiertos
