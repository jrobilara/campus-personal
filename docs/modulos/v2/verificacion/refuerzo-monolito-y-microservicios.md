# Verificación del refuerzo: Monolito y microservicios

- **Tema:** `arquitecturas/monolito-y-microservicios`
- **Fecha:** 2026-12-24
- **Verificador:** agente distinto del autor (refuerzo v2)
- **Veredicto:** APROBADO (ronda 2; el detalle de la ronda 1 queda abajo)
- **Alcance:** solo lo agregado desde `3fd6e9d`: un Profundizar, 2 ejercicios y 5 trivias. `git diff --numstat` da cero líneas borradas y la comparación por id de `practica.yaml` no muestra ningún ítem de v1 cambiado. Sin builds ni Playwright.

**Método.** Conway, Fowler, Azure (strangler y microservicios) y AWS en sus originales. Los originales se bajaron con `curl` y se leyeron como texto (PDF con `pdftotext`). Los números se rehicieron con Python.

## Afirmaciones

| Ítem | Afirmación | Fuente y ubicación | Qué leí | Resultado |
|---|---|---|---|---|
| Profundizar / q-conway | Ley de Conway, 1968 | conway | fragmento buscado | ✅ |
| Profundizar | Reemplazo gradual y nombre por la planta | fowler-strangler | fragmento buscado | ✅ |
| Profundizar / q-fachada / q-cuando-no | Fachada, riesgos, cuándo no | azure-strangler Solution, Problems, When to use | pasaje leído en el original | ✅ |
| Profundizar | Criterio de vuelta atrás | criterio propio, declarado | contrastado con azure-strangler, Example | ❌ hallazgo 1 |
| e-orden-extraer-modulo | Orden de extracción | azure-strangler | pasaje leído en el original | ✅ orden único con el criterio dado |
| e-parejas-sintomas-cortes | Síntomas | azure-microservicios | fragmento buscado | ✅ |
| q-serie-dos-de-99 | Producto en serie | aws-disponibilidad | pasaje leído en el original | ✅ |
| q-reporte-cruza-bases | Base por servicio; el JOIN deja de alcanzar | azure-microservicios, What are microservices? | pasaje leído en el original | ✅ (la consecuencia es deducción válida) |

## Cálculos y respuestas

0,99² = 0,9801; dos réplicas redundantes, 99,99 %. Opciones incorrectas atacadas: ninguna se sostiene.

## Hallazgos abiertos

1. **[medio]** Profundizar: «la fachada vuelve a mandar el tráfico al código viejo, y por eso no lo borrás». Para un servicio que ya escribe en su propia base eso no alcanza: el código viejo no tiene esos datos. La propia fuente dice que volver atrás después de separar los datos exige restaurar y reproducir los cambios. La `explicacion` de `e-orden-extraer-modulo` («volver atrás mientras el código viejo exista») repite la omisión. Arreglo: aclarar que volver atrás es simple solo mientras los datos sigan compartidos o sincronizados.

## Notas que no bloquean

- `e-orden-extraer-modulo`: azure-strangler no respalda los dos primeros pasos (límite y corte de tablas); arranca por la fachada.
- `e-parejas-sintomas-cortes`: la fuente citada no menciona a Conway (sí la fuente `conway` del tema).

Estado al cierre de la ronda 1: OBSERVADO · 1 abierto

## Cierre de ronda 2

Solo lo cambiado en `fbe60ee`. Sin builds ni Playwright.

- Hallazgo 1, cerrado: la lección y la `explicacion` de `e-orden-extraer-modulo` limitan la vuelta atrás a datos compartidos o sincronizados. Coincide con azure-strangler, Example (pasaje leído en el original).
- Notas de la ronda 1 atendidas en las dos explicaciones.

Estado del tema: APROBADO · 0 abiertos
