# FUENTES — Electricidad y energía (temas 1 a 3)

- Escritor: escritor v2 energia-a · Fecha: 2026-12-24

## como-se-genera

| # | Afirmación clave (paráfrasis) | Dónde está | Fuente (id) | Ubicación exacta | Cómo se verificó |
|---|---|---|---|---|---|
| 1 | Un flujo magnético que cambia induce fem; alcanza el movimiento relativo. ε = −N dΦ/dt. | Intuición, Formal | openstax-up2 | §13.1 | Abierta (WebFetch) |
| 2 | Bobina girando: ε = NBAω sin ωt | Formal | openstax-up2 | §13.6 | Abierta |
| 3 | Carnot 1 − Tc/Th, máximo entre dos focos | Formal | openstax-up2 | §4.5 | Abierta |
| 4 | Potencia vs energía y factor de planta | Intuición, Formal | eia-capacidad | FAQ 101 | Abierta |
| 5 | Ciclo Rankine: bomba, caldera, turbina, condensador | Formal | mit-16unified | §8.5 (node65) | Abierta |
| 6 | Ciclo combinado: ηB+ηR−ηBηR; ejemplo 40 %+30 % = 58 % | Formal | mit-16unified | node67 | Abierta |
| 7 | Tres fuentes desfasadas 120° | Formal | fiore-ac | §9.2, p. 339 | PDF leído con pdftotext |
| 8 | Celda solar: unión p-n separa portadores | Formal | pveducation | Solar Cell Structure | Abierta |
| 9 | Fisión → agua caliente → vapor → turbina | Formal | openstax-up3 | §10.5 | Abierta |
| 10 | U = mgy | Formal | openstax-up1 | §8.1 | Abierta |
| 11 | Hidro ≈90 % de rendimiento; potencia según caudal y salto | Formal | usbr-hidro | texto del folleto | PDF leído |
| 12 | La nube de la torre es agua condensada por punto de rocío | Intuición | openstax-cp | §13.6 | Abierta. La fuente explica niebla/condensación; aplicarlo a la torre es inferencia propia |
| 13 | Demanda, generación e importación 2025, renovables ley 27.191, térmica, nuclear, hidro | Caso, Formal | cammesa-2025 | resumen anual, lámina Generación | PDF leído |
| 14 | Potencia instalada septiembre 2025 por tecnología | Formal | se-trim-3t25 | Tabla 10 | PDF leído |
| 15 | Medianas de ciclo de vida (g CO2e/kWh) | Formal | nrel-lca | Tabla 1 | PDF leído |

**Números propios:** 2 400 / 1 200 MWh; Carnot con 540 °C y 30 °C (62,7 %); represa 100 m³/s y 30 m (26,5 MW) y 50 m³/s y 40 m (16,7 MW); parque de 50 MW (42,0 %); FP calculados dividiendo energía anual 2025 por potencia de sept. 2025 × 8760 (70,0 / 47,1 / 34,3 / 26,9 %). La generación local ≈142 800 GWh es 147 096 − 4 304.

**Fuentes que rechazaron:** IPCC (403, AR5 anexo III y AR6) y UNECE (403); se usó el resumen de NREL (dominio nlr.gov). CAMMESA informe anual completo supera el tope de tamaño; se usó el resumen anual.

**Simuladores:** SimRedElectrica y SimAlterna todavía muestran "en construcción" en este worktree; las consignas siguen el CONTRATO-V2 §9.

## solar-y-eolica

| # | Afirmación clave (paráfrasis) | Dónde está | Fuente (id) | Ubicación exacta | Cómo se verificó |
|---|---|---|---|---|---|
| 1 | Condiciones estándar: 1000 W/m², 25 °C, AM1,5 | Intuición | pveducation | Module Measurement | Abierta |
| 2 | Horas solares pico | Intuición | pveducation | Average Solar Radiation / Peak sun hours | La URL "peak-sun-hours" dio 404; se leyó average-solar-radiation |
| 3 | Potencia máxima cae 0,4-0,5 %/°C (Si) | Formal | pveducation | Effect of Temperature | Abierta |
| 4 | Curva I-V y MPP | Formal | pveducation | IV Curve | Abierta |
| 5 | Sombra en serie y diodos de bypass | Formal | pveducation | Shading | Abierta. El "puede bajar a la mitad" es el ejemplo de la página |
| 6 | Inversor: MPPT, alterna sincronizada | Formal | sandia-pv | §2.1 | PDF leído |
| 7 | Anti-isla: evita energizar línea con personal; grupo electrógeno mal enchufado | Intuición | irec-red | cap. 3, Islanding | PDF leído |
| 8 | Potencia ½ρAv³Cp; Betz 59,3 %; en la práctica < 50 % | Formal | ece333 | clase 6, láms. 13-18 | PDF leído |
| 9 | Promedio de v³ distinto de cubo del promedio | Formal | ece333 | clase 7, láms. 16 y 25 | PDF leído; el 6/π es cuenta propia |
| 10 | Atlas La Matanza: PVOUT 1583 kWh/kWp año, julio 99,4, enero 162,6 | Formal | solar-atlas | API, punto -34,77, -58,62 | Leído |
| 11 | Ley 27.424: balance neto, autorización, adhesión provincial | Formal | ley-27424 | arts. 3, 8, 12, 40 | InfoLEG texto actualizado, abierto |
| 12 | Generación eólica y solar 2025 | Formal | cammesa-2025 | Generación renovable | PDF leído |

**Números propios:** el caso (8 paneles de 500 Wp, 600 W); 200 W/m² y rendimiento 0,75 supuestos; 3,37 kW; viento con rotor de 100 m y 80 m; ejemplo 4/12 m/s.
**Cambios respecto del plan:** MacKay no se usó (las fórmulas son imágenes en la web); se usó la ECE 333 de Illinois como académica. La edición de los datos del atlas es 1.7.

## transformadores-motores-generadores

| # | Afirmación clave (paráfrasis) | Dónde está | Fuente (id) | Ubicación exacta | Cómo se verificó |
|---|---|---|---|---|---|
| 1 | Inducción mutua, V2/V1 = N2/N1, I inversa, potencia conservada, 1 % de pérdidas, alta tensión | Intuición, Formal | openstax-up2 | §15.6 | Abierta |
| 2 | Inducción solo con flujo que cambia | Formal | openstax-up2 | §13.1 | Abierta |
| 3 | Fcem proporcional a la velocidad; ejemplo 48 V, 0,4 Ω, 120 A y 20 A | Formal | openstax-up2 | §13.6 | Abierta |
| 4 | Histéresis, parásitas, chapas, acero al silicio | Formal | mit-6061 | cap. 8, §6.3 y §7 | PDF leído |
| 5 | Conmutador, BLDC, inducción, sincrónica; deslizamiento; generador con s negativo | Formal | mit-6061 | cap. 9, 10 (§2 ec. 33-34; §3 generador), 11, 12 | PDF leído |
| 6 | Reguladores conmutados: 100 kHz o más achican inductor y capacitor | Formal | fiore-semi | cap. 15 (resumen de IGBT, p. 397-398) | PDF leído. La fuente habla de inductor y capacitor; extenderlo al transformador es inferencia apoyada en la fórmula |
| 7 | Arranque directo: 6 a 8 veces la corriente normal | Formal | doe-motores | Soft-Starting Devices | PDF leído |

**Números propios:** cargadores (500 g, 50 g, 5 W, 20 W); 220/11 V con 1 000 y 50 vueltas; V = 4,44·f·N·B·A (derivada, solo senoidal) con B y secciones supuestas; 1 500/1 440 rpm; línea de 2 Ω y 10 kW; motor de 24 V.
**Cambios respecto del plan:** Chapman y MIT 6.685 no se abrieron; alcanzó con 6.061 y OpenStax. Prerrequisito `electronica/alterna-y-rlc` vive en otra rama.

## Pedidos al director

- Los prerrequisitos `electronica/ohm-y-kirchhoff` y `electronica/alterna-y-rlc` no existen en `contenido/energia`: hasta integrar, el build con `CAMPUS_ESTRICTO=1` los marcará.
- SimRedElectrica, SimAlterna y SimTransitorio figuran "en construcción" acá; las consignas siguen CONTRATO-V2 §9 y conviene releerlas cuando estén.

## Correcciones tras la verificación (2026-12-24)

| Afirmación nueva | Tema | Fuente (id) | Ubicación | Cómo se verificó |
|---|---|---|---|---|
| Aerogeneradores modernos: velocidad variable y conexión por convertidores | como-se-genera | ece333 | clase 6, láms. 25-28 | PDF leído |
| Atucha I fuera de servicio desde el 29/9/2024, 30 meses previstos | como-se-genera | arn-atucha | página ARN | Abierta |
| Respaldo con batería e inversor alimenta cargas críticas | solar-y-eolica | sandia-pv | §2.2 | PDF leído. El "preparado para funcionar aislado" es redacción propia de ese esquema |
| Tarifa de inyección referida al precio estacional | solar-y-eolica | ley-27424 | art. 12 a | Abierta |
| Grupo electrógeno nunca adentro; monóxido sin olor ni color | solar-y-eolica | cpsc-co | centro de información CO | Abierta |
| P = E·I en el motor | transformadores | openstax-up2 | §9.5 | Deducción de P = VI |
| Pico al desconectar un transformador | transformadores | openstax-up2 | §13.1 | Deducción de Faraday |

Aviso sin fuente propia: arco al desenchufar conectores de paneles en carga (sugerido por el verificador, de oficio).
