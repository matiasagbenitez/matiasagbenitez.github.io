---
title: 'Análisis documental con IA: la IA lee, el sistema decide'
summary: Lectura por archivo con LLMs y veredicto compuesto con reglas deterministas, medido contra un conjunto de prueba con resultado conocido.
tags: [LLMs, composición determinista, idempotencia, evaluación con verdad conocida]
order: 3
---

## El problema

Verificar si una persona cargó toda la documentación requerida implicaba revisar a mano, archivo por archivo.

## La decisión

El modelo **lee y describe** cada archivo, y **el veredicto lo compone el sistema** con reglas deterministas. Así el resultado se puede explicar, auditar y corregir sin depender del modelo. Por ejemplo: si se vuelve a pedir un documento, los archivos anteriores a ese pedido dejan de contar.

## Cómo está construido

- Una lectura por archivo y una composición final en la plataforma.
- **Huellas** de archivos y de requisitos, para volver a analizar solo cuando algo cambió.
- Un *debounce* que reencola en lugar de descartar, para que una carga nunca quede sin analizar.
- Los pedidos que el veredicto da por cumplidos se cierran solos, y las notificaciones piden solo lo que falta.
- Una decisión clave: **el análisis no cambia el estado de nada**. Produce un hecho, y una regla del motor de automatizaciones decide qué hacer con él. Así la decisión queda configurable y se puede probar en sombra.

## Cómo se mide

Un generador de casos de prueba con resultado conocido permite medir precisión y exhaustividad antes de cada cambio, en lugar de evaluar a ojo.
