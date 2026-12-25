# Verificación F4: Muestreo, ANOVA y tamaño del efecto

- **Tema:** `probabilidad-estadistica/muestreo-anova-y-efecto` (7126e7f)
- **Fecha:** 2026-12-25
- **Verificador:** F4 (agente distinto del autor)
- **Veredicto:** OBSERVADO (ronda 1)

**Método.** OpenStax, NIST y CDC: cada página abierta con WebFetch pidiendo cita literal (fragmentos). MIT 18.05 Class 17 (§7) y Class 11 (§3): PDF pasado a texto, pasajes leídos. ANOVA, p (beta incompleta), q de Tukey (integración), t y OR rehechos en Python puro. Falsos positivos: 20 semillas × 5 000 con tres variantes de la prueba. Simuladores leídos en `src/simuladores`; la consigna de intervalos se corrió con semilla 42. No hubo builds; los aviones no se lanzaron.

## Afirmaciones revisadas
| # | Afirmación | Fuente | Ubicación | Resultado | Nota |
|---|---|---|---|---|---|
| 1 | Cuatro muestreos, conveniencia, error y tamaño | openstax-is | §1.2 | ✅ fragmentos | Ver H4 |
| 2 | Marco muestral (`t-marco`) | openstax-is | — | ❌ fragmento buscado | §1.2 no lo menciona. H1 |
| 3 | Hipótesis y supuestos del ANOVA | openstax-is | §13.1 | ✅ fragmentos | |
| 4 | Sumas de cuadrados, gl, entre contra dentro | openstax-is | §13.2 | ✅ fragmentos | |
| 5 | Welch, d de Cohen y umbrales; apareados | openstax-is | §10.1, §10.4 | ✅ fragmentos | |
| 6 | F crítico 3,885; 5,143; 3,354 | nist-anova | §1.3.6.7.3 | ✅ fragmento | |
| 7 | De a pares no controla el error; Tukey; Bonferroni; Kruskal-Wallis | nist-anova | §7.4.7, .1, .3, §7.4.1 | ✅ fragmentos | |
| 8 | Riesgo relativo, OR, evento poco común | cdc-epi | lección 3, sección 5 | ✅ fragmentos | |
| 9 | Definición de p-valor | mit1805 | 17b §7 | ✅ pasaje leído | Igual que en `pruebas-de-hipotesis-ab` |
| 10 | Posterior | mit1805 | 11 §3 | ✅ pasaje leído | |

**Cuentas (dan):** x̄ 21, 24, 30 y 25; SS 210 y 282; F 4,468; p 0,0355; desvíos 4,74, 4,85, 4,95; q 3,773 y 3,506; margen 8,18; p de Tukey 0,031 (Noche−Mañana), 0,166 y 0,604; IC 0,82 a 17,18; d 1,86 (η² 0,43, que el tema no usa); 50 000 por grupo: p 0,00157 y d 0,02; apareados t −6,48, p 0,00034; sueltos t −0,71, p 0,49; OR 2,00 y 2,67; 56,25 %; potencia A/B 11 % y 90 %; ejercicios F = 12, d = 0,49, OR 3,5 y sus errores comunes; intervalos: dispersión 1,68 (n = 5) y 0,66 (n = 50). Trivia sin segunda respuesta defendible; parejas únicas.

**Falsos positivos sin corregir (α = 0,05, 20 semillas):** t con la varianza del par: 11,4–13,3 % y 35,1–38,3 % (lo del tema). t con el cuadrado medio de todos los grupos: 10,8–12,6 % y 32,6–34,5 %. Welch (10 semillas): 10,1–12,3 % y 32,6–35,4 %. Con α = 0,01 o 0,10 cambian por completo (3 % o 23 % con 3 grupos).

**Estado del tema: OBSERVADO** (6 abiertos).

## Hallazgos abiertos

**H1 (medio): "marco muestral" sin cita, y `t-marco` atribuida a OpenStax, que no lo trae.** Fuente abierta propuesta (PDF leído): Naciones Unidas, *Designing Household Survey Samples: Practical Guidelines*, Studies in Methods, Series F No. 98, 2008, cap. 4, §4.1.1, párr. 3: el marco es "the set of source materials from which the sample is selected". `https://unstats.un.org/unsd/publication/seriesf/seriesf_98e.pdf`.
- Frontmatter, agregar: `id: onu-muestras`, `tipo: libro`, `autor: Naciones Unidas, División de Estadística`, ese título, edición y URL, `ubicacion: "cap. 4, §4.1.1"`.
- Intuición: después de "la lista de la que efectivamente sorteás" agregar `<Cita f="onu-muestras" loc="§4.1.1" />`.
- `t-marco`: `fuente: openstax-is` → `fuente: onu-muestras`.

**H2 (medio): los 11–13 % y 35–38 % no se pueden reproducir con lo que dice el texto** (faltan α y qué t).
- Actual: "(normales, 5 datos por grupo, 5 000 repeticiones cada una)"
- Nuevo: "(normales, 5 datos por grupo, cada par con una t de dos muestras de varianza combinada solo de esos dos grupos, α = 0,05, 5 000 repeticiones cada una)"

**H3 (medio): `e-orden-anova` delata el orden** ("Con esos promedios", "cada suma", "Como se rechazó").
- Nuevos `pasos`:
  - "Calcular el promedio de cada grupo y el promedio general."
  - "Obtener las sumas de cuadrados entre grupos y dentro de los grupos."
  - "Pasar a cuadrados medios usando los grados de libertad."
  - "Armar el cociente F."
  - "Contrastar F con el valor crítico."
  - "Comparar los pares de medias con Tukey."

**H4 (menor): frase absoluta.** "o que responda quien quiera **sesga**" → "o que responda quien quiera **suele sesgar**".

**H5 (menor): el eje del simulador de intervalos cambia de escala con n**, y a ojo la dispersión parece igual. En la consigna, "¿cuánto se separan los puntos (medias) más lejanos?" → "¿cuánto se separan, leyendo los números del eje, las medias más lejanas?".

**H6 (menor): `p-multiples` no fija α.** "sin corregir y contá" → "sin corregir, con α = 0,05, y contá".

## Cierre de ronda 2 (2026-12-25, sobre 795976a)

Revisado el diff, releído el PDF de la ONU (§4.1.1 y §4.1.2) y parseado el YAML (sin campos cortados). Sin builds.

- **H1 cerrado.** §4.1.1, párr. 3 define el marco como el conjunto de materiales del que se selecciona la muestra, y §4.1.2.1, párr. 8 respalda que puede no cubrir la población (`t-marco`, pasajes leídos).
- **H2 cerrado.** Con solo lo que dice el texto (t de dos colas con la varianza de ese par, α = 0,05, 5 000 repeticiones): 11,4–13,3 % y 35,1–38,3 % en 20 semillas; otras 9 semillas caen en 11,7–13,1 % y 35,7–37,2 %.
- **H3 cerrado.** `e-orden-anova`: con "las fórmulas de la lección", ningún par vecino se puede intercambiar y no quedan conectores.
- **H4, H5, H6 cerrados.**

**Estado del tema: APROBADO · 0 abiertos**
