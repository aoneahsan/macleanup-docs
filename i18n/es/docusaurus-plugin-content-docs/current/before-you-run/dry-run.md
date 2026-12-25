---
title: "Vista previa con --dry-run"
description: "Cómo ver exactamente qué archivos eliminaría macleanup sin eliminar nada: la opción que conviene usar primero en cada equipo, sección y script nuevos."
topics: [safety, dry-run, preview, cli]
sidebar_position: 2
sidebar_label: "Vista previa con --dry-run"
keywords: [macleanup dry run, preview mac cleanup, test cleanup without deleting]
---

# Vista previa con `--dry-run`

**`--dry-run` hace que macleanup informe de lo que quitaría y no elimine nada.** Cada función que elimina en el script comprueba la opción e imprime una línea `[dry-run] …` en lugar de ejecutar. Es la opción más útil de la herramienta, y solo cuesta el tiempo de una ejecución más.

```bash
npx macleanup --dry-run --all
```

## Úsala siempre en estas cuatro situaciones {#use-it-in-these-four-situations-every-time}

1. **La primera ejecución en un equipo nuevo.** La estructura de carpetas cambia; mira la tuya.
2. **La primera vez que ejecutas cualquier sección.** Sobre todo la 12, la 21, la 23 y la 24, que juzgan por heurística y no por una lista fija de rutas.
3. **Antes de poner un comando en un script, una tarea de cron o un paso de CI.** Una errata en un número de sección sale mucho más barata en una vista previa.
4. **Después de cambiar un umbral.** Bajar `--cache-age-days` o `--idle-days` amplía lo que cumple, a veces mucho más de lo esperado.

## Qué te muestra en realidad una vista previa {#what-a-preview-actually-shows-you}

- Las rutas que tocaría cada sección elegida.
- Un **cálculo del espacio que se liberaría**. Antes de la 4.6.1, una simulación siempre indicaba `0` aquí; ahora mide el tamaño de lo que eliminaría.
- En las secciones interactivas, la lista de candidatos (restos de apps, apps sin uso, carpetas de compilación antiguas, archivos grandes sin uso), para que veas los nombres reales antes de que corran ningún riesgo.
- Los archivos de informe que escribiría.

`--dry-run` se combina con todas las demás opciones y siempre gana. Ningún orden de opciones convierte una simulación en una ejecución real.

## Mira una sección cada vez {#preview-one-section-at-a-time}

Las vistas previas más útiles son estrechas. Los números de sección salen de [Las 28 secciones](/reference/sections) o de `npx macleanup --list`.

```bash
# ¿Qué carpetas de compilación antiguas se irían con un umbral de 90 días?
npx macleanup --only 23 --stale-build-days 90 --dry-run

# ¿Qué apps cuentan como inactivas después de 60 días?
npx macleanup --only 21 --threshold 60 --dry-run

# ¿Qué archivos pesan 2 GB o más y llevan 180 días sin tocarse?
npx macleanup --only 24 --large-file-size-gb 2 --large-file-days 180 --dry-run

# ¿Qué haría un perfil entero?
npx macleanup --profile deep --dry-run
```

## Las secciones profundas también se pueden ver sin riesgo {#deep-sections-preview-safely-too}

Las seis secciones profundas (6, 10, 11, 14, 21 y 24) se rechazan en modo por lotes desatendido si no están `--yes` e `--i-understand-deep` a la vez. **Una vista previa con `--dry-run` siempre está permitida** y no elimina archivos; aun así escribe su registro habitual:

```bash
npx macleanup --only 21 --yes --dry-run   # muestra la vista previa; no elimina nada
npx macleanup --only 21 --yes             # se rechaza en modo por lotes sin --i-understand-deep
```

Desde la 4.6.0, una simulación tampoco intenta nunca elevar privilegios; ver la vista previa de una sección con sudo no te pide la contraseña.

## Guarda la vista previa para leerla con calma {#capture-the-preview-so-you-can-read-it-properly}

El desplazamiento de la terminal es un mal lugar para revisar unos cientos de rutas. Hay dos opciones mejores:

```bash
# Guárdala en un archivo y léela en un editor
npx macleanup --only 23 --dry-run --no-color > ~/Desktop/macleanup-preview.txt

# O pide un resumen legible por máquinas
npx macleanup --only 3,5 --dry-run --json
```

`--no-color` quita los códigos ANSI para que el archivo se pueda leer. `--json` emite un objeto de una sola línea en stdout (todo lo demás va a stderr) con `freed_kb`, `sections_done` y las rutas de los informes. Mira [`--json`](/reference/cli#json-output) para ver la forma completa.

Varias secciones también escriben un informe `.txt` con fecha en `~/.macleanup/reports/` durante una simulación, que suele ser la lista más cómoda para trabajar. Consulta [Informes y registros](/reference/reports-and-logs).

## Los límites reales de una vista previa {#the-honest-limits-of-a-preview}

`--dry-run` es una garantía firme sobre el comportamiento de macleanup. No es una promesa sobre tu sistema de archivos:

- **Es una foto del momento.** Una vista previa refleja el estado en ese instante. Si después abres un archivo, su fecha de acceso cambia y quizá ya no cumpla en la ejecución real, o al revés.
- **Una ejecución real puede encontrar más.** Entre una y otra, hay archivos que pasan un umbral de antigüedad. Repite la vista previa si ha pasado un tiempo.
- **Las secciones interactivas siguen preguntando.** Una vista previa muestra la lista de candidatos; en la ejecución real eliges de ella. Lo que seleccionas es lo que se va.
- **No valida tu criterio.** macleanup puede decirte que una carpeta lleva 200 días sin tocarse. No puede decirte si la necesitas.
- **No es una copia de seguridad.** Ten una copia aparte y al día antes de una ejecución grande. Si Time Machine está configurado, también puedes pedir una instantánea local:

  ```bash
  tmutil snapshot
  ```

## Siguiente {#next}

- [Modelo de seguridad](/before-you-run/safety-model): qué garantizan de verdad las confirmaciones y las barreras.
- [Tu primera ejecución](/getting-started/first-run): una sesión completa, con la vista previa primero.
- [Referencia de la línea de comandos](/reference/cli): todas las opciones con las que se combina `--dry-run`.
