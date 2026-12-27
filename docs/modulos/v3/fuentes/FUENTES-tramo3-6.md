# Fuentes · tramo 3, escritor 6 (ocho problemas)

Abiertas el 2026-12-27. "PDF" = leído el texto con pdftotext; el resto, WebFetch con cita literal (la extrae la herramienta).

## las-llaves-perdidas
- `stone-af447` · Search for the Wreckage of Air France Flight AF 447 · https://arxiv.org/pdf/1405.4720 · secciones 2 a 4, ecuación 4.1 · PDF

## llegar-al-examen
- `nist-percentil` · e-Handbook of Statistical Methods, 7.2.6.2 Percentiles · https://www.itl.nist.gov/div898/handbook/prc/section2/prc262.htm · definición y estimación de percentiles · WebFetch
- `ashwini` · Analyzing Travel Time Reliability of a Bus Route in a Limited Data Set Scenario: A Case Study · https://arxiv.org/pdf/2303.17888 · Buffer Time Index, fórmula 3 · PDF

## cuanta-comida-comprar
- `mit-binomial` · 18.05, Reading 4a: Discrete Random Variables · https://ocw.mit.edu/courses/18-05-introduction-to-probability-and-statistics-spring-2022/mit18_05_s22_class04-prep-a.pdf · distribución binomial, sección 3.2 · PDF
- `mit-pedido` · 15.772J D-Lab: Supply Chains, Lecture 14 · https://ocw.mit.edu/courses/15-772j-d-lab-supply-chains-fall-2014/0d50c5c77382852102ee30b98f1d4657_MIT15_772JF14_Lec14.pdf · modelo del vendedor de diarios: costo de sobrante y de faltante · PDF
- `cdc-prevencion` · Preventing Food Poisoning · https://www.cdc.gov/food-safety/prevention/index.html · 2 horas, 1 hora con más de 90 °F, recalentado a 165 °F · WebFetch

## la-balanza-que-no-coincide
- `nist-tn1297` · Technical Note 1297, Appendix D · https://www.nist.gov/pml/nist-tn-1297-appendix-d-clarification-and-additional-guidance · D.1.1: repetibilidad, reproducibilidad, error sistemático y corrección · WebFetch
- `medline-peso` · Heart failure - home monitoring · https://medlineplus.gov/ency/patientinstructions/000113.htm · control diario del peso y cuándo llamar · WebFetch

## la-planilla-que-no-cierra
- `panko` · Spreadsheet Errors: What We Know. What We Think We Can Do · https://arxiv.org/pdf/0802.3457 · detección de errores al revisar planillas · PDF
- `python-decimal` · Floating-Point Arithmetic: Issues and Limitations · https://docs.python.org/3/tutorial/floatingpoint.html · representación de 0.1 y módulo decimal · WebFetch
- `ms-duplicados` · Find and remove duplicates · https://support.microsoft.com/en-us/office/find-and-remove-duplicates-00e35bea-b46a-4d5d-b28e-66a552dc138d · aviso de borrado permanente · WebFetch

## treinta-mil-fotos
- `cisa-copias` · Back Up Government Data · https://www.cisa.gov/back-government-data · regla 3-2-1 y prueba de restauración · WebFetch
- `python-filecmp` · filecmp: File and Directory Comparisons · https://docs.python.org/3/library/filecmp.html · filecmp.cmp y el parámetro shallow · WebFetch
- `sha256sum` · sha256sum(1) · https://man7.org/linux/man-pages/man1/sha256sum.1.html · opción --check · WebFetch

## la-clave-que-usa-toda-la-familia
- `nist` · SP 800-63B-4: Digital Identity Guidelines, Authentication and Authenticator Management · https://pages.nist.gov/800-63-4/sp800-63b.html · requisitos de contraseñas y apéndice A · WebFetch
- `cisa` · Use Strong Passwords · https://www.cisa.gov/secure-our-world/use-strong-passwords · 16 caracteres, única por cuenta, gestor y segundo factor · WebFetch

## el-proceso-que-falla-los-lunes
- `systemd-time` · systemd.time(7) · https://man7.org/linux/man-pages/man7/systemd.time.7.html · expresiones de calendario: weekly · WebFetch
- `crontab` · crontab(5) · https://man7.org/linux/man-pages/man5/crontab.5.html · campo de día de la semana · WebFetch
- `journalctl` · journalctl(1) · https://man7.org/linux/man-pages/man1/journalctl.1.html · opciones -u, --since y --until · WebFetch
- `sre` · Site Reliability Engineering, capítulo Effective Troubleshooting · https://sre.google/sre-book/effective-troubleshooting/ · qué cambió hace poco y correlación · WebFetch

## Cuentas (script)
- Llaves: previas 0,5/0,3/0,2 y detección 0,6 en la entrada dan 0,286/0,429/0,286.
- Comida: binomial n=25, p=0,85: media 21,25; acumulada hasta 23 = 0,907; 69 empanadas.
- Fotos: 30.000 × 4 MB = 120 GB; 449.985.000 pares.
- Planilla: 4758 − 4578 = 180; toda inversión de dígitos vecinos hasta 99999 da múltiplo de 9.

## No abrieron
- ops.fhwa.dot.gov (informe y folleto de confiabilidad de viaje): error 500. No se cita; se usa arXiv 2303.17888.
- freedesktop.org (503): se usa man7.org. gnu.org/coreutils (429): se usa man7.org.

## Correcciones tras el contraste
- Sin fuentes nuevas. NIST 800-63B-4, apéndice A, releído con curl para el dato de anotar claves: "not necessarily vulnerable, some methods of recording such secrets will be".
- Nombres repetidos: probado en carpeta temporal, dos IMG_0001.jpg distintos con un pedazo de su huella en el nombre quedan los dos.
