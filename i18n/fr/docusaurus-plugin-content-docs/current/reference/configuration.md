---
title: "Configurer macleanup : fichier et variables"
description: "Fixez une fois les valeurs par défaut de macleanup dans ~/.macleanuprc, placez journaux et rapports ailleurs avec des variables, et comprenez leur priorité."
topics: [reference, configuration, config-file, environment]
sidebar_position: 4
sidebar_label: "Configuration"
keywords: [macleanuprc, macleanup config file, MACLEANUP_LOGS_DIR, macleanup defaults]
---

# Configuration

**macleanup lit ses valeurs par défaut dans un fichier de configuration et deux variables d’environnement, et les options explicites de la ligne de commande l’emportent toujours.** Rien ici ne change ce que fait une section — seulement les nombres sur lesquels elle juge, et l’endroit où ses fichiers sont écrits.

## Priorité {#precedence}

```
CLI flag  >  environment variable  >  ~/.macleanuprc  >  built-in default
```

Le fichier de configuration est lu **avant** la ligne de commande ; une option que vous tapez l’emporte donc toujours sur lui.

## Le fichier de configuration {#the-config-file}

Emplacement par défaut `~/.macleanuprc`, ou l’endroit indiqué par `$MACLEANUP_RC`.

```ini
# ~/.macleanuprc
# Les lignes commençant par # sont des commentaires. Les lignes vides sont ignorées.

cache-age-days = 60
idle-days = 120
large-file-size-gb = 2
notify = true
```

### Clés reconnues {#recognised-keys}

| Clé | Type | Option équivalente |
|---|---|---|
| `cache-age-days` | entier | [`--cache-age-days`](/reference/cli#cache-age-days) |
| `idle-days` | entier | [`--idle-days`](/reference/cli#idle-days) |
| `threshold` | entier | [`--threshold`](/reference/cli#threshold) |
| `stale-build-days` | entier | [`--stale-build-days`](/reference/cli#stale-build-days) |
| `large-file-days` | entier | [`--large-file-days`](/reference/cli#large-file-days) |
| `large-file-size-gb` | entier | [`--large-file-size-gb`](/reference/cli#large-file-size-gb) |
| `scan-roots` | texte | [`--scan-roots`](/reference/cli#scan-roots) |
| `quiet` | `1` / `true` | [`--quiet`](/reference/cli#quiet) |
| `notify` | `1` / `true` | [`--notify`](/reference/cli#notify) |
| `brew-autoremove` | `1` / `true` | [`--brew-autoremove`](/reference/cli#brew-autoremove) |

Toute autre clé est ignorée.

### Comment le fichier est lu {#how-the-file-is-parsed}

Bon à savoir, puisque ce fichier influence un outil qui supprime des choses :

- Il est lu avec `read` — **jamais sourcé, jamais passé à `eval`**. Une commande de shell dans le fichier n’est pas exécutée.
- Seules les clés autorisées ci-dessus sont prises en compte.
- Une ligne mal formée produit un avertissement et est ignorée. Une ligne perdue ne peut pas bloquer l’outil.

### Ce que le fichier ne peut pas faire {#what-the-file-cannot-do}

Il n’y a pas de clé pour `--dry-run`, `--yes`, `--i-understand-deep`, `--only`, `--all` ou `--profile`. **Quelles sections s’exécutent, et si elles sont confirmées, est toujours une décision explicite en ligne de commande.** C’est voulu : un fichier de configuration ne doit jamais pouvoir transformer un aperçu en suppression.

## Variables d’environnement {#environment-variables}

| Variable | Option équivalente |
|---|---|
| `MACLEANUP_LOGS_DIR` | [`--logs-dir`](/reference/cli#logs-dir) |
| `MACLEANUP_REPORTS_DIR` | [`--reports-dir`](/reference/cli#reports-dir) |
| `MACLEANUP_RC` | Chemin du fichier de configuration (par défaut `~/.macleanuprc`) |

```bash
export MACLEANUP_LOGS_DIR=/var/log/macleanup
export MACLEANUP_REPORTS_DIR=/var/log/macleanup/reports
```

Les options de la ligne de commande l’emportent quand les deux sont définies.

## Configurations utiles {#useful-configurations}

### Un réglage prudent {#a-cautious-default}

Relevez les seuils pour ne retenir que ce qui est vraiment très ancien, et gardez un dossier de projets hors des sections d’analyse :

```ini
# ~/.macleanuprc
cache-age-days = 180
idle-days = 365
large-file-size-gb = 5
scan-roots = /Users/you/Code:/Users/you/Projects
```

### Un réglage pour nettoyer souvent {#a-frequent-cleaner-default}

Si vous balayez chaque semaine, les 100 jours par défaut ne retiennent presque rien :

```ini
# ~/.macleanuprc
cache-age-days = 30
idle-days = 60
stale-build-days = 45
notify = true
```

### Une configuration par projet {#a-per-project-config}

`MACLEANUP_RC` permet à un dépôt d’avoir ses propres réglages sans toucher à votre dossier personnel :

```bash
MACLEANUP_RC=./tools/macleanup.rc macleanup --only 23 --dry-run
```

## Vérifier ce qui s’applique {#verify-what-is-in-effect}

`--help` affiche l’aide intégrée **avec les valeurs par défaut de votre configuration du moment** ; c’est donc le moyen le plus rapide de confirmer que le fichier a été lu :

```bash
macleanup --help
```

Si une valeur semble fausse, cherchez dans l’environnement de votre shell un `MACLEANUP_RC` qui pointe ailleurs que prévu :

```bash
echo "${MACLEANUP_RC:-~/.macleanuprc}"
```

## Suite {#next}

- [Référence de la ligne de commande](/reference/cli) — toutes les options que ces clés reflètent.
- [Rapports et journaux](/reference/reports-and-logs) — ce que contiennent les dossiers.
- [Recettes](/recipes) — des commandes qui combinent configuration et options.
