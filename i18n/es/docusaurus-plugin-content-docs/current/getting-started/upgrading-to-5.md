---
title: "Pasar a macleanup 5.0"
description: "macleanup 5.0.0 usa un solo nombre en todo: qué cambió en el comando, la carpeta de datos, la configuración y las variables, y qué hace la primera ejecución 5.x."
topics: [upgrade, migration, installation, configuration]
sidebar_position: 3
sidebar_label: "Pasar a la 5.0"
keywords: [macleanup 5.0.0, upgrade macleanup, macleanup command renamed, macleanuprc, MACLEANUP_LOGS_DIR]
---

# Pasar a la 5.0

**macleanup 5.0.0 usa un solo nombre para todo: el comando, el script, la carpeta de datos, el archivo de configuración y las variables de entorno.** Ejecútala con `macleanup` o `npx macleanup`. La mayoría de las actualizaciones no necesitan ningún paso manual, porque la primera ejecución 5.x copia tus registros e informes anteriores.

## Qué cambió {#what-changed}

| Antes de la 5.0.0 | Desde la 5.0.0 | Qué pasa con el nombre antiguo |
|---|---|---|
| Comando `mac-cleanup` | Comando `macleanup` | Eliminado. Actualiza los scripts y alias del shell para que llamen a `macleanup`. |
| `mac-cleanup.sh` | `macleanup.sh` | Renombrado en el paquete y en el repositorio. |
| `~/.mac-cleanup/` | `~/.macleanup/` | Se copia una vez en la primera ejecución 5.x. El original se queda en su lugar. |
| `~/.mac-cleanuprc` | `~/.macleanuprc` | Se sigue leyendo si falta el archivo nuevo, con una nota. |
| `MAC_CLEANUP_LOGS_DIR`, `MAC_CLEANUP_REPORTS_DIR`, `MAC_CLEANUP_RC` | `MACLEANUP_LOGS_DIR`, `MACLEANUP_REPORTS_DIR`, `MACLEANUP_RC` | Se siguen leyendo en la 5.x si la variable nueva no está definida, con una nota. |
| Registro diario `mac-cleanup-YYYY-MM-DD.log` | `macleanup-YYYY-MM-DD.log` | Los registros nuevos usan el nombre nuevo. Los copiados conservan el suyo. |

## Qué hace la primera ejecución 5.x {#what-the-first-5x-run-does}

Cuando existe `~/.mac-cleanup/` y no existe `~/.macleanup/`, macleanup copia toda la carpeta a `~/.macleanup/` y deja dentro una marca `.migrated-from-4x`. Nunca mueve ni elimina la original. `--stats` y `--prune-history` leen desde entonces la carpeta nueva.

```text
[NOTE] Copied /Users/you/.mac-cleanup to /Users/you/.macleanup. The old folder was left in place; remove it when you no longer need it.
```

Si la copia falla, por ejemplo porque el disco está lleno, macleanup lo dice y tus registros e informes antiguos se quedan donde estaban.

## Termina la actualización {#finish-the-upgrade}

1. Actualiza cualquier script, alias o tarea programada que llame al comando antiguo:

   ```bash
   macleanup --version   # macleanup 5.0.0
   ```

2. Renombra tu archivo de configuración, si tienes uno:

   ```bash
   mv ~/.mac-cleanuprc ~/.macleanuprc
   ```

3. Renombra las variables `MAC_CLEANUP_*` de tu perfil del shell a `MACLEANUP_*`.
4. Cuando ya no necesites los registros e informes antiguos, quita tú la carpeta antigua. Es una eliminación permanente, así que comprueba antes la copia:

   ```bash
   ls ~/.macleanup/reports
   rm -rf ~/.mac-cleanup
   ```

Las líneas `[NOTE]` desaparecen cuando nada usa ya un nombre antiguo.
