---
title: "La app de escritorio de macleanup"
description: "Qué añade la app de macleanup para Mac a la línea de comandos: el mismo script, un medidor de disco, la lista de la simulación, recibos, apps y launchd."
topics: [desktop-app, macos, overview]
sidebar_position: 1
sidebar_label: "Descripción general"
keywords: [macleanup app, macleanup desktop app, macleanup mac app, macos cleanup app, dry-run ledger]
---

# La app de escritorio de macleanup

**La app de escritorio ejecuta el mismo script de macleanup en tu Mac, en una ventana.** Todas las secciones, perfiles y reglas de seguridad son los de la línea de comandos. La app hace visible cada paso: qué tocaría una ejecución antes de empezar y qué hizo al terminar.

:::info[Estado de publicación]
La app de escritorio salió con macleanup 5.2.0 el 30 de octubre de 2026. Descárgala de la [página de descarga](https://macleanup.aoneahsan.com/download). La línea de comandos funciona con o sin ella.
:::

## Qué añade la ventana {#what-it-adds}

| Pantalla | Qué muestra |
|---|---|
| Medidor de disco | Espacio usado, purgable, retenido por instantáneas y libre, para que veas por qué eliminar archivos no siempre libera espacio |
| Lista de la simulación | Cada ruta y tamaño antes de una ejecución. Las filas que pueden ser la única copia de algún dato te dan a elegir: conservar, archivar o eliminar |
| Recibo de la ejecución | Secciones intentadas, completadas, omitidas y con error, contadas por separado, con el espacio libre antes y después |
| Apps y restos | Paquetes de apps, carpetas de soporte, contenedores y programas auxiliares, con una explicación de los elementos protegidos |
| Elementos de arranque | Los agentes de tu cuenta junto a los daemons del sistema y los servicios de Homebrew de root: los dos dominios de launchd |

La lista y el recibo salen del [flujo de eventos JSON](/reference/json-events) que escribe el script. Una fila marcada como posiblemente única es un evento `item` con `unique: true`. Los archivos se escriben en `~/.macleanup/archives/`, la misma carpeta que usa [`--archive-path`](/reference/cli#archive-path).

## El mismo script, la misma seguridad {#same-script}

- **Primero, la vista previa.** Una vista previa no cambia archivos. Lee la lista y decide después.
- **Los mismos límites de recuperación.** Lo que se mueve al Basurero se puede deshacer hasta que lo vacíes; las secciones permanentes necesitan tu propia copia de seguridad. El inventario completo está en [Qué se elimina](/before-you-run/what-gets-deleted).
- **El mismo manejo de la contraseña.** Las secciones que necesitan una contraseña de administrador la piden mediante `MACLEANUP_ASKPASS`, el programa auxiliar que aporta la app.
- **Un solo historial.** La app y `npx macleanup` comparten `~/.macleanup/`, así que los registros, informes y recibos de las dos están en un mismo lugar.

¿Prefieres la línea de comandos? Nada cambia para `npx macleanup`. Sigue con licencia MIT y sin límite de ejecuciones.

## En esta sección {#in-this-section}

- [Instalación y primer arranque](/desktop-app/install): Gatekeeper, acceso completo al disco, actualizaciones.
- [Planes y cupo mensual](/desktop-app/plans): qué incluyen Free, Pro y Team.
- [Privacidad en la app](/desktop-app/privacy): qué se queda en tu Mac y qué se sincroniza.
- [Atajos de teclado](/desktop-app/keyboard-shortcuts): los seis que puedes cambiar y los del menú del Mac.
