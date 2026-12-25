---
title: "Sobre macleanup y cómo contactarnos"
description: "Cómo hablar con quienes hacen macleanup: informar de un problema en GitHub, sugerir un cambio, aportar código o avisar en privado de un fallo de seguridad."
topics: [about, contact, contributing, security]
sidebar_position: 1
sidebar_label: "Quiénes somos y contacto"
keywords: [macleanup contact, macleanup support, macleanup security, macleanup contributing]
---

# Quiénes somos y contacto

macleanup lo crea y lo mantiene **el equipo de macleanup**. La línea de comandos es de código abierto con licencia MIT; la app de escritorio ejecuta ese mismo script. Quién lo empezó y por qué, con cada hito y su fecha, está en [Sobre el desarrollador](/about-developer/).

<div className="ml-author-card">

**El equipo de macleanup**

- Correo: [aoneahsan@gmail.com](mailto:aoneahsan@gmail.com)
- Incidencias: [github.com/aoneahsan/macleanup/issues](https://github.com/aoneahsan/macleanup/issues)
- Sitio web: [macleanup.aoneahsan.com](https://macleanup.aoneahsan.com)
- Más del equipo: [aoneahsan.com](https://aoneahsan.com)

</div>

## Contactar desde la terminal {#getting-in-touch-from-the-terminal}

Tres opciones que trabajan en tu equipo. Nada se envía solo: revisas cada mensaje ya rellenado antes de enviarlo.

```bash
macleanup --contact         # la tarjeta de contacto
macleanup --feedback        # abre tu cliente de correo, con el mensaje ya rellenado
macleanup --report-issue    # abre una incidencia de GitHub ya rellenada
macleanup --stats           # tu historial de ejecuciones en ~/.macleanup
```

`--report-issue` reúne la versión, la versión de macOS y el chip, la RAM, las versiones de bash y Node y la ruta del último registro, **por completo en tu equipo**. Si `pbcopy` está disponible, las últimas 50 líneas del registro quedan en el portapapeles para que las pegues en la incidencia. Nada llega a GitHub hasta que pulsas Submit.

Si una ejecución sale con un error, el script imprime una indicación que apunta a `--report-issue`, para que no tengas que recordar la opción.

## Informar de un error {#reporting-a-bug}

Abre una incidencia en [github.com/aoneahsan/macleanup/issues](https://github.com/aoneahsan/macleanup/issues), mejor con `macleanup --report-issue`, para que vayan incluidos los datos del entorno.

Un buen informe indica la versión, el comando exacto, qué esperabas, qué ocurrió y las líneas del registro que correspondan, de `~/.macleanup/logs/`.

## Informar de un problema de seguridad {#reporting-a-security-issue}

**En privado, por correo a [aoneahsan@gmail.com](mailto:aoneahsan@gmail.com)**, no en una incidencia pública. Cuentan un path traversal, un `rm -rf` no previsto o una posible filtración de datos. Consulta [SECURITY.md](https://github.com/aoneahsan/macleanup/blob/main/SECURITY.md).

Este proyecto elimina archivos, así que un aviso de seguridad puede ser también un aviso de pérdida de datos. Los dos son bienvenidos y los dos se toman en serio.

## Contribuir {#contributing}

macleanup es de código abierto con licencia MIT. Las incidencias y los pull requests son bienvenidos, aunque aceptarlos queda a criterio de quienes lo mantienen. Consulta [CONTRIBUTING.md](https://github.com/aoneahsan/macleanup/blob/main/CONTRIBUTING.md) y el [Código de conducta](https://github.com/aoneahsan/macleanup/blob/main/CODE_OF_CONDUCT.md).

Toda la herramienta son dos archivos legibles (`macleanup.sh`, en bash sencillo, y un lanzador corto de Node), así que una primera contribución no exige aprender un sistema de compilación.

## Sobre este sitio de documentación {#about-this-documentation-site}

Este sitio también es de código abierto. Si una página está equivocada, no es clara o le falta algo que necesitabas, cada una tiene al final un enlace **Editar esta página**, o puedes abrir una incidencia en [github.com/aoneahsan/macleanup-docs](https://github.com/aoneahsan/macleanup-docs/issues).

La documentación de una herramienta que elimina archivos tiene una tarea por encima de las demás: que sepas qué se va a quitar *antes* de ejecutarla. Una página que falla en eso es un error que vale la pena avisar.

## Licencia {#licence}

**MIT.** Usa, copia, modifica, fusiona, publica, distribuye, sublicencia y vende macleanup, siempre que los avisos de copyright y de licencia se conserven en todas las copias. El software se ofrece **tal cual, sin garantía**, y el equipo de macleanup **no es responsable** de ninguna pérdida de datos ni daño derivados de su uso. Texto completo: [LICENSE.md](https://github.com/aoneahsan/macleanup/blob/main/LICENSE.md).

## Apoya el proyecto {#support-the-project}

Si macleanup te ahorró tiempo, una estrella en el [repositorio de GitHub](https://github.com/aoneahsan/macleanup) y contárselo a alguien que programe en Mac es la mejor forma de dar las gracias.
