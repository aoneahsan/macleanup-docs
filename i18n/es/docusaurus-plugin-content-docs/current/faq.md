---
title: "Preguntas frecuentes sobre macleanup"
description: "Respuestas claras sobre macleanup: si es segura, qué puede romper, por qué es un solo archivo de Bash, si recoge datos y qué no va a hacer nunca."
topics: [faq, questions, safety, licence, privacy]
sidebar_position: 5
sidebar_label: "Preguntas frecuentes"
keywords: [is macleanup safe, does macleanup collect data, macleanup license, macleanup vs cleanmymac]
---

# Preguntas frecuentes

## Seguridad {#safety}

### ¿Puede dejar mi Mac inservible? {#will-this-brick-my-mac}

Ninguna herramienta de limpieza puede garantizar que no. La sección **14** (`/private/var/folders`) pide especial cuidado: exige reiniciar después, está detrás de escribir `yes`, nunca forma parte de `--all` y necesita `--i-understand-deep` para ejecutarse sin supervisión. Ten una copia de seguridad al día antes de ejecutarla.

Otro riesgo es **eliminar algo que querías conservar**. Lee [Qué se elimina](/before-you-run/what-gets-deleted) y mira la vista previa con [`--dry-run`](/before-you-run/dry-run) antes de elegir una sección.

### ¿Puedo deshacer una limpieza? {#can-i-undo-a-cleanup}

No. No hay `macleanup --undo`, ni punto de restauración, ni registro de transacciones.

Hay tres excepciones parciales: las secciones 12, 21 y 24 mueven elementos al **Basurero**, así que se pueden recuperar hasta que lo vacíes. Lo eliminado directamente necesita una copia de seguridad. Una instantánea local puede ayudar si Time Machine está configurado, pero no es una copia aparte:

```bash
tmutil snapshot
```

### ¿Es seguro ejecutar `--all --yes` sin supervisión? {#is-it-safe-to-run---all---yes-unattended}

El lote seguro excluye las secciones profundas, pero ninguna eliminación automática está libre de riesgo. Mira la vista previa del comando exacto con `--dry-run` y ten una copia de seguridad al día. `--all` selecciona las secciones `0, 3, 5, 7, 8, 9, 15, 18, 22, 26`, y **nunca** ejecuta las secciones profundas, ni siquiera con `--yes`.

Ten más cuidado con `--profile … --yes`. Los perfiles `dev` y `deep` incluyen secciones que pueden eliminar de forma permanente. `minimal` no toca el Basurero. Consulta [Perfiles](/reference/profiles).

### ¿Eliminará mis documentos o fotos? {#will-it-delete-my-documents-or-photos}

No a propósito, ni por ninguna lista fija de rutas de documentos. Estas secciones pueden llegar a datos personales:

- **La sección 24** señala archivos que alcanzan tu umbral de tamaño y cuyos atime y mtime superan tu umbral de antigüedad. Los valores predeterminados son 1 GB y 100 días, y lo que coincide va al **Basurero**, no a la eliminación directa.
- **La sección 23** elimina carpetas de compilación dentro de tus carpetas de búsqueda. Si tienes una carpeta que se llama literalmente `dist` o `vendor` llena de documentos, protégela con `--exclude-path`.
- **La sección 12** puede tomar por restos los datos de soporte de una app. Revisa su lista antes de mover nada al Basurero.
- **La sección 21** mueve al Basurero una app y sus datos asociados conocidos. Exporta antes los documentos guardados en el contenedor de la app.
- **La sección 4** puede limpiar volúmenes de Docker que contienen bases de datos, pero solo después de escribir `yes` aparte en modo interactivo.

Las demás secciones trabajan con sus rutas y preguntas documentadas; mira el [inventario completo](/before-you-run/what-gets-deleted).

### ¿Elimina las contraseñas o el historial de mi navegador? {#does-it-delete-my-browser-passwords-or-history}

No. La sección 19 vacía **solo subcarpetas de caché**: `Cache`, `Code Cache`, `GPUCache` y las cachés de service workers. Los datos del perfil, el historial, las sesiones guardadas, los marcadores y las extensiones quedan intactos. Las cachés de gestores de contraseñas (1Password, Bitwarden, KeePassXC) están en la lista de conservación de la sección 5.

Cuenta con que las páginas tarden más en la primera carga y con que quizá se cierre tu sesión en algunos sitios, porque las cachés pueden contener datos de sesión.

### ¿Qué es la regla de las dos condiciones? {#what-is-the-two-condition-rule}

En las secciones 12, 21, 23 y 24, un elemento cumple solo cuando **las dos** son ciertas: las comprobaciones de la sección no encuentran un uso actual, **y** alcanza el umbral de antigüedad de esa sección. Las secciones 12 y 23 usan `--idle-days`; la 21, `--threshold`; la 24, `--large-file-days`. Todos valen 100 días de forma predeterminada. Las secciones 12, 23 y 24 miran las fechas de acceso y modificación; la 21, las señales de último uso de las apps.

Como la fecha de acceso cuenta, un `node_modules` que tu editor lee para autocompletar sobrevive, y también una distribución de Gradle que usas cada mes. Detalles: [Modelo de seguridad](/before-you-run/safety-model#the-two-condition-rule).

## Comportamiento {#behaviour}

### ¿Por qué una sección no encontró nada? {#why-did-a-section-find-nothing}

Casi siempre es el filtro de antigüedad haciendo su trabajo: `atime` cuenta, así que un archivo que solo abriste hace poco no cumple. Mira en [Solución de problemas](/troubleshooting#a-section-finds-nothing) las tres causas habituales y sus soluciones.

### ¿Por qué `--all` omite tanto? {#why-does---all-skip-so-much}

Porque "all" significa "todas las seguras". El lote son cachés, registros, archivos temporales e informes. Las secciones que vacían el Basurero, eliminan instantáneas, desinstalan apps o borran `/private/var/folders` se excluyen a propósito, para que un `--all --yes` de costumbre nunca pueda convertirse en un incidente.

### ¿Por qué `brew autoremove` está desactivado de forma predeterminada? {#why-is-brew-autoremove-off-by-default}

Puede desinstalar fórmulas que se instalaron como dependencias y que ahora se consideran sin uso (en la práctica `node`, `python` u `openssl`), y romper sin aviso todas las herramientas globales que se apoyan en ellas. Es opcional mediante `--brew-autoremove` desde la 4.3.1. Consulta [Recuperación](/recovery).

### ¿Puedo añadir mi propia sección? {#can-i-add-my-own-section}

Sí. La licencia MIT te permite hacer un fork, editar y redistribuir tus cambios. Si quieres una función en la versión principal, abre una incidencia o un PR que describa el caso de uso.

### ¿Funciona en Linux o Windows? {#does-it-work-on-linux-or-windows}

No, y no hay planes de adaptarla. El script lee rutas propias de macOS y llama a `tmutil`, `xcrun`, `dscacheutil`, `mDNSResponder`, `launchctl` y `osascript`. Se niega a arrancar en una plataforma que no sea Darwin antes que hacer algo impredecible.

## Privacidad y confianza {#privacy-and-trust}

### ¿Recogen telemetría? {#do-you-collect-any-telemetry}

Ninguna. El script **no hace llamadas de red de forma predeterminada**. El lanzador de Node solo inicia bash: sin analítica, sin informes de fallos, sin contactar con ningún servidor. Los registros e informes se quedan en tu equipo, en `~/.macleanup/`.

La única excepción es opcional: `--check-update` hace un solo `GET` sin autenticar a `https://registry.npmjs.org/macleanup/latest` para comparar versiones. No envía rutas de limpieza ni informes; npm recibe igualmente los datos normales de una solicitud, como tu dirección IP.

`--feedback` y `--report-issue` abren tu cliente de correo o una incidencia de GitHub ya rellenada para que **tú** la revises y la envíes. Nada se envía solo.

### ¿Qué ejecuta en realidad `npx macleanup`? {#what-does-npx-macleanup-actually-run}

npm descarga el paquete publicado en su caché y ejecuta `bin/macleanup.js`, un pequeño lanzador de Node que inicia el `macleanup.sh` incluido mediante `bash`. npm recupera la caché después.

Tus registros e informes se escriben en `~/.macleanup/` y **nunca están dentro de la caché**, así que siguen ahí.

### ¿Puedo leer el código antes de ejecutarla? {#can-i-read-the-source-before-running-it}

Sí, y deberías. Toda la herramienta son dos archivos: `macleanup.sh` (bash sencillo) y `bin/macleanup.js` (un lanzador corto de Node). Sin paso de compilación, sin minificación, sin binario incluido.

```bash
git clone https://github.com/aoneahsan/macleanup.git
cd macleanup && less macleanup.sh
```

### ¿Por qué un solo archivo y no `brew install`? {#why-one-file-instead-of-brew-install}

Con un solo archivo no hay curl-pipe-bash, ni claves de firma que vigilar, ni un tap de Homebrew en el que confiar, y puedes leer cada línea antes de ejecutarla. Déjalo en `~/bin/` y listo.

### ¿Es de código abierto? {#is-it-open-source}

Sí, con **licencia MIT**. Puedes usarla, copiarla, modificarla, fusionarla, publicarla, distribuirla, sublicenciarla y venderla, siempre que se conserven los avisos de copyright y de licencia. Se ofrece **tal cual, sin garantía**, y el autor **no es responsable** de la pérdida de datos derivada de su uso.

### ¿Dónde informo de un problema de seguridad? {#where-do-i-report-a-security-issue}

En privado, a **aoneahsan@gmail.com**, no en una incidencia pública. Cuentan un path traversal, un `rm -rf` no previsto o una posible filtración de datos.

## En la práctica {#practical}

### ¿Cuánto espacio liberará? {#how-much-space-will-it-free}

No se puede saber de antemano, y cualquier cifra concreta aquí sería inventada. Averígualo en tu equipo:

```bash
macleanup --dry-run --all          # calcula el espacio que liberaría
macleanup --profile audit          # informa de a dónde se fue de verdad el espacio
```

Los equipos con años de DerivedData de Xcode o decenas de `node_modules` antiguos suelen recuperar más; uno recién estrenado puede no ver casi nada.

### ¿Cada cuánto conviene ejecutarla? {#how-often-should-i-run-it}

La herramienta no necesita ningún calendario. Un ritmo que funciona:

| Frecuencia | Comando |
|---|---|
| Semanal | `macleanup --profile minimal --yes` |
| Mensual | `macleanup --profile dev --dry-run`, y después ejecuta lo que te parezca bien |
| Cuando falta espacio | `macleanup --profile audit`, lee los informes y decide |

Si la ejecutas más a menudo, los 100 días predeterminados casi nunca encuentran nada. Bájalos en `~/.macleanuprc`: consulta [Configuración](/reference/configuration).

### ¿Puedo ejecutarla desde cron o launchd? {#can-i-run-it-from-cron-or-launchd}

Sí. Valida antes el comando con `--dry-run` y automatiza después la forma verificada:

```bash
macleanup --all --yes --quiet --notify
```

`--json` da un resumen legible por máquinas para CI. Consulta [Recetas](/recipes).

### ¿Cómo quito macleanup por completo? {#how-do-i-remove-macleanup-completely}

```bash
macleanup --uninstall-data      # quita ~/.macleanup (pregunta antes)
npm uninstall -g macleanup        # quitar el comando
```

El orden importa: si desinstalas antes el paquete, la carpeta de datos se queda y tendrías que eliminarla a mano.

### ¿Qué nombre de comando uso? {#which-command-name-should-i-use}

`macleanup`. El paquete de npm instala un comando, `macleanup`, y `npx macleanup` y `./macleanup.sh` ejecutan el mismo script con las mismas opciones. Antes de la 5.0.0 el paquete instalaba también un segundo nombre; la 5.0.0 lo quitó. Consulta [Pasar a la 5.0](./getting-started/upgrading-to-5.md).

### ¿Cómo sé que tengo la última versión? {#how-do-i-know-i-am-on-the-latest-version}

```bash
macleanup --version
macleanup --check-update
```

## Siguiente {#next}

- [Qué se elimina](/before-you-run/what-gets-deleted): el inventario completo.
- [Solución de problemas](/troubleshooting): del síntoma a la solución.
- [Referencia de la línea de comandos](/reference/cli): todas las opciones.
