---
title: "Referencia de la línea de comandos: todas las opciones"
description: "Todas las opciones de macleanup, de la selección y la confirmación a los umbrales, la salida y el historial, con su valor, un ejemplo y los códigos de salida."
topics: [reference, cli, flags, options]
sidebar_position: 1
sidebar_label: "Referencia de la línea de comandos"
keywords: [macleanup flags, macleanup options, macleanup cli reference, dry-run, only, profile]
---

# Referencia de la línea de comandos

**Todas las opciones que acepta macleanup, qué hacen y cuándo usarlas.** El conjunto es el mismo de cualquier forma que la llames: `npx macleanup`, el binario global `macleanup` y un `./macleanup.sh` directo leen los mismos argumentos.

```
macleanup [options]
```

Sin opciones, macleanup muestra una bienvenida única (la primera ejecución en un equipo) y pasa al menú interactivo, donde eliges una sección cada vez con una confirmación antes de cada operación que elimina.

Se aceptan las formas `--flag value` y `--flag=value` (la forma con `=` desde la 4.5.1).

## De un vistazo {#at-a-glance}

| Opción | Tipo | Predeterminado | Para qué sirve |
|---|---|---|---|
| `--all` | interruptor | off | Ejecutar todas las secciones seguras por lotes |
| `--only "L"` | texto | — | Ejecutar solo las secciones indicadas |
| `--exclude "L"` | texto | — | Omitir las secciones indicadas |
| `--profile NAME` | texto | — | Ejecutar un conjunto con nombre |
| `--yes`, `-y` | interruptor | off | Confirmar solas las preguntas `[y/N]` |
| `--i-understand-deep` | interruptor | off | Con `--yes`, permitir las secciones profundas (6, 10, 11, 14, 21, 24) y la eliminación de la sección 25 en modo por lotes |
| `--dry-run` | interruptor | off | Vista previa sin eliminar |
| `--no-sudo` | interruptor | off | Omitir todas las secciones con sudo |
| `--quiet` | interruptor | off | Callar los mensajes informativos |
| `--json` | interruptor | off | Resumen JSON de una línea en stdout (implica `--quiet`) |
| `--json-events` | interruptor | off | Flujo de eventos NDJSON en stdout (implica `--quiet`; 5.1.0+) |
| `--no-color` | interruptor | auto | Desactivar el color ANSI |
| `--notify` | interruptor | off | Notificación de macOS al terminar |
| `--check-update` | interruptor | off | Preguntar a npm si hay una versión más nueva |
| `--brew-autoremove` | interruptor | off | Permitir `brew autoremove` en la sección 3 |
| `--threshold N` | entero | 100 | Días de inactividad para "apps sin uso" (sección 21) |
| `--cache-age-days N` | entero | 100 | Umbral de antigüedad de caché (secciones 1, 2, 3) |
| `--idle-days N` | entero | 100 | Umbral de inactividad: barrera de eliminación (12, 23), resaltado (16, 17) |
| `--stale-build-days N` | entero | 100 | Antigüedad de las compilaciones (sección 23) |
| `--large-file-days N` | entero | 100 | Antigüedad de los archivos grandes sin uso (sección 24) |
| `--large-file-size-gb N` | entero | 1 | Tamaño mínimo de un archivo grande en GB (sección 24) |
| `--scan-roots "P1:P2"` | texto | auto | Carpetas de búsqueda de las secciones 23 y 24 |
| `--exclude-path PATH` | texto, repetible | — | No tocar nunca PATH ni lo que contiene, en ninguna sección (5.1.0+; antes, secciones 23 / 24) |
| `--archive-path PATH` | texto, repetible | — | Archivar PATH en `~/.macleanup/archives/` antes de quitarlo (5.1.0+) |
| `--logs-dir PATH` | texto | `~/.macleanup/logs` | Carpeta permanente de registros |
| `--reports-dir PATH` | texto | `~/.macleanup/reports` | Carpeta permanente de informes |
| `--no-reports` | interruptor | off | No escribir los informes por sección |
| `--cleanup-logs-on-finish` | interruptor | off | Eliminar el registro de esta ejecución al salir |
| `--list` | interruptor | off | Listar las secciones y salir |
| `--version`, `-V` | interruptor | off | Imprimir la versión y salir |
| `--contact` | interruptor | off | Imprimir la tarjeta de contacto del autor |
| `--feedback` | interruptor | off | Abrir el cliente de correo con un mensaje ya rellenado |
| `--report-issue`, `--report-bug` | interruptor | off | Abrir una incidencia de GitHub ya rellenada |
| `--stats` | interruptor | off | Mostrar el historial de ejecuciones en `~/.macleanup` |
| `--prune-history [N]` | entero | 90 | Eliminar registros e informes de más de N días |
| `--uninstall-data` | interruptor | off | Quitar toda la carpeta `~/.macleanup` |
| `-h`, `--help` | interruptor | off | Mostrar la ayuda y salir |

## Selección: qué se ejecuta {#selection--what-runs}

### `--all` {#all}

Ejecuta el **lote seguro** sin preguntar por cada sección. El lote seguro es exactamente:

```
0  3  5  7  8  9  15  18  22  26
```

Cachés, registros, archivos temporales e informes de solo lectura. Nada más.

**`--all` nunca selecciona las secciones profundas, ni siquiera con `--all --yes`.** Para ejecutar las secciones 6, 10, 11, 14, 21 o 24 sin supervisión, selecciónalas de forma explícita y pasa `--yes` e [`--i-understand-deep`](#i-understand-deep).

```bash
macleanup --all             # lote seguro, modo por lotes
macleanup --all --yes       # lote seguro sin supervisión
macleanup --all --dry-run   # vista previa
```

:::note[La sección 13 salió del lote seguro en la 4.5.0]
Ejecutaba `sudo periodic` sin supervisión, que es mantenimiento del sistema con privilegios y no limpieza de cachés. Ejecútala desde el menú o con `--only 13`.
:::

### `--only "L"` {#only}

Ejecuta **solo** las secciones indicadas. `L` es una lista de números de 0 a 27 separados por comas. Los espacios no importan; los números fuera de intervalo se ignoran.

```bash
macleanup --only 5                        # una sección
macleanup --only "1,2,3,4"                # las cuatro de cachés de desarrollo
macleanup --only 23 --stale-build-days 90 --dry-run
```

### `--exclude "L"` {#exclude}

Omite las secciones indicadas. Se aplica **encima de** `--all`, `--only` o `--profile`.

```bash
macleanup --profile deep --exclude 14      # conjunto deep, menos la que exige reiniciar
macleanup --all --exclude "10,11"
```

### `--profile NAME` {#profile}

Ejecuta un conjunto con nombre: `dev`, `minimal`, `cache-only`, `deep` o `audit`. Combínala con `--exclude` para restar. Detalle completo: [Perfiles](/reference/profiles).

```bash
macleanup --profile dev --dry-run
macleanup --profile deep --exclude 14,17 --yes
```

## Confirmación y comportamiento {#confirmation-and-behaviour}

### `--yes`, `-y` {#yes}

Confirma solas las preguntas `[y/N]`. Combínala con `--all` para una limpieza segura sin supervisión. La confirmación de la sección 14, que pide escribir `yes`, **no** se ve afectada: esa barrera es independiente.

`--yes` por sí sola **nunca** activa las secciones profundas. `--only 21 --yes` se rechaza en modo por lotes; la herramienta avisa y la omite.

```bash
macleanup --all --yes                          # lote seguro sin supervisión
macleanup --only 21 --yes --dry-run            # solo vista previa
macleanup --only 21 --yes --i-understand-deep  # desinstala de verdad las apps inactivas
```

### `--i-understand-deep` {#i-understand-deep}

Se exige **además de `--yes`** para que las secciones más profundas se ejecuten sin supervisión con `--only` o con un perfil que las incluya. `--all` nunca las selecciona. Las secciones con barrera:

| Sección | Qué hace |
|---|---|
| 6 | Borra las cachés del sistema como root |
| 10 | Vacía el Basurero, incluido el de los volúmenes externos |
| 11 | Elimina las instantáneas locales de Time Machine |
| 14 | Borrado profundo de `/private/var/folders` |
| 21 | Desinstala apps con sus datos asociados |
| 24 | Mueve al Basurero los archivos grandes y antiguos |

Sin ella, esas secciones se rechazan en modo por lotes, así que un número de sección mal escrito no puede iniciar una operación irreversible. Las vistas previas con `--dry-run` siempre están permitidas.

La sección 25 sigue ejecutándose como informe en modo por lotes sin esta opción. Para quitar sus candidatos de arranque antiguos sin supervisión, pasa `--yes` e `--i-understand-deep`; eso selecciona todos los candidatos.

```bash
macleanup --only 14 --yes --i-understand-deep
macleanup --profile deep --yes --i-understand-deep
```

:::danger[`--only 21 --yes --i-understand-deep` desinstala sin preguntar]
Esa combinación mueve al Basurero **todas** las apps inactivas más allá de `--threshold`, sin otra pregunta. Lee [Sección 21](/reference/sections#section-21) antes de ejecutarla en un equipo del que dependes.
:::

### `--dry-run` {#dry-run}

Muestra lo que **se limpiaría** y no elimina nada. Cada función que elimina comprueba la opción e imprime `[dry-run] …` en lugar de ejecutar. Se combina con todas las demás opciones y siempre gana.

Desde la 4.6.1, una simulación también calcula el espacio que se liberaría. Desde la 4.6.0 nunca intenta elevar privilegios, así que la vista previa de una sección con sudo no pide contraseña.

```bash
macleanup --dry-run --all
macleanup --only 23 --dry-run
```

Consulta [Vista previa con `--dry-run`](/before-you-run/dry-run).

### `--no-sudo` {#no-sudo}

Omite todas las secciones que necesitan sudo: útil sin permisos de administrador, o para ver qué logran por sí solas las secciones sin privilegios.

Secciones con sudo: 6, 7 (registros del sistema), 9 (actualizaciones del sistema), 11, 13, 14, 20, 25 (LaunchAgents del sistema), 27 (solo la limpieza opcional de la caché de fuentes del sistema).

```bash
macleanup --all --no-sudo
```

### `--quiet` {#quiet}

Calla las líneas `info` y `note`; los errores y avisos se siguen imprimiendo. Va mejor con `--all --yes` para la salida de cron.

### `--json` {#json-output}

Emite un **resumen JSON de la ejecución en una línea** en stdout. Todo lo demás (el resumen para personas, los registros, los avisos) va a stderr, así que stdout solo lleva el objeto. Implica `--quiet`.

```json
{
  "tool": "macleanup",
  "version": "5.0.0",
  "dry_run": false,
  "freed_kb": 1048576,
  "disk_free_delta_kb": 1310720,
  "elapsed_s": 42,
  "sections_done": [3, 5, 7],
  "reports": ["/Users/you/.macleanup/reports/orphans-2026-06-08.txt"],
  "log_file": "/Users/you/.macleanup/logs/macleanup-2026-06-08.log"
}
```

| Campo | Significado |
|---|---|
| `freed_kb` | Total de KB liberados que se contaron en esta ejecución (un cálculo con `--dry-run`) |
| `disk_free_delta_kb` | Cambio del espacio libre en `/`, con mínimo de ≥ 0 |
| `sections_done` | Números de las secciones que terminaron |
| `reports` | Archivos de informe escritos **por esta ejecución** (desde la 4.6.1 ya no lista archivos anteriores de la misma carpeta) |

```bash
macleanup --all --yes --json | jq .freed_kb
```

### `--json-events` {#json-events}

Envía un objeto JSON por línea a stdout mientras dura la ejecución: `plan`, `disk`, `section_start`, `item`, `progress`, `section_result`, `error` y, al final, `summary`. La salida para personas va a stderr. Necesita `--only`, `--profile` o `--all`, y no se puede combinar con `--json`. Implica `--quiet`. Desde la 5.1.0. El esquema completo y sus códigos de salida: [Flujo de eventos JSON](/reference/json-events).

```bash
macleanup --dry-run --all --json-events | jq -c 'select(.type=="section_result")'
```

### `--no-color` {#no-color}

Desactiva el color ANSI. Se desactiva solo cuando no hay TTY, así que la necesitas sobre todo al pasar la salida a `less -R` o al guardarla en un archivo.

### `--notify` {#notify}

Muestra una notificación de macOS cuando termina la ejecución, mediante `osascript`. No hace nada, sin quejarse, si `osascript` no está disponible.

### `--check-update` {#check-update}

Consulta en el registro público de npm la última versión publicada. Imprime una línea con etiqueta: `[ OK ]` si estás al día, `[WARN]` con el consejo de actualización si hay una versión más nueva, y nada si falla la red (4 segundos de espera para conectar, 6 segundos en total; la ejecución nunca se bloquea).

Es la **única** llamada de red saliente que puede hacer el script, es estrictamente opcional y **no se envían datos del usuario**: un solo `GET` sin autenticar a `https://registry.npmjs.org/macleanup/latest`.

### `--brew-autoremove` {#brew-autoremove}

Ejecuta `brew autoremove` como parte de la sección 3. **Desactivada de forma predeterminada desde la 4.3.1**, porque puede desinstalar fórmulas instaladas como dependencias y que ahora se consideran sin uso (en la práctica `node`, `python` u `openssl`), y romper sin aviso todas las herramientas globales que dependían de ellas. Actívala solo si tienes brew bien ordenado. Consulta [Recuperación](/recovery).

## Umbrales: qué cuenta como "antiguo" {#thresholds--what-counts-as-old}

Los valores predeterminados son prudentes a propósito: 100 días. Todas las comprobaciones de antigüedad miran `atime` **y** `mtime`, así que un archivo que solo abriste hace poco sobrevive.

### `--threshold N` {#threshold}

Días que una app debe estar inactiva para aparecer en la sección 21. Valor predeterminado: `100`. La detección usa cinco señales por orden de prioridad: `kMDItemLastUsedDate` de Spotlight, mtime de Saved Application State, mtime del contenedor, mtime del plist de preferencias, `kMDItemUseCount` de Spotlight. Las apps **sin ninguna señal útil se omiten**: señala de menos a propósito para evitar falsos positivos.

### `--cache-age-days N` {#cache-age-days}

Antigüedad para limpiar cachés en las secciones 1, 2 y 3. Valor predeterminado: `100`. Un archivo se elimina solo cuando **tanto** su atime como su mtime tienen al menos N días. `0` desactiva el filtro: borrado completo.

```bash
macleanup --only 3 --cache-age-days 30
macleanup --only 3 --cache-age-days 0     # borrado completo
```

### `--idle-days N` {#idle-days}

El umbral general de inactividad para lo que no es caché, con dos papeles distintos:

- **Barrera de eliminación** en las secciones 12 y 23: un elemento se elimina solo cuando ninguna herramienta instalada lo usa **y** lleva ≥ N días sin tocarse. Es la [regla de las dos condiciones](/before-you-run/safety-model#the-two-condition-rule).
- **Solo resalta** en las secciones 16 y 17: los elementos inactivos ≥ N días se marcan `[idle ≥Nd]`, los recientes `(recent)`. No hay barrera de eliminación; las dos secciones son interactivas y eliminan lo que confirmes.

Valor predeterminado: `100`. En las secciones con barrera, `0` desactiva la segunda condición.

### `--stale-build-days N` {#stale-build-days}

Umbral de antigüedad para las compilaciones de la sección 23: `node_modules`, `vendor`, `dist`, `.next`, `target`, `Pods` y similares. Si falta, usa `--idle-days`. Valor predeterminado: `100`.

### `--large-file-days N` {#large-file-days}

Umbral de antigüedad para los archivos grandes sin uso de la sección 24. Valor predeterminado: `100`. Tanto atime como mtime deben tener al menos N días.

### `--large-file-size-gb N` {#large-file-size-gb}

Tamaño mínimo en GB para la búsqueda de la sección 24. Valor predeterminado: `1`. Los valores más pequeños muestran más candidatos y hacen más lenta la búsqueda.

### `--scan-roots "P1:P2:…"` {#scan-roots}

Sustituye las carpetas de búsqueda detectadas para las secciones 23 y 24. Rutas absolutas separadas por dos puntos.

Orden de detección automática: `~/Projects`, `~/projects`, `~/Code`, `~/code`, `~/Developer`, `~/dev`, `~/repos`, `~/work`, `~/Work`, `~/Documents`, `~/Desktop`, `~/Downloads`.

Si no existe ninguna y no se da `--scan-roots`, la sección 23 **se detiene con un error y pide una**. No pasará en silencio a buscar en todo `$HOME`: ese fue el [error de la v4.3.0](/recovery).

```bash
macleanup --only 23 --scan-roots "$HOME/repos:$HOME/code" --dry-run
```

### `--exclude-path PATH` {#exclude-path}

No tocar nunca `PATH` **ni nada de lo que contiene**. Desde la 5.1.0 lo respetan la eliminación y el paso al Basurero de todas las secciones; antes de la 5.1.0, solo las secciones de búsqueda 23 y 24. Se puede repetir: pásala una vez por cada carpeta que quieras proteger. Se aplica sobre la ruta literal y todo lo que cuelga de ella, además de la protección siempre activa de `CRITICAL_HOME_DIRS`.

```bash
macleanup --only 23 \
  --exclude-path "$HOME/Code/active-project" \
  --exclude-path "$HOME/Code/client-work" --dry-run
```

### `--archive-path PATH` {#archive-path}

Antes de eliminar `PATH` (o algo de lo que contiene) o moverlo al Basurero, macleanup lo escribe en un archivo gzip en `~/.macleanup/archives/`, con el nombre `<date>-<name>.tar.gz`. La carpeta tiene modo 700 y cada archivo modo 600, porque pueden contener ajustes, sesiones o claves. Si no se puede escribir el archivo, `PATH` se queda en su lugar. Se puede repetir. En una simulación solo informa de lo que archivaría. Desde la 5.1.0.

```bash
macleanup --only 12 \
  --archive-path "$HOME/Library/Application Support/SomeApp" --dry-run
```

## Salida y conservación {#output-and-persistence}

### `--logs-dir PATH` {#logs-dir}

Carpeta permanente de registros. Valor predeterminado: `$HOME/.macleanup/logs`. El registro de hoy es `macleanup-YYYY-MM-DD.log`. Variable de entorno: `MACLEANUP_LOGS_DIR`.

### `--reports-dir PATH` {#reports-dir}

Carpeta permanente de informes. Valor predeterminado: `$HOME/.macleanup/reports`. Variable de entorno: `MACLEANUP_REPORTS_DIR`. Consulta [Informes y registros](/reference/reports-and-logs).

### `--no-reports` {#no-reports}

No escribe los informes `.txt` por sección. El registro de la sesión se escribe igualmente.

### `--cleanup-logs-on-finish` {#cleanup-logs-on-finish}

Elimina el registro de esta ejecución al salir. Lo predeterminado es conservar todos los registros: uno por día, de unos 50 KB cada uno.

## Comandos informativos {#informational-commands}

Cada uno de estos imprime y sale sin entrar en el menú.

### `--list` {#list}

Imprime el número y el nombre de cada sección. El catálogo va de 0 a 27 (28 secciones). La sección 27 es solo de menú / `--only` y no está en el lote seguro de `--all`.

### `--version`, `-V` {#version}

Imprime la versión y sale.

### `--contact` {#contact}

Imprime la tarjeta de contacto del autor: correo, sitio web, LinkedIn, GitHub, repositorio, npm.

### `--feedback` {#feedback}

Abre tu cliente de correo con un mensaje al autor ya rellenado. El asunto se completa solo; el cuerpo incluye tu versión de macOS. **Nada se envía solo**: lo revisas y pulsas Enviar. Si `open` no está disponible, imprime la dirección.

### `--report-issue` {#report-issue}

Alias `--report-bug`. Abre una incidencia de GitHub ya rellenada con la versión de macleanup, la versión de macOS y el chip, la RAM, las versiones de bash y Node, y la ruta del registro más reciente. Los datos del entorno se reúnen **por completo en tu equipo**; no se transmite nada hasta que haces clic en Submit en github.com. Si `pbcopy` está disponible, las últimas 50 líneas del registro se copian al portapapeles.

### `--stats` {#stats}

Un resumen de solo lectura de `~/.macleanup/`: ubicación de la carpeta, número y tamaño de los registros, el más antiguo y el más nuevo, número y tamaño de los informes, y los 8 informes más recientes.

### `--prune-history [N]` {#prune-history}

Elimina los registros e informes de más de N días de las dos subcarpetas de `~/.macleanup`. `N` vale `90` de forma predeterminada. Respeta `--dry-run`.

```bash
macleanup --prune-history 30 --dry-run
macleanup --prune-history
```

### `--uninstall-data` {#uninstall-data}

Quita toda la carpeta `~/.macleanup` (registros, informes y la marca de primera ejecución) después de confirmar escribiendo `yes`. Respeta `--dry-run`.

### `-h`, `--help` {#help}

Imprime la ayuda integrada, con los valores predeterminados de tu configuración en uso.

## Códigos de salida {#exit-codes}

| Código | Significado |
|---|---|
| `0` | La ejecución terminó, o un comando informativo salió bien |
| `1` | Falló la comprobación de plataforma: no es macOS, o bash es demasiado viejo |
| `2` | Error al leer la línea de comandos: opción incorrecta, argumento que falta, perfil desconocido |
| `127` | El lanzador de Node no pudo iniciar `bash` |
| señal | La misma señal que recibió, relanzada (Ctrl+C, SIGTERM, …) |

`--json-events` usa sus propios códigos: `0`, `1` si falló una sección, `2`, y `130` si se interrumpió. Consulta [Flujo de eventos JSON](/reference/json-events#exit-codes).

`SIGINT`, `SIGTERM`, `SIGHUP` y `SIGQUIT` pasan del lanzador de Node al proceso bash, así que Ctrl+C dentro de `npx` termina limpiamente el script.

## Combinaciones habituales {#common-compounds}

| Objetivo | Opciones |
|---|---|
| Vista previa del lote seguro | `--dry-run --all` |
| cron / launchd sin supervisión | `--all --yes --quiet --notify` |
| Auditoría de solo lectura | `--profile audit --dry-run` |
| Solo cachés de desarrollo | `--profile dev --cache-age-days 60 --yes` |
| Solo `node_modules` antiguos | `--only 23 --stale-build-days 90 --dry-run` |
| Solo archivos grandes sin uso | `--only 24 --large-file-size-gb 5 --large-file-days 180 --dry-run` |
| Omitir todo lo que necesita sudo | `--all --no-sudo` |
| Barrido grande, sin la que exige reiniciar | `--profile deep --exclude 14 --yes` |

## Siguiente {#next}

- [Las 28 secciones](/reference/sections): qué hace cada número.
- [Perfiles](/reference/profiles): los cinco conjuntos en detalle.
- [Configuración](/reference/configuration): el archivo de configuración y las variables de entorno.
- [Flujo de eventos JSON](/reference/json-events): el esquema de `--json-events`.
- [Recetas](/recipes): comandos listos para usar, por objetivo.
