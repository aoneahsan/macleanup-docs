---
title: "Recuperar archivos después de usar macleanup"
description: "Qué hacer si una limpieza quitó algo que necesitabas, con los comandos exactos para restaurar las herramientas globales que rompió la sección 23 de la v4.3.0."
topics: [recovery, incident, restore, 4.3.0, safety]
sidebar_position: 2
sidebar_label: "Recuperación"
keywords: [macleanup broke my tools, restore bun pnpm after cleanup, macleanup 4.3.0 bug, brew autoremove undo]
---

# Recuperación

**macleanup no tiene forma de deshacer.** El Basurero es la única segunda oportunidad incluida, y solo cubre las secciones 12, 21 y 24. Todo lo demás se restaura desde una copia de seguridad o reinstalando.

Esta página cubre primero las vías generales de recuperación y después el incidente concreto de la v4.3.0 que dio a la sección 23 sus protecciones.

## Primero: mira en el Basurero {#first-check-the-trash}

Las secciones 12 (restos de apps), 21 (desinstalación de apps) y 24 (archivos grandes y antiguos) **mueven** los elementos en lugar de eliminarlos. Si no has vaciado el Basurero, tampoco con la sección 10 en la misma sesión, ábrelo y devuélvelos:

```bash
open ~/.Trash
```

En el Finder, haz clic derecho en un elemento y elige **Sacar del Basurero** para devolverlo a su ubicación original.

:::warning[El permiso del Finder importa]
Vaciar el Basurero termina con la recuperación. Si macOS niega el acceso de Automatización al Finder, las secciones 12, 21 y 24 dejan los elementos en su lugar y avisan; no pasan a la eliminación directa. Consulta [Solución de problemas](/troubleshooting).
:::

## Después: mira tus instantáneas {#then-check-your-snapshots}

Si tomaste una instantánea antes de ejecutar, que es por lo que esta documentación insiste en ello, puedes explorarla:

```bash
tmutil listlocalsnapshots /
```

Restaura desde la interfaz de Time Machine, o monta la instantánea para copiar archivos sueltos.

Si ejecutaste la sección 11, las instantáneas locales se eliminaron y esta vía está cerrada.

## Lo que de verdad no se puede recuperar {#what-is-genuinely-unrecoverable}

Dicho con franqueza, porque saberlo pronto ahorra tiempo buscando una opción que no existe:

| Lo quitó | ¿Se puede recuperar? |
|---|---|
| Sección 10: Basurero vaciado | No. Solo desde una copia de seguridad |
| Sección 11: instantáneas locales de Time Machine | No |
| Sección 14: `/private/var/folders` | No, y es temporal por naturaleza. Reinicia |
| Sección 16: copias de dispositivos iOS | No. Haz otra copia del dispositivo si aún lo tienes |
| Sección 17: archivos de Xcode | No. Los fallos de una versión publicada ya no se pueden simbolizar |
| Sección 23: carpetas de compilación | Solo reinstalando, y solo mientras el lockfile se resuelva |
| Secciones 1–9, 19, 27: cachés y registros | Nada que recuperar; se regeneran |

## El incidente de la sección 23 en la v4.3.0 {#the-430-incident}

**La v4.3.0 tenía un error que rompió herramientas de desarrollo instaladas de forma global.** La sección 23 podía entrar en carpetas de gestores de herramientas (`~/.bun`, `~/.pnpm-store`, `~/.local/share/pnpm`, `~/.npm-packages`, `~/.volta`) y quitar dentro de ellas carpetas del tipo `node_modules`.

**Se corrigió en la 4.3.1** con la lista de protección `CRITICAL_HOME_DIRS`, que hace que la sección 23 se niegue a entrar en esas rutas digan lo que digan las fechas, y quitando el paso silencioso a `$HOME`, para que la sección se detenga con un error y pida `--scan-roots` en lugar de recorrer toda tu carpeta de inicio.

Te afectó si ejecutaste la 4.3.0 con `--scan-roots $HOME`, o una 4.3.0 que pasó por su cuenta a `$HOME`, y después tus herramientas globales dejaron de funcionar.

### Restaurar las herramientas habituales {#restoring-the-common-toolchains}

```bash
# bun: una línea de curl lo reinstala sin problemas
curl -fsSL https://bun.sh/install | bash

# pnpm: corepack viene con Node 16+, no hay que instalar nada más
corepack enable
corepack prepare pnpm@latest --activate
# y reinstala tus paquetes globales de pnpm, por ejemplo:
pnpm add -g typescript ts-node prettier eslint

# yarn: el mismo camino con corepack
corepack prepare yarn@stable --activate

# nvm + Node: si ~/.nvm sobrevivió, basta con volver a cargarlo
source "$HOME/.nvm/nvm.sh"
nvm use --lts

# paquetes globales de npm: reinstala desde un npm-shrinkwrap reciente si
# tienes uno; si no, anótalos a mano
npm install -g typescript prettier serve

# Volta, asdf, fnm, Deno, rbenv, pyenv, rustup: vuelve a ejecutar sus instaladores
curl https://get.volta.sh | bash
curl https://raw.githubusercontent.com/asdf-vm/asdf/master/bin/install | sh
curl -fsSL https://fnm.vercel.app/install | bash
curl -fsSL https://deno.land/install.sh | sh
```

### Si `brew autoremove` desinstaló una fórmula {#if-brew-autoremove-uninstalled-a-formula}

Ocurrió cuando la 4.3.0 se ejecutaba en modo `--all` y una dependencia de tus herramientas se consideró "ya no necesaria": en la práctica `node`, `python` u `openssl`, lo que rompe sin aviso todo lo que se apoya en ellas.

```bash
brew log                                    # fórmulas desinstaladas hace poco
brew install node python openssl            # reinstala lo que todavía quieres
```

**`brew autoremove` es opcional desde la 4.3.1** mediante [`--brew-autoremove`](/reference/cli#brew-autoremove). No forma parte del proceso predeterminado.

### Por qué importa más allá de la 4.3.0 {#why-this-matters-beyond-430}

El incidente es el argumento práctico más fuerte a favor de los hábitos que esta documentación repite:

- **Mira la vista previa con `--dry-run` antes de cualquier ejecución real.** Las rutas equivocadas se habrían visto en ella.
- **Dale a la sección 23 un `--scan-roots` explícito.** Nunca dejes que una sección de búsqueda adivine dónde está tu código.
- **Protege el trabajo en curso con `--exclude-path`.** Se puede repetir, y cuesta una opción.

## Si se quitaron las dependencias de un proyecto {#if-a-projects-dependencies-were-removed}

La sección 23 elimina carpetas de compilación, no el código. Tu código y tu lockfile están intactos, así que reinstala:

```bash
cd ~/path/to/project
npm ci            # o: yarn install --immutable / pnpm install --frozen-lockfile
```

Funciona mientras el lockfile se resuelva y el registro siga teniendo esas versiones. Un registro privado al que ya no tienes acceso, o una versión retirada, no volverán: por eso mismo la sección 23 figura como eliminación permanente en [Qué se elimina](/before-you-run/what-gets-deleted).

## Evitar el próximo {#preventing-the-next-one}

```bash
# Una instantánea antes de una ejecución grande
tmutil snapshot

# Vista previa de todo, siempre
macleanup --profile deep --dry-run

# Indica las carpetas de búsqueda y protege lo que está en uso
macleanup --only 23 \
  --scan-roots "$HOME/Code:$HOME/repos" \
  --exclude-path "$HOME/Code/active-client" --dry-run

# Mantén umbrales prudentes en ~/.macleanuprc
```

## Informar de un error con pérdida de datos {#reporting-a-data-loss-bug}

Si macleanup quitó algo que no debía, vale la pena informarlo: la lista `CRITICAL_HOME_DIRS` existe porque alguien informó justo de eso.

```bash
macleanup --report-issue
```

Para cualquier cosa relacionada con la seguridad (path traversal, un `rm -rf` no previsto, una posible filtración de datos), escribe en privado a **aoneahsan@gmail.com** en lugar de abrir una incidencia pública.

## Siguiente {#next}

- [Solución de problemas](/troubleshooting): del síntoma a la solución, sin pérdida de datos.
- [Modelo de seguridad](/before-you-run/safety-model): las protecciones añadidas tras este incidente.
- [Qué se elimina](/before-you-run/what-gets-deleted): lo reversible y lo que no.
