---
title: "Dónde escribe macleanup sus informes y registros"
description: "Dónde escribe macleanup los registros de sesión con fecha y los informes de cada sección, qué contiene cada uno y cómo moverlos, omitirlos o recortarlos."
topics: [reference, logs, artefacts, output]
sidebar_position: 5
sidebar_label: "Informes y registros"
keywords: [macleanup logs, macleanup report files, dot macleanup directory, prune-history]
---

# Informes y registros

**Cada ejecución de macleanup escribe un registro con fecha, y las secciones que producen listas escriben además un archivo `.txt` con fecha.** Los dos están en tu carpeta de inicio, nunca en la caché de npx, así que siguen ahí después de cada ejecución y de la limpieza de caché posterior.

## Dónde están los archivos {#where-the-files-live}

```
~/.macleanup/
├── archives/          (5.1.0+, only with --archive-path)
│   └── <date>-<name>.tar.gz
├── logs/
│   └── macleanup-YYYY-MM-DD.log
└── reports/
    ├── orphans-YYYY-MM-DD.txt
    ├── unused-apps-YYYY-MM-DD.txt
    ├── large-files-YYYY-MM-DD.txt
    ├── stale-build-YYYY-MM-DD.txt
    ├── large-stale-YYYY-MM-DD.txt
    ├── launch-audit-YYYY-MM-DD.txt
    └── disk-usage-YYYY-MM-DD.txt
```

```bash
open ~/.macleanup/reports/
```

## Qué contiene cada archivo {#what-each-file-holds}

| Archivo | Lo escribe | Contiene |
|---|---|---|
| `orphans-*.txt` | Sección 12 | Datos de aplicaciones sin una app instalada a la que pertenezcan; desde la 5.1.0 también las entradas que parecen restos pero se omitieron porque se tocaron hace poco, para revisarlas |
| `unused-apps-*.txt` | Sección 21 | Aplicaciones inactivas más de `--threshold` días |
| `large-files-*.txt` | Sección 18 | Todo lo que pesa ≥ 500 MB en `$HOME`, sin filtro de antigüedad |
| `stale-build-*.txt` | Sección 23 | Carpetas de compilación sin tocar más allá de `--stale-build-days` |
| `large-stale-*.txt` | Sección 24 | Archivos de ≥ `--large-file-size-gb` GB, inactivos más allá de `--large-file-days` |
| `launch-audit-*.txt` | Sección 25 | LaunchAgents y LaunchDaemons huérfanos; desde la 5.1.0 también los servicios de Homebrew y de terceros cargados en los dos dominios de launchd, el de tu usuario y el del sistema |
| `disk-usage-*.txt` | Sección 26 | Uso por carpeta de `$HOME` y `~/Library` |

Estos archivos se escriben **también durante una simulación**, lo que los hace la forma más cómoda de revisar una lista larga de candidatos, mucho mejor que subir por la terminal:

```bash
macleanup --only 23 --stale-build-days 90 --dry-run
open ~/.macleanup/reports/
```

Una entrada omitida en el informe de la sección 12 no prueba que no quede nada; revisa tú la lista. La sección 25 lee los dos dominios de launchd porque `brew services list` en uno puede decir `none` mientras un servicio de root está en marcha.

Los archivos que escribe [`--archive-path`](/reference/cli#archive-path) pueden contener ajustes, sesiones o claves, así que la carpeta tiene modo 700 y cada archivo modo 600.

## El resumen de la sesión {#session-summary}

Desde la 5.1.0, el resumen al final de una ejecución cuenta las secciones de cuatro formas:

| Recuento | Significado |
|---|---|
| Intentadas | Todas las secciones que seleccionó la ejecución |
| Completadas | Secciones que terminaron su trabajo |
| Omitidas | Secciones que no se ejecutaron, cada una con un motivo, como una sección profunda rechazada sin `--i-understand-deep` |
| Con error | Secciones que se detuvieron por un error |

Una sección omitida o con error nunca se cuenta como completada.

El resumen también muestra el número de instantáneas APFS locales. **Los archivos eliminados pueden no liberar espacio hasta que macOS suelte esas instantáneas**, así que el espacio libre puede subir menos que el cálculo de lo liberado. La sección 11 es la que se ocupa de las instantáneas locales de Time Machine; lee [su ficha](/reference/sections#section-11--time-machine-local-snapshots) antes de seleccionarla.

## El encabezado de créditos {#the-credits-header}

Cada registro y cada `.txt` empieza con un encabezado que nombra la versión de la herramienta, el autor, la URL del repositorio, la URL de npm, la hora de la ejecución y el equipo. Así cada archivo dice de dónde viene, algo útil cuando alguien lo pegó en un ticket hace meses y nadie recuerda qué lo produjo.

## Controlar a dónde van {#controlling-where-they-go}

| Opción | Variable de entorno | Predeterminado |
|---|---|---|
| `--logs-dir PATH` | `MACLEANUP_LOGS_DIR` | `~/.macleanup/logs` |
| `--reports-dir PATH` | `MACLEANUP_REPORTS_DIR` | `~/.macleanup/reports` |

```bash
macleanup --logs-dir /tmp/mc --reports-dir /tmp/mc-out --only 18
```

## Desactivarlos {#turning-them-off}

| Comportamiento predeterminado | Cómo cambiarlo |
|---|---|
| Los registros se conservan siempre, uno por día | `--cleanup-logs-on-finish` elimina el registro de **esta ejecución** al salir |
| Un `.txt` por cada sección que corresponda | `--no-reports` los omite todos; el registro de la sesión se escribe igualmente |

```bash
macleanup --only 18 --cleanup-logs-on-finish   # una sola búsqueda, sin dejar nada
macleanup --all --yes --no-reports             # ejecución de cron, solo registro
```

Un registro ocupa unos 50 KB por día, así que conservarlos casi no cuesta nada.

## Revisar tu historial {#reviewing-your-history}

```bash
macleanup --stats
```

Imprime la ubicación de la carpeta de datos, el número y el tamaño total de los registros, el más antiguo y el más nuevo, el número y el tamaño total de los `.txt`, y los ocho archivos más recientes.

## Recortar archivos antiguos {#pruning-old-artefacts}

```bash
macleanup --prune-history 30 --dry-run   # vista previa de un recorte a 30 días
macleanup --prune-history 30             # recorta de verdad
macleanup --prune-history                # predeterminado: más de 90 días
```

Elimina los registros **y** los archivos `.txt` de más de N días de las dos subcarpetas. Respeta `--dry-run` y es un comando que sale enseguida: nunca entra en el menú ni ejecuta una sección de limpieza.

## Quitar la carpeta de datos {#removing-the-data-directory}

```bash
macleanup --uninstall-data --dry-run   # mira qué se iría
macleanup --uninstall-data             # quítala, después de confirmar escribiendo
```

Quita toda la carpeta `~/.macleanup`: registros, archivos `.txt` y la marca de primera ejecución. Al eliminar la marca, la bienvenida única vuelve a aparecer en la siguiente ejecución.

Desinstalar el paquete de npm **no** quita esta carpeta. Ejecuta antes `--uninstall-data` si quieres quitarlo todo.

## Salida legible por máquinas {#machine-readable-output}

Para scripts, `--json` suele ser mejor que analizar un `.txt`:

```bash
macleanup --all --yes --json | jq '{freed: .freed_kb, sections: .sections_done}'
```

La lista `reports` del objeto contiene los archivos escritos **por esa ejecución**; antes de la 4.6.1 incluía todo lo que hubiera en la carpeta, también lo de ejecuciones anteriores del mismo día. Forma completa: [`--json`](/reference/cli#json-output).

Para seguir una ejecución mientras ocurre, con cada sección, elemento y resultado, usa [`--json-events`](/reference/json-events). Su evento `summary` lleva los id de las secciones intentadas, completadas, omitidas y con error, y sus eventos `disk` llevan el número de instantáneas.

## Siguiente {#next}

- [Configuración](/reference/configuration): fija estas carpetas de forma permanente.
- [Referencia de la línea de comandos](/reference/cli): `--stats`, `--prune-history`, `--json`.
- [Recetas](/recipes): guardar la salida para revisarla.
