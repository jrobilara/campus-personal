# Fuentes de los primeros 8 problemas (v3)

> Leídas el 2026-12-26/27. "Resumen" = WebFetch (lo resume un modelo chico, no es el original). "Original" = se bajó el archivo y se leyó el texto. Cuentas: la única es pasar Wh a kWh (90 → 0,09; 1500 → 1,5), comprobada con script.

## heladera-sin-luz
- CDC, https://www.cdc.gov/food-safety/foods/keep-food-safe-after-emergency.html (24-11-2025). Resumen. 4 h heladera, 48/24 h freezer, conservadora, termómetro, descarte, no probar, volver a congelar.
- Ministerio de Salud AR, https://www.argentina.gob.ar/salud/verano/olas-de-calor. Original. Perecederos 2 h o más fuera del frío.
- FDA, https://www.fda.gov/drugs/emergency-preparedness-drugs/safe-drug-use-after-natural-disaster. Resumen. Remedios refrigerados.
- CDC monóxido, https://www.cdc.gov/carbon-monoxide/about/index.html. Resumen. Grupo afuera, a más de 20 pies (6 m), detector.
- No abrieron (403): USDA FSIS y foodsafety.gov; se usó CDC.

## la-factura-que-subio
- SSAyEE, https://www.argentina.gob.ar/sites/default/files/como_leer_la_factura_electrica_-_ssayee.pdf. Original (pp. sobre energía consumida y factura tipo). Lecturas del medidor. Está pensado para grandes usuarios.
- ENRE, https://www.argentina.gob.ar/noticias/facturacion-excesiva-como-detectarla (2023). Resumen. Comparar kWh con medidor, reclamo, devolución.
- Decreto 943/2025, https://www.argentina.gob.ar/normativa/nacional/decreto-943-2025-422016/texto. Original, arts. 4, 6 y 8. Bloques 300/150 kWh y bonificación extraordinaria de 2026. No se revisaron modificaciones posteriores.
- ENReGE, https://www.argentina.gob.ar/enre/uso-eficiente-y-seguro/consumo-basico-electrodomesticos. Resumen (tabla). Termotanque 1500 Wh y heladera con freezer 90 Wh por hora.
- ENRE, https://www.argentina.gob.ar/sites/default/files/guiaahorroelectricidad_sept2022.pdf. Original (heladera y standby).

## wifi-que-no-llega
- Apple, https://support.apple.com/en-us/102319. Resumen. Materiales.
- TP-Link, https://www.tp-link.com/us/support/faq/468/. Resumen. Ubicación, 2,4 contra 5 GHz, canales.

## plantas-diez-dias
- UF/IFAS, https://gardeningsolutions.ifas.ufl.edu/design/outdoor-living/vacation-plant-care/. Resumen. Sombra, riego, mulch, agrupar, mechas (3 a 4 semanas).
- Arduino, https://docs.arduino.cc/resources/pinouts/A000066-full-pinout.pdf. Original. 20 mA por pin.
- Fiore, https://www2.mvcc.edu/users/faculty/jfiore/books/SemiconductorDevices.pdf. Original, p. 109. Diodo sobre el motor.
- El tutorial de motores de Arduino cargó vacío y SparkFun dio 403: no se citan.

## notebook-que-se-apaga
- Kernel, https://docs.kernel.org/driver-api/thermal/sysfs-api.html. Original, §5. Apagado por temperatura crítica.
- Kernel, https://docs.kernel.org/hwmon/sysfs-interface.html. Original. temp*_input en milésimas de °C.
- Apple, https://support.apple.com/en-us/101576. Resumen. Superficie y ambiente (es sobre equipos Apple).
- ASUS, https://www.asus.com/support/faq/1015064/. Original. Superficie, aire en lata, apagar y desenchufar, servicio.
- Microsoft, https://support.microsoft.com/en-us/windows/caring-for-your-battery-in-windows-2db3e37f-5e7d-488e-9086-ed15320519e4. Resumen. Batería hinchada.
- No abrieron: Dell, Lenovo y Acer (403/404), HP (sin respuesta); se usaron ASUS y Apple.

## la-espera-del-ascensor
- Odoni, MIT OCW 1.203J, https://ocw.mit.edu/courses/1-203j-logistical-and-transportation-planning-methods-fall-2006/lec5.pdf. Original. Demora muy sensible a alta utilización (M/M/1; un ascensor no es exactamente eso).
- Maister, https://davidmaister.com/articles/the-psychology-of-waiting-lines/ (1985). Resumen. Proposiciones y anécdota de los espejos.
- Mitsubishi, https://co.mitsubishielectric.com/es/products-solutions/building/pdf/catalogo_nexiez_mr.pdf. Original. Main Floor Parking.
- La ficha de Otis dio 404.

## el-timbre-que-no-se-oye
- NIDCD, https://www.nidcd.nih.gov/health/assistive-devices-people-hearing-voice-speech-or-language-disorders. Resumen. Avisadores con luz, vibración y receptores.
- Arduino pinout (arriba). Original.

## la-pieza-que-hierve
- OMS, https://www.who.int/news-room/fact-sheets/detail/climate-change-heat-and-health. Resumen. Ventilar de noche, cerrar de día, límite de 40 °C.
- CDC, https://www.cdc.gov/heat-health/about/index.html. Resumen. Ventilador hasta 90 °F (32 °C).
- DOE, https://www.energy.gov/sites/default/files/2022-08/energy-saver-guide-2022.pdf. Original. Cortinas, toldos, el ventilador refresca personas. Guía del hemisferio norte: no se copiaron orientaciones.
- Ministerio de Salud AR (arriba). Original. Señales de alerta.

## Correcciones de la verificación (2026-12-27): pieza, notebook, ascensor, wifi
"Original" = bajado con curl y leído el texto.
- Pieza: MedlinePlus, https://medlineplus.gov/spanish/ency/article/000056.htm (original; adultos: síntomas, primeros auxilios). Ministerio de Salud, https://www.argentina.gob.ar/salud/glosario/golpedecalor (original; es de niños y jóvenes). Emergencias, https://www.argentina.gob.ar/tema/emergencias (original; 911, 100, 107). La página de olas de calor salió de la pieza.
- "No dar de beber a quien está confundido" es un cuidado de criterio: las fuentes dicen consciente / no inconsciente ni vomitando. La ventilación nocturna con ventilador quedó marcada como idea práctica.
- Notebook: journalctl(1), https://man7.org/linux/man-pages/man1/journalctl.1.html (original). Emergencias (arriba). Microsoft con la dirección nueva (original). Desenchufar y no cargar una batería hinchada, y copiar los datos antes: cuidados de criterio (HP no respondió). Pasta térmica: marcada como fuera de la fuente.
- Wifi: FOA, https://www.thefoa.org/tech/ref/safety/safe.html (original; luz invisible, no mirar). TP-Link FAQ 1384, https://www.tp-link.com/us/support/faq/1384/ (original; DHCP). Sin fuente, como cuidado: no doblar ni tirar de la fibra, y que un repetidor puede bajar la velocidad (solo había un blog y foros).
- No abrió: CDC/NIOSH (403), argentina.gob.ar primeros auxilios (403), nbn (406).

## Correcciones de la verificación (2026-12-27): heladera, factura, plantas, timbre
- Heladera: ANMAT, https://www.anmat.gob.ar/Alimentos/Seguridad_los_alimentos_y_del_agua.pdf (original; 4 h heladera, 2 h sobre 5 °C). CDC corte de luz, https://www.cdc.gov/natural-disasters/response/what-to-do-protect-yourself-during-a-power-outage.html (resumen; prolongador de más de 20 pies). La página de olas de calor salió de la ficha. Sin fuente, como cuidado: prolongador para exterior de una pieza, lluvia, nafta, termómetro de máxima y mínima, frascos y fiambres. No se puso rango de temperatura del remedio.
- Factura: la redacción sigue al decreto (arts. 4, 6 y 8). Las resoluciones que cambian topes y porcentajes las leyó quien verificó, no yo; el texto no usa sus números. ENRE (original): pago de una suma equivalente al último consumo sin objeciones.
- Plantas: DFRobot, https://www.dfrobot.com/product-2647.html (original; 150 a 370 mA). Dengue, https://www.argentina.gob.ar/como-prevenir-el-dengue (original). LibreTexts, sifón (resumen). Fiore p. 109 para el diodo (original). Sin fuente: cargador aparte, masas unidas, manguera en alto, tiempo máximo, goteo del cable.
- Timbre: ESP32 datasheet, https://documentation.espressif.com/esp32_datasheet_en.pdf (original; tabla 5-3). Fiore p. 107 (original). El motor con diodo y la resistencia de base o compuerta coinciden con el tema electronica/transistores-como-llave.
- No abrieron: CPSC, CDC (hoja de grupos), OSHA, ready.gov, ESFI y extensión de Minnesota (403); las páginas de ejemplos de Arduino salieron vacías.
