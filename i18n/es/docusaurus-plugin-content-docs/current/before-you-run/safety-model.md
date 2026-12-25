---
title: "Modelo de seguridad: qué garantiza macleanup"
description: "Las seis reglas que evitan que macleanup elimine más de lo que elegiste: las dos condiciones, la barrera de las secciones profundas, sudo y dónde terminan."
topics: [safety, design, sudo, confirmation, macos]
sidebar_position: 3
sidebar_label: "Modelo de seguridad"
keywords: [macleanup safety, is macleanup safe, i-understand-deep, two condition rule]
---

# Modelo de seguridad

**macleanup es prudente de forma predeterminada y, aun así, es una herramienta que ejecuta `rm -rf` y `sudo` en tu equipo.** Las dos mitades de esa frase son ciertas y ninguna anula a la otra. Esta página dice exactamente qué garantiza el diseño, y dónde termina la garantía y empieza tu criterio.

## Las seis reglas {#the-six-rules}

### 1. Lo que elimina se confirma antes de ejecutarse {#1-destructive-operations-confirm-before-running}

Cada sección que elimina pregunta `[y/N]` antes de actuar. `--yes` confirma solas esas preguntas; la barrera de la sección 14, que pide escribir `yes`, es independiente y `--yes` no la afecta.

### 2. `--dry-run` nunca elimina nada {#2---dry-run-never-deletes-anything}

Toda llamada que elimina pasa por una función que no hace nada en modo de simulación. Consulta [Vista previa con `--dry-run`](/before-you-run/dry-run).

### 3. Los datos de apps y las apps se mueven al Basurero {#3-app-data-and-apps-are-moved-to-the-trash}

Las secciones 12 y 21 usan el Finder para mover al Basurero los restos de apps y las aplicaciones, así que se pueden recuperar hasta que se vacíe. La sección 24 hace lo mismo con los archivos grandes y antiguos. Si el Finder falla, el elemento se queda en su lugar.

### 4. Las secciones con sudo se omiten, nunca se saltan en silencio {#4-sudo-sections-are-skipped-never-silently-bypassed}

Las secciones que necesitan root piden `sudo`. Si sudo no está disponible, o pasaste `--no-sudo`, la sección **se omite y se informa**, nunca se ejecuta a medias. Secciones que necesitan sudo: 6, 7 (registros del sistema), 9 (actualizaciones del sistema), 11, 13, 14, 20, 25 (LaunchAgents del sistema) y 27 (solo la limpieza opcional de la caché de fuentes del sistema).

### 5. Las secciones más profundas nunca se ejecutan solas por accidente {#5-the-deepest-sections-never-run-unattended-by-accident}

Seis secciones tienen barrera: **6** (cachés del sistema como root), **10** (vaciar el Basurero), **11** (instantáneas de Time Machine), **14** (borrado de `/private/var/folders`), **21** (desinstalación de apps) y **24** (archivos grandes y antiguos → Basurero).

- **Nunca** forman parte de `--all`, ni siquiera de `--all --yes`.
- Para ejecutar una sin supervisión con `--only` o `--profile`, necesitas **`--i-understand-deep` además de `--yes`**. `--yes` por sí sola se rechaza con un aviso, y la sección se omite.
- Las vistas previas con `--dry-run` siempre están permitidas: no eliminan nada, aunque pueden escribir en el disco los registros e informes habituales.
- La sección 14 exige además escribir `yes`.

La barrera existe para que una errata de un solo carácter en un número de sección no pueda iniciar una operación irreversible.

### 6. Cada ejecución queda registrada {#6-every-run-is-logged}

Un registro con fecha llega a `~/.macleanup/logs/`, y las secciones que producen listas escriben informes `.txt` con fecha en `~/.macleanup/reports/`. Los dos están en tu carpeta de inicio, fuera de cualquier caché de npx, y siguen ahí después de cada ejecución. Consulta [Informes y registros](/reference/reports-and-logs).

## La regla de las dos condiciones {#the-two-condition-rule}

Llegó en la 4.3.3 y decide los candidatos en cuatro secciones que pueden quitar datos que no son caché: **12** (restos de apps), **21** (apps inactivas), **23** (compilaciones antiguas) y **24** (archivos grandes sin uso).

Un elemento cumple solo si **las dos** son ciertas:

1. **No lo usa ningún programa ni herramienta instalados.** Lo decide la detección de cada sección: ninguna app instalada que corresponda, en los restos de apps; sin señal de último uso y sin estar en ejecución, en una app inactiva.
2. **Alcanza el umbral de antigüedad de esa sección**: `--idle-days` en la 12 y la 23, `--threshold` en la 21, o `--large-file-days` en la 24. Todos valen 100 días de forma predeterminada. Las secciones 12, 23 y 24 miran `atime` y `mtime`; la 21 usa las señales de último uso disponibles de las apps y omite las que no tienen una señal útil.

La condición 2 es la que hace que la regla funcione en la práctica. Un `node_modules` que tu editor lee para autocompletar conserva una fecha de acceso reciente y sobrevive. Una distribución de Gradle que usas cada mes sobrevive. Bajar un umbral de antigüedad amplía la lista de candidatos; revísala antes de confirmar una eliminación.

:::note[Las secciones 16 y 17 son distintas]
En las copias de iOS (16) y los archivos de Xcode (17), `--idle-days` solo **resalta** los elementos inactivos con una marca `[idle ≥Nd]`. No hay una barrera automática de eliminación: las dos son solo interactivas y eliminarán cualquier elemento que confirmes, reciente o no.
:::

## Cómo se detecta una app inactiva, y por qué señala de menos {#idle-app-detection-and-why-it-under-flags}

La sección 21 decide que una app está inactiva con cinco señales por orden de prioridad: `kMDItemLastUsedDate` de Spotlight, mtime de Saved Application State, mtime del contenedor, mtime del plist de preferencias y `kMDItemUseCount` de Spotlight.

**Una app sin ninguna señal útil se omite.** La herramienta señala de menos a propósito: pasar por alto una app vieja sale barato, desinstalar una que necesitas no.

## La lista de protección de la sección 23 {#the-section-23-allowlist}

`CRITICAL_HOME_DIRS` es una lista estricta de rechazo. La sección 23 no entra en carpetas de gestores de herramientas como `~/.bun`, `~/.pnpm-store`, `~/.local/share/pnpm`, `~/.npm-packages` y `~/.volta`, por antiguo que parezca su contenido.

La sección 23 también **se niega a buscar sin carpetas indicadas**. Si no existe ninguna de las carpetas de desarrollo habituales (`~/Projects`, `~/Code`, `~/Developer`, `~/dev`, `~/repos`, `~/work`, `~/Documents`, `~/Desktop`, `~/Downloads`) y no pasaste `--scan-roots`, se detiene con un error y te pide una, en lugar de recorrer toda tu carpeta de inicio.

Las dos protecciones existen porque la v4.3.0 no las tenía y rompió herramientas globales de la gente. Ese incidente, y cómo recuperarse de él, está contado entero en [Recuperación](/recovery). Es el argumento más fuerte de este sitio para ejecutar primero `--dry-run`.

Añade tus propias carpetas protegidas con `--exclude-path`, que se puede repetir:

```bash
npx macleanup --only 23 \
  --exclude-path "$HOME/Code/active-project" \
  --exclude-path "$HOME/Code/client-work" --dry-run
```

## Niveles de confirmación, del más débil al más fuerte {#confirmation-levels-from-weakest-to-strongest}

| Nivel | Dónde | Qué lo salta |
|---|---|---|
| Pregunta de la sección en modo por lotes | La mayoría de las secciones que eliminan | `--yes` |
| Selección interactiva por elemento | Secciones 12, 16, 17, 21, 23, 24 | Ejecutar la sección en modo por lotes |
| Barrera de las secciones profundas | Secciones 6, 10, 11, 14, 21, 24 | `--yes` **e** `--i-understand-deep` juntas |
| Escribir `yes` | Sección 14 | Nada: siempre se exige |

## Privacidad: sin telemetría {#privacy-no-telemetry}

El script **no hace llamadas de red de forma predeterminada**. El lanzador de Node solo inicia bash: sin analítica, sin informes de fallos, sin contactar con ningún servidor. Los registros e informes nunca salen de `~/.macleanup/`.

La única excepción es opcional: `--check-update` hace un solo `GET` sin autenticar a `https://registry.npmjs.org/macleanup/latest` para comparar versiones. No envía rutas de limpieza ni informes. npm recibe igualmente los datos normales de una solicitud, como tu dirección IP. La comprobación caduca en segundos y nunca bloquea la ejecución. `--feedback` y `--report-issue` abren tu cliente de correo o una incidencia de GitHub ya rellenada para que **tú** la revises y la envíes; nada se envía solo.

## Dónde terminan las garantías {#where-the-guarantees-stop}

Las reglas anteriores limitan lo que hace macleanup. No limitan las consecuencias de una limpieza que pediste:

- **No hay forma de deshacer.** Ni punto de restauración, ni registro de transacciones, ni `macleanup --undo`. El Basurero es la única segunda oportunidad incluida, y solo para las secciones 12, 21 y 24.
- **Eliminar el archivo correcto en mal momento también duele.** Un `node_modules` antiguo solo se puede reinstalar mientras el lockfile se resuelva y el registro de npm siga teniendo esas versiones.
- **Las heurísticas son heurísticas.** "Resto", "inactiva" y "antiguo" son suposiciones informadas sobre lo que quieres. Revisa las listas interactivas.
- **`--yes` te pasa a ti la decisión.** Es la opción correcta para una tarea de cron que ya validaste con `--dry-run`, y la equivocada para un comando que pruebas por primera vez.
- **Las apps de terceros pueden guardar datos en cualquier parte.** Una desinstalación quita los lugares conocidos, no todos los lugares.

**Haz una copia de seguridad antes de cualquier herramienta de limpieza.** Una instantánea de Time Machine conservada o un `tmutil snapshot` es la última línea de defensa que funciona de verdad.

## Siguiente {#next}

- [Qué se elimina](/before-you-run/what-gets-deleted): el inventario completo, por nivel.
- [Las 28 secciones](/reference/sections): confirmaciones y necesidad de sudo de cada una.
- [Recuperación](/recovery): restaurar herramientas tras el error de la sección 23 de la v4.3.0.
