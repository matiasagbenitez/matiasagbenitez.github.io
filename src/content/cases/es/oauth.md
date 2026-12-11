---
title: Autenticación entre plataformas con OAuth 2.0
summary: Servidor de autorización propio con PKCE, consentimiento y rotación de tokens que detecta reuso. Cuatro alternativas evaluadas y un ADR.
tags: [OAuth 2.0, PKCE, ADR, migración por fases]
order: 1
---

## El problema

Dos plataformas propias se integraban con una clave compartida por cliente, y la plataforma que llamaba declaraba qué usuario estaba actuando. La plataforma que recibía las llamadas no podía verificar esa identidad ni aplicar los permisos reales de la persona. Además, la clave no vencía ni tenía alcances.

## Alternativas evaluadas

- **Un proveedor de identidad externo:** duplicaba el directorio de usuarios y obligaba a migrar los logins.
- **Intercambiar tokens de Google:** no servía para usuarios que entran con Microsoft.
- **Firmar la identidad declarada:** evitaba falsificarla, pero seguía sin autenticar a la persona.
- **Una librería OIDC completa:** costaba más integrarla que construir la parte acotada que necesitábamos.

## La decisión

Convertir la plataforma receptora en servidor de autorización OAuth 2.0. Lo documenté en un ADR y lo construí por fases:

- **Authorization Code + PKCE** con pantalla de consentimiento para las acciones de personas, y **Client Credentials** por compañía para los procesos automáticos. Las acciones automáticas se atribuyen a un actor de sistema, nunca a una persona.
- **Tokens opacos** guardados solo como hash, así la revocación es inmediata.
- **Rotación de refresh tokens** con una ventana de gracia de 60 segundos. Dentro de esa ventana, los reintentos reciben el mismo par de tokens, derivado de forma determinista. Si alguien reutiliza un token robado, la siguiente rotación lo detecta y se revoca toda la familia de tokens.
- **Del lado cliente:** PKCE, tokens cifrados en reposo y un refresh *single-flight* para que los pedidos concurrentes no se pisen.

## El resultado

El esquema anterior se fue retirando compañía por compañía con un interruptor por cliente, usando logs para confirmar que ya nadie dependía de él.
