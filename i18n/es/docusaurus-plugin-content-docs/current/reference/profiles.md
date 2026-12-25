---
title: "Perfiles: los conjuntos de secciones de macleanup"
description: "Los cinco perfiles de macleanup, dev, minimal, cache-only, deep y audit: qué ejecuta cada uno, cuándo usarlo y cuáles eliminan archivos de forma permanente."
topics: [reference, profiles, presets, cli]
sidebar_position: 3
sidebar_label: "Perfiles"
keywords: [macleanup profiles, macleanup dev profile, macleanup audit profile, mac cleanup preset]
---

# Perfiles

**Un perfil es un conjunto con nombre de números de sección**, para que un flujo habitual sea una opción y no una lista. `--profile NAME` elige uno; `--exclude` le resta secciones.

```bash
macleanup --profile dev --dry-run
macleanup --profile deep --exclude 14,17 --yes
```

## Los cinco perfiles {#the-five-profiles}

| Perfil | Secciones | ¿Elimina de forma permanente? | Cuándo usarlo |
|---|---|:-:|---|
| `audit` | `0, 12, 18, 21, 25, 26` | paso al Basurero y eliminación de elementos de arranque, opcionales, si confirmas | Saber a dónde se fue el disco, antes de decidir nada |
| `dev` | `1, 2, 3, 4, 23` | ⚠️ sí: sección 23 | Recuperar cachés de desarrollo y `node_modules` antiguos |
| `minimal` | `5, 7, 8, 9` | no | Un barrido semanal rápido que no toca el Basurero |
| `cache-only` | `3, 5, 6, 7, 9, 19` | eliminación directa de registros y cachés | Capas de cachés y registros |
| `deep` | `0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 17, 19, 23, 26` | ⚠️ sí: secciones 17 y 23 | Una limpieza mensual grande |

:::warning["Perfil" no significa "seguro"]
Dos de los cinco incluyen una sección que elimina de forma permanente. Ejecuta cualquier perfil con `--dry-run` antes de ejecutarlo con `--yes`.
:::

## `audit`: mirar sin tocar {#audit--look-dont-touch}

```bash
macleanup --profile audit
```

Secciones `0, 12, 18, 21, 25, 26`: salud del sistema, restos de apps, archivos grandes, apps inactivas, la auditoría de LaunchAgents y un informe de uso del disco. Escribe archivos `.txt` con fecha en `~/.macleanup/reports/`.

Las secciones 0, 18 y 26 son solo informes. Las secciones **12 y 21 pueden mover datos al Basurero** si lo confirmas. La sección 25 puede quitar de forma permanente los elementos de arranque elegidos. En modo por lotes sigue siendo solo un informe salvo que pases `--yes` e `--i-understand-deep`; esa combinación quita todos los candidatos. La sección 21 también necesita las dos opciones para ejecutarse sin supervisión.

Añade `--dry-run` si quieres una pasada que con seguridad solo mire:

```bash
macleanup --profile audit --dry-run
```

Es el mejor primer comando después de instalar.

## `dev`: recuperar espacio de desarrollo {#dev--reclaim-developer-space}

```bash
macleanup --profile dev --dry-run
```

Secciones `1, 2, 3, 4, 23`: Xcode, Gradle/Android, gestores de paquetes, Docker y compilaciones antiguas.

Las tres primeras cubren cachés de desarrollo. La sección 4 también ofrece limpiar volúmenes de Docker de forma interactiva, lo que puede eliminar para siempre datos de bases de datos; el modo por lotes omite esa oferta. **La sección 23 elimina de forma permanente carpetas de compilación** (`node_modules`, `vendor`, `dist`, `.next`, `target`, `Pods`) que llevan `--stale-build-days` días sin tocarse. Combínalo con un umbral más estricto y rutas protegidas:

```bash
macleanup --profile dev --stale-build-days 120 \
  --exclude-path "$HOME/Code/active-client" --dry-run
```

O quita la sección 23 para un mantenimiento de desarrollo sin eliminar carpetas de compilación. En modo interactivo, la sección 4 sigue ofreciendo limpiar volúmenes de Docker; recházalo si los volúmenes importan:

```bash
macleanup --profile dev --exclude 23 --yes
```

## `minimal`: el barrido semanal {#minimal--the-weekly-sweep}

```bash
macleanup --profile minimal --dry-run
```

Secciones `5, 7, 8, 9`: cachés del usuario, registros, archivos temporales antiguos del primer nivel y cachés de actualizaciones. Este perfil no vacía el Basurero. La sección 10 exige una selección explícita, además de `--yes` e `--i-understand-deep` si se ejecuta sin supervisión.

## `cache-only`: todas las capas de caché {#cache-only--every-cache-layer}

```bash
macleanup --profile cache-only --dry-run
```

Secciones `3, 5, 6, 7, 9, 19`: gestores de paquetes, cachés del usuario, cachés del sistema (sudo), registros, cachés de actualizaciones y cachés de navegadores.

Este perfil se centra en cachés y registros, pero los registros eliminados y el estado guardado de las ventanas pueden ser únicos. La sección 6 necesita sudo y está tras la barrera profunda, así que sin supervisión hace falta `--i-understand-deep`, o puedes omitirla:

```bash
macleanup --profile cache-only --no-sudo --yes
```

Cuenta con que las páginas tarden más en la primera carga mientras se rehacen las cachés del navegador.

## `deep`: la limpieza mensual {#deep--the-monthly-clean}

```bash
macleanup --profile deep --dry-run
```

Secciones `0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 17, 19, 23, 26`: el conjunto más amplio.

Dos de ellas eliminan de forma permanente:

- **Sección 17**: archivos de Xcode, que guardan los dSYM para simbolizar los fallos de versiones ya publicadas.
- **Sección 23**: carpetas de compilación antiguas.

Una forma habitual es el barrido profundo menos las dos que quieres controlar tú:

```bash
macleanup --profile deep --exclude 17,23 --yes
```

Ten en cuenta que `deep` **no** incluye la sección 14 (`/private/var/folders`), aunque el nombre lo sugiera. A la sección 14 solo se llega desde el menú o con `--only`, y exige escribir `yes`.

## Combinar perfiles con otras opciones {#combining-profiles-with-other-flags}

```bash
# Restar secciones
macleanup --profile deep --exclude 14,17

# Ajustar un umbral para las secciones del perfil
macleanup --profile dev --cache-age-days 60 --yes

# Sin supervisión, incluidas las que tienen barrera profunda
macleanup --profile deep --yes --i-understand-deep

# Omitir todo lo que necesita sudo
macleanup --profile cache-only --no-sudo --yes
```

`--exclude` se aplica encima del perfil. No hay forma de *añadir* una sección a un perfil: usa `--only` con una lista explícita.

## Elegir un perfil {#choosing-a-profile}

```mermaid
flowchart TD
  A["¿Qué quieres?"] --> B["Solo saber a dónde se fue el espacio"]
  A --> C["Liberar espacio, sin riesgos"]
  A --> D["Recuperar disco de desarrollo"]
  A --> E["Limpieza grande de vez en cuando"]
  B --> B1["--profile audit --dry-run"]
  C --> C1["--profile cache-only"]
  D --> D1["--profile dev --dry-run<br/>y decide sobre la sección 23"]
  E --> E1["--profile deep --dry-run<br/>y --exclude para lo que conservas"]
```

## Siguiente {#next}

- [Las 28 secciones](/reference/sections): qué hace cada número de un perfil.
- [Referencia de la línea de comandos](/reference/cli): `--profile`, `--exclude` y los umbrales.
- [Recetas](/recipes): comandos por objetivo, perfiles incluidos.
