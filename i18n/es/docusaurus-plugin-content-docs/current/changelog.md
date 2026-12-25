---
title: "Historial de versiones de macleanup"
description: "Qué cambió en cada versión de macleanup: las correcciones de seguridad, la regla de las dos condiciones, la limpieza según la antigüedad y las secciones nuevas."
topics: [changelog, releases, versions, history]
sidebar_position: 6
sidebar_label: "Historial de versiones"
keywords: [macleanup changelog, macleanup versions, macleanup 5.2.2, macleanup 5.2.1, macleanup 5.2.0, macleanup 5.1.0, macleanup 5.0.0, macleanup 4.7.1, macleanup 4.3.1 safety fix]
---

# Historial de versiones

**Lo más destacado de cada versión, de la más nueva a la más antigua.** El registro de cambios completo y de referencia está con el código: [CHANGELOG.md](https://github.com/aoneahsan/macleanup/blob/main/CHANGELOG.md). Las versiones siguen el [versionado semántico](https://semver.org).

Esta documentación describe la **5.3.3**. Comprueba la versión publicada con `macleanup --check-update` antes de instalar o actualizar.

```bash
macleanup --version        # la que tienes
macleanup --check-update   # la que está publicada
```

Las entradas anteriores a la 5.0.0 usan los nombres vigentes en su momento.

## 5.3.3: la vista previa muestra todo lo que elimina la ejecución {#533--a-preview-lists-everything-the-run-deletes}

*Publicada el 2026-12-25.*

- Con `--only` o `--profile`, `--dry-run` omitía los pasos que antes hacen una pregunta, aunque la misma ejecución con `--yes` los llevaba a cabo. Ahora los muestra: cachés de navegadores (19), todos los datos de simuladores (1), distribuciones antiguas de Gradle (2), Docker (4), instantáneas locales (11), la caché profunda (14) y la caché de fuentes del sistema (27).

## 5.3.2: corregida la tabla de secciones del README {#532--the-readmes-section-table-corrected}

*Publicada el 2026-12-24.*

- El [README del código](https://github.com/aoneahsan/macleanup#readme) da ahora a las secciones 4, 13, 14, 20 y 23 el mismo nivel de recuperación que usa el script. Las secciones 14 y 23 eliminan de forma permanente. El script de limpieza no cambió.

## 5.3.1: dónde conseguir macleanup {#531--where-to-get-macleanup}

*Publicada el 2026-11-21.*

- El [README del código](https://github.com/aoneahsan/macleanup#available-on) lista los lugares publicados donde conseguir macleanup. El script de limpieza no cambió.

## 5.3.0: un asistente, copias de recibos y actualizaciones obligatorias {#530--an-assistant-receipt-backups-and-required-updates}

*Publicada el 2026-10-30.*

- La sección 26 (informe de uso del disco) ya no mide `~/Music`, `~/Movies` ni `~/Pictures`, así que la app de escritorio ya no pide acceso a Apple Music, a los contenidos multimedia ni a Fotos en la primera vista previa. El informe dice que no se midieron.
- En la app de escritorio: un [asistente](/desktop-app/assistant) que explica una vista previa, escribiendo o hablando; copias de recibos en Pro y Team; y [actualizaciones obligatorias](/desktop-app/install#required-updates). Las actualizaciones automáticas ahora reinician la app en un momento tranquilo, nunca durante una ejecución.

## 5.2.2: conservar es conservar, y una búsqueda más rápida de archivos grandes {#522--keep-means-keep-a-faster-large-file-scan}

*Publicada el 2026-10-30.*

- `--exclude-path` conserva ahora una ruta en todos los borrados completos y las limpiezas por antigüedad, no solo en las eliminaciones por elemento; una carpeta que contiene una ruta conservada se deja entera.
- La sección 18 omite las fototecas, las carpetas de iCloud, Películas, Música, las máquinas virtuales y el Basurero en lugar de recorrerlos, así que la búsqueda tarda segundos.
- El script se divide en un archivo de entrada y módulos cortos en `lib/`; lo que hace no cambia. La salida nombra al equipo de macleanup en lugar de a una persona.
- En la app de escritorio, las ejecuciones programadas ahora entregan un recibo.

## 5.2.1: página del paquete renovada {#521--package-page-refresh}

*Publicada el 2026-10-30.*

- Solo el README y los metadatos del paquete: la página de npm muestra la versión y el tamaño actuales y enlaza el sitio web como página principal. El script no cambia.

## 5.2.0: la app de escritorio y un inventario de herramientas {#520--the-desktop-app-and-a-toolchain-inventory}

*Publicada el 2026-10-30.*

- La [app de escritorio de macleanup](/desktop-app/overview) para macOS sale con esta versión: una imagen de disco para los Mac con Apple silicon e Intel, que ejecuta este mismo script con un medidor de disco, la lista de la simulación y un recibo de cada ejecución.
- La sección 0 (salud del sistema, solo lectura) lista las herramientas de desarrollo instaladas (versiones de Node en nvm, Python de pyenv, Ruby de rbenv, toolchains de rustup, máquinas virtuales de Java, Xcode, el SDK y Studio de Android, Docker Desktop, Flutter y Homebrew) con el espacio que ocupa cada una. No cambia nada.
- En el [flujo de eventos JSON](./reference/json-events.md), cada `item` lleva `age_days`, los elementos de herramientas llevan `tool` y `version`, y la sección 5 nombra cada carpeta de caché que vaciaría. El esquema sigue en la versión 1.

## 5.1.0: flujo de eventos, archivos y recuento de la ejecución {#510--event-stream-archives-and-run-accounting}

*Publicada el 2026-10-30.*

- `--json-events` imprime en stdout un flujo de eventos JSON delimitado por saltos de línea mientras dura la ejecución: `plan`, `disk`, `section_start`, `item`, `progress`, `section_result`, `error` y `summary`. La versión 1 del esquema está en la página [Flujo de eventos JSON](./reference/json-events.md). La app de escritorio de macleanup lee este flujo.
- `--archive-path PATH` (se puede repetir) escribe PATH en un archivo gzip en `~/.macleanup/archives/` antes de eliminarlo o moverlo al Basurero. La carpeta tiene modo 700 y cada archivo modo 600. Si no se puede escribir el archivo, PATH se queda en su lugar.
- `--exclude-path` protege ahora una ruta en la eliminación y el paso al Basurero de todas las secciones, no solo en la 23 y la 24.
- `--all` ejecuta las secciones de su lote seguro por el mismo camino que `--only`, así que todas las ejecuciones se cuentan igual.
- El resumen de la sesión cuenta las secciones intentadas, omitidas y con error junto a las completadas. También muestra el número de instantáneas locales, con una nota: los archivos eliminados pueden no liberar espacio hasta que macOS suelte esas instantáneas.
- La sección 12 lista en su informe, para revisarlas, las entradas que parecen restos pero que omitió porque se tocaron hace poco. Una entrada omitida no prueba que no quede nada.
- La sección 25 lista los servicios de Homebrew y de terceros cargados en los dos dominios de launchd, el de tu usuario y el del sistema. `brew services list` en uno puede decir `none` mientras un servicio de root está en marcha.
- El lanzador está verificado con Node 14.21.3, así que se cumple el mínimo `>=14` que declara `engines.node`.

La [app de escritorio de macleanup](./desktop-app/overview.md) se publica junto a la 5.1.0. Ejecuta este mismo script.

## 5.0.0: un solo nombre, macleanup {#500--one-name-macleanup}

*Publicada el 2026-10-29.*

- El comando, el script, la carpeta de datos, el archivo de configuración y las variables de entorno usan un solo nombre: `macleanup`, `macleanup.sh`, `~/.macleanup/`, `~/.macleanuprc` y `MACLEANUP_*`. Ejecútala con `macleanup` o `npx macleanup`.
- El segundo nombre de comando que instalaban las versiones anteriores ya no existe. Los scripts y alias del shell que lo llamaban deben llamar a `macleanup`.
- La primera ejecución 5.x copia una carpeta de datos 4.x existente a `~/.macleanup/` y deja la original en su lugar. Los nombres 4.x del archivo de configuración y de las variables de entorno se siguen leyendo en la 5.x, con una nota que pide renombrarlos.
- El paquete ya no declara una entrada `main`, así que importar `macleanup` desde Node falla en lugar de iniciar la herramienta de limpieza.

Consulta [Pasar a la 5.0](./getting-started/upgrading-to-5.md) para ver la tabla completa.

## 4.7.1: corrección en la auditoría de elementos de arranque {#471--launch-item-audit-correction}

*Publicada el 2026-10-26.*

- La sección 25 conserva los espacios en las rutas estructuradas de programa de un LaunchAgent. Ya no da por ausente un destino que existe, como uno en `Application Support`. Los textos en bruto ambiguos de un plist se omiten; los destinos que de verdad faltan siguen apareciendo en la auditoría.
- La sección 25 solo informa en modo por lotes, salvo que se pasen `--yes` e `--i-understand-deep`. El menú interactivo siempre pregunta qué candidatos quitar. Antes, `--yes` por sí sola seleccionaba y quitaba todos los elementos de arranque antiguos del informe.

## 4.7.0: versión de seguridad {#470--safety-release}

*Publicada el 2026-10-23.*

- El perfil `minimal` ya no selecciona Vaciar el Basurero. La sección 10 necesita ahora `--yes` e `--i-understand-deep` para ejecutarse sin supervisión.
- Una sección profunda rechazada ya no aparece como completada en el resumen de la ejecución.
- La sección 8 deja en paz `~/tmp` y las entradas temporales anidadas. Quita solo archivos normales antiguos del primer nivel de las carpetas temporales del sistema.
- Las secciones 12 y 21 dejan los datos en su lugar cuando el Finder no puede moverlos al Basurero. Ya no pasan a la eliminación permanente.

## 4.6.3: parche {#463--patch}

*Publicada el 2026-07-25.*

- Se corrigió la fila de versión del README para que coincida con la del paquete publicado.

## 4.6.2: licencia y documentación {#462--licensing-and-documentation}

*Publicada el 2026-07-25.*

- La licencia del paquete pasó a ser MIT.
- Se rehízo el README para dejar más claros lo que elimina, los límites de recuperación y la interfaz pública del paquete.

## 4.6.1: parche {#461--patch}

*Publicada el 2026-06-08.*

- **Una simulación calcula ahora el espacio que liberaría.** Antes, `--dry-run` indicaba `freed_kb: 0`: imprimía notas "would clear …" por carpeta pero nunca sumaba un total, así que las vistas previas mostraban `0 B`. Las funciones de limpieza y la sección 5 miden ahora lo que eliminarían e informan del cálculo.
- **`--json` lista solo los informes de esta ejecución.** Antes incluía todos los archivos de la carpeta de informes, también los de ejecuciones anteriores del mismo día; ahora filtra los escritos durante la ejecución actual.

## 4.6.0: operaciones con privilegios desde la interfaz gráfica {#460--gui-privileged-operations-and-ux}

*Publicada el 2026-06-08.*

- **Una sola petición de administrador por ejecución en la interfaz de escritorio.** Cuando la inicia la app de macOS, la línea de comandos pasa `sudo` por un askpass gráfico, así que las secciones con privilegios (6, 7, 9, 11, 13, 14, 20) se ejecutan de verdad desde la interfaz y piden la contraseña una vez. Antes se omitían en silencio, al no tener una terminal donde preguntar. **Nada cambia para quien usa la terminal.**
- **`--dry-run` ya no intenta elevar privilegios**: una vista previa nunca pide contraseña; solo lo hace una ejecución real.

## 4.5.1: parche {#451--patch}

*Publicada el 2026-06-08.*

- **Se acepta `--flag=value`**, además de `--flag value`. Algo como `--cache-age-days=30` se rechazaba antes con el código de salida 2.
- **Errores más claros con opciones desconocidas**: la opción equivocada y una indicación de una línea, en lugar de volcar toda la ayuda.

## 4.5.0: seguridad, corrección, funciones {#450--safety-correctness-features}

*Publicada el 2026-06-08.*

Una versión amplia, nacida de una auditoría, con dos cambios de comportamiento que importan a quien la ejecuta sin supervisión.

- **Ctrl-C ahora cancela de verdad.** La trampa conjunta de salida e interrupción volvía sin salir, así que con `SIGINT`/`SIGTERM` bash hacía la limpieza final y después **reanudaba** la operación interrumpida, incluso una que elimina.
- **Llega `--i-understand-deep`.** Las secciones profundas (6, 11, 14, 21, 24) necesitan ahora esta opción *además de* `--yes` para ejecutarse sin supervisión. `--yes` por sí sola ya no las activa, y `--all` nunca lo hace.
- **La sección 13 sale del lote seguro de `--all`.** Ejecutar `sudo periodic` sin supervisión es mantenimiento del sistema con privilegios, no limpieza de cachés.
- **Se añade la sección 27**: cachés de QuickLook y de fuentes. Solo menú / `--only`.
- **`--json`**: resumen de la ejecución en una línea, para scripts y CI.
- **`--exclude-path PATH`**: se puede repetir y protege una carpeta de las secciones 23 y 24.
- **`--prune-history [N]`** y **`--uninstall-data`** para el mantenimiento.
- **Archivo de configuración `~/.mac-cleanuprc`**: valores predeterminados con la forma `key = value`, que cualquier opción explícita sustituye.

## 4.4.2: parche de seguridad {#442--safety-patch}

*Publicada el 2026-05-13.*

Refuerzo preventivo de la lista de protección `CRITICAL_HOME_DIRS`, que hace explícitas las protecciones de pnpm y corepack para que un cambio futuro no las rompa en silencio. Nada cambia para quien ya tenía bien la sección 23.

## 4.4.1: versión de documentación {#441--documentation-release}

*Publicada el 2026-05-10.*

Una documentación completa para usuarios en `docs/`, en el repositorio del código. No cambió el comportamiento del script.

## 4.4.0: mejoras para quien la usa {#440--user-facing-polish}

*Publicada el 2026-05-10.*

Los canales para comentar pasaron a primer plano, con la misma promesa de no tener telemetría: nada se envía nunca solo.

- **`--contact`**: la tarjeta de contacto del autor.
- **`--feedback`**: abre tu cliente de correo con un mensaje ya rellenado.
- **`--report-issue`** (alias `--report-bug`): reúne los datos del entorno **por completo en tu equipo**, abre una incidencia de GitHub ya rellenada y copia al portapapeles las últimas 50 líneas del registro. No se transmite nada hasta que haces clic en Submit.
- **`--stats`**: un resumen de solo lectura de `~/.mac-cleanup/`.

## 4.3.3: la regla de las dos condiciones {#433--the-two-condition-rule}

*Publicada el 2026-05-10.*

Todo lo que no sea pura caché debe cumplir ahora **las dos** condiciones antes de eliminarse de forma automática: que no lo use ningún programa instalado **y** que lleve sin tocarse (atime *y* mtime) al menos `--idle-days` días, 100 de forma predeterminada.

Esto cerró el fallo en el que se cumplía la primera condición pero nunca se comprobaba la segunda: una carpeta de contenedor cuya app no se podía identificar por el bundle id, pero que algo seguía tocando. Se aplica a las secciones 12, 21, 23 y 24.

## 4.3.2: limpieza de cachés según la antigüedad {#432--age-aware-cache-pruning}

*Publicada el 2026-05-10.*

**Las secciones 1, 2 y 3 dejaron de borrar cachés enteras.** Antes eliminaban todos los archivos sin mirar si se usaban, y de ahí venían avisos como "desapareció mi distribución de Gradle". Ahora conservan todo lo que tenga un atime o mtime dentro de `--cache-age-days`.

## 4.3.1: corrección de seguridad {#431--safety-fix}

*Publicada el 2026-05-10.*

**Quien siga en la 4.3.0 debería actualizar.**

- **La sección 23 ya no entra en carpetas de herramientas ni de configuración.** La 4.3.0 podía encontrar carpetas del tipo `node_modules` dentro de `~/.bun`, `~/.pnpm-store`, `~/.local/share/pnpm`, `~/.npm-packages`, `~/.volta`, `~/.asdf` y similares, y al elegir "all" se rompían las herramientas globales. Se corrigió con una lista de protección estricta, `CRITICAL_HOME_DIRS`, de 35+ entradas.
- **Nunca más pasa en silencio a `$HOME`.** La sección 23 se detiene ahora con un error y pide `--scan-roots` cuando no encuentra una carpeta de desarrollo habitual.
- **`brew autoremove` pasó a ser opcional** mediante `--brew-autoremove`.

Instrucciones para los equipos afectados por el comportamiento de la 4.3.0: [Recuperación](/recovery).

## 4.3.0 {#430}

*Publicada el 2026-05-10.*

La versión que introdujo el error de la sección 23 corregido en la 4.3.1. Añadió los perfiles y varias opciones. **No ejecutes esta versión.**

## 4.2.0: distribución sin instalación {#420--zero-install-distribution}

*Publicada el 2026-05-09.*

- **Publicada en npm como [`macleanup`](https://www.npmjs.com/package/macleanup)**, así que `npx macleanup` funciona sin instalar nada. Un lanzador `bin/mac-cleanup.js` sin dependencias comprueba que sea Darwin e inicia bash. `macleanup` y `mac-cleanup` quedan registrados como nombres de comando.
- **Los registros e informes permanentes pasaron a `~/.mac-cleanup/{logs,reports}/`**, fuera de la carpeta del repositorio que la caché de npm recupera después de una ejecución con `npx`.
- Se añadió un encabezado de créditos a cada registro e informe.
- Nuevas opciones: `--logs-dir`, `--reports-dir`, `--no-reports`, `--cleanup-logs-on-finish`.

## 4.1.0: cuatro secciones nuevas {#410--four-new-sections}

*Publicada el 2026-05-09.*

- **Sección 23**: compilaciones antiguas (`node_modules`, `vendor`, `dist`, `build`, `.next`, `.nuxt`, `.turbo`, `.vite`, `.parcel-cache`, `.svelte-kit`, `.astro`, `.cache`, `target`, `Pods`, `coverage`, `.nyc_output`), ordenadas por tamaño y con eliminación de varias a la vez.
- **Sección 24**: archivos grandes y antiguos, que van al Basurero por seguridad.
- **Sección 25**: auditoría de LaunchAgents / LaunchDaemons.
- **Sección 26**: informe de uso del disco.
- Nuevas opciones `--scan-roots`, `--list`, `--version`, `--no-color`; selección múltiple en la sección 21; comillas más seguras en las rutas y comprobación previa de la versión de bash y de macOS.

## 4.0.0: reescrita en un solo archivo {#400--single-file-rewrite}

*Publicada el 2026-04-17.*

Una reescritura completa en un único `mac-cleanup.sh` autónomo, que reemplaza la división anterior en módulos y cuatro scripts antiguos sueltos. Las mismas funciones, con un solo modelo de estado, registro y preguntas, y una sola función `safe_rm_rf`, una `clean_dir_contents` y una `confirm` compartidas por todas las secciones.

**`--all` dejó de ejecutar solas las secciones que eliminan de forma irreversible** y se limitó a los barridos de solo lectura y de caché. Se añadió `--threshold N`, junto con los registros diarios.

## Licencia {#licence}

macleanup tiene **licencia MIT**: úsala, cópiala, modifícala, fusiónala, publícala, distribúyela, sublicénciala y véndela, siempre que se conserven los avisos de copyright y de licencia. Se ofrece **tal cual, sin garantía**, y el autor **no es responsable** de la pérdida de datos derivada de su uso.

## Siguiente {#next}

- [Introducción](/intro): qué hace la versión actual.
- [Referencia de la línea de comandos](/reference/cli): todas las opciones, con su valor predeterminado.
- [Recuperación](/recovery): el incidente de la 4.3.0 completo.
