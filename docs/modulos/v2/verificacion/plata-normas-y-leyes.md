# Verificación F4: Plata, normas y leyes para quien hace software

- **Tema:** `software-gestion/plata-normas-y-leyes`
- **Fecha:** 2026-12-25
- **Verificador:** F4 (agente distinto del autor)
- **Veredicto:** OBSERVADO (ronda 1: 0 graves, 2 medios, 3 menores)

**Método.** InfoLEG respondió 403 a la descarga directa y no se insistió: los textos actualizados de 11.723, 25.326, 25.506, Código Penal y el original de 26.388 se leyeron en argentina.gob.ar (consulta 2026-12-25), más sus listas de normas modificatorias, la Ley 27837/2026 (no toca artículos citados) y páginas de la AAIP sobre el registro. OpenStax, OSI, NASA, NQA y NIST bajados enteros. Cuentas rehechas con Python. YAML sin campos cortados ni `$`. Sin builds. No consulté el Boletín Oficial.

## Afirmaciones revisadas
| # | Afirmación | Fuente | Ubicación | Resultado | Cómo se miró |
|---|---|---|---|---|---|
| 1 | Programas fuente y objeto son obras | ley-11723 | art. 1 | ✅ | pasaje leído en el original |
| 2 | Titular: empleador de dependientes contratados para programar, salvo pacto | ley-11723 | art. 4 inc. d | ✅ | pasaje leído en el original |
| 3 | Contratos de licencia; reproducir sin autorización como defraudación | ley-11723 | arts. 55 bis y 72 | ✅ | pasaje leído en el original |
| 4 | Dato personal (definición) | ley-25326 | art. 2 | ✅ | pasaje leído en el original |
| 5 | Consentimiento y excepciones | ley-25326 | art. 5 | ❌ H1 | pasaje leído en el original |
| 6 | Información previa; calidad; seguridad | ley-25326 | arts. 6, 4 y 9 | ✅ | pasaje leído en el original |
| 7 | Acceso: diez días corridos; gratuito cada seis meses | ley-25326 | art. 14 | ✅ (H3) | pasaje leído en el original |
| 8 | Rectificación o supresión: cinco días hábiles | ley-25326 | art. 16 | ✅ | pasaje leído en el original |
| 9 | Registro de bases privadas no exclusivamente personales | ley-25326 y AAIP | arts. 21 y 24 | ✅: coincide con el art. 24; la AAIP dice «destinadas a dar informes» y lo define como toda base que permita obtener información sobre personas, aun de uso interno | pasaje leído en el original |
| 10 | En 2026 había proyectos de reemplazo, ninguno sancionado | — | Formal | ✅ parcial | resultados de búsqueda y lista de modificatorias |
| 11 | 153 bis, 183 (2.º párrafo), 173 inc. 16; 157 bis según ley 27.759 | codigo-penal y ley-26388 | arts. | ✅ | pasaje leído en el original |
| 12 | Definición, requerimiento, presunción de la firma digital; firma electrónica | ley-25506 | arts. 2, 3, 5 y 7 | ✅ lo dicho; ❌ H2 lo que falta | pasaje leído en el original |
| 13 | Fecha de consulta y aviso de que no es asesoramiento | — | Intuición | ✅ | lectura |
| 14 | Equilibrio, supuestos; 75 y 150; errores 100 y 300 | openstax-costos y cuenta | §3.2 | ✅ | script y pasaje leído en el original |
| 15 | VAN: criterio y sensibilidad a la tasa; 5767,77 y −132,23; 2826,97; errores 2820 y 3184 | openstax-van y cuenta | §16.2 | ✅ | script y pasaje leído en el original |
| 16 | Crecimiento continuo: e^0,7 = 2,01; e^−0,7 = 0,50; el control llega a ±0,70 | openstax-exp y código | §6.1 | ⚠️ H5 | script y código |
| 17 | Costo del ciclo de vida | nasa-glosario | LCC | ✅ | pasaje leído en el original |
| 18 | Copyleft: derivadas con la misma licencia | osi-faq | FAQ | ⚠️ H4 | pasaje leído en el original |
| 19 | MIT: conservar aviso; permite sublicenciar y vender | osi-mit | texto | ✅ | pasaje leído en el original |
| 20 | ISO 27001 con auditorías que piden evidencia | nqa-27001 | página, etapas 1 y 2 | ✅ | pasaje leído en el original |
| 21 | Función Govern | nist-csf | CSF 2.0 | ✅ | pasaje leído en el original |
| 22 | Ejercicios y 6 trivias sin segunda respuesta; `emparejar` único | varias | practica.yaml | ✅ | resueltos |
| 23 | Sin recomendaciones de inversión | — | todo | ✅ | lectura |
| 24 | Materias 3655, 3644, 3669 | materias.yaml | — | ✅ código y nombre | fragmento buscado |

## No comprobado

- Las páginas de InfoLEG que enlaza el tema (403 a la descarga directa).
- Boletín Oficial: no consultado.
- ISO 27001 solo por la página del certificador.
- Autores y año de las ediciones de OpenStax.

## Hallazgos abiertos

**H1 (medio): las excepciones al consentimiento pierden su condición.** `tema.mdx`, «Datos personales». El art. 5.2.d exige además que los datos «resulten necesarios para su desarrollo o cumplimiento»; sin eso, cualquier dato de un contrato parece libre. El 5.2.c vale solo para listados *limitados* a esos datos, y el caso es una app que guarda DNI. El 5.1 pide además constancia escrita o equiparable.

Actual:
```text
La regla es pedir consentimiento libre, expreso e informado, con excepciones, como los listados limitados a nombre, DNI y pocos datos más, o los que derivan de un contrato<Cita f="ley-25326" loc="art. 5" />.
```
Nuevo:
```text
La regla es pedir consentimiento libre, expreso e informado, por escrito o por un medio equiparable. Hay excepciones acotadas, como los listados que se limitan a nombre, DNI, identificación tributaria o previsional, ocupación, fecha de nacimiento y domicilio (con un correo o un teléfono ya no entra), o los datos que derivan de una relación contractual, científica o profesional y son necesarios para desarrollarla o cumplirla<Cita f="ley-25326" loc="art. 5" />.
```

**H2 (medio): falta el certificador licenciado.** `tema.mdx`, «Delitos y firma» y fuente `ley-25506`. El art. 9 exige, para que la firma digital sea válida, certificado vigente emitido o reconocido por un certificador licenciado. Sin eso se toma por firma digital cualquier firma con claves propias.

Actual:
```text
y se presume de su titular salvo prueba en contrario<Cita f="ley-25506" loc="art. 7" />.
```
Nuevo:
```text
y se presume de su titular salvo prueba en contrario<Cita f="ley-25506" loc="art. 7" />. Para ser válida necesita además un certificado vigente, emitido o reconocido por un certificador licenciado<Cita f="ley-25506" loc="art. 9" />: un par de claves que te armaste no alcanza.
```

Actual:
```text
ubicacion: "arts. 2, 3, 5 y 7"
```
Nuevo:
```text
ubicacion: "arts. 2, 3, 5, 7 y 9"
```

**H3 (menor): desde cuándo corren los diez días.** `tema.mdx`, «Datos personales». Art. 14.2: desde la intimación fehaciente.

Actual:
```text
(respondés en diez días corridos)
```
Nuevo:
```text
(respondés en diez días corridos desde que te lo intiman de forma fehaciente)
```

**H4 (menor): copyleft sin la condición de distribuir.** `tema.mdx`, «Licencias». La FAQ lo plantea para quien modifica y distribuye; la tarjeta `t-copyleft` sí lo dice.

Actual:
```text
las obras derivadas tienen que ir bajo la misma licencia<Cita f="osi-faq" />.
```
Nuevo:
```text
si distribuís una obra derivada, va bajo la misma licencia<Cita f="osi-faq" />.
```

**H5 (menor): «casi duplica» cuando pasa el doble.** `tema.mdx`, después de `SimFuncion`. e^0,7 = 2,01.

Actual:
```text
0,70 casi duplica y -0,70 parte a la mitad.
```
Nuevo:
```text
0,70 duplica (2,01) y -0,70 parte a la mitad (0,50).
```

**Estado del tema: OBSERVADO** (5 abiertos).

## Cierre de ronda 2 (2026-12-25, `git diff 11da109..8cf2b2c`)

| Hallazgo | Estado | Evidencia |
|---|---|---|
| H1 | CERRADO (8cf2b2c) | Art. 5 cotejado con el texto actualizado en argentina.gob.ar: escrito o equiparable, lista del inc. c y condición del inc. d, correctos. «La excepción es solo al consentimiento: lo que sigue vale igual» se sostiene: el inc. 2 solo dice cuándo no hace falta el consentimiento; los arts. 4, 6 y 9 no traen esa excepción y el decreto 1558/2001 deja el art. 6 «sin reglamentar». Van citados en la oración siguiente. |
| H2 | CERRADO (8cf2b2c) | Art. 9 incisos a, b y c leídos en el texto actualizado: los tres coinciden; la ficha dice «arts. 2, 3, 5, 7 y 9». |
| H3 | CERRADO (8cf2b2c), ver H6 | Quedó el texto que propuse, fiel al art. 14.2 de la ley. |
| H4 | CERRADO (8cf2b2c) | «si distribuís una obra derivada». |
| H5 | CERRADO (8cf2b2c) | 2,01 y 0,50. |

El decreto 1558/2001, art. 1 (argentina.gob.ar), además confirma el registro: «destinados a dar informes» incluye las bases privadas que exceden el uso exclusivamente personal.

### Hallazgo nuevo

**H6 (medio): el pedido de acceso no necesita intimación.** `tema.mdx`, «Datos personales». El error es de la redacción que propuse en H3: leída sola, hace creer que un pedido por correo no se contesta. El decreto 1558/2001, art. 14, admite el pedido directo, por intimación fehaciente o por medios electrónicos y teléfono, sin fórmulas; el art. 15 obliga a contestar la solicitud que se le dirija. La ley (art. 14.2) cuenta los diez días desde la intimación fehaciente. Leído en el texto actualizado; no lo leí en InfoLEG.

Actual:
```text
El titular puede pedir acceso (respondés en diez días corridos desde que te lo intiman de forma fehaciente)<Cita f="ley-25326" loc="art. 14" />
```
Nuevo:
```text
El titular puede pedir acceso sin fórmulas, también por correo electrónico o teléfono, y tenés que contestar; el plazo de la ley es de diez días corridos desde que te intiman de forma fehaciente<Cita f="ley-25326" loc="art. 14" />
```
El pedido sin fórmulas sale del decreto, así que hay que sumarlo a `fuentes` (`decreto-1558`, arts. 14 y 15, https://www.argentina.gob.ar/normativa/nacional/decreto-1558-2001-70368/actualizacion) y citarlo junto al art. 14.

Estado del tema: OBSERVADO · 1 abierto (H6)

## Cierre final (2026-12-25, director)
H6: aplicado con el texto del verificador; el decreto quedó como fuente.

Estado del tema: APROBADO · 0 abiertos
