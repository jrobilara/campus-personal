# Verificación F4: Contenedores y Docker (refuerzo v2)

- **Tema:** `servidores/contenedores-docker`
- **Fecha:** 2026-12-24
- **Verificador:** F4 (agente distinto del autor)
- **Alcance:** solo lo agregado desde `3fd6e9d` (Profundizar, 2 ejercicios, 5 de trivia). `git diff --numstat`: 0 líneas borradas, lo de v1 no cambió.
- **Veredicto:** APROBADO (2 rondas)

**Método.** Fuentes bajadas y leídas como texto (curl, pdftotext) o man pages locales; cuentas recalculadas con Python. Las respuestas estaban a la vista en el diff, así que no fue una resolución a ciegas. Sin builds.

## Afirmaciones revisadas
| # | Afirmación | Fuente · ubicación | Resultado | Qué leí |
|---|---|---|---|---|
| 1 | Namespaces de PID, red y montaje | namespaces(7) | ✅ | pasaje leído en el original (man local) |
| 2 | cgroups limitan y miden | cgroups(7) | ✅ | pasaje leído en el original (man local) |
| 3 | Kernel compartido: frontera más débil que una VM | NIST 800-190 §2.2 y §3.5.2, p. 18 | ✅ | pasaje leído en el original |
| 4 | Imágenes configuradas sin privilegios | NIST §4.1.2, p. 19 | ✅ | pasaje leído en el original |
| 5 | Una capa cambiada invalida las siguientes | docker-cache | ✅ | pasaje leído en el original |
| 6 | USER; etiquetas mutables y digest | docker-practicas | ✅ | pasaje leído en el original |
| 7 | Emparejar de mecanismos y 5 trivias: sin opción incorrecta defendible | — | ✅ | revisadas una por una |
| 8 | `e-orden-dockerfile-cache` tiene un solo orden | enunciado | ❌ | razonado, sin construir la imagen; ver H1 |

## Hallazgos abiertos
**H1 (grave): `e-orden-dockerfile-cache` admite otro Dockerfile válido.** `FROM`, `COPY requirements.txt .`, `RUN pip install -r requirements.txt`, `WORKDIR /app`, `COPY . .`, `CMD`: la lista se copia en `/`, pip la encuentra ahí, la app queda en `/app` y tocar solo el código no reinstala. Cumple todo el enunciado y se marcaría mal. Propuesta: "…para una app en `/app`, con **todo** lo que copies (también la lista de dependencias) adentro de `/app`, y que al cambiar solo el código no reinstale…".

Estado del tema: OBSERVADO · 1 abiertos

## Cierre de ronda 2
Revisado solo lo cambiado en `d1adf2b`, más la prueba de pasos vecinos en los `ordenar`.

- H1 cerrado: con todo lo copiado dentro de `/app`, `WORKDIR` tiene que ir antes del primer `COPY`. Cambié cada par vecino: ninguno cumple el enunciado. Razonado, sin construir la imagen.

Estado del tema: APROBADO · 0 abiertos
