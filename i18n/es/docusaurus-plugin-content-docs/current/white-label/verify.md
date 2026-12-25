---
title: "Comprobar una licencia de macleanup"
description: "Cómo comprobar una licencia de marca blanca de macleanup por clave o por sitio web, qué archivo de licencia sirve cada publicación y qué muestra."
topics: [white-label, licensing, verification]
sidebar_position: 4
sidebar_label: "Comprobar una licencia"
keywords: [verify macleanup licence, macleanup licence key, macleanup white-label license file]
---

# Comprobar una licencia

Cualquiera puede comprobar una licencia en la [página de verificación](https://macleanup.aoneahsan.com/verify-license), por clave o por el sitio web desde el que se descarga una versión con otra marca. La verificación la hace nuestro servicio de licencias.

## El archivo de licencia {#file}

Cada publicación con licencia sirve:

```text
/.well-known/macleanup-white-label-license.json
```

Una comprobación por sitio web lee ese archivo y confirma la clave que nombra. La respuesta muestra a nombre de quién está la licencia, qué cubre y sus fechas; nunca una dirección de correo ni un precio.

## Dentro de una versión de escritorio con otra marca {#in-app}

Una versión de escritorio con otra marca comprueba su clave una vez al arrancar y cuando vuelve su ventana. Si la clave está revocada o no se conoce, la app se detiene en una pantalla "This licence is not active". No se cambia ni se elimina nada en el Mac. Sin conexión de red, la app sigue funcionando y vuelve a comprobarla en el próximo arranque.
