# Proyecto: tablero-red-argentina
Verificador distinto del autor · 2026-12-24 · método: `diseno/ENCARGO-VERIFICADOR.md`. Copié los bloques de código del YAML a una carpeta temporal y los corrí con Python 3.12 (dos pedidos de hoy y uno de demanda del 22/12, más la documentación Swagger). No probé cron, GitHub Pages, teléfono ni vi la página en un navegador.

## Afirmaciones
| Afirmación | Qué leí / hice | Resultado |
|---|---|---|
| El código corre | ejecutado contra la API real | ✅ salvo H5 |
| Pico 24.153 MW a las 16:00; 10.616 / 5.719 / 5.239 / 1.378 / 1.202 MW | mi corrida | ✅ idéntico |
| API abierta sin trámite, demanda y generación | original, documentación v1.2 | ✅; ver H2 |
| 1.755 / 25.105 / 9.639 / 7.678 MW, diciembre 2025 | original, Informe Anual 2025, tablas | ✅ |
| Grupos API = grupos del informe | el informe: «renovable» = Ley 27.191 (incluye hidro ≤50 MW: 523+82+113+4.496+2.464 = 7.678) e hidro >50 MW = 9.639. Swagger nombra los grupos y no los define | **no verificado**; el texto dice «supongo»; ver H4 |
| 34.024.515 t / 73.018 GWh = 0,466; 0,429 con térmica + importación; CC BY | original, XLSX 2013–2023, solapa 4 a) y página del dataset; script | ✅ (0,46597 y 0,42929) |
| Figura 39: puntos leídos a ojo | página 61 del informe FIUBA vista como imagen y medida por píxeles | ✅ salvo t = 5 s (≈48,35, no 48,55); resto a ≤0,1 Hz |
| Modelo: sin cortes cae bajo 45 Hz; unidades de la ecuación; rotulado «no son los del SADI» | ejecutado (mín. 38,9 Hz; con cortes 47,3) | ✅ |
| Inercia y estatismo | NERC (índice) y tema `frecuencia-y-apagones` | ✅ sin contradicción |

## Hallazgos
**H1 (medio, el primero a corregir): la página que se publica atribuye el 0,466 a la Secretaría.** Es cuenta propia (así lo dice `s-metodo`). En `s-portada`, reemplazar las dos líneas del CO2 por:
```
<p>CO2 estimado por quemar combustible: <b>{r["tco2"]:.0f} t</b> = MWh térmicos × 0,466
(cuenta propia con la planilla 2023 de la Secretaría de Energía; sin importación ni ciclo de vida).</p>"""
```
y en `s-cuentas` el comentario por: `# cuenta propia: 34,02 Mt de CO2 / 73.018 GWh térmicos (planilla 2023, Secretaría de Energía)`.

**H2 (medio): sobre los términos de CAMMESA falta lo que sí dice.** La API no declara licencia (Swagger: `"license":{}`), pero el sitio cammesaweb cierra con «Todos los derechos reservados» y la documentación presenta la API como destinada a los Agentes del mercado. No encontré una página de términos. En `s-preguntas` cambiar «No encontré una licencia explícita para esa API: usala para tu tablero, con pocas consultas, y no revendas los datos.» por: «No encontré una licencia ni términos de uso para esa API; el sitio de CAMMESA dice «Todos los derechos reservados» y la documentación la presenta para los agentes del mercado, aunque deja una parte sin trámite. Usala para vos, con pocas consultas; antes de publicar la página con sus datos, preguntale a CAMMESA.» En `s-publicar`, al principio: «Publicala solo si aclaraste los términos (ver el primer paso); si no, mandá el archivo a quien la vaya a probar.»

**H3 (medio): en la página los puntos no figuran como leídos a ojo** (solo en un comentario del código). En `s-comparar`: `<p>Un solo nodo con parámetros elegidos a mano. Puntos: leídos a ojo de la figura 39 del informe FIUBA para el ENRE (aproximados).</p>"""` y en `REAL` cambiar `5: 48.55` por `5: 48.35`.

**H4 (menor): el factor de planta se muestra sin el supuesto.** En `s-portada`, la línea de potencia instalada: `<p>Potencia instalada: diciembre de 2025 (CAMMESA, Informe Anual 2025). El factor de planta supone que los grupos de la API son los del informe (renovable: Ley 27.191, con hidro de hasta 50 MW; hidráulico: más de 50 MW).</p>`

**H5 (menor): `pagina.py 2026-12-22` (día bajado solo con demanda) termina en `KeyError: 'generacion'`.** En `s-pagina`, reemplazar la línea `archivo = sorted(...)` por (probado):
```
patron = f"{sys.argv[1] if len(sys.argv) > 1 else '*'}.json"
con_gen = [p for p in sorted(pathlib.Path("datos").glob(patron)) if "generacion" in json.loads(p.read_text())]
if not con_gen:
    sys.exit("No hay un día con generación guardada")
archivo = con_gen[-1]
```

**H6 (menor, oficio):** en Windows `write_text` sin codificación puede fallar con «■». En `s-pagina`, cerrar con `{modelo_svg()}""", encoding="utf-8")` (probado en Linux).

**H7 (menor):** `seguir` nombra «el proyecto sobre clima y demanda», que está en el plan y no en esta rama. Publicarlo junto o sacar la línea.

Estado del proyecto: OBSERVADO (0 graves, 3 medios, 4 menores abiertos)

## Cierre de ronda 2
Sobre `d79c7f2` (2026-12-24). Volví a extraer los bloques de código (ahora con `notas.py`) y los corrí: tres pedidos a la API. No miré la página en un navegador ni probé cron.

H1 a H7: **cerrados**.
- Sin datos, con un día de solo demanda y con `pagina.py 2026-12-22`: «No hay un día con generación guardada», sin traceback. Repetir `bajar.py 2026-12-22` dice «Ya guardado» sin consultar.
- Con el día de hoy genera la página: 0,466 rotulado como cuenta propia, supuesto de los grupos, «Uso personal», modelo como «NO es un dato» y puntos «leídos a ojo».
- El proyecto ya no publica; la línea de clima y demanda salió.
- «La serie mensual de CAMMESA termina en febrero de 2020»: comprobado en los CSV de generación histórica y de generación y demanda de los últimos años (último mes 2020-02); la página del conjunto dice CC BY.

Sigue sin verificar que los grupos de la API sean los del informe; el proyecto y la página lo dicen como supuesto.

Estado del proyecto: APROBADO · 0 abiertos
