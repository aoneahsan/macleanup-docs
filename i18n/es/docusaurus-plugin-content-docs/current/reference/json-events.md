---
title: "El flujo de eventos JSON de macleanup"
description: "El esquema de --json-events de macleanup, versión 1: los eventos JSON delimitados por saltos de línea que escribe en stdout, sus campos, su orden y los códigos."
topics: [reference, json, events, automation, scripting]
sidebar_position: 6
sidebar_label: "Flujo de eventos JSON"
keywords: [macleanup json-events, macleanup ndjson, macleanup event schema, macleanup automation, section_result]
---

# Flujo de eventos JSON

**`--json-events` convierte una ejecución en un flujo de JSON delimitado por saltos de línea (NDJSON) en stdout, un evento por línea.** Las líneas para personas, las preguntas y las líneas de registro van a stderr. La app de escritorio de macleanup lee este flujo; los scripts y la CI también pueden leerlo. Versión del esquema: **1**, desde macleanup 5.1.0.

```bash
npx macleanup --dry-run --all --json-events
npx macleanup --only 3,5,23 --yes --json-events 2>/dev/null | jq -c 'select(.type=="section_result")'
```

`--json-events` implica `--quiet`. No se puede combinar con [`--json`](/reference/cli#json-output), que sigue imprimiendo un solo objeto de resumen al final. Pasar las dos sale con el código `2`.

`--json-events` también necesita una selección no interactiva: `--only`, `--profile` o `--all`. Sin una de ellas sale con el código `2`.

## Envoltorio {#envelope}

Cada evento lleva los mismos tres campos.

| Campo | Tipo | Significado |
|---|---|---|
| `v` | entero | Versión del esquema. En esta página es `1`. Un consumidor rechaza una versión mayor más alta que no conoce. |
| `type` | texto | Uno de los tipos de evento de abajo. |
| `ts` | entero | Hora Unix en milisegundos en que se escribió el evento. |

Ignora los campos que no conozcas. Los campos añadidos no cambian `v`.

## Tipos de evento, en el orden del flujo {#event-types}

| `type` | Cuándo | Campos |
|---|---|---|
| `plan` | una vez, el primero | `version` (versión de la línea de comandos), `dry_run` (bool), `profile` (texto o null), `sections`: lista de `{id, title, stamp, sudo, deep}` |
| `disk` | después de `plan`, y otra vez antes de `summary` | `phase` (`"before"` o `"after"`), `total_kb`, `free_kb`, `purgeable_kb` (null si no se conoce), `snapshots` (número de instantáneas APFS locales), `snapshot_note` (bool: true cuando las instantáneas pueden retener espacio liberado) |
| `section_start` | cada sección | `id`, `title`, `stamp` |
| `item` | cada ruta que una sección tocaría (simulación) o tocó (ejecución real) | `id` (sección), `path`, `kb`, `action` (`"delete"`, `"trash"`, `"archive"`, `"report"`, `"skip"`), `unique` (bool: datos del usuario sin otra copia, que necesitan elegir entre conservar, archivar o eliminar) |
| `progress` | mientras una sección avanza por sus elementos | `id`, `done`, `total` (null si no se conoce) |
| `section_result` | cada sección, después de su último `item` | `id`, `status` (`"completed"`, `"skipped"`, `"failed"`), `freed_kb`, `items` (número), `reason` (texto o null; obligatorio con `skipped` y `failed`) |
| `error` | un problema que no detiene la ejecución | `id` (sección o null), `message` |
| `summary` | una vez, el último | `attempted`, `completed`, `skipped`, `failed` (cada uno, una lista de id de sección), `freed_kb`, `disk_free_before_kb`, `disk_free_after_kb`, `elapsed_s`, `reports` (rutas), `log` (ruta), `dry_run` (bool) |

### Campos de sección {#section-fields}

| Campo | Valores |
|---|---|
| `id` | Un entero de 0 a 27: el [número de sección](/reference/sections). |
| `title` | El mismo texto que imprime `--list`. |
| `stamp` | El nivel de recuperación de la sección: los tres niveles de [Qué se elimina](/before-you-run/what-gets-deleted), más las secciones de solo lectura. Uno de `"routine"` (cachés y registros que el sistema o la herramienta rehacen), `"trash"` (se mueve al Basurero y se puede recuperar hasta que lo vacíes), `"permanent"` (se quita para siempre; solo tu propia copia de seguridad lo devuelve) o `"read"` (lee e informa, no cambia archivos). |
| `sudo` | `true` en las secciones que piden una contraseña de administrador: 6, 7, 11, 13, 14, 20, 25. |
| `deep` | `true` en las secciones que una ejecución no interactiva rechaza sin `--i-understand-deep`: 6, 10, 11, 14, 21, 24. |

## Flujo de ejemplo {#example}

Acortado y reformateado a partir de una simulación de una sección. Los valores son ilustrativos, no una medición; cada evento real es una línea.

```json
{"v":1,"type":"plan","ts":1793318400000,"version":"5.1.0","dry_run":true,"profile":null,"sections":[{"id":3,"title":"Package-manager caches","stamp":"routine","sudo":false,"deep":false}]}
{"v":1,"type":"disk","ts":1793318400100,"phase":"before","total_kb":0,"free_kb":0,"purgeable_kb":null,"snapshots":0,"snapshot_note":false}
{"v":1,"type":"section_start","ts":1793318400200,"id":3,"title":"Package-manager caches","stamp":"routine"}
{"v":1,"type":"item","ts":1793318400300,"id":3,"path":"/Users/you/Library/Caches/Yarn","kb":0,"action":"delete","unique":false}
{"v":1,"type":"section_result","ts":1793318400400,"id":3,"status":"completed","freed_kb":0,"items":1,"reason":null}
{"v":1,"type":"disk","ts":1793318400500,"phase":"after","total_kb":0,"free_kb":0,"purgeable_kb":null,"snapshots":0,"snapshot_note":false}
{"v":1,"type":"summary","ts":1793318400600,"attempted":[3],"completed":[3],"skipped":[],"failed":[],"freed_kb":0,"disk_free_before_kb":0,"disk_free_after_kb":0,"elapsed_s":1,"reports":[],"log":"/Users/you/.macleanup/logs/macleanup-2026-10-30.log","dry_run":true}
```

Una sección profunda omitida en una ejecución no interactiva se ve así:

```json
{"v":1,"type":"section_result","ts":1793318400400,"id":10,"status":"skipped","freed_kb":0,"items":0,"reason":"needs --i-understand-deep"}
```

## Garantías {#guarantees}

- **`plan` es la primera línea y `summary` la última.** Un flujo que termina sin `summary` significa que el proceso se interrumpió. Trata cada sección sin `section_result` como `failed`, con el motivo `"interrupted"`.
- **En una simulación, `item.action` es lo que ocurriría.** No se cambia nada, y `freed_kb` es el cálculo que la sección imprime hoy.
- **Las rutas se quedan en el Mac.** Solo aparecen en este flujo local, el registro local y el informe local. macleanup no envía nada a ninguna parte. La app de escritorio nunca sube `path`; un resumen de ejecución sincronizado lleva solo id de secciones, cantidades de bytes, estados y la versión de macOS.
- **Los textos se escapan según JSON**: barra invertida, comillas dobles y caracteres de control.
- **Las secciones profundas siguen necesitando `--i-understand-deep`** en una ejecución no interactiva. Sin ella, las secciones 6, 10, 11, 14, 21 y 24 vuelven como `skipped` con el motivo `"needs --i-understand-deep"`.
- **Las secciones con contraseña necesitan un askpass.** Un consumidor no interactivo define `MACLEANUP_ASKPASS` con un programa askpass ejecutable (la app de escritorio lo hace), y el script pasa `sudo` por él. Sin uno, esas secciones vuelven como `skipped` con el motivo `"needs administrator password"`.

## Códigos de salida {#exit-codes}

| Código | Con `--json-events` |
|---|---|
| `0` | La ejecución terminó, aunque se omitieran algunas secciones |
| `1` | Falló al menos una sección |
| `2` | Argumentos no válidos |
| `130` | Interrumpida |

Sin `--json-events`, los códigos de salida no han cambiado desde la 5.0.0: consulta [Códigos de salida](/reference/cli#exit-codes).

## Siguiente {#next}

- [Referencia de la línea de comandos](/reference/cli): todas las opciones, incluida `--json-events`.
- [Informes y registros](/reference/reports-and-logs): los archivos que escribe una ejecución.
- [App de escritorio](/desktop-app/overview): la ventana que lee este flujo.
