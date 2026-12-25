---
title: "Solución de problemas de macleanup por síntoma"
description: "Síntoma, causa y solución de los problemas reales con macleanup: fallos de instalación, secciones que no encuentran nada, permisos y búsquedas lentas."
topics: [troubleshooting, errors, fixes, support]
sidebar_position: 1
sidebar_label: "Solución de problemas"
keywords: [macleanup not working, macleanup command not found, section 23 finds nothing, macleanup permission]
---

# Solución de problemas

**Síntoma, luego causa, luego solución.** Para preguntas del tipo "¿por qué funciona así?", lee las [Preguntas frecuentes](/faq). Para restaurar herramientas que quitó el error de la sección 23 de la v4.3.0, ve a [Recuperación](/recovery).

Si nada de esto ayuda:

```bash
macleanup --report-issue
```

Eso abre una incidencia de GitHub ya rellenada con datos del entorno reunidos **en tu equipo**. No se transmite nada hasta que pulsas Submit.

## Instalación y arranque {#install-and-invocation}

### `npx: command not found` {#npx-command-not-found}

Node no está instalado. Instálalo desde [nodejs.org](https://nodejs.org) o usa el [checkout de git](/getting-started/installation), que no necesita Node.

### `permission denied: ./macleanup.sh` {#permission-denied-macleanupsh}

Se perdió el permiso de ejecución, normalmente al descomprimir un zip o al copiar entre volúmenes.

```bash
chmod +x macleanup.sh
./macleanup.sh
```

### `command not found: macleanup` después de `npm install -g` {#command-not-found-macleanup-after-npm-install--g}

El `PATH` de tu shell no incluye la carpeta global de comandos de npm.

```bash
npm config get prefix          # p. ej., /usr/local
echo $PATH | tr ':' '\n'       # ¿está ahí <prefix>/bin?
```

Añádela a `~/.zshrc` (o `~/.bash_profile`) y vuelve a cargarlo:

```bash
export PATH="$(npm config get prefix)/bin:$PATH"
```

Después, `which macleanup` debería encontrarlo.

### `bundled script not found at …macleanup.sh` {#bundled-script-not-found-at-macleanupsh}

El paquete de npm está dañado o se extrajo a medias.

```bash
npm uninstall -g macleanup
npm cache clean --force
npm install -g macleanup
```

O sáltate la caché por completo: `npx --yes macleanup --version`.

### `this tool only runs on macOS. Detected platform: linux` {#this-tool-only-runs-on-macos-detected-platform-linux}

No hay solución ni versión para Linux. macleanup lee rutas propias de macOS (`~/Library`, `/private/var/folders`, instantáneas APFS) y llama a `tmutil`, `xcrun`, `dscacheutil`, `mDNSResponder`, `launchctl` y `osascript`. Nada de eso tiene equivalente en Linux.

### `bash 3.2+ required` {#bash-32-required}

Se está usando un bash inusualmente viejo. Ejecútalo con el bash del sistema:

```bash
/bin/bash --version
/bin/bash macleanup.sh
```

### `Unknown option` en una opción que existe {#unknown-option-on-a-flag-that-exists}

Antes de la 4.5.1, la forma `--flag=value` se rechazaba con el código de salida 2. Actualiza, o usa la forma separada por un espacio:

```bash
macleanup --cache-age-days 30    # funciona siempre
macleanup --cache-age-days=30    # 4.5.1 y posteriores
```

## Una sección no encuentra nada {#a-section-finds-nothing}

### "No large stale files found", pero el Finder muestra un archivo de 5 GB {#no-large-stale-files-found--but-finder-shows-a-5-gb-file}

La sección 24 exige que **tanto** `atime` como `mtime` superen el umbral. Si abriste el archivo hace poco, su fecha de acceso es reciente y no aparece. Es la regla de seguridad funcionando, no un error.

```bash
macleanup --only 24 --large-file-days 30 --dry-run   # umbral más corto
macleanup --only 18                                  # solo por tamaño, sin filtro de antigüedad
```

### La sección 23 no encuentra compilaciones antiguas, pero el `node_modules` viejo está ahí {#section-23-reports-zero-stale-builds-but-the-old-node_modules-is-right-there}

Hay tres causas posibles:

**Tu editor mantiene reciente el atime.** Un servidor de lenguaje que lee archivos para autocompletar cuenta como acceso. Baja el umbral:

```bash
macleanup --only 23 --stale-build-days 30 --dry-run
```

**La carpeta está dentro de una ruta protegida de herramientas.** La sección 23 nunca entra en `~/.bun`, `~/.pnpm-store`, `~/.local/share/pnpm`, `~/.npm-packages`, `~/.volta` ni similares. De las cachés de herramientas se ocupa la sección 3:

```bash
macleanup --only 3
```

**Tus carpetas de búsqueda no la incluyen.** Di dónde está tu código:

```bash
macleanup --only 23 --scan-roots "$HOME/repos:$HOME/work:$HOME/code" --dry-run
```

### La sección 23 da error: "no scan roots found, pass `--scan-roots`" {#section-23-errors-no-scan-roots-found-pass---scan-roots}

Funciona como debe. La sección 23 se niega a recorrer en silencio todo `$HOME`: ese fue [el error de la v4.3.0](/recovery). Detecta sola las carpetas de desarrollo habituales (`~/Projects`, `~/Code`, `~/Developer`, `~/dev`, `~/repos`, `~/work`, `~/Documents`, `~/Desktop`, `~/Downloads`) y, si no encuentra ninguna, te pide que las indiques:

```bash
macleanup --only 23 --scan-roots "$HOME/path/to/your/code"
```

### La sección 21 no vio una app que no uso desde hace años {#section-21-missed-an-app-i-have-not-used-in-years}

Ninguna de las cinco señales de último uso dio una fecha útil, así que la app se omitió: la herramienta señala de menos a propósito para no arriesgar un falso positivo.

Razones habituales: Spotlight está reindexando tras una actualización de macOS o un `mdutil -E /`; la app se instaló pero nunca se abrió, así que no hay datos de último uso en ninguna parte; o la app guarda su estado fuera de los lugares habituales.

No hay solución automática. Espera a que Spotlight termine, o arrastra tú la app al Basurero.

### La sección de Docker dice que el daemon no está en marcha {#docker-section-says-the-daemon-is-not-running}

Abre Docker Desktop, espera a que el icono de la ballena se quede quieto y vuelve a ejecutar la sección 4. O sáltatela:

```bash
macleanup --all --exclude 4 --yes
```

### `xcrun simctl delete unavailable failed` {#xcrun-simctl-delete-unavailable-failed}

Xcode está abierto o compilando y bloquea el entorno de los simuladores. Sal de Xcode por completo y vuelve a ejecutar la sección 1.

## Eliminaciones que no surtieron efecto {#deletions-that-did-not-take-effect}

### El Basurero no se vació de verdad {#the-trash-did-not-actually-empty}

Contiene un archivo bloqueado, en uso por una app abierta o de otro usuario.

```bash
ls -la  ~/.Trash/       # qué sigue ahí
ls -laO ~/.Trash/       # una marca 'uchg' significa inmutable por el usuario
chflags -R nouchg ~/.Trash/
macleanup --only 10
```

### Se eliminaron instantáneas de Time Machine pero el espacio libre no cambió {#time-machine-snapshots-were-deleted-but-free-space-did-not-change}

Es lo esperado. APFS recupera el espacio de las instantáneas **más tarde**, cuando el disco lo necesita. Fuerza una purga o simplemente espera:

```bash
macleanup --only 22
```

### Una sección se omitió con un mensaje sobre sudo {#a-section-was-skipped-with-a-sudo-message}

La sección necesita root y sudo no estaba disponible, o pasaste `--no-sudo`. macleanup omite esas secciones en lugar de ejecutarlas a medias. Las secciones con sudo son 6, 7 (registros del sistema), 9 (actualizaciones del sistema), 11, 13, 14, 20, 25 (LaunchAgents del sistema) y 27 (solo la limpieza opcional de fuentes).

### Una sección profunda se rechazó en modo por lotes {#a-deep-section-was-refused-in-batch-mode}

También es lo esperado. Las secciones 6, 10, 11, 14, 21 y 24 necesitan `--i-understand-deep` **además de** `--yes` para ejecutarse sin supervisión:

```bash
macleanup --only 21 --yes                       # se rechaza, avisa y omite
macleanup --only 21 --yes --i-understand-deep   # se ejecuta
macleanup --only 21 --yes --dry-run             # la vista previa siempre está permitida
```

## Permisos {#permissions}

### `osascript` pide una y otra vez el permiso de Automatización {#osascript-keeps-asking-for-automation-permission}

macOS exige un permiso explícito para que una app controle a otra: en este caso el Finder, para mover al Basurero y para la notificación.

Abre **Configuración del Sistema → Privacidad y seguridad → Automatización**, busca tu terminal (Terminal, iTerm, Warp…) y permite que controle **Finder** y **System Events**.

`--notify` controla la notificación de fin, no la operación del Finder con el Basurero. Si se niega el acceso al Finder, las secciones 12, 21 y 24 avisan y dejan los elementos en su lugar. Da el permiso antes de volver a intentarlo.

## Registros e informes {#logs-and-reports}

### `~/.macleanup/` no existe {#macleanup-does-not-exist}

Todavía no se ha ejecutado nada que escriba: `--list` y `--version` no la crean. Ejecuta cualquier sección:

```bash
macleanup --only 0
```

### Dejaron de aparecer informes {#report-files-stopped-appearing}

O está activa `--no-reports`, o `MACLEANUP_REPORTS_DIR` apunta a un sitio donde no puedes escribir.

```bash
echo "$MACLEANUP_REPORTS_DIR"
macleanup --reports-dir ~/.macleanup/reports --only 23 --dry-run
ls -la ~/.macleanup/reports/
```

### Los registros se acumulan {#logs-are-piling-up}

Un archivo por día, que se conserva siempre, de unos 50 KB. Al cabo de unos años se nota:

```bash
macleanup --prune-history 90            # recorte integrado
macleanup --cleanup-logs-on-finish      # por ejecución: elimina el registro de esta
macleanup --uninstall-data              # quitar ~/.macleanup por completo
```

### Una simulación indicó `freed_kb: 0` {#a-dry-run-reported-freed_kb-0}

Se corrigió en la 4.6.1. Las versiones anteriores imprimían notas "would clear" por carpeta pero nunca sumaban un total, así que una vista previa siempre mostraba `0 B`. Actualiza:

```bash
npx macleanup@latest --version
```

## Rendimiento {#performance}

### Las secciones 18 o 24 tardan mucho {#section-18-or-24-takes-a-long-time}

Las dos recorren todo `$HOME`, y eso es lento si la carpeta de inicio es grande.

La sección 18 es de solo lectura: déjala terminar; lo habitual es un minuto, más o menos. La 24 se puede acotar:

```bash
macleanup --only 24 --large-file-size-gb 5 --large-file-days 365 --dry-run
```

### La sección 23 es lenta {#section-23-is-slow}

Dale carpetas precisas en lugar de dejar que recorra otras muy amplias:

```bash
macleanup --only 23 --scan-roots "$HOME/Code" --dry-run
```

`~/Downloads` y `~/Documents` se detectan solas y suelen ser las más grandes y las que menos compilaciones tienen.

## ¿Sigue sin funcionar? {#still-stuck}

```bash
macleanup --stats          # qué se ha ejecutado y dónde están los registros
macleanup --check-update   # ¿hay una versión más nueva?
macleanup --report-issue   # incidencia de GitHub ya rellenada, con datos reunidos en tu equipo
```

Las últimas 50 líneas de tu registro más reciente se copian al portapapeles (si `pbcopy` está disponible) para que las pegues directamente en la incidencia.

## Siguiente {#next}

- [Recuperación](/recovery): restaurar herramientas que quitó el error de la v4.3.0.
- [Preguntas frecuentes](/faq): las del tipo "¿por qué funciona así?".
- [Modelo de seguridad](/before-you-run/safety-model): qué garantizan las barreras.
