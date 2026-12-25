---
title: "Tu primera ejecución de macleanup, paso a paso"
description: "Una primera sesión con macleanup paso a paso: vista previa, lectura del informe, una sección y luego más. Nada se elimina antes de que elijas una limpieza."
topics: [getting-started, tutorial, dry-run, walkthrough]
sidebar_position: 2
sidebar_label: "Tu primera ejecución"
keywords: [macleanup tutorial, first cleanup mac, how to use macleanup]
---

# Tu primera ejecución

**Este recorrido no elimina nada hasta el paso 5.** Revisa la vista previa y sus [límites](/before-you-run/dry-run#the-honest-limits-of-a-preview) antes de elegir la primera limpieza.

## Paso 0: comprueba tu copia de seguridad {#step-0--check-your-backup}

Ten una copia al día antes de la primera limpieza, sobre todo antes de una sección que elimina directamente. Si Time Machine está configurado, también puedes pedir una instantánea local:

```bash
tmutil snapshot
```

Una instantánea local no sustituye una copia aparte y puede no estar disponible si Time Machine no está configurado. macleanup no incluye forma de deshacer.

## Paso 1: mira el catálogo de secciones {#step-1--see-the-section-catalogue}

```bash
npx macleanup --list
```

Esto imprime las 28 secciones y sale. Los números de sección son el vocabulario de todo lo demás: `--only 23` y `--profile dev` significan "estos números". Detalle completo: [Las 28 secciones](/reference/sections).

## Paso 2: vista previa del lote seguro {#step-2--preview-the-safe-batch}

```bash
npx macleanup --dry-run --all
```

`--all` ejecuta el **lote seguro**, las secciones `0, 3, 5, 7, 8, 9, 15, 18, 22, 26`: cachés de gestores de paquetes, cachés del usuario, registros antiguos, archivos temporales, cachés de actualizaciones y varios informes de solo lectura. Con `--dry-run` no elimina nada e informa de lo que quitaría, con un cálculo del espacio liberado.

Lee el resultado. Si algo de la lista te inquieta, detente y busca esa sección antes de seguir.

Guárdalo si es largo:

```bash
npx macleanup --dry-run --all --no-color > ~/Desktop/macleanup-preview.txt
```

## Paso 3: haz una auditoría que no elimina nada {#step-3--run-an-audit-that-deletes-nothing}

```bash
npx macleanup --profile audit --dry-run
```

El perfil `audit` son las secciones `0, 12, 18, 21, 25, 26`: salud del sistema, restos de apps, archivos grandes, apps inactivas, la auditoría de LaunchAgents y un informe de uso del disco. `--dry-run` garantiza que esta primera pasada no elimina nada. Aun así puede escribir archivos `.txt` con fecha en `~/.macleanup/reports/`.

```bash
open ~/.macleanup/reports/
```

Estos informes te dicen a dónde se fue de verdad tu disco, lo que suele ser más útil que cualquier limpieza suelta.

## Paso 4: elige una sección y mira su vista previa {#step-4--pick-one-section-and-preview-it}

Empieza por algo pequeño. La sección 3 cubre las cachés de gestores de paquetes. Quizá haya que volver a descargar los paquetes quitados, y alguno puede no estar ya en su registro.

```bash
npx macleanup --only 3 --dry-run
```

Si te falta espacio por compilaciones de proyectos viejos, mira la vista previa de la sección 23, pero lee antes [qué hace la sección 23](/before-you-run/what-gets-deleted), porque un `node_modules` eliminado solo se puede reinstalar mientras el lockfile se resuelva:

```bash
npx macleanup --only 23 --stale-build-days 90 --dry-run
```

## Paso 5: ejecútala de verdad {#step-5--run-it-for-real}

Quita `--dry-run` y deja todo lo demás igual:

```bash
npx macleanup --only 3
```

La sección pregunta antes de actuar. Responde, mírala trabajar y comprueba el espacio:

```bash
df -h /
```

## Paso 6: usa el menú interactivo {#step-6--use-the-interactive-menu}

```bash
npx macleanup
```

Sin opciones aparece el menú: elige una sección cada vez, con una confirmación para cada paso que elimina. Es el mejor modo mientras aprendes qué hace cada sección en *tu* equipo, y la única forma de llegar a las secciones profundas sin la opción `--i-understand-deep`.

Cuando una sección pregunta **"Select items (1..N)"**:

| Escribes | Significa |
|---|---|
| `all` o `a` | Todos los elementos |
| `none` o nada | Ninguno |
| `1,3,5-7,12` | Elementos 1, 3, 5, 6, 7 y 12 |
| `7-3` | Un intervalo al revés: se corrige solo a 3..7 |

Los valores fuera de intervalo o sin sentido se ignoran.

## Paso 7: encuentra tu rutina {#step-7--settle-into-a-routine}

Cuando sepas qué secciones le van bien a tu equipo, elige un ritmo:

```bash
# Semanal, casi todo sin riesgo. Mira la vista previa una vez antes de añadir --yes.
macleanup --profile minimal --dry-run

# Cachés de desarrollo más carpetas de compilación antiguas
macleanup --profile dev --dry-run

# Sin supervisión, después de validar el comando exacto
macleanup --all --yes --quiet --notify
```

:::warning[Comprueba un perfil antes de automatizarlo]
`--profile minimal` ya no toca el Basurero. Otros perfiles pueden quitar datos que necesitas. Ejecuta siempre un perfil con `--dry-run` antes de añadir `--yes`.
:::

Más comandos listos para usar: [Recetas](/recipes).

## Lo que tienes ahora en el disco {#what-you-now-have-on-disk}

```
~/.macleanup/
├── logs/
│   └── macleanup-YYYY-MM-DD.log
└── reports/
    ├── orphans-YYYY-MM-DD.txt
    ├── unused-apps-YYYY-MM-DD.txt
    ├── large-files-YYYY-MM-DD.txt
    └── …
```

Los registros se conservan sin límite de tiempo y ocupan poco. Recórtalos cuando quieras:

```bash
macleanup --prune-history 30 --dry-run   # vista previa
macleanup --prune-history 30             # elimina registros e informes de más de 30 días
```

## Si algo salió mal {#if-something-went-wrong}

- Una herramienta dejó de funcionar tras una limpieza → [Recuperación](/recovery)
- Un comando dio un error o hizo algo inesperado → [Solución de problemas](/troubleshooting)
- Una sección no encontró nada de lo que esperabas → [Preguntas frecuentes](/faq)

`macleanup --report-issue` abre una incidencia de GitHub ya rellenada con datos del entorno reunidos en tu equipo. No se transmite nada hasta que pulsas Submit.

## Siguiente {#next}

- [Las 28 secciones](/reference/sections): qué hace cada número.
- [Perfiles](/reference/profiles): los cinco conjuntos con nombre.
- [Referencia de la línea de comandos](/reference/cli): todas las opciones en una página.
