---
title: Un agente de IA que propone y una persona que decide
summary: Memoria en la plataforma, guardas contra alucinaciones, propuestas de un clic y topes de costo por reclamo.
tags: [agentes de IA, tool use, guardas de evidencia, memoria propia, human-in-the-loop]
order: 4
---

## El problema

Un reclamo acumula novedades durante semanas, y las inconsistencias se pierden entre datos, documentos y cambios.

## El principio de diseño

*El modelo razona; la plataforma guarda la memoria, le da los datos y ejecuta las acciones.*

## Cómo lo diseñé

- **Memoria en la plataforma, no en el proveedor.** Cada análisis es una sesión sin estado que recibe el estado vigente del reclamo. Decidimos eso con el equipo tras compararlo con mantener una sesión viva en el proveedor: es más barato, más auditable y no ata al proveedor.
- **Los eventos son avisos, no datos.** Un evento despierta al agente, el estado se lee de la base, y una huella decide si hay algo nuevo para analizar.
- **Resguardos contra alucinaciones.** Toda evidencia que cita el modelo tiene que existir en lo que se le envió. Además, cada observación abierta necesita un veredicto explícito: que el modelo se olvide de algo no lo resuelve.
- **Propuestas de un clic.** El agente propone acciones con herramientas propias, y el tramitador las acepta o las descarta.
- **Proveedor intercambiable.** Dos ejecutores detrás de una misma interfaz: un bucle de herramientas propio sobre la API de Mensajes, que es el que está en uso, y los agentes administrados del proveedor como alternativa.
- **Costo acotado.** El modelo se eligió con una evaluación previa. Hay topes por reclamo (USD 0,50 o 20 análisis), y en las pruebas costó entre USD 0,003 y 0,011 por análisis.

## Estado

En etapa de pruebas, previa al piloto.
