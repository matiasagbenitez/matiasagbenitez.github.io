---
title: Un motor de automatizaciones que se prueba en sombra
summary: Reglas por compañía sin programar, ejecución en sombra antes de pasar a vivo, leases con fencing y espera humana.
tags: [arquitectura orientada a eventos, leases y fencing, idempotencia, shadow mode, human-in-the-loop]
order: 2
---

## El problema

Cada aseguradora quería reglas distintas sobre sus reclamos: qué hacer cuando llega un documento, cuándo cambiar un estado, cuándo esperar a una persona. Codificar cada variante no escalaba.

## La decisión

Separar el sistema en dos partes. Por un lado, **capacidades que producen hechos** sobre los reclamos. Por otro, **un motor que decide qué hacer con esos hechos**, configurable por compañía sin programar.

## Cómo lo construí

- **Antes de tocar nada**, una etapa inicial de tests de caracterización como red de seguridad.
- **Modo sombra:** cada regla se ejecuta primero sin efectos y registra lo que *habría hecho*. Recién cuando el resultado convence, pasa a vivo.
- **Concurrencia con leases y fencing:** un worker toma una ejecución por un tiempo acotado, y cada escritura verifica que el lease siga siendo suyo. Si un proceso se cuelga, otro retoma la ejecución sin duplicar efectos.
- **Espera humana:** una ejecución puede quedar esperando una decisión. Continuar o descartar se resuelve con una actualización condicional, así solo gana una de las dos.
- **Control operativo:** un interruptor de apagado leído en cada mensaje, un simulador para probar reglas y una consola visual para configurarlas.
- **Decisiones documentadas:** un ADR por cada decisión costosa de revertir, como la persistencia, el actor y los permisos, la ejecución en vivo y la espera humana.
