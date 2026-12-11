---
title: 'Análisis documental con IA: la IA lee, el sistema decide'
summary: Lectura por archivo con LLMs y veredicto compuesto con reglas deterministas. 100 % de precisión y 96,9 % de exhaustividad en pruebas locales.
tags: [LLMs, composición determinista, idempotencia, control de costos, evaluación con verdad conocida]
order: 3
---

## El problema

Los tramitadores revisaban a mano si el reclamante había cargado la documentación requerida, archivo por archivo.

## La decisión

El modelo **lee y describe** cada archivo, y **el veredicto lo compone el sistema** con reglas deterministas. Así el resultado se puede explicar, auditar y corregir sin depender del modelo. Por ejemplo: si el tramitador vuelve a pedir un documento, los archivos anteriores a ese pedido dejan de contar.

## Cómo lo construí

- Una lectura por archivo y una composición final en la plataforma.
- **Huellas** de archivos y de requisitos, para volver a analizar solo cuando algo cambió.
- Un *debounce* que reencola en lugar de descartar, para que una carga nunca quede sin analizar.
- Los pedidos que el veredicto da por cumplidos se cierran solos, y los correos al reclamante piden solo lo que falta.
- Una decisión clave: **el análisis no mueve el reclamo**. El análisis produce un hecho, y una regla del motor de automatizaciones decide qué hacer con él. Así la decisión queda configurable y se puede probar en sombra.

## Cómo lo medí

Armé un generador de reclamos de prueba con resultado conocido para medir la precisión antes de salir.

## El resultado

En la última medición local (76 reclamos): **100 % de precisión y 96,9 % de exhaustividad**, a un costo aproximado de **USD 0,006 por archivo**, con un tope de presupuesto mensual y avisos cuando se agota.
