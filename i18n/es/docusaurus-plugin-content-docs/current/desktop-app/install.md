---
title: "Instalar la app de escritorio"
description: "Instala la app de macleanup en macOS 11 o posterior: una imagen de disco para Apple silicon e Intel, Abrir de todos modos una vez, acceso al disco y actualizaciones."
topics: [desktop-app, installation, gatekeeper, full-disk-access]
sidebar_position: 2
sidebar_label: "Instalación y primer arranque"
keywords: [install macleanup app, macleanup gatekeeper, open anyway macos, macleanup full disk access, macleanup dmg]
---

# Instalar la app de escritorio

**La app de escritorio es una sola imagen de disco para los Mac con Apple silicon e Intel, con macOS 11 o posterior.** Salió con macleanup 5.2.0 el 30 de octubre de 2026. Descárgala de la [página de descarga](https://macleanup.aoneahsan.com/download) o de la [versión en GitHub](https://github.com/aoneahsan/macleanup/releases/latest).

| | |
|---|---|
| Requisitos | macOS 11 o posterior |
| Chips | Apple silicon e Intel |
| Actualizaciones | Se comprueban en la app; los paquetes están firmados y la app los verifica |
| Línea de comandos | No hace falta. `npx macleanup` sigue funcionando junto a la app |

## Instalar {#install}

1. Abre la imagen de disco.
2. Arrastra macleanup a Aplicaciones.
3. Abre macleanup desde Aplicaciones.

## La primera vez que macOS se niega a abrirla {#gatekeeper}

macleanup todavía no está firmada con un certificado de desarrollador de Apple, así que macOS puede rechazar el primer arranque. Lo permites **una vez**:

1. Abre **Configuración del Sistema → Privacidad y seguridad**.
2. Baja hasta **Seguridad**.
3. Elige **Abrir de todos modos** junto a macleanup.

Después de eso se abre con normalidad.

## Acceso completo al disco antes de una búsqueda {#full-disk-access}

El acceso completo al disco permite que macleanup revise carpetas protegidas sin preguntar por cada una. La app lo comprueba antes de una vista previa o una ejecución.

Para darlo:

1. Abre **Configuración del Sistema → Privacidad y seguridad → Acceso completo al disco**.
2. Activa macleanup.
3. Vuelve a la app.

Si una ejecución va a mover elementos al Basurero en las secciones 12, 21 o 24, la app explica el acceso al Finder y lo comprueba antes de empezar. macOS pregunta una vez si el acceso no está activado. No hace falta el acceso de Accesibilidad.

## Actualizaciones {#updates}

La app busca actualizaciones por su cuenta al arrancar, cuando vuelves a ella y en el momento en que se publica una versión nueva. Con **Instalar actualizaciones automáticamente** activado, descarga la actualización firmada y se reinicia en un momento tranquilo, nunca durante una ejecución. La comprobación contacta con GitHub Releases, que recibe los datos normales de una solicitud, como una dirección IP. Consulta [Privacidad en la app](/desktop-app/privacy).

### Actualizaciones obligatorias {#required-updates}

A veces hay que instalar una actualización antes de seguir, por ejemplo cuando corrige una regla de seguridad. La app lee el aviso de versión al arrancar, cuando vuelves a ella y en el momento en que se publica un aviso:

- **Urgente:** la app se detiene y muestra el motivo con un solo botón, **Actualizar ahora**. Instala la actualización y se reinicia; tus recibos y ajustes se conservan.
- **Normal:** la app te dice que hay una versión nueva y que será obligatoria desde el próximo arranque. Desde entonces te pide actualizar primero.

Si no se puede leer el aviso, por ejemplo sin conexión, la app sigue funcionando. Este sitio web y la documentación usan los mismos avisos; ahí **Actualizar ahora** recarga la página.

## Siguiente {#next}

- [Planes y cupo mensual](/desktop-app/plans): las vistas previas siempre son gratis.
- [Vista previa con `--dry-run`](/before-you-run/dry-run): qué demuestra una vista previa y qué no.
