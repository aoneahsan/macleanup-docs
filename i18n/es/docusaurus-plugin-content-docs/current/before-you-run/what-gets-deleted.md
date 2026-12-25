---
title: "Qué elimina macleanup, sección por sección"
description: "El método de eliminación, la forma de recuperar y los límites de cada sección, por nivel: eliminación directa de rutina, movido al Basurero o permanente."
topics: [safety, deletion, macos, cleanup, reference]
sidebar_position: 1
sidebar_label: "Qué se elimina"
keywords: [what does macleanup delete, is macleanup safe, mac cleanup irreversible, macleanup trash]
---

# Qué se elimina

**macleanup quita archivos de distintas maneras, y la forma de recuperarlos depende de la sección.** Algunas cachés se regeneran. Los registros, los archivos temporales y el estado de las apps pueden contener datos únicos. Lo que se mueve al Basurero se puede restaurar hasta que se vacíe. Lo eliminado directamente necesita una copia de seguridad para volver.

Esta página es el inventario completo. Lee los tres niveles de abajo y busca después en [Las 28 secciones](/reference/sections) cada una de las que piensas ejecutar.

:::tip[Nada de esta página se ejecuta solo]
macleanup solo toca una sección que hayas elegido: en el menú interactivo, por número con `--only`, o mediante `--all` / `--profile`. Las secciones que nunca eliges nunca se ejecutan.
:::

## Los tres niveles {#the-three-tiers}

| Nivel | Qué ocurre | Recuperación |
|---|---|---|
| **1 · Eliminación directa de rutina** | Se eliminan cachés, registros, archivos temporales y parte del estado de las apps | Algunas cachés se rehacen; los registros únicos, los datos temporales y el estado de las apps necesitan una copia de seguridad |
| **2 · Movido al Basurero** | Los restos de apps (sección 12), las apps (sección 21) y los archivos grandes y antiguos (sección 24) van al Basurero | Devolverlo a su lugar, hasta que vacíes el Basurero |
| **3 · Eliminado de forma permanente** | Se elimina directamente. Instantáneas, archivos de Xcode, copias de dispositivos, carpetas de compilación, contenido del Basurero | **Solo tu copia de seguridad.** No hay forma de deshacer |

## Nivel 1: eliminación directa de rutina {#tier-1--routine-direct-removal}

Aquí entran cachés, registros, estado guardado o archivos temporales. No todo se regenera. La sección 4 también ofrece, aparte y de forma irreversible, limpiar volúmenes de Docker en modo interactivo; mira el nivel 3. La sección 5 puede borrar el estado guardado de las ventanas.

| Sección | Qué quita | Protección destacada |
|---|---|---|
| 1 | `DerivedData` de Xcode, `iOS`/`tvOS`/`watchOS DeviceSupport`, `Logs` de Xcode, `DocumentationCache`, caché `com.apple.dt.Xcode`; simuladores no disponibles | Según la antigüedad: los proyectos compilados hace poco sobreviven. Borrar `CoreSimulator` entero es una confirmación opcional aparte |
| 2 | Cachés de compilación de Gradle y del SDK de Android | Según la antigüedad |
| 3 | Cachés de gestores de paquetes: npm, yarn, pnpm, Homebrew, pip, CocoaPods, cargo, go, Ruby, Flutter | Según la antigüedad. `brew autoremove` está **desactivado de forma predeterminada**: consulta [la nota de la 4.3.0](/recovery) |
| 4 | Contenedores, imágenes, redes y caché de compilación de Docker sin uso | Necesita el daemon de Docker; los volúmenes con nombre se conservan de forma predeterminada |
| 5 | Entradas de `~/Library/Caches`, `~/Library/Saved Application State`, `~/Library/Logs/DiagnosticReports` | Apple (`com.apple.*`), todos los navegadores compatibles, los gestores de contraseñas (1Password, Bitwarden, KeePassXC) y `Caches/node` **se conservan siempre** |
| 6 | Entradas que no son de Apple en `/Library/Caches` (sudo) | Las cachés de Apple se conservan. Se omite entera sin sudo |
| 7 | Registros antiguos del usuario y del sistema (sudo para los del sistema) | Umbral de antigüedad según el lugar: los registros recientes se conservan |
| 8 | Archivos normales antiguos del primer nivel de `$TMPDIR` y `/private/tmp` | Solo archivos tuyos con al menos dos días; deja en paz lo anidado y `~/tmp` |
| 9 | Cachés de actualizaciones descargadas (sudo) | — |
| 19 | Cachés HTTP y de código de Chrome, Chrome Canary, Brave, Edge, Vivaldi, Chromium, Opera, Opera GX, DuckDuckGo, Arc y la familia Firefox (Firefox, Dev Edition, Nightly, LibreWolf, Floorp, Zen), en **todos los perfiles** | Solo subcarpetas de caché (`Cache`, `Code Cache`, `GPUCache`, cachés de service workers). **Los datos del perfil, el historial, las sesiones guardadas, los marcadores y las extensiones quedan intactos.** Con Safari solo hay un aviso: macleanup te dice que la vacíes tú |
| 27 | Caché de miniaturas de QuickLook y cachés de fuentes (sudo solo para la limpieza opcional de fuentes de todo el sistema) | Solo menú / `--only`, nunca en `--all` |

**Nota franca sobre la sección 5.** Borrar Saved Application State hace que las apps dejen de reabrir las ventanas que tenías abiertas. Es un cambio real de comportamiento, no un error, y es una confirmación opcional aparte.

**Nota franca sobre la sección 19.** Vaciar las cachés de navegadores puede cerrar tu sesión en algunos sitios y hace más lenta la siguiente carga de cada página hasta que se rehacen. No elimina tus contraseñas, marcadores ni historial.

## Nivel 2: movido al Basurero {#tier-2--moved-to-the-trash}

Se puede recuperar, pero solo hasta que se vacíe el Basurero, incluso si lo vacía la sección 10 en la misma sesión.

| Sección | Qué se mueve al Basurero |
|---|---|
| 12 | Datos de soporte y de contenedores sin ninguna app instalada a la que pertenezcan |
| 21 | Aplicaciones inactivas durante al menos `--threshold` días, **más sus datos asociados conocidos**: soporte de la aplicación, cachés, preferencias, contenedores y Group Containers |
| 24 | Archivos de al menos `--large-file-size-gb` GB sin tocar durante al menos `--large-file-days` días |

:::warning[La sección 21 también quita los datos asociados]
Desinstalar no es solo quitar el `.app`. La sección 21 también quita las carpetas de soporte y de contenedores conocidas de la app. Eso la convierte en una desinstalación de verdad, y también significa que los datos locales de la app se van con ella. Si una app guarda en su contenedor documentos que te importan, expórtalos antes.

Si el Finder no puede mover un elemento al Basurero, macleanup lo deja en su lugar e informa del fallo. No lo elimina directamente.

macleanup quita los lugares que conoce. Una aplicación que guardó datos en un sitio poco habitual puede dejar archivos atrás; ningún desinstalador puede prometer lo contrario.
:::

## Nivel 3: eliminado de forma permanente {#tier-3--permanently-deleted}

Nada de esto va al Basurero. Cuando se ejecuta una sección de este nivel, los datos se eliminan directamente, y solo una copia de seguridad los devuelve.

| Sección | Qué se elimina de forma permanente | Por qué está aquí |
|---|---|---|
| 4 (opcional) | Volúmenes de Docker sin uso, solo después de escribir `yes` aparte en modo interactivo | Un volumen con nombre puede tener la única copia de una base de datos; el modo por lotes omite la limpieza de volúmenes |
| 10 | Todo lo que haya en `~/.Trash`, y el basurero del usuario en cada volumen **externo** montado | Vaciar el Basurero es definitivo, incluido lo que las secciones 12, 21 y 24 pusieron ahí en la misma sesión |
| 11 | Instantáneas locales APFS de Time Machine | Son tus puntos locales de vuelta atrás. Eliminarlas quita la posibilidad de restaurar cambios locales recientes |
| 14 | La caché profunda de `/private/var/folders` (sudo) | **Exige reiniciar después.** Necesita que escribas `yes`, no solo `y` |
| 16 | Las copias de dispositivos iOS / iPadOS que selecciones | La copia de un dispositivo puede ser la única de los datos de un teléfono. Revisión interactiva, dispositivo por dispositivo |
| 17 | Los archivos de Xcode que selecciones | Contienen los dSYM necesarios para simbolizar los informes de fallos de versiones ya publicadas |
| 23 | Carpetas de compilación antiguas dentro de tus carpetas de búsqueda: `node_modules`, `vendor`, `dist`, `.next`, `target`, `Pods` y similares | Se pueden reinstalar en principio, pero solo si el lockfile y la red acompañan. Una dependencia privada o retirada puede no volver |
| 25 (opcional) | Los `.plist` antiguos de LaunchAgent o LaunchDaemon que selecciones | Se descargan de launchd y se eliminan de forma permanente. En modo por lotes hacen falta `--yes` e `--i-understand-deep`; esa combinación selecciona todos los candidatos |
| 13 | Ejecuta `sudo periodic`, la rotación de registros y el mantenimiento propios de macOS | No es una eliminación de macleanup como tal; macOS decide qué rota |
| 20 | Vacía las cachés de DNS/mDNS y renueva DHCP en `en0` (sudo) | No afecta a datos del usuario; aparece para que la lista esté completa |
| 22 | Pide a macOS que recupere el espacio purgable | macOS decide qué purga |

:::danger[La sección 14 exige reiniciar]
Borrar `/private/var/folders` quita estado temporal del usuario que los procesos en marcha mantienen abierto. macOS se comporta de forma rara hasta que reinicias. Esta sección pide escribir `yes`, nunca forma parte de `--all` y necesita `--i-understand-deep` para ejecutarse sin supervisión.
:::

## Secciones que no eliminan nada {#sections-that-delete-nothing}

Estas solo leen y escriben un informe en `~/.macleanup/reports/`. Se pueden ejecutar en cualquier momento sin riesgo, y `--profile audit` las reúne.

| Sección | Produce |
|---|---|
| 0 | Resumen de la salud del sistema y de los procesos en marcha |
| 15 | Informe de restos de instaladores, solo orientativo |
| 18 | Informe de archivos grandes: todo lo que pesa ≥ 500 MB en `$HOME` |
| 26 | Informe de uso del disco de `$HOME` y `~/Library` |

## Rutas protegidas en las secciones de caché de rutina {#paths-protected-in-routine-cache-sections}

- **Documentos, fotos, música y código fuera de las rutas de limpieza elegidas.** La sección 23 puede quitar archivos dentro de una carpeta de compilación que coincida; la 24 puede seleccionar un archivo personal grande y antiguo; la 21 puede mover al Basurero los datos del contenedor de una app; la 10 vacía lo que ya esté en el Basurero. Revísalas por separado.
- **Marcadores, historial, sesiones guardadas, cookies como datos del perfil y extensiones del navegador**: la sección 19 solo vacía subcarpetas de caché.
- **Datos de gestores de contraseñas**: las cachés de 1Password, Bitwarden y KeePassXC están en la lista de conservación de la sección 5.
- **Cachés del sistema de Apple** en las secciones 5 y 6.
- **Carpetas de gestores de herramientas**: `~/.bun`, `~/.pnpm-store`, `~/.local/share/pnpm`, `~/.npm-packages`, `~/.volta` y similares están en una lista estricta en la que la sección 23 se niega a entrar. Mira en [Recuperación](/recovery) el incidente que le dio origen.
- **Cualquier cosa en un volumen montado de solo lectura, o el basurero del volumen de arranque en `/Volumes`.**

## Los dos umbrales que deciden la mayoría de las eliminaciones {#the-two-thresholds-that-decide-most-deletions}

Dos números deciden si algo lo bastante antiguo como para eliminarse se elimina de verdad. Los dos valen **100 días** de forma predeterminada y los dos miran `atime` **y** `mtime`.

| Umbral | Se aplica a | Opción |
|---|---|---|
| Antigüedad de caché | Secciones 1, 2, 3 | `--cache-age-days N` |
| Inactividad | Secciones 12 y 23 (barrera de eliminación); 16 y 17 (solo resalta) | `--idle-days N` |

Como `atime` cuenta, un archivo que solo *abriste* hace poco sobrevive. Una distribución de Gradle usada una vez al mes conserva una fecha de acceso reciente y se queda, aunque se descargara hace un año. Pasar `0` desactiva el filtro y convierte la sección en un borrado completo.

## Dos cosas que sorprenden {#two-things-that-surprise-people}

**`--all` no es "todo".** Solo ejecuta el lote seguro: las secciones `0, 3, 5, 7, 8, 9, 15, 18, 22, 26`. No selecciona ninguna de las seis secciones profundas (6, 10, 11, 14, 21, 24).

**`--profile minimal --yes` conserva tu Basurero.** El perfil `minimal` es `5, 7, 8, 9`. Para vaciar el Basurero sin supervisión con la sección 10, selecciónala de forma explícita y pasa `--yes` e `--i-understand-deep`. Mira cualquier perfil con `--dry-run` antes de añadir `--yes`.

## Siguiente {#next}

- [Vista previa con `--dry-run`](/before-you-run/dry-run): mira las rutas exactas antes de que se quite nada.
- [Modelo de seguridad](/before-you-run/safety-model): las garantías y sus límites.
- [Las 28 secciones](/reference/sections): detalle, sudo y opciones de cada una.
