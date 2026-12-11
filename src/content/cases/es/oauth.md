---
title: Autenticación entre plataformas con OAuth 2.0
summary: Servidor de autorización propio con PKCE, consentimiento y rotación de tokens que detecta reuso. Cuatro alternativas evaluadas y un ADR.
tags: [OAuth 2.0, PKCE, ADR, migración por fases]
order: 1
---

## El problema

Dos plataformas se integraban con una clave compartida, y la plataforma que llamaba declaraba qué usuario estaba actuando. La que recibía las llamadas no podía verificar esa identidad ni aplicar los permisos reales de la persona. Además, la clave no vencía ni tenía alcances.

## Alternativas evaluadas

- **Un proveedor de identidad externo:** duplicaba el directorio de usuarios y obligaba a migrar los logins.
- **Intercambiar tokens de un proveedor social:** no servía para usuarios que entran con otro proveedor.
- **Firmar la identidad declarada:** evitaba falsificarla, pero seguía sin autenticar a la persona.
- **Una librería OIDC completa:** costaba más integrarla que construir la parte acotada que hacía falta.

## La decisión

Convertir la plataforma receptora en servidor de autorización OAuth 2.0, documentado en un ADR y construido por fases:

- **Authorization Code + PKCE** con pantalla de consentimiento para las acciones de personas, y **Client Credentials** para los procesos automáticos. Las acciones automáticas se atribuyen a un actor de sistema, nunca a una persona.
- **Tokens opacos** guardados solo como hash, así la revocación es inmediata.
- **Rotación de refresh tokens** con una ventana de gracia. Dentro de esa ventana, los reintentos reciben el mismo par de tokens, derivado de forma determinista. Si alguien reutiliza un token robado, la siguiente rotación lo detecta y se revoca toda la familia de tokens.
- **Del lado cliente:** PKCE, tokens cifrados en reposo y un refresh *single-flight* para que los pedidos concurrentes no se pisen.

## La migración

El esquema anterior se retira de a un integrador por vez, con un interruptor por cliente y logs para confirmar que ya nadie depende de él.
