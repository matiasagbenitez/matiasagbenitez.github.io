---
title: Un agente de IA que propone y una persona que decide
summary: Memoria en la plataforma, guardas contra alucinaciones, propuestas de un clic y proveedor intercambiable.
tags: [agentes de IA, tool use, guardas de evidencia, memoria propia, human-in-the-loop]
order: 4
---

## El problema

Un expediente acumula novedades durante semanas, y las inconsistencias se pierden entre datos, documentos y cambios.

## El principio de diseño

*El modelo razona; la plataforma guarda la memoria, le da los datos y ejecuta las acciones.*

## Cómo está diseñado

- **Memoria en la plataforma, no en el proveedor.** Cada análisis es una sesión sin estado que recibe el estado vigente del expediente. Frente a mantener una sesión viva en el proveedor, es más auditable y no ata a un proveedor.
- **Los eventos son avisos, no datos.** Un evento despierta al agente, el estado se lee de la base, y una huella decide si hay algo nuevo para analizar.
- **Resguardos contra alucinaciones.** Toda evidencia que cita el modelo tiene que existir en lo que se le envió. Además, cada observación abierta necesita un veredicto explícito: que el modelo se olvide de algo no lo resuelve.
- **Propuestas de un clic.** El agente propone acciones con herramientas propias, y una persona las acepta o las descarta.
- **Proveedor intercambiable.** Dos ejecutores detrás de una misma interfaz: un bucle de herramientas propio y los agentes administrados del proveedor.
- **Costo acotado por diseño.** El modelo se elige con una evaluación previa, y cada expediente tiene topes de gasto y de cantidad de análisis.
