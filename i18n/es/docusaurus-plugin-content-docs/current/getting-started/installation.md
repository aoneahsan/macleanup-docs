---
title: "Instalar macleanup con npx, npm o git"
description: "Tres formas de ejecutar macleanup en macOS 11 o posterior: con npx sin instalar nada, con una instalación global de npm o con un checkout de git sin Node."
topics: [installation, npx, npm, macos, setup]
sidebar_position: 1
sidebar_label: "Instalación"
keywords: [install macleanup, npx macleanup, macleanup npm, macos cleanup install]
---

# Instalación

**macleanup se ejecuta de tres formas, y las tres usan el mismo script con las mismas opciones.** Elige según la frecuencia: `npx` para una limpieza de vez en cuando, una instalación global si es habitual, un checkout de git si quieres leer antes cada línea o no tienes Node.

## Requisitos {#requirements}

| | |
|---|---|
| Sistema operativo | **macOS 11 o posterior.** La herramienta se niega a arrancar en otro sistema: no hay versión para Linux ni Windows |
| Shell | bash **3.2+**, la versión que incluye Apple, así que no hay nada que instalar |
| Node.js | Solo para los métodos 1 y 2. El checkout de git no lo necesita |
| Arquitectura | Apple silicon (arm64) e Intel (x64) |
| Disco | El script es un solo archivo de unos 150 KB |

## Método 1: sin instalar, con `npx` (recomendado) {#method-1--zero-install-via-npx-recommended}

```bash
npx macleanup
```

npm descarga el paquete en su caché, ejecuta el menú interactivo y recupera la caché después. No se instala nada de forma permanente.

```bash
npx macleanup --dry-run --all   # vista previa del lote seguro, no elimina nada
npx macleanup --list            # imprime todas las secciones y sale
npx macleanup --version         # imprime la versión
```

Para forzar la última versión publicada y saltarte una caché vieja de npx:

```bash
npx macleanup@latest --version
```

:::tip[Tus registros e informes nunca están dentro de la caché de npx]
Se escriben en `~/.macleanup/{logs,reports}/`, en tu carpeta de inicio, así que siguen ahí después de cada ejecución con `npx` y de la limpieza de caché posterior. Consulta [Informes y registros](/reference/reports-and-logs).
:::

## Método 2: instalación global, con `npm` {#method-2--global-install-via-npm}

Lo mejor si limpias con regularidad o desde cron, donde la descarga de npx en cada ejecución es trabajo perdido.

```bash
npm install -g macleanup
```

Eso pone **dos comandos idénticos** en tu `PATH`:

```bash
macleanup --version
macleanup --version      # el mismo binario, el mismo comportamiento
```

En toda esta documentación los ejemplos usan `macleanup`. Cámbialo con libertad por `npx macleanup` o `./macleanup.sh`: los argumentos se leen igual.

Actualizar y quitar:

```bash
npm update -g macleanup     # actualizar
npm uninstall -g macleanup  # quitar el comando
```

Desinstalar el paquete **no** quita `~/.macleanup/`. Para eliminar también esa carpeta de datos, ejecuta [`macleanup --uninstall-data`](/reference/cli#uninstall-data) antes de desinstalar, o quítala después a mano.

## Método 3: checkout directo de git, sin Node {#method-3--direct-git-checkout-no-node-required}

La opción que conviene si quieres leer el código antes de ejecutarlo, algo razonable con una herramienta que elimina archivos.

```bash
git clone https://github.com/aoneahsan/macleanup.git
cd macleanup
chmod +x macleanup.sh
./macleanup.sh
```

Toda la herramienta son dos archivos:

| Archivo | Qué es |
|---|---|
| `macleanup.sh` | La herramienta entera: bash sencillo, sin dependencias |
| `bin/macleanup.js` | Un pequeño lanzador de Node que solo inicia `bash` con el script de arriba; existe para que `npx` funcione |

Abre cualquiera de los dos en un editor. No hay paso de compilación, ni minificación, ni binario incluido.

## Comprueba la instalación {#verify-the-install}

```bash
macleanup --version     # imprime la versión
macleanup --list        # imprime las 28 secciones y sale
```

Ninguno de los dos comandos elimina nada, y `--list` es la forma más rápida de aprender qué significan los números de sección.

## El primer comando que conviene ejecutar {#first-command-to-run}

No empieces con una limpieza real. Empieza con una vista previa:

```bash
macleanup --dry-run --all
```

Después lee [Tu primera ejecución](/getting-started/first-run) para ver el recorrido completo.

## Opcional: un archivo de configuración {#optional-a-config-file}

Si repites siempre los mismos umbrales, ponlos en `~/.macleanuprc`:

```ini
# ~/.macleanuprc
cache-age-days = 60
idle-days = 120
large-file-size-gb = 2
```

Las opciones explícitas siempre mandan sobre el archivo. Consulta [Configuración](/reference/configuration).

## Problemas con la instalación {#troubleshooting-the-install}

| Síntoma | Causa y solución |
|---|---|
| `npx: command not found` | Node no está instalado. Instálalo desde [nodejs.org](https://nodejs.org) o usa el método 3, que no necesita Node |
| `permission denied: ./macleanup.sh` | Se perdió el permiso de ejecución. `chmod +x macleanup.sh` |
| `this tool only runs on macOS. Detected platform: linux` | No hay versión para Linux: el script usa rutas y comandos exclusivos de macOS |
| `bash 3.2+ required` | Se está usando un bash inusualmente viejo para llamar al script |

Más síntomas y soluciones: [Solución de problemas](/troubleshooting).

## Siguiente {#next}

- [Tu primera ejecución](/getting-started/first-run): una sesión guiada, con la vista previa primero.
- [Qué se elimina](/before-you-run/what-gets-deleted): léelo antes de cualquier ejecución real.
- [Referencia de la línea de comandos](/reference/cli): todas las opciones.
