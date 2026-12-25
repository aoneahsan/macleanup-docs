---
title: "Introducción al manual de macleanup"
sidebar_label: "Introducción"
description: "macleanup es una herramienta de limpieza para macOS que vacía cachés, registros, compilaciones antiguas y apps sin uso en 28 secciones, con preguntas y simulación."
topics: [macleanup, macos, cleanup, cli, overview]
sidebar_position: 1
slug: /intro
keywords: [macleanup, mac cleanup, macos disk space, clear cache mac, cleanup cli]
---

# Introducción

**macleanup es una herramienta de limpieza y mantenimiento para macOS en la línea de comandos que elimina archivos de tu equipo para recuperar espacio en disco.** Viene como un solo script de bash con veintiocho secciones numeradas: cachés de desarrollo, cachés de navegadores, registros del sistema y del usuario, archivos temporales, restos de apps, compilaciones antiguas, archivos grandes sin uso, apps sin uso y varios informes de solo lectura. Tú eliges qué secciones se ejecutan; cada una que elimina pregunta antes de actuar de forma predeterminada, y `--dry-run` muestra la limpieza prevista sin eliminar archivos. Aun así escribe su registro habitual, salvo que elijas otro lugar para los registros.

Tiene licencia MIT, no hace llamadas de red más allá de una comprobación de versión opcional, y solo necesita macOS 11+ y bash 3.2+.

La [app de escritorio de macleanup](/desktop-app/overview), publicada con la 5.2.0, ejecuta el mismo script en una ventana. La línea de comandos funciona con o sin ella.

:::danger[Esta herramienta elimina archivos]
Eliminar es el propósito de la herramienta, y en su mayor parte **no se puede revertir**. Muchas cachés se regeneran, pero los registros pueden hacer falta para un diagnóstico. Un `node_modules` eliminado, un archivo de Xcode purgado o un Basurero vaciado pueden necesitar una copia de seguridad para recuperarse.

Antes de tu primera ejecución real: lee [Qué se elimina](/before-you-run/what-gets-deleted) y luego mira una vista previa con [`--dry-run`](/before-you-run/dry-run). Revisa las rutas listadas y la forma de recuperación antes de confirmar una sección que elimina.
:::

## La versión de treinta segundos {#the-thirty-second-version}

```bash
# 1. Mira qué quitaría una limpieza del lote seguro: no elimina nada.
npx macleanup --dry-run --all

# 2. Lista todas las secciones para saber qué significan los números.
npx macleanup --list

# 3. Ejecuta de forma interactiva y elige las secciones una por una.
npx macleanup
```

No hace falta un paso de instalación aparte: `npx` descarga y ejecuta el paquete. npm puede conservar su caché de descarga. Tus registros e informes se escriben en `~/.macleanup/` y siguen ahí después de cada ejecución.

## En qué es buena {#what-it-is-good-at}

| Tarea | Cómo la resuelve macleanup |
|---|---|
| Recuperar espacio de desarrollo | Las secciones 1 a 4 cubren Xcode, Gradle/Android, gestores de paquetes y Docker; la sección 23 barre los `node_modules` antiguos y similares |
| Vaciar cachés sin perder ajustes | Las cachés de navegadores se vacían por perfil; los marcadores, el historial y las contraseñas no se tocan |
| Desinstalar una app por completo | La sección 21 mueve la app al Basurero y quita sus datos asociados conocidos, incluidos los Group Containers |
| Revisar antes de decidir | Las secciones 0, 15, 18 y 26 solo hacen informes; la sección 25 informa de los elementos de arranque antiguos en modo por lotes, salvo que estén las dos opciones de eliminación |
| Limpiezas repetibles desde scripts | `--only`, `--profile`, `--yes`, `--quiet` y `--json` la hacen apta para cron y CI |

## Lo que no es {#what-it-is-not}

Aquí la franqueza importa más que en la mayoría de las herramientas, porque el fallo consiste en perder datos:

- **No es una herramienta de copias de seguridad y no crea puntos de restauración.** Ten una copia externa comprobada antes de una ejecución grande. Una instantánea local de Time Machine puede ayudar a recuperar algo, pero no sustituye una copia aparte.
- **No se puede deshacer.** No existe `macleanup --undo`. Los elementos que mueven las secciones 12, 21 y 24 se pueden restaurar desde el Basurero hasta que se vacíe; lo eliminado directamente necesita tu propia copia de seguridad.
- **No es una herramienta para Linux.** Lee rutas propias de macOS y llama a `tmutil`, `xcrun`, `dscacheutil`, `launchctl` y `osascript`. No hay versión para Linux, y se niega a arrancar en una plataforma que no sea Darwin.
- **No conoce la estructura de tus proyectos.** La sección 23 elimina carpetas de compilación que parecen antiguas por sus fechas. Si una carpeta te importa y llevas meses sin abrirla, protégela con `--exclude-path`.
- **No puede garantizar que una desinstalación sea completa.** Quita los lugares asociados conocidos de una app; si alguien repartió archivos por otros sitios, eso queda fuera de lo que sabe.

## Cómo encajan las piezas {#how-the-pieces-fit-together}

```mermaid
flowchart LR
  A["Eliges secciones<br/>menú · --only · --profile · --all"] --> B{"¿--dry-run?"}
  B -- yes --> C["Muestra lo que se quitaría<br/>calcula el espacio liberado<br/>no elimina nada"]
  B -- no --> D{"¿La sección elimina?"}
  D -- no --> E["Hace el informe<br/>escribe .txt en ~/.macleanup/reports/"]
  D -- yes --> F{"¿Confirmado?<br/>pregunta · --yes · --i-understand-deep"}
  F -- no --> G["Omite la sección"]
  F -- yes --> H["Elimina · o mueve al Basurero<br/>registro en ~/.macleanup/logs/"]
```

## A dónde ir después {#where-to-go-next}

| Quieres | Lee |
|---|---|
| Saber exactamente qué desaparece | [Qué se elimina](/before-you-run/what-gets-deleted) |
| Ver una ejecución sin riesgo | [Vista previa con `--dry-run`](/before-you-run/dry-run) |
| Entender las garantías | [Modelo de seguridad](/before-you-run/safety-model) |
| Instalarla | [Instalación](/getting-started/installation) |
| Seguir una primera sesión | [Tu primera ejecución](/getting-started/first-run) |
| Buscar una opción | [Referencia de la línea de comandos](/reference/cli) |
| Buscar un número de sección | [Las 28 secciones](/reference/sections) |
| Copiar un comando que funciona | [Recetas](/recipes) |
| Usar la app de escritorio | [App de escritorio](/desktop-app/overview) |
| Arreglar algo que salió mal | [Solución de problemas](/troubleshooting) · [Recuperación](/recovery) |

## Datos del proyecto {#project-facts}

| | |
|---|---|
| Paquete | [`macleanup` en npm](https://www.npmjs.com/package/macleanup): versión documentada actual **5.3.3** |
| Comando instalado | `macleanup` |
| Código | [github.com/aoneahsan/macleanup](https://github.com/aoneahsan/macleanup) |
| Requisitos | macOS 11+, bash 3.2+; Node solo si usas `npx` o una instalación global de npm |
| Licencia | MIT: usar, modificar, redistribuir, vender; sin garantía ni responsabilidad |
| Mantenimiento | [El equipo de macleanup](/about-the-author) |
