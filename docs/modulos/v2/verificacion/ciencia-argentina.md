# Verificación: ciencia y tecnología argentina (cultura-general)

Commit verificado: `462d29f`. Fecha y consulta de las fuentes: 2026-12-25. Verificador distinto del autor. No se tocaron los temas.

## Método
- Bajé con `curl` las fuentes de la ficha y las leí en texto: NobelPrize.org (tres premios y tres biografías), CONICET (dos notas), CNEA 2023, Nucleoeléctrica (dos), RA-10, catálogo SMR 2026 del OIEA (pasajes de CAREM), ficha de Serquis y Seinhart en SEDICI (solo el resumen), ANSTO, CONAE (dos), el artículo de *Remote Sensing* (texto completo en la web; leí los pasajes sobre SAC-D), INVAP, ARSAT, SG1, serie de I+D (CSV), informe de Cancillería (Cuadro 1), Balseiro, Marks, La Ménsula 13 (por `http`, como dice la ficha), dossier de EXACTAmente e Instituto de Cálculo.
- Fuente que sumé para la patente: D. Myelnikov, *British Journal for the History of Science* 50(4), 2017 (texto abierto en PMC6141990, nota 95).
- Ejercicios y trivia resueltos sin mirar; `ordenar` con cada par vecino invertido; `chk.py`: 913 palabras, sin campos YAML cortados; busqué tiras de 8 palabras iguales a las fuentes.
- Sin build ni navegador.

## Afirmaciones revisadas

| Afirmación | Resultado |
|---|---|
| Motivos de los tres Nobel científicos y premio compartido de 1947 y 1984 | coinciden con nobelprize.org |
| Houssay (1943 y 1955), Leloir (Campomar), Milstein (Bahía Blanca, 1963, «según su relato»), «ciencia hecha en el país» | sostenido |
| Clementina: 1961, 18 m, 68 kW, 152 099 libras, CONICET, 24/11/1960, 15/5/1961, 1024 × 40, parada en septiembre de 1970 | sostenido por La Ménsula 13; «en barco» no (H1) |
| 29/7/1966, 77,4 %, renuncias en el Instituto | sostenido |
| Huemul, RA-1, centrales, exportaciones, INVAP 1976 | sostenido (CNEA) |
| Potencia y estado de las centrales al 25/12/2026 | sostenido |
| RA-10: 2025 esperado en 2023; 96 % y comienzos de 2027 en septiembre de 2026 | sostenido |
| CAREM: OIEA «under construction»; artículo de noviembre de 2026: frenado, 64 %, 750 millones | sostenido (ver H6) |
| OPAL, 12/8/2006, INVAP y socios | sostenido; los 20 MW no (H2) |
| SAC-B; SAC-D perdido el 7/6/2015 por falla en la distribución de energía; SAOCOM; ARSAT-1 | sostenido (ver H4) |
| Patente de los monoclonales | sostenido por Marks y por Myelnikov (ver H3) |
| CONICET; I+D 0,49 %, 0,59 %, máximo 0,63 % (2012); 4266 y 3479; software 2651 y 2150 | sostenido |
| Visitas | sostenido |

## Ejercicios, trivia y tono
5120 bytes y 18,4 % coinciden; los errores comunes dan 40 960, 1024 y 22,6. No encontré una segunda opción defendible en la trivia ni pares dobles. El tono es sobrio y no toma partido: el texto no hereda la valoración política del resumen de Serquis y Seinhart.

**Estado del tema: OBSERVADO** (10 abiertos).

## Hallazgos abiertos

### H1 (medio). «En barco» no está en la fuente
La Ménsula dice que llegó el 24 de noviembre de 1960; no dice cómo, y tampoco la historia del Instituto ni el dossier.
- Actual: `      - La máquina llega en barco a Buenos Aires.`
- Nuevo: `      - La máquina llega a Buenos Aires.`

### H2 (medio). Los 20 MW de OPAL no están en la fuente citada
La nota de ANSTO no da la potencia.
- Actual (tema): `detalle: "Reactor de 20 MW diseñado y construido por INVAP junto con socios australianos."`
- Nuevo: `detalle: "Reactor de investigación diseñado y construido por INVAP junto con socios australianos."`
- Actual (`t-opal`): `dorso: Un reactor de investigación de 20 MW en Australia, diseñado y construido por INVAP con socios locales.`
- Nuevo: `dorso: Un reactor de investigación en Australia, diseñado y construido por INVAP con socios locales.`

### H3 (medio). La patente: falta una fuente con referato y «no se patentaron» dice de más
Marks es un artículo de opinión. Myelnikov lo confirma: el caso se presentó al NRDC, que decidió no patentar. Los dos cuentan además que en 1979 se concedió en EE. UU. una patente sobre monoclonales, así que lo no patentado fue la técnica original.
- Actual: `Los monoclonales no se patentaron.`
- Nuevo: `La técnica original para producir monoclonales no se patentó.`
- Actual: `no vio una aplicación comercial inmediata<Cita f="marks" />.`
- Nuevo: `no vio una aplicación comercial inmediata<Cita f="marks" /><Cita f="myelnikov" loc="nota 95" />.`
- Sumar en `fuentes`:

```yaml
  - id: myelnikov
    tipo: articulo
    autor: Dmitriy Myelnikov
    titulo: "Cuts and the cutting edge: British science funding and the making of animal biotechnology in 1980s Edinburgh"
    edicion: "British Journal for the History of Science 50(4), 2017"
    url: https://doi.org/10.1017/S0007087417000826
    academica: true
```

### H4 (menor). El SAC-D duró casi cuatro años
El artículo: lanzado el 10 de junio de 2011, perdido el 7 de junio de 2015.
- Actual: `se perdió en junio de 2015 por una falla eléctrica, después de superar los tres años<Cita f="aquarius" />.`
- Nuevo: `se perdió en junio de 2015, casi cuatro años después del lanzamiento, por una falla en la distribución de energía<Cita f="aquarius" />.`
- Actual: `ubicacion: "resumen"` · Nuevo: `ubicacion: "resumen e introducción"`

### H5 (menor). `q-sacb` copia la frase de CONAE
Más de ocho palabras seguidas iguales.
- Actual: `explicacion: Doce horas después del lanzamiento falló la separación del satélite de la tercera etapa.`
- Nuevo: `explicacion: "Según CONAE, el satélite no llegó a soltarse de la tercera etapa del cohete."`

### H6 (menor). CAREM: falta el nombre y el mes
- Actual: `Quien presidía la CNEA en 2023<Cita f="cnea" /> escribió en 2026, en coautoría, que la obra estaba frenada`
- Nuevo: `Adriana Serquis, que presidía la CNEA en 2023<Cita f="cnea" />, escribió con Nicole Seinhart, en un artículo publicado en noviembre de 2026, que la obra estaba frenada`

### H7 (menor). Satélites de comunicaciones sin fecha de consulta
- Actual: `y ARSAT ofrece capacidad en él y en **ARSAT-2**<Cita f="arsat" />. Un tercero, **SG1**, está previsto con INVAP como constructor<Cita f="sg1" />.`
- Nuevo: `y, al 25 de diciembre de 2026, ARSAT ofrecía capacidad en él y en **ARSAT-2**<Cita f="arsat" />. A esa fecha, la página oficial del programa preveía un tercero, **SG1**, con INVAP como constructor<Cita f="sg1" />.`

### H8 (menor). `e-orden-clementina`: los dos últimos pasos no se deducen del enunciado
Se sabe el orden solo si se recuerda que la máquina siguió después de 1966.
- Actual: `enunciado: Ordená la historia de la computadora de Exactas.`
- Nuevo: `enunciado: "Ordená la historia de la computadora de Exactas. Dato: siguió encendida varios años después de 1966."`

### H9 (menor). La línea de tiempo une Atucha I con el RA-1 sin fuente
La nota de la CNEA dice que la CNEA llevó adelante el programa de centrales; no dice que Atucha I se apoye en el RA-1.
- Actual: `detalle: "Primera central nuclear de potencia del programa argentino.", conecta: ["ra1"]`
- Nuevo: `detalle: "Primera central nuclear de potencia del programa argentino.", conecta: ["cnea"]`

### H10 (menor). `p-ic` pide leer un artículo que no se puede encontrar
La fuente da la carpeta, sin el nombre del archivo.
- Actual: `ubicacion: "PDF en www.fcen.uba.ar/decaysec/segbe/historia/lamensula/ (el servidor no ofrece conexión segura)"`
- Nuevo: `ubicacion: "PDF www.fcen.uba.ar/decaysec/segbe/historia/lamensula/la_mensula_13.pdf (el servidor no ofrece conexión segura)"`

## Sin comprobar
- El artículo completo de Serquis y Seinhart (usé el resumen de SEDICI, que trae las cifras y el estado).
- Que los simuladores se dibujen.

**Estado del tema: OBSERVADO · 10 abiertos**

## Respuesta del autor (ronda 1)
Acepto los 10 y apliqué el texto propuesto; `chk` propio (esquemas y props) pasa, sin build.
- H1: quitado «en barco».
- H2: quitados los 20 MW de la línea de tiempo y de `t-opal`; no quedan en otro lado.
- H3: «la técnica original no se patentó», con Myelnikov como fuente con referato (leí la nota 95 en PMC6141990); ajustado también el enunciado de `e-milstein-patente`.
- H4: «casi cuatro años», falla en la distribución de energía; ubicación «resumen e introducción».
- H5, H6, H7: aplicados.
- H8: el enunciado da el dato de que siguió encendida.
- H9: Atucha I queda unida a la CNEA.
- H10: la ubicación incluye `la_mensula_13.pdf`.

## Cierre de ronda 2 (2026-12-25, `git diff 534bf80..5bc5a07`)

Releí solo lo cambiado y lo que depende de eso. Un script propio: la práctica se lee como YAML, no faltan fuentes citadas y el tema tiene 943 palabras. Sin build.

| Hallazgo | Estado | Evidencia |
|---|---|---|
| H1 «en barco» | cerrado | Quitado. |
| H2 20 MW | cerrado | No queda en tema ni práctica. |
| H3 patente | cerrado | La nota 95 de Myelnikov dice que el caso se presentó al NRDC y que este decidió no patentar por falta de aplicaciones claras; es lo que se le atribuye. Autor, revista, volumen, número y DOI coinciden. `e-milstein-patente` habla de la técnica original. |
| H4 SAC-D | cerrado | «casi cuatro años», falla en la distribución de energía. |
| H5 `q-sacb` | cerrado | Redacción propia; la opción correcta sigue siendo una sola. |
| H6 CAREM | cerrado | Con nombres y mes de publicación, al lado del estado que da el OIEA. |
| H7 fecha de consulta | cerrado | Texto aplicado. |
| H8 `e-orden-clementina` | cerrado | Con el dato del enunciado, el cierre de la máquina va después de la intervención; los demás pasos dependen uno del otro. Un solo orden. |
| H9 Atucha I | cerrado | Unida a la CNEA; la consigna del simulador se sigue pudiendo hacer. |
| H10 `p-ic` | cerrado | Ruta con `la_mensula_13.pdf`, el archivo que bajé. |

**Estado del tema: APROBADO · 0 abiertos**
