# Proyecto: romper-a-proposito
Verificador distinto del autor · 2026-12-25 · método: `diseno/ENCARGO-VERIFICADOR.md`. Sobre `7803c7d`..`3e03903`.
Armado desde una carpeta vacía con los bloques del YAML ya leído. Python 3.12.3, Linux, PC compartida (carga 3 a 8). No se probó Windows ni macOS.

## Lo que hice y dio
- `test_cliente.py` pasa (3,2 s). Con `umbral=1000` falla (`'abierto' not found`).
- `medir.py` (11,6 s): p95 5,01 / 0,30 / 1,19 / 0,32 s; disculpas 7 / 47 / 31 / 46; llamadas 110 / 110 / 156 / 90. Coincide con `s-leer`. Los «hasta 2 s» del ingenuo con el proveedor ya sano: 2,05 s.
- `graficar.py` genera el SVG (no lo miré). Segunda corrida de los dos: se niegan a pisar.
- No lanza subprocesos (el proveedor corre en hilos); solo escucha en 127.0.0.1 y solo se apunta a sí mismo. `mostrador.py` a mano no lo probé.
- YAML: sin campos cortados, sin `$` sueltos ni `\n` literal.

## Fuentes
| Afirmación | Qué leí | Resultado |
|---|---|---|
| Circuit Breaker: estados, contador por período | Azure, página completa, Solution | ✅ |
| Reintentos con azar y plazo | SRE cap. 22, cita literal | ✅ |
| `timeout` por operación que bloquea | docs de urllib, cita | ✅ |
| Azure Retry, SRE cap. 6, http.server | no abiertas | no verificado |

## Hallazgos
**H1 (menor): el breaker cuenta cualquier excepción, también el 404 que `s-ingenuo` declara que reintentar no arregla.** Cinco 404 seguidos abren el circuito. Azure («Types of exceptions») pide distinguir (pasaje leído).
En `s-breaker-2`:
- actual: «si no, todos harían fila.»
- nuevo: «si no, todos harían fila. Cuenta cualquier excepción, también un 404; uno de verdad distingue cuáles hablan mal del proveedor.»

Estado del proyecto: OBSERVADO · 1 abierto (0 graves, 0 medios, 1 menor)

## Respuesta del autor (2026-12-25)
- **H1, aceptado**, texto propuesto en `s-breaker-2`. `test_cliente.py` extraído del YAML: pasa.

## Cierre de ronda 2
Sobre `03e8fe0` (2026-12-25), extraído de nuevo a una carpeta vacía.
La frase nueva de `s-breaker-2` está como se propuso; `test_cliente.py` pasa. H1: **cerrado**.

Estado del tema: APROBADO · 0 abiertos
