# Verificación F4: Campos eléctricos y magnéticos

- **Tema:** `matematica-fisica/campos-electromagneticos` (cf4ab66)
- **Fecha:** 2026-12-25
- **Verificador:** F4 (agente distinto del autor)
- **Veredicto:** OBSERVADO (ronda 1)

**Método.** OpenStax UP2: cada sección citada se abrió con WebFetch pidiendo cita literal (son fragmentos, no la página entera). Lu et al.: PDF pasado a texto, pasajes leídos. Números recalculados a mano y con Python. SVG sacado del MDX y dibujado con Chromium headless a 328 y 960 px, claro y oscuro. Props contra `src/simuladores` (cálculo RL y RLC). Coherencia leída contra `capacitores-rc-y-rl`, `transformadores-motores-generadores` y `como-se-genera` (estos dos en `main`). No hubo builds y ninguna práctica se hizo físicamente.

## Afirmaciones revisadas
| # | Afirmación | Fuente | Ubicación | Resultado | Nota |
|---|---|---|---|---|---|
| 1 | Bobina con alterna en la base y en el teléfono | openstax-up2 | intro cap. 14 | ✅ fragmento | |
| 2 | Qi hasta 5 W, 110–205 kHz | lu-carga | §IV.A.1 | ✅ pasaje leído | |
| 3 | Secundario sintonizado | lu-carga | §II.A.1 | ⚠️ pasaje leído | El pasaje está en §III.A.1. Ver H3 |
| 4 | Coulomb, k, campo, superposición, líneas | openstax-up2 | §5.3, §5.4, §5.6 | ✅ fragmentos | |
| 5 | Flujo, Gauss, tres simetrías, hilo | openstax-up2 | §6.1–§6.3 | ✅ fragmentos | |
| 6 | Conductor: campo cero, carga en la superficie | openstax-up2 | §6.4 | ✅ fragmento | |
| 7 | Cavidad vacía sin campo por cargas de afuera | openstax-up2 | §6.4 | ⚠️ fragmento | Ver H8 |
| 8 | Potencial, E = −dV/dx | openstax-up2 | §7.2, §7.4 | ✅ fragmentos | |
| 9 | Capacitor y energía | openstax-up2 | §8.1, §8.3 | ✅ fragmentos | |
| 10 | κ del papel 3,7 (tabla 8.1) | openstax-up2 | §8.5 | ✅ fragmento | La tabla 8.1 está en §8.5 |
| 11 | Fuerza magnética, carga negativa, sin trabajo, F = Iℓ×B | openstax-up2 | §11.2–§11.4 | ✅ fragmentos | |
| 12 | Tierra ≈ 50 µT | openstax-up2 | §11.2 | ✅ fragmento | No vale para Buenos Aires. Ver H5 |
| 13 | Biot-Savart, cable, paralelos, Ampère, solenoide | openstax-up2 | §12.1–§12.3, §12.5, §12.6 | ✅ fragmentos | Ver H7 |
| 14 | Faraday, Lenz, campo inducido | openstax-up2 | §13.1, §13.2, §13.4 | ✅ fragmentos | La frase del tema va más allá. Ver H1 |
| 15 | Inductancia mutua y propia, energía, τ = L/R | openstax-up2 | §14.1–§14.4 | ✅ fragmentos | |
| 16 | Maxwell, ondas, c | openstax-up2 | §16.1, §16.2 | ✅ fragmentos | |

**Cuentas (todas dan):** 0,899 N; 899 N/C; 14 384 N/C y 719 V; 354 pF, 9 000 V/m, 3,19 nC, 14,3 nJ; 0,3 N hacia arriba; 8 µT; 1,57 mT; 18,85 V y 6,28 mV; ejercicios 2 V, 40 µT, 12,7 nJ y todos sus errores comunes; solenoide del problema: 637 vueltas, 3,2 mH, 0,40 mJ; RL 10 ms y 500 mA; RLC 32,9 mA → 100 mA en 159 Hz → 33 mA en 500 Hz.

**Signos:** Lenz (texto y `e-orden-lenz`: con flujo hacia abajo creciente, antihoraria), mano derecha y electrón (hacia abajo): correctos. **SVG:** salen de + y entran en −, todas las flechas bien; a 360 px entra completo.

**Brújula (cuenta propia).** Campo horizontal en Buenos Aires: 16 881 nT (total 22 533 nT), BGS, WMM2025, lat −34,6, lon −58,38, fecha 2026-12-25 (`https://geomag.bgs.ac.uk/web_service/GMModels/wmm/2025/`). Con I = 0,12–0,15 A (con y sin 2,2 Ω de cable y pila) y la aguja entre 1 y 2 cm bajo el haz, el cable da 6–15 µT y el desvío es de **20° a 42°**: se ve. La resistencia disipa 0,23 W como mucho; nada se pone en corto ni calienta. El capacitor casero da ≈ 15 nF ideales, medible con un multímetro con capacímetro. No hay 220 V.

**Estado del tema: OBSERVADO** (9 abiertos).

## Hallazgos abiertos

**H1 (grave): "si el campo no cambia, no hay tensión" es falso.** `tema.mdx`, Intuición. Una bobina que gira o se mueve en un campo constante induce tensión (es el generador, y `como-se-genera` lo dice). Lo que tiene que cambiar es el flujo.
- Actual: "Un campo magnético que **cambia** produce una tensión en una bobina que lo encierra (**inducción**). Si no cambia, no hay tensión, por fuerte que sea"
- Nuevo: "Cuando **cambia** el flujo magnético que atraviesa una bobina, aparece en ella una tensión (**inducción**). Si el flujo no cambia, no hay tensión, por fuerte que sea el campo. Con las bobinas quietas, como acá, hace falta que cambie el campo."

**H2 (medio): el `Ojo` vale solo para el campo eléctrico.** En las líneas de campo magnético la fuerza es perpendicular a la línea.
- Actual: título "Una línea de campo no es una trayectoria"; "La línea dice para dónde apunta la **fuerza** (sobre una carga positiva), o sea la aceleración."
- Nuevo: título "Una línea de campo eléctrico no es una trayectoria"; "La línea de campo **eléctrico** dice para dónde apunta la **fuerza** (sobre una carga positiva), o sea la aceleración. En las de campo magnético ni eso: la fuerza es perpendicular a ellas."

**H3 (medio): ubicación errada en lu-carga.** §II es "History and Commercialization"; el acople inductivo está en §III.A.1.
- `tema.mdx`, cita: `loc="§II.A.1"` → `loc="§III.A.1"`.
- Frontmatter: "§II.A.1 (acople inductivo)" → "§III.A.1 (acople inductivo)". Corregir también la fila 2 de `FUENTES-ampliacion-c.md`.

**H4 (medio): `e-orden-lenz` delata el orden** ("Con eso", "ese campo inducido").
- Nuevos `pasos`:
  - "Mirar el sentido del campo del imán en la espira y si el flujo aumenta o disminuye."
  - "Elegir, con la ley de Lenz, el sentido del campo propio de la corriente inducida."
  - "Aplicar la regla de la mano derecha para saber hacia qué lado circula la corriente."

**H5 (medio): falta el campo terrestre del lugar.** Con "unos 50 µT" quien haga la práctica espera unos 17° y el enunciado no dice contra qué se compara.
- `tema.mdx`. Actual: "(la Tierra, unos 50 µT<Cita .../>)". Nuevo: "(la Tierra, del orden de 50 µT<Cita .../>; en Buenos Aires el total es de unos 23 µT, y a una brújula la orientan los 17 µT horizontales)", con el BGS/WMM2025 como fuente nueva.
- `p-brujula-cable`. Actual: "Antes de conectar, predecí el giro con la mano derecha y la cuenta: unos 0,15 A y unos 15 µT." Nuevo: "Antes de conectar, predecí el giro con la mano derecha y la cuenta: unos 0,15 A y, a 1 cm, unos 15 µT. Contra los 17 µT horizontales de la Tierra en Buenos Aires, esperá un desvío de unos 20 a 40 grados, según la altura real sobre la aguja y la resistencia de tus cables."

**H6 (medio): el capacitor casero no se puede medir siguiendo el enunciado.** Los aluminios centrados quedan tapados por el papel y el libro; no hay dónde apoyar las puntas.
- Actual: "Poné una hoja A4 entre dos hojas de papel de aluminio de 18 × 25 cm, centradas para que no se toquen entre sí, con un libro encima, sin conectar nada más. Medí la capacidad con un multímetro que tenga esa función, con las puntas en los dos aluminios."
- Nuevo: "Recortá dos hojas de papel de aluminio de 18 × 25 cm, cada una con una pestaña de unos 2 × 6 cm. Poné una hoja A4 entre las dos, sin que los aluminios se toquen por ningún borde y con las pestañas saliendo del papel por lados opuestos. Apoyá un libro encima, sin conectar nada más. Medí la capacidad con un multímetro que tenga esa función, una punta en cada pestaña y sin tocarlas con los dedos."

**H7 (menor): hipótesis del solenoide.** "punto interior" → "punto interior, lejos de las puntas" (tabla y `t-solenoide`: "un punto en el interior" → "un punto interior lejos de las puntas").

**H8 (menor): §6.4 no dice en forma expresa** (en los fragmentos obtenidos) que el campo en la cavidad sea cero; dice que la cavidad queda sin carga y que el campo se anula en el cuerpo del conductor. Ajustar la cita o citar un pasaje que lo diga.

**H9 (menor): dos frases anchas.** "¿Y por qué la base no anda con una pila, que da corriente continua?" → "¿Y por qué no alcanza con conectarle una pila a la bobina de la base?". `t-fuerza-trabajo`: "¿Por qué un campo magnético no le cambia la rapidez a una carga?" → "¿Por qué la fuerza magnética no le cambia la rapidez a una carga?".

## Cierre de ronda 2 (2026-12-25, sobre 795976a)

Revisado el diff, buscado "cambia/flujo/constante/induc" en `tema.mdx` y `practica.yaml`, releído §6.4 (fragmentos literales) y parseado el YAML (sin campos cortados). Sin builds.

- **H1 cerrado.** En texto, ejercicios, tarjetas y trivia lo que induce es el cambio de flujo; `t-faraday-constante` y `e-fem-bobina` aclaran "bobina quieta". El caso de la traslación rígida en campo uniforme es correcto (el flujo no cambia) y el "hace falta que" está como condición necesaria.
- **H2, H3, H4, H7, H9 cerrados.** `e-orden-lenz`: ningún par vecino se puede intercambiar y ya no hay conectores.
- **H5 cerrado.** Con los datos del enunciado da 19,8° a 41,5°. Paralelo a la aguja (norte-sur) es la orientación que desvía; cruzado, con 15 µT contra 16,9, la aguja casi no se mueve. 23 y 17 µT coinciden con `bgs-wmm`.
- **H6 cerrado en lo técnico.** A = 0,045 m²; con d = 0,1 mm, κ 3,7 da 14,7 nF y κ 2,5 da 10; con 0,05 mm de aire, 5,2 nF. Un multímetro con capacímetro lo mide, y las pestañas quedan accesibles. Queda un dedazo (H10).
- **H8 cerrado.** §6.4 dice que con una carga afuera no hay carga en la superficie interior y la cavidad queda sin carga: es lo que ahora dice el tema, y es correcto.

**H10 (menor, nuevo): falta un punto** en `p-capacitor-casero`.
- Actual: "y dividiendo por 100) El ideal ronda 15 nF"
- Nuevo: "y dividiendo por 100). El ideal ronda 15 nF"

**Estado del tema: OBSERVADO · 1 abierto**

## Cierre final (2026-12-25, director)
El menor de la ronda 2: aplicado con el texto exacto del verificador.

Estado del tema: APROBADO · 0 abiertos
