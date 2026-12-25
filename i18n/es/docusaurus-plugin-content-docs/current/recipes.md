---
title: "Recetas de macleanup: comandos por objetivo"
description: "Comandos de macleanup para copiar y pegar, por objetivo: recuperar espacio de desarrollo, auditar antes de decidir, desinstalar bien una app, automatizar."
topics: [recipes, examples, cookbook, cli]
sidebar_position: 4
sidebar_label: "Recetas"
keywords: [macleanup examples, free disk space mac command, delete old node_modules, mac cleanup cron]
---

# Recetas

**Comandos que funcionan, agrupados por lo que quieres lograr.** Cada receta que puede eliminar aparece primero en su forma con `--dry-run`. Quita `--dry-run` cuando la vista previa te parezca bien; el resto del comando no cambia.

Cambia con libertad entre `npx macleanup`, `macleanup` y `./macleanup.sh`; las opciones son las mismas.

## Descubre a dónde se fue el espacio {#find-out-where-the-space-went}

```bash
# Auditoría completa de solo lectura: escribe archivos .txt que puedes leer con calma
macleanup --profile audit --dry-run
open ~/.macleanup/reports/

# Uso por carpeta de $HOME y ~/Library
macleanup --only 26

# Todos los archivos de ≥ 500 MB en $HOME, sin filtro de antigüedad
macleanup --only 18

# Salud del sistema y qué está en marcha ahora
macleanup --only 0
```

Empieza aquí. Saber qué carpeta ocupa 40 GB suele ser mejor que limpiar a ciegas.

## Recuperar disco de desarrollo {#reclaim-developer-disk-space}

```bash
# Vista previa de todo el conjunto de desarrollo
macleanup --profile dev --dry-run

# Cachés de desarrollo y limpieza de Docker; eliminar volúmenes de Docker tiene su propia pregunta
macleanup --only "1,2,3,4" --dry-run

# Solo Xcode: DerivedData, DeviceSupport, restos de simuladores
macleanup --only 1 --dry-run

# Cachés de gestores de paquetes con un umbral más estricto
macleanup --only 3 --cache-age-days 30 --dry-run

# Docker: contenedores, imágenes y caché de compilación; los volúmenes exigen un yes interactivo aparte
macleanup --only 4 --dry-run
```

## Barrer carpetas de compilación antiguas {#sweep-stale-build-directories}

La sección 23 elimina de forma permanente. Mira la vista previa, protege lo que importa y después ejecuta.

```bash
# Todas las carpetas tipo node_modules sin tocar desde hace 90 días o más
macleanup --only 23 --stale-build-days 90 --dry-run

# Indícale dónde están de verdad tus proyectos
macleanup --only 23 --scan-roots "$HOME/repos:$HOME/code" --dry-run

# Protege carpetas concretas: la opción se puede repetir
macleanup --only 23 \
  --exclude-path "$HOME/Code/active-client" \
  --exclude-path "$HOME/Code/side-project" \
  --stale-build-days 120 --dry-run
```

:::warning[Que se pueda reinstalar no es una garantía]
Un `node_modules` eliminado solo vuelve mientras el lockfile se resuelva y el registro siga teniendo esas versiones. Si es un repositorio en el que trabajas ahora, protégelo con `--exclude-path`.
:::

## Encontrar archivos grandes sin uso {#find-big-dormant-files}

```bash
# 2 GB o más, sin tocar desde hace 180 días
macleanup --only 24 --large-file-size-gb 2 --large-file-days 180 --dry-run

# 5 GB o más, sin tocar desde hace un año
macleanup --only 24 --large-file-size-gb 5 --large-file-days 365 --dry-run
```

La sección 24 exige que **tanto** atime como mtime superen el umbral. Un archivo que abriste hace poco no aparece aunque lleves años sin editarlo. Si falta en la lista uno que esperabas, baja el umbral o usa la sección 18, que no filtra por antigüedad.

Los archivos elegidos van al **Basurero**, así que se pueden recuperar hasta que lo vacíes.

## Desinstalar apps que ya no usas {#uninstall-apps-you-no-longer-use}

```bash
# ¿Qué apps llevan 60 días o más inactivas?
macleanup --only 21 --threshold 60 --dry-run

# Un año o más
macleanup --only 21 --threshold 365 --dry-run

# Revisar y elegir de forma interactiva (recomendado)
macleanup --only 21 --threshold 180
```

La ejecución interactiva admite selección múltiple: `all`, `1,3,5-7,12` o `none`. Las apps y sus datos asociados van al Basurero.

:::danger[Desinstalar sin supervisión]
`macleanup --only 21 --yes --i-understand-deep` mueve **todas** las apps inactivas al Basurero sin otra pregunta. Primero la vista previa, siempre.
:::

## Vaciar cachés sin perder ajustes {#clear-caches-without-losing-settings}

```bash
# Todas las capas de caché
macleanup --profile cache-only --dry-run

# Solo cachés de navegadores: el historial, las sesiones y los marcadores no se tocan
macleanup --only 19

# Cachés del usuario, omitiendo todo lo que necesita sudo
macleanup --only 5 --no-sudo
```

## Antes de reinstalar Xcode {#pre-flight-before-reinstalling-xcode}

```bash
macleanup --only "1,17" --dry-run
```

La sección 1 borra DerivedData y los restos de simuladores; la 17 ofrece revisar los archivos de Xcode.

:::note[Los archivos de Xcode guardan tus dSYM]
Si eliminas el archivo de una versión que ya publicaste, sus informes de fallos ya no se podrán simbolizar. Conserva los de las versiones en uso.
:::

## Auditar elementos de inicio {#audit-login-items}

```bash
macleanup --only 25
```

Encuentra LaunchAgents y LaunchDaemons cuyo destino ya no existe, una causa habitual de inicios de sesión lentos y procesos misteriosos en segundo plano. Solo hace falta sudo si decides quitar algo de `/Library/`. En modo por lotes, el comando anterior informa de los candidatos sin quitarlos. Quitarlos sin supervisión exige `--yes` e `--i-understand-deep` y selecciona todos los candidatos, así que mira antes la vista previa con `--dry-run`.

## Automatizar un barrido habitual {#automate-a-routine-sweep}

Valida el comando exacto con `--dry-run` antes de que se ejecute nunca sin supervisión.

```bash
# Paso 1: verificar
macleanup --all --dry-run

# Paso 2: automatizar el comando verificado
macleanup --all --yes --quiet --notify
```

Una tarea semanal de `launchd`, con la instalación global:

```bash
# ~/Library/LaunchAgents/com.aoneahsan.macleanup.plist ejecuta esto:
/usr/local/bin/macleanup --all --yes --quiet --no-reports
```

`--all` es solo el lote seguro y nunca incluye las secciones profundas, justo lo que quieres de una tarea sin supervisión.

## Scripts con JSON {#scripting-with-json}

```bash
# Solo la cantidad de KB liberados
macleanup --all --yes --json | jq .freed_kb

# Espacio liberado y qué secciones se ejecutaron
macleanup --only 3,5 --yes --json | jq '{freed: .freed_kb, sections: .sections_done}'

# Hacer fallar un paso de CI si no se recuperó nada
test "$(macleanup --all --yes --json | jq .freed_kb)" -gt 0
```

`--json` implica `--quiet` y lleva a stderr todo menos el único objeto JSON, así que stdout queda limpio para encadenarlo.

## Guardar una vista previa para revisarla {#save-a-preview-for-review}

```bash
macleanup --profile deep --dry-run --no-color > ~/Desktop/macleanup-preview.txt
```

`--no-color` quita los códigos ANSI para que el archivo se lea en cualquier editor.

## Mantenimiento {#housekeeping}

```bash
macleanup --stats                        # qué hay en ~/.macleanup
macleanup --prune-history 30 --dry-run   # vista previa de un recorte a 30 días
macleanup --prune-history 30             # recortar
macleanup --uninstall-data               # quitar ~/.macleanup por completo
macleanup --check-update                 # ¿hay una versión más nueva?
```

## La limpieza mensual grande {#the-heavy-monthly-clean}

```bash
# 1. Primero, una instantánea
tmutil snapshot

# 2. Vista previa
macleanup --profile deep --dry-run

# 3. Ejecútala, menos las secciones que quieres controlar tú
macleanup --profile deep --exclude 17,23 --yes
```

## Siguiente {#next}

- [Referencia de la línea de comandos](/reference/cli): todas las opciones usadas arriba.
- [Las 28 secciones](/reference/sections): qué hace cada número.
- [Perfiles](/reference/profiles): los conjuntos detrás de `--profile`.
