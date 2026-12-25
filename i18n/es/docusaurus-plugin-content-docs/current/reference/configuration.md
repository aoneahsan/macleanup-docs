---
title: "Configurar macleanup: archivo y variables"
description: "Fija una vez los valores de macleanup en ~/.macleanuprc, lleva registros e informes a otro lugar con variables de entorno y entiende cuál tiene prioridad."
topics: [reference, configuration, config-file, environment]
sidebar_position: 4
sidebar_label: "Configuración"
keywords: [macleanuprc, macleanup config file, MACLEANUP_LOGS_DIR, macleanup defaults]
---

# Configuración

**macleanup lee sus valores predeterminados de un archivo de configuración y dos variables de entorno, y las opciones explícitas de la línea de comandos siempre ganan.** Nada de esto cambia lo que hace una sección: cambia los números con los que juzga y dónde se escriben los archivos.

## Prioridad {#precedence}

```
CLI flag  >  environment variable  >  ~/.macleanuprc  >  built-in default
```

El archivo de configuración se lee **antes** que la línea de comandos, así que una opción que escribes siempre lo sustituye.

## El archivo de configuración {#the-config-file}

Está en `~/.macleanuprc` de forma predeterminada, o donde apunte `$MACLEANUP_RC`.

```ini
# ~/.macleanuprc
# Las líneas que empiezan con # son comentarios. Las líneas vacías se ignoran.

cache-age-days = 60
idle-days = 120
large-file-size-gb = 2
notify = true
```

### Claves reconocidas {#recognised-keys}

| Clave | Tipo | Opción equivalente |
|---|---|---|
| `cache-age-days` | entero | [`--cache-age-days`](/reference/cli#cache-age-days) |
| `idle-days` | entero | [`--idle-days`](/reference/cli#idle-days) |
| `threshold` | entero | [`--threshold`](/reference/cli#threshold) |
| `stale-build-days` | entero | [`--stale-build-days`](/reference/cli#stale-build-days) |
| `large-file-days` | entero | [`--large-file-days`](/reference/cli#large-file-days) |
| `large-file-size-gb` | entero | [`--large-file-size-gb`](/reference/cli#large-file-size-gb) |
| `scan-roots` | texto | [`--scan-roots`](/reference/cli#scan-roots) |
| `quiet` | `1` / `true` | [`--quiet`](/reference/cli#quiet) |
| `notify` | `1` / `true` | [`--notify`](/reference/cli#notify) |
| `brew-autoremove` | `1` / `true` | [`--brew-autoremove`](/reference/cli#brew-autoremove) |

Cualquier otra clave se ignora.

### Cómo se lee el archivo {#how-the-file-is-parsed}

Conviene saberlo, porque es un archivo que influye en una herramienta que elimina cosas:

- Se lee con `read`: **nunca se carga como script ni pasa por `eval`**. Un comando de shell dentro del archivo no se ejecuta.
- Solo se tienen en cuenta las claves de la lista anterior.
- Una línea mal formada produce un aviso y se omite. Una línea perdida no puede dejar la herramienta inservible.

### Lo que el archivo no puede hacer {#what-the-file-cannot-do}

No hay ninguna clave para `--dry-run`, `--yes`, `--i-understand-deep`, `--only`, `--all` ni `--profile`. **Qué secciones se ejecutan, y si se confirman, es siempre una decisión explícita en la línea de comandos.** Es a propósito: un archivo de configuración nunca debería poder convertir una vista previa en una eliminación.

## Variables de entorno {#environment-variables}

| Variable | Opción equivalente |
|---|---|
| `MACLEANUP_LOGS_DIR` | [`--logs-dir`](/reference/cli#logs-dir) |
| `MACLEANUP_REPORTS_DIR` | [`--reports-dir`](/reference/cli#reports-dir) |
| `MACLEANUP_RC` | Ruta del archivo de configuración (predeterminada: `~/.macleanuprc`) |

```bash
export MACLEANUP_LOGS_DIR=/var/log/macleanup
export MACLEANUP_REPORTS_DIR=/var/log/macleanup/reports
```

Las opciones de la línea de comandos tienen prioridad cuando están las dos.

## Configuraciones útiles {#useful-configurations}

### Una configuración prudente {#a-cautious-default}

Sube los umbrales para que solo cumplan cosas de verdad antiguas, y deja una carpeta de proyectos fuera de las secciones de búsqueda:

```ini
# ~/.macleanuprc
cache-age-days = 180
idle-days = 365
large-file-size-gb = 5
scan-roots = /Users/you/Code:/Users/you/Projects
```

### Una configuración para limpiar a menudo {#a-frequent-cleaner-default}

Si haces un barrido cada semana, los 100 días predeterminados casi nunca encuentran nada:

```ini
# ~/.macleanuprc
cache-age-days = 30
idle-days = 60
stale-build-days = 45
notify = true
```

### Una configuración por proyecto {#a-per-project-config}

`MACLEANUP_RC` permite que un repositorio lleve sus propios ajustes sin tocar tu carpeta de inicio:

```bash
MACLEANUP_RC=./tools/macleanup.rc macleanup --only 23 --dry-run
```

## Comprueba qué está en vigor {#verify-what-is-in-effect}

`--help` imprime la ayuda integrada **con los valores predeterminados de tu configuración en uso**, así que es la forma más rápida de confirmar que se leyó el archivo:

```bash
macleanup --help
```

Si un valor parece incorrecto, busca en el entorno de tu shell un `MACLEANUP_RC` que apunte a un sitio inesperado:

```bash
echo "${MACLEANUP_RC:-~/.macleanuprc}"
```

## Siguiente {#next}

- [Referencia de la línea de comandos](/reference/cli): todas las opciones que reflejan estas claves.
- [Informes y registros](/reference/reports-and-logs): qué contienen las carpetas.
- [Recetas](/recipes): comandos que combinan la configuración con opciones.
