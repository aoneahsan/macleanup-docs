---
title: "Privacidad en la app de escritorio"
description: "Qué guarda la app de macleanup en tu Mac y qué sincroniza: las rutas de archivos nunca salen, y al iniciar sesión solo van id de sección, tamaños y estados."
topics: [desktop-app, privacy, sync]
sidebar_position: 5
sidebar_label: "Privacidad en la app"
keywords: [macleanup privacy, macleanup telemetry, macleanup sync, macleanup data, macleanup account]
---

# Privacidad en la app de escritorio

**Las rutas de archivos nunca salen de tu Mac.** La app lee carpetas de tu Mac para medirlas, te muestra el resultado y no envía esa información a ninguna parte. Cuenta qué pantallas se abren y qué acciones se ejecutan, con Google Analytics y Amplitude; un recuento nunca lleva una ruta, un nombre de archivo ni tu correo. No graba tu pantalla. La única promoción que hay es de otros productos de quien creó macleanup. No se usa ninguna red publicitaria. La línea de comandos no cuenta nada.

## En tu Mac {#on-your-mac}

Los registros, informes, recibos y archivos se escriben en `~/.macleanup/` y se quedan ahí, compartidos con la línea de comandos. Los ajustes están en `~/.macleanuprc` y en el almacenamiento local de la app.

## Qué se sincroniza al iniciar sesión {#sync}

La cuenta es opcional. Con la sesión iniciada con Google, de cada resumen de ejecución se sincroniza **solo**:

| Se sincroniza | Nunca se sincroniza |
|---|---|
| Id de sección | Rutas de archivos y carpetas |
| Cantidades de bytes | Nombres o contenido de archivos |
| Estados: completado, omitido, con error | Informes, registros y recibos |
| Versión de macOS | Archivos guardados |

La cuenta guarda tu dirección de correo y tu nombre de Google, tu idioma, tu plan, tu número de ejecuciones del mes y tus atajos guardados. Se almacena en Supabase, el proveedor del servidor. Los pagos pasan por Polar, que comunica a la app tu plan y el estado del pago; el número de tarjeta nunca llega a macleanup.

La misma regla es una garantía del [flujo de eventos JSON](/reference/json-events#guarantees): `path` solo aparece en el flujo, el registro y el informe locales.

## Solicitudes de red {#network}

- **Comprobación de actualizaciones**: contacta con GitHub Releases y pregunta a Native Update, nuestro servicio de actualizaciones, cuál es la versión más antigua que todavía funciona. Envía la versión de la app y un número aleatorio creado para esa instalación. Una copia que no puede actualizarse sola envía también la versión de macOS y un registro de sus intentos de actualización.
- **Inicio de sesión y sincronización**: solo cuando inicias sesión.
- **Pago**: se abre en tu navegador.
- **Aviso de versión**: la app lee del proveedor del servidor el aviso más reciente al arrancar y cuando vuelves, y mantiene una conexión abierta para que un aviso recién publicado llegue enseguida. Dice qué producto pregunta y nada sobre ti.
- **Asistente**: solo cuando preguntas. Envía tu pregunta y los números, tamaños y cantidades de cada sección, nunca rutas. Las respuestas vienen de los modelos Claude de Anthropic a través de FilesHub o, con Pro y Team, de un modelo de OpenAI cuando esa cuenta no está disponible; Groq transcribe una pregunta hablada y la grabación no se guarda. Consulta [Asistente y copias de recibos](/desktop-app/assistant).
- **Copias de recibos**: solo con Pro o Team, cuando copias o restauras. El resumen se guarda de forma privada en FilesHub y no contiene rutas.
- **Recuentos de uso**: el nombre de una pantalla o acción y números simples, como cuántas secciones abarcó una vista previa, enviados a Google Analytics y Amplitude con un id de recuento aleatorio de la instalación (y el id aleatorio de tu cuenta si iniciaste sesión).
- **Correos de novedades**: solo cuando activas **Cuenta → Correos** (app 5.3.2 o posterior). Tu dirección de Google se suma a la lista opcional de novedades en FilesHub; el interruptor o el enlace para darte de baja de cualquier correo la quitan.

Cada servicio recibe los datos normales de una solicitud, como una dirección IP.

## Correos {#emails}

Los correos de la cuenta (recibos, invitaciones, el resultado de una ejecución programada) y los avisos importantes y poco frecuentes del producto, como una actualización obligatoria o un cambio en los planes o los términos, llegan a todas las cuentas. Las novedades de versiones y otros avisos opcionales solo llegan a quien los pide, en la pantalla Cuenta o en la [página de descarga](https://macleanup.aoneahsan.com/download#updates) del sitio web. El texto completo está en la [Política de privacidad](https://macleanup.aoneahsan.com/privacy#p-email).

## Descarga o elimina tus datos {#your-data}

Puedes descargar los datos de tu cuenta o eliminarla desde la pantalla Cuenta. Al eliminarla se quitan de los servidores la cuenta, el registro del plan, los números de ejecuciones sincronizados y las copias de recibos; todo lo que hay en tu Mac se queda hasta que lo quites. La política completa es la [Política de privacidad](https://macleanup.aoneahsan.com/privacy).

## Siguiente {#next}

- [Planes y cupo mensual](/desktop-app/plans)
- [Preguntas frecuentes](/faq): dudas de privacidad sobre la línea de comandos.
