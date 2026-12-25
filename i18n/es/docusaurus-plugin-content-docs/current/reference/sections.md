---
title: "Las 28 secciones de macleanup, una por una"
description: "Todas las secciones de macleanup, de la 0 a la 27: qué quita cada una, si necesita sudo, si se puede deshacer y qué opciones cambian lo que selecciona."
topics: [reference, sections, macos, cleanup, sudo]
sidebar_position: 2
sidebar_label: "Las 28 secciones"
keywords: [macleanup sections, macleanup section 23, section 21 uninstall, macleanup section list]
---

# Las 28 secciones

**macleanup está organizada en veintiocho secciones numeradas, y nada se ejecuta si no lo seleccionas**: en el menú interactivo, por número con `--only`, o como parte de `--all` / `--profile`.

Imprime el catálogo en cualquier momento:

```bash
macleanup --list
```

## Leyenda {#legend}

| Columna | Significado |
|---|---|
| **Sudo** | Necesita root. Se omite, nunca se ejecuta a medias, si sudo no está disponible o se pasó `--no-sudo` |
| **Riesgo** | 🟢 eliminación directa de rutina (no siempre se regenera) · 🟡 va al Basurero · 🔴 eliminación permanente de mayor impacto · ⚪️ solo informe |
| **En `--all`** | Forma parte del lote seguro `0, 3, 5, 7, 8, 9, 15, 18, 22, 26` |
| **Profunda** | Exige `--i-understand-deep` además de `--yes` para ejecutarse sin supervisión |

## El catálogo completo {#the-full-catalogue}

| # | Sección | Sudo | Riesgo | En `--all` | Profunda |
|---|---|:-:|:-:|:-:|:-:|
| 0 | Salud del sistema y monitor de procesos | — | ⚪️ | ✅ | — |
| 1 | Cachés de Xcode, DerivedData, simuladores | — | 🟢 | — | — |
| 2 | Cachés de Android / Gradle | — | 🟢 | — | — |
| 3 | Cachés de gestores de paquetes | — | 🟢 | ✅ | — |
| 4 | Limpieza de Docker; limpieza interactiva opcional de volúmenes | — | 🔴* | — | — |
| 5 | Cachés del usuario | — | 🟢 | ✅ | — |
| 6 | Cachés del sistema (`/Library/Caches`) | ✅ | 🟢 | — | ✅ |
| 7 | Registros, del usuario y del sistema | ✅ | 🟢 | ✅ | — |
| 8 | Archivos temporales | — | 🟢 | ✅ | — |
| 9 | Cachés de actualizaciones | ✅ | 🟢 | ✅ | — |
| 10 | Vaciar el Basurero | — | 🔴 | — | ✅ |
| 11 | Instantáneas locales de Time Machine | ✅ | 🔴 | — | ✅ |
| 12 | Búsqueda de restos de apps | — | 🟡 | — | — |
| 13 | Mantenimiento del sistema (`periodic`) | ✅ | 🟢 | — | — |
| 14 | Caché profunda `/private/var/folders`: **exige reiniciar** | ✅ | 🔴 | — | ✅ |
| 15 | Informe de restos de instaladores | — | ⚪️ | ✅ | — |
| 16 | Copias de dispositivos iOS / iPadOS | — | 🔴 | — | — |
| 17 | Archivos de Xcode | — | 🔴 | — | — |
| 18 | Informe de archivos grandes (≥ 500 MB en `$HOME`) | — | ⚪️ | ✅ | — |
| 19 | Cachés de navegadores | — | 🟢 | — | — |
| 20 | Reinicio de DNS / mDNS | ✅ | 🟢 | — | — |
| 21 | Apps sin uso N+ días: revisión o desinstalación en grupo | — | 🟡 | — | ✅ |
| 22 | Liberar espacio purgable | — | 🟢 | ✅ | — |
| 23 | Compilaciones antiguas, N+ días | — | 🔴 | — | — |
| 24 | Archivos grandes y antiguos ≥ N GB, sin uso N+ días | — | 🟡 | — | ✅ |
| 25 | Auditoría de LaunchAgents / LaunchDaemons y eliminación opcional | ✅* | 🔴 | — | Eliminar* |
| 26 | Informe de uso del disco | — | ⚪️ | ✅ | — |
| 27 | Mantenimiento de la interfaz de macOS: QuickLook y cachés de fuentes | ✅† | 🟢 | — | — |

\* La sección 4 conserva los volúmenes de forma predeterminada. Su limpieza de volúmenes, aparte y solo interactiva, elimina sus datos para siempre. La sección 25 necesita sudo solo al quitar elementos de `/Library/`; por lotes exige `--yes` e `--i-understand-deep`. † Sudo solo para la limpieza opcional de la caché de fuentes de todo el sistema. Solo menú / `--only`.

## Secciones de solo lectura {#read-only-sections}

Escriben un `.txt` con fecha en `~/.macleanup/reports/` y no eliminan nada. `--profile audit` las incluye junto con las secciones 12 y 21, que pueden mover elementos al Basurero si lo confirmas, y la sección 25, que puede quitar elementos de arranque.

### Sección 0: salud del sistema y monitor de procesos {#section-0--system-health-and-process-monitor}

Un resumen del estado del sistema y de los procesos en marcha. Es solo diagnóstico.

### Sección 15: informe de restos de instaladores {#section-15--installer-leftovers-report}

Lista los restos de instaladores que puede identificar. Es orientativa: no quita nada.

### Sección 18: informe de archivos grandes {#section-18--large-files-report}

Todo lo que pesa ≥ 500 MB en `$HOME`. A diferencia de la sección 24, **no aplica ningún filtro de antigüedad**, así que es la adecuada si quieres ver los archivos grandes sin importar cuándo los abriste por última vez.

### Sección 26: informe de uso del disco {#section-26--disk-usage-report}

Uso por carpeta de `$HOME` y `~/Library`. Suele ser la respuesta más rápida a "¿a dónde se fue mi disco?".

## Auditoría con eliminación opcional {#audit-with-optional-removal}

### Sección 25: auditoría de LaunchAgents / LaunchDaemons {#section-25--launchagents--launchdaemons-audit}

Encuentra elementos de inicio huérfanos: entradas de arranque cuyo destino ya no existe. En modo interactivo puedes elegir qué plist descargar y quitar de forma permanente. Por lotes solo informa, salvo que estén **las dos** opciones, `--yes` e `--i-understand-deep`; esa combinación selecciona todos los elementos antiguos del informe. Quitar un elemento de `/Library/` necesita sudo. Usa `--dry-run` para ver antes los candidatos.

La versión 4.7.1 conserva los espacios en la ruta estructurada del programa de un plist, así que un destino existente en `Application Support` no se confunde con uno huérfano. Si el texto en bruto es ambiguo, la auditoría lo omite en lugar de adivinar la ruta.

## Secciones de caché {#cache-sections}

### Sección 1: cachés de Xcode, DerivedData, simuladores {#section-1--xcode-caches-deriveddata-simulators}

Limpieza según la antigüedad de `~/Library/Developer/Xcode/DerivedData`, las carpetas `iOS`, `tvOS` y `watchOS DeviceSupport`, los `Logs` de Xcode, `DocumentationCache` y `~/Library/Caches/com.apple.dt.Xcode`. También ejecuta `xcrun simctl delete unavailable`.

Una **confirmación opcional aparte** ofrece borrar `~/Library/Developer/CoreSimulator` por completo: eso pierde el estado guardado de todos los simuladores y deja las apps instaladas como en su primer arranque.

Se ajusta con `--cache-age-days`. Los proyectos compilados hace poco sobreviven aunque la carpeta que los contiene sea enorme, porque la comprobación de antigüedad lee atime además de mtime.

### Sección 2: cachés de Android / Gradle {#section-2--android--gradle-caches}

Limpieza según la antigüedad de las cachés de compilación de Gradle y del SDK de Android. Se ajusta con `--cache-age-days`.

### Sección 3: cachés de gestores de paquetes {#section-3--package-manager-caches}

Cachés de npm, yarn, pnpm, Homebrew, pip, CocoaPods, cargo, go, Ruby y Flutter. Por lo general, los paquetes de estas cachés se pueden volver a descargar. Rehacerlas puede llevar tiempo o necesitar conexión a la red.

`brew autoremove` está **desactivado de forma predeterminada** y hay que activarlo con `--brew-autoremove`: puede desinstalar fórmulas que ahora cuentan como dependencias sin uso y romper herramientas instaladas de forma global. Consulta [Recuperación](/recovery).

### Sección 4: limpieza de Docker {#section-4--docker-prune}

Limpia contenedores, imágenes, redes y caché de compilación sin uso. Los volúmenes se conservan de forma predeterminada. Una pregunta aparte, solo interactiva y que exige escribir `yes`, ofrece limpiar los volúmenes sin uso; pueden contener la única copia de una base de datos. El modo por lotes omite la limpieza de volúmenes. El daemon de Docker debe estar en marcha.

### Sección 5: cachés del usuario {#section-5--user-caches}

Barre `~/Library/Caches`, de forma opcional `~/Library/Saved Application State` (sí de forma predeterminada, con confirmación aparte) y `~/Library/Logs/DiagnosticReports`.

**Se conservan siempre:** las entradas de Apple (`com.apple.*`), todos los navegadores compatibles, los gestores de contraseñas (1Password, Bitwarden, KeePassXC) y `Caches/node`: eliminar esta última rompería cualquier yarn o pnpm fijado con corepack.

Borrar Saved Application State hace que las apps dejen de reabrir las ventanas que tenías abiertas. Es el comportamiento esperado, no un fallo.

### Sección 6: cachés del sistema {#section-6}

Barre las entradas que no son de Apple en `/Library/Caches`. Las cachés de Apple se conservan. **Necesita sudo**: la petición de sudo es la confirmación. Tiene barrera de sección profunda.

### Sección 7: registros {#section-7--logs}

Limpia registros del usuario y del sistema, con umbrales de antigüedad distintos según el lugar. Solo se van los archivos antiguos. Hace falta sudo para la parte de los registros del sistema.

### Sección 8: archivos temporales {#section-8--temp-files}

Solo archivos normales del primer nivel, tuyos y con al menos dos días, en `$TMPDIR` y `/private/tmp`. Lo anidado y `~/tmp` no se tocan.

### Sección 9: cachés de actualizaciones {#section-9--update-caches}

Cachés de actualizaciones de macOS descargadas. Necesita sudo.

### Sección 19: cachés de navegadores {#section-19--browser-caches}

Vacía las cachés HTTP y de código en **todos los perfiles**, no solo en `Default`.

**Familia Chromium:** Chrome, Chrome Canary, Brave, Edge, Vivaldi, Chromium, Opera, Opera GX, DuckDuckGo, Arc. Solo se tocan estas subcarpetas: `Cache`, `Code Cache`, `GPUCache`, `DawnGraphiteCache`, `DawnWebGPUCache`, `Service Worker/CacheStorage`, `Service Worker/ScriptCache`.

**Familia Firefox:** Firefox, Developer Edition, Nightly, LibreWolf, Floorp, Zen: la entrada de caché del primer nivel más `cache2` de cada perfil.

**Los datos del perfil, el historial, las sesiones guardadas, los marcadores y las extensiones quedan intactos.** Con Safari solo hay un aviso: macleanup te dice que la vacíes desde el propio menú de Safari.

Cuenta con que las páginas carguen más despacio hasta que las cachés se rehagan, y con que quizá se cierre tu sesión en algunos sitios.

### Sección 20: reinicio de DNS / mDNS {#section-20--dns--mdns-reset}

`dscacheutil -flushcache`, `killall -HUP mDNSResponder` e `ipconfig set en0 DHCP` si existe `en0`. Todo con sudo. No afecta a datos del usuario.

### Sección 22: liberar espacio purgable {#section-22--purgeable-space-trigger}

Pide a macOS que recupere el espacio purgable. macOS decide qué se purga de verdad.

### Sección 27: mantenimiento de la interfaz de macOS {#section-27--macos-ui-maintenance}

Vacía la caché de miniaturas de QuickLook y las cachés de fuentes. Sudo solo para la limpieza opcional de fuentes de todo el sistema. Solo menú / `--only`: nunca en `--all`.

## Secciones que eliminan de forma irreversible {#destructive-sections}

### Sección 10: vaciar el Basurero {#section-10--empty-trash}

Cuenta y luego vacía `~/.Trash` tras una confirmación explícita, y después el basurero del usuario en cada volumen **externo** montado, cada uno con su propia confirmación y su tamaño. El volumen de arranque y los montajes de solo lectura se omiten.

:::danger[Esto es irreversible]
Vaciar el Basurero también renuncia a recuperar lo que las secciones 12, 21 y 24 movieron ahí antes en la misma sesión.

La sección 10 no está en `--all` ni en `minimal`. Para una ejecución sin supervisión, selecciónala de forma explícita y pasa `--yes` e `--i-understand-deep`.
:::

### Sección 11: instantáneas locales de Time Machine {#section-11--time-machine-local-snapshots}

Lista las instantáneas APFS locales con `tmutil listlocalsnapshots /` y elimina las que confirmes. Necesita sudo. Tiene barrera de sección profunda.

Estas instantáneas son tus puntos locales de vuelta atrás; eliminarlas quita la posibilidad de restaurar cambios locales recientes. APFS puede no mostrar enseguida el espacio liberado: lo recupera cuando le hace falta, así que es normal que `df -h /` no cambie.

### Sección 12: restos de apps {#section-12--orphaned-app-data}

Busca en `~/Library` datos de aplicaciones cuya app ya no está instalada y ofrece moverlos al Basurero. Es interactiva. Si el Finder falla al moverlos, los datos se quedan en su lugar.

Sigue la [regla de las dos condiciones](/before-you-run/safety-model#the-two-condition-rule): un elemento solo se ofrece cuando no corresponde a ninguna app instalada **y** lleva al menos `--idle-days` días sin tocarse. Aun así, lo seleccionas tú.

"Resto" es una suposición de la herramienta. Revisa la lista en lugar de confirmar a ciegas.

### Sección 13: mantenimiento del sistema (`periodic`) {#section-13--system-maintenance-periodic}

Ejecuta el mantenimiento `periodic` propio de macOS, sobre todo rotación de registros. Necesita sudo. Salió del lote seguro de `--all` en la 4.5.0, porque ejecutar mantenimiento del sistema con privilegios y sin supervisión no es lo mismo que vaciar una caché.

### Sección 14: caché profunda `/private/var/folders` {#section-14}

Borra la caché profunda del usuario. **Exige reiniciar después**: macOS se comporta de forma rara hasta que reinicias, porque los procesos en marcha mantienen abierto ese estado.

Tiene la barrera más fuerte de la herramienta: sudo, **escribir `yes`** (no solo `y`), nunca forma parte de `--all`, y necesita `--i-understand-deep` para ejecutarse sin supervisión.

### Sección 16: copias de dispositivos iOS / iPadOS {#section-16--ios--ipados-device-backups}

Lista las copias de dispositivos para revisarlas una por una y elimina las que confirmes.

Aquí `--idle-days` solo **resalta** con una marca `[idle ≥Nd]`: no hay barrera de eliminación, y la sección eliminará cualquier copia que confirmes, reciente o no. La copia de un dispositivo puede ser la única de los datos de un teléfono.

### Sección 17: archivos de Xcode {#section-17--xcode-archives}

Revisión y eliminación archivo por archivo. `--idle-days` solo resalta, como en la sección 16.

Los archivos guardan los dSYM necesarios para simbolizar los informes de fallos de versiones que ya publicaste. Si eliminas el de una versión publicada, ya no podrás simbolizar sus fallos.

### Sección 21: apps sin uso N+ días {#section-21}

Encuentra aplicaciones inactivas durante al menos `--threshold` días (100 de forma predeterminada) y ofrece revisarlas o desinstalarlas en grupo, con selección múltiple.

Una desinstalación mueve la app al **Basurero** y quita sus datos asociados conocidos: soporte de la aplicación, cachés, preferencias, contenedores y Group Containers. Eso la convierte en una desinstalación de verdad, y también significa que los datos locales de la app se van con ella. Exporta antes lo que necesites del contenedor de la app.

La detección de inactividad usa cinco señales y **omite cualquier app sin una señal útil**: señala de menos a propósito.

Tiene barrera de sección profunda. `--only 21 --yes --i-understand-deep` desinstala todas las apps inactivas sin otra pregunta.

### Sección 23: compilaciones antiguas {#section-23}

Barre tus carpetas de búsqueda en busca de carpetas de compilación (`node_modules`, `vendor`, `dist`, `.next`, `target`, `Pods` y similares) que llevan al menos `--stale-build-days` días sin tocarse (si falta, usa `--idle-days`; 100 de forma predeterminada).

**Se eliminan de forma permanente, no van al Basurero.** En principio se pueden reinstalar, pero solo mientras el lockfile se resuelva y el registro siga teniendo esas versiones.

Dos protecciones, añadidas tras el incidente de la v4.3.0:

- Una lista de protección estricta, `CRITICAL_HOME_DIRS`. La sección 23 se niega a entrar en `~/.bun`, `~/.pnpm-store`, `~/.local/share/pnpm`, `~/.npm-packages`, `~/.volta` y similares, digan lo que digan las fechas.
- **Nunca pasa en silencio a `$HOME`.** Si no existe ninguna carpeta de desarrollo habitual y no se dio `--scan-roots`, se detiene con un error y pide las carpetas.

Protege otras carpetas con `--exclude-path`, que se puede repetir.

### Sección 24: archivos grandes y antiguos {#section-24--large-stale-files}

Encuentra archivos de al menos `--large-file-size-gb` GB (1 de forma predeterminada) cuyos atime **y** mtime tienen al menos `--large-file-days` días (100 de forma predeterminada), y mueve al **Basurero** los que confirmes. Tiene barrera de sección profunda.

Como cuentan las dos fechas, un archivo grande que solo abriste hace poco no aparece. Si esperabas ver uno y no está, esa es la razón: baja el umbral o usa la sección 18, que no filtra por antigüedad.

## Selección múltiple interactiva {#interactive-multi-select}

Cuando una sección pregunta **"Select items (1..N)"**:

| Escribes | Significado |
|---|---|
| `all` o `a` | Todos los elementos |
| `none` o nada | Ninguno |
| `1,3,5-7,12` | Elementos 1, 3, 5, 6, 7, 12 |
| `7-3` | Intervalo al revés: se corrige solo a 3..7 |

Los valores fuera de intervalo o sin sentido se ignoran sin aviso.

## Siguiente {#next}

- [Referencia de la línea de comandos](/reference/cli): las opciones que ajustan estas secciones.
- [Perfiles](/reference/profiles): qué secciones ejecuta cada conjunto.
- [Modelo de seguridad](/before-you-run/safety-model): las barreras en detalle.
