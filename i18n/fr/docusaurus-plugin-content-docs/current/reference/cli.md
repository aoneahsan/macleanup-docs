---
title: "Ligne de commande : toutes les options de macleanup"
description: "Toutes les options de macleanup : sélection, confirmation, seuils, sortie et historique, avec valeur par défaut, exemple et codes de sortie."
topics: [reference, cli, flags, options]
sidebar_position: 1
sidebar_label: "Référence de la ligne de commande"
keywords: [macleanup flags, macleanup options, macleanup cli reference, dry-run, only, profile]
---

# Référence de la ligne de commande

**Toutes les options acceptées par macleanup, ce qu’elles font et quand les utiliser.** Le jeu d’options est le même quelle que soit la façon de lancer l’outil — `npx macleanup`, le binaire global `macleanup` et `./macleanup.sh` lisent tous les mêmes arguments.

```
macleanup [options]
```

Sans option, macleanup affiche un message de bienvenue unique (première exécution sur une machine) puis ouvre le menu interactif, où vous choisissez une section à la fois, avec une confirmation avant chaque opération de suppression.

Les formes `--flag value` et `--flag=value` sont acceptées toutes les deux (la forme `=` depuis la 4.5.1).

## En un coup d’œil {#at-a-glance}

| Option | Type | Par défaut | Rôle |
|---|---|---|---|
| `--all` | bascule | non | Exécuter toutes les sections sûres par lot |
| `--only "L"` | texte | — | Exécuter seulement les sections listées |
| `--exclude "L"` | texte | — | Ignorer les sections listées |
| `--profile NAME` | texte | — | Exécuter un ensemble nommé |
| `--yes`, `-y` | bascule | non | Répondre oui aux questions `[y/N]` |
| `--i-understand-deep` | bascule | non | Avec `--yes`, autorise en mode par lot les sections profondes (6, 10, 11, 14, 21, 24) et la suppression de la section 25 |
| `--dry-run` | bascule | non | Aperçu sans suppression |
| `--no-sudo` | bascule | non | Ignorer toutes les sections sudo |
| `--quiet` | bascule | non | Taire les messages d’information |
| `--json` | bascule | non | Résumé de l’exécution en une ligne JSON sur stdout (implique `--quiet`) |
| `--json-events` | bascule | non | Flux d’événements NDJSON sur stdout (implique `--quiet` ; 5.1.0+) |
| `--no-color` | bascule | auto | Désactiver les couleurs ANSI |
| `--notify` | bascule | non | Notification macOS à la fin |
| `--check-update` | bascule | non | Demander à npm s’il existe une version plus récente |
| `--brew-autoremove` | bascule | non | Autoriser `brew autoremove` dans la section 3 |
| `--threshold N` | entier | 100 | Jours d’inactivité pour les « apps inutilisées » (section 21) |
| `--cache-age-days N` | entier | 100 | Seuil d’âge des caches (sections 1, 2, 3) |
| `--idle-days N` | entier | 100 | Seuil d’inactivité — barrière de suppression (12, 23), mise en évidence (16, 17) |
| `--stale-build-days N` | entier | 100 | Âge des anciens fichiers de compilation (section 23) |
| `--large-file-days N` | entier | 100 | Âge des fichiers volumineux inutilisés (section 24) |
| `--large-file-size-gb N` | entier | 1 | Taille minimale d’un fichier volumineux, en Go (section 24) |
| `--scan-roots "P1:P2"` | texte | auto | Dossiers d’analyse des sections 23 et 24 |
| `--exclude-path PATH` | texte, répétable | — | Ne jamais toucher à PATH ni à ce qu’il contient, dans aucune section (5.1.0+ ; avant, sections 23 / 24) |
| `--archive-path PATH` | texte, répétable | — | Archiver PATH dans `~/.macleanup/archives/` avant sa suppression (5.1.0+) |
| `--logs-dir PATH` | texte | `~/.macleanup/logs` | Dossier permanent des journaux |
| `--reports-dir PATH` | texte | `~/.macleanup/reports` | Dossier permanent des rapports |
| `--no-reports` | bascule | non | Ne pas écrire les rapports des sections |
| `--cleanup-logs-on-finish` | bascule | non | Supprimer le journal de cette exécution en sortant |
| `--list` | bascule | non | Lister les sections et se terminer |
| `--version`, `-V` | bascule | non | Afficher la version et se terminer |
| `--contact` | bascule | non | Afficher la carte de contact de l’auteur |
| `--feedback` | bascule | non | Ouvrir la messagerie avec un message prérempli |
| `--report-issue`, `--report-bug` | bascule | non | Ouvrir une issue GitHub préremplie |
| `--stats` | bascule | non | Afficher l’historique des exécutions sous `~/.macleanup` |
| `--prune-history [N]` | entier | 90 | Supprimer les journaux et rapports de plus de N jours |
| `--uninstall-data` | bascule | non | Supprimer tout le dossier `~/.macleanup` |
| `-h`, `--help` | bascule | non | Afficher l’aide et se terminer |

## Sélection — ce qui s’exécute {#selection--what-runs}

### `--all` {#all}

Exécuter le **lot sûr** sans question à chaque section. Le lot sûr, c’est exactement :

```
0  3  5  7  8  9  15  18  22  26
```

Caches, journaux, fichiers temporaires et rapports en lecture seule. Rien d’autre.

**`--all` ne sélectionne jamais les sections profondes — pas même `--all --yes`.** Pour exécuter sans surveillance les sections 6, 10, 11, 14, 21 ou 24, sélectionnez-les explicitement et passez à la fois `--yes` et [`--i-understand-deep`](#i-understand-deep).

```bash
macleanup --all             # lot sûr, mode par lot
macleanup --all --yes       # lot sûr sans surveillance
macleanup --all --dry-run   # son aperçu
```

:::note[La section 13 a quitté le lot sûr dans la 4.5.0]
Elle exécutait `sudo periodic` sans surveillance, ce qui est un entretien privilégié du système et non un nettoyage de caches. Lancez-la depuis le menu ou avec `--only 13`.
:::

### `--only "L"` {#only}

Exécuter **seulement** les sections listées. `L` est une liste de numéros de 0 à 27 séparés par des virgules. Les espaces ne gênent pas ; les numéros hors intervalle sont ignorés.

```bash
macleanup --only 5                        # une seule section
macleanup --only "1,2,3,4"                # les quatre sections de caches de développement
macleanup --only 23 --stale-build-days 90 --dry-run
```

### `--exclude "L"` {#exclude}

Ignorer les sections listées. S’applique **par-dessus** `--all`, `--only` ou `--profile`.

```bash
macleanup --profile deep --exclude 14      # profil deep, sans celle qui demande un redémarrage
macleanup --all --exclude "10,11"
```

### `--profile NAME` {#profile}

Exécuter un ensemble nommé : `dev`, `minimal`, `cache-only`, `deep` ou `audit`. Combinez avec `--exclude` pour en retirer. En détail : [Profils](/reference/profiles).

```bash
macleanup --profile dev --dry-run
macleanup --profile deep --exclude 14,17 --yes
```

## Confirmation et comportement {#confirmation-and-behaviour}

### `--yes`, `-y` {#yes}

Répond oui aux questions `[y/N]`. Combinez avec `--all` pour un nettoyage sûr entièrement sans surveillance. La confirmation par `yes` saisi de la section 14 n’est **pas** concernée — cette barrière est indépendante.

`--yes` seul n’active **jamais** les sections profondes. `--only 21 --yes` est refusé en mode par lot ; l’outil avertit et ignore la section.

```bash
macleanup --all --yes                          # lot sûr sans surveillance
macleanup --only 21 --yes --dry-run            # aperçu seulement
macleanup --only 21 --yes --i-understand-deep  # désinstalle vraiment les apps inutilisées
```

### `--i-understand-deep` {#i-understand-deep}

Nécessaire **en plus de `--yes`** pour que les sections les plus profondes s’exécutent sans surveillance avec `--only` ou un profil qui les contient. `--all` ne les sélectionne jamais. Les sections protégées :

| Section | Ce qu’elle fait |
|---|---|
| 6 | Caches du système effacés en root |
| 10 | Vider la Corbeille, y compris celle des volumes externes |
| 11 | Instantanés locaux de Time Machine supprimés |
| 14 | Effacement profond de `/private/var/folders` |
| 21 | Désinstallation d’apps avec leurs données associées |
| 24 | Fichiers volumineux et anciens placés dans la Corbeille |

Sans elle, ces sections sont refusées en mode par lot : un numéro de section mal tapé ne peut donc pas déclencher une opération irréversible. Les aperçus avec `--dry-run` sont toujours permis.

La section 25 s’exécute tout de même comme rapport en mode par lot sans cette option. Pour supprimer sans surveillance ses anciens éléments de démarrage candidats, donnez à la fois `--yes` et `--i-understand-deep` ; cela sélectionne tous les candidats.

```bash
macleanup --only 14 --yes --i-understand-deep
macleanup --profile deep --yes --i-understand-deep
```

:::danger[`--only 21 --yes --i-understand-deep` désinstalle sans demander]
Cette combinaison place dans la Corbeille **toutes** les apps inutilisées au-delà de `--threshold`, sans autre question. Lisez [Section 21](/reference/sections#section-21) avant de la lancer sur une machine dont vous dépendez.
:::

### `--dry-run` {#dry-run}

Montrer ce qui **serait** nettoyé, sans rien supprimer. Chaque fonction de suppression vérifie l’option et affiche `[dry-run] …` au lieu d’agir. Se combine avec toutes les autres options et l’emporte toujours.

Depuis la 4.6.1, une simulation estime aussi l’espace qui serait libéré. Depuis la 4.6.0, elle n’essaie jamais d’obtenir des privilèges : l’aperçu d’une section sudo ne demande donc pas de mot de passe.

```bash
macleanup --dry-run --all
macleanup --only 23 --dry-run
```

Voir [L’aperçu avec `--dry-run`](/before-you-run/dry-run).

### `--no-sudo` {#no-sudo}

Ignorer toutes les sections qui ont besoin de sudo — utile sans droits d’administrateur, ou pour vérifier ce que les sections sans privilèges obtiennent seules.

Sections sudo : 6, 7 (journaux du système), 9 (mises à jour du système), 11, 13, 14, 20, 25 (LaunchAgents du système), 27 (seulement le nettoyage facultatif du cache des polices du système).

```bash
macleanup --all --no-sudo
```

### `--quiet` {#quiet}

Taire les lignes `info` et `note` ; les erreurs et avertissements s’affichent toujours. Idéal avec `--all --yes` pour la sortie de cron.

### `--json` {#json-output}

Émettre un **résumé de l’exécution en une ligne JSON** sur stdout. Toute autre sortie — le résumé pour l’œil humain, les journaux, les avertissements — va vers stderr ; stdout ne contient donc que l’objet. Implique `--quiet`.

```json
{
  "tool": "macleanup",
  "version": "5.0.0",
  "dry_run": false,
  "freed_kb": 1048576,
  "disk_free_delta_kb": 1310720,
  "elapsed_s": 42,
  "sections_done": [3, 5, 7],
  "reports": ["/Users/you/.macleanup/reports/orphans-2026-06-08.txt"],
  "log_file": "/Users/you/.macleanup/logs/macleanup-2026-06-08.log"
}
```

| Champ | Signification |
|---|---|
| `freed_kb` | Total des Ko libérés et comptés pendant cette exécution (une estimation avec `--dry-run`) |
| `disk_free_delta_kb` | Variation de l’espace libre sur `/`, ramenée à ≥ 0 |
| `sections_done` | Numéros des sections terminées |
| `reports` | Fichiers de rapport écrits **par cette exécution** (depuis la 4.6.1, il ne liste plus les anciens fichiers du même dossier) |

```bash
macleanup --all --yes --json | jq .freed_kb
```

### `--json-events` {#json-events}

Transmet un objet JSON par ligne sur stdout pendant l’exécution : `plan`, `disk`, `section_start`, `item`, `progress`, `section_result`, `error`, et `summary` en dernier. La sortie pour l’œil humain va vers stderr. Il faut `--only`, `--profile` ou `--all`, et elle ne se combine pas avec `--json`. Implique `--quiet`. Depuis la 5.1.0. Le schéma complet et ses codes de sortie : [Flux d’événements JSON](/reference/json-events).

```bash
macleanup --dry-run --all --json-events | jq -c 'select(.type=="section_result")'
```

### `--no-color` {#no-color}

Désactiver les couleurs ANSI. Elles le sont déjà automatiquement hors d’un TTY ; l’option sert donc surtout avec `less -R` ou pour enregistrer la sortie dans un fichier.

### `--notify` {#notify}

Afficher une notification macOS à la fin de l’exécution, avec `osascript`. Ne fait rien, sans message, si `osascript` n’est pas disponible.

### `--check-update` {#check-update}

Interroger le registre npm public sur la dernière version publiée. Affiche une ligne étiquetée : `[ OK ]` si vous êtes à jour, `[WARN]` avec le conseil de mise à niveau s’il existe une version plus récente, et rien en cas de panne réseau (délai de connexion de 4 secondes, 6 secondes au total ; l’exécution n’est jamais bloquée).

C’est le **seul** appel réseau sortant que le script peut faire, il est strictement facultatif, et **aucune donnée d’utilisateur n’est envoyée** — un unique `GET` non authentifié vers `https://registry.npmjs.org/macleanup/latest`.

### `--brew-autoremove` {#brew-autoremove}

Exécuter `brew autoremove` dans la section 3. **Désactivé par défaut depuis la 4.3.1**, car il peut désinstaller des formules installées comme dépendances et jugées désormais inutilisées — en pratique `node`, `python` ou `openssl` — et casser sans bruit tous les outils globaux qui en dépendaient. Ne l’activez qu’avec une installation brew bien tenue. Voir [Récupération](/recovery).

## Seuils — ce qui compte comme « ancien » {#thresholds--what-counts-as-old}

Les valeurs par défaut sont volontairement prudentes, à 100 jours. Toutes les vérifications d’âge regardent `atime` **et** `mtime` ; un fichier que vous avez simplement ouvert récemment survit donc.

### `--threshold N` {#threshold}

Nombre de jours d’inactivité pour qu’une app soit signalée dans la section 21. Par défaut `100`. La détection utilise cinq signes par ordre de priorité — `kMDItemLastUsedDate` de Spotlight, mtime de Saved Application State, mtime du Container, mtime du plist de Preferences, `kMDItemUseCount` de Spotlight. Les apps **sans signe exploitable sont ignorées** : l’outil en signale volontairement trop peu pour éviter les faux positifs.

### `--cache-age-days N` {#cache-age-days}

Âge de nettoyage des caches pour les sections 1, 2 et 3. Par défaut `100`. Un fichier n’est supprimé que si son atime **et** son mtime datent d’au moins N jours. `0` désactive le filtre — effacement complet.

```bash
macleanup --only 3 --cache-age-days 30
macleanup --only 3 --cache-age-days 0     # effacement complet
```

### `--idle-days N` {#idle-days}

Le seuil d’inactivité général pour tout ce qui n’est pas du cache, avec deux rôles distincts :

- **Barrière de suppression** dans les sections 12 et 23 — un élément n’est supprimé que s’il n’est utilisé par aucun outil installé **et** n’a pas été touché depuis ≥ N jours. C’est la [règle des deux conditions](/before-you-run/safety-model#the-two-condition-rule).
- **Mise en évidence seulement** dans les sections 16 et 17 — les éléments inactifs depuis ≥ N jours portent la mention `[idle ≥Nd]`, les récents `(recent)`. Il n’y a pas de barrière de suppression ; les deux sections sont interactives et suppriment ce que vous confirmez.

Par défaut `100`. Dans les sections à barrière, `0` désactive la seconde condition.

### `--stale-build-days N` {#stale-build-days}

Seuil d’âge des anciens fichiers de compilation dans la section 23 — `node_modules`, `vendor`, `dist`, `.next`, `target`, `Pods` et similaires. Se rabat sur `--idle-days`. Par défaut `100`.

### `--large-file-days N` {#large-file-days}

Seuil d’âge des fichiers volumineux inutilisés dans la section 24. Par défaut `100`. atime et mtime doivent tous deux dater d’au moins N jours.

### `--large-file-size-gb N` {#large-file-size-gb}

Taille minimale en Go pour l’analyse de la section 24. Par défaut `1`. Des valeurs plus petites font apparaître plus de candidats et ralentissent l’analyse.

### `--scan-roots "P1:P2:…"` {#scan-roots}

Remplacer les dossiers d’analyse détectés automatiquement pour les sections 23 et 24. Chemins absolus séparés par des deux-points.

Ordre de détection automatique : `~/Projects`, `~/projects`, `~/Code`, `~/code`, `~/Developer`, `~/dev`, `~/repos`, `~/work`, `~/Work`, `~/Documents`, `~/Desktop`, `~/Downloads`.

Si aucun n’existe et que `--scan-roots` n’est pas donnée, la section 23 **s’arrête sur une erreur et en demande un**. Elle ne se rabat pas en silence sur l’analyse de tout `$HOME` — c’était le [bug de la v4.3.0](/recovery).

```bash
macleanup --only 23 --scan-roots "$HOME/repos:$HOME/code" --dry-run
```

### `--exclude-path PATH` {#exclude-path}

Ne jamais toucher à `PATH` **ni à ce qu’il contient**. Depuis la 5.1.0, chaque suppression et chaque mise à la Corbeille de toutes les sections la respecte ; avant la 5.1.0, seules les sections d’analyse 23 et 24 le faisaient. Répétable — donnez-la une fois par dossier à protéger. Appliquée comme une protection du chemin exact et de tout son contenu, en plus de la protection `CRITICAL_HOME_DIRS` toujours active.

```bash
macleanup --only 23 \
  --exclude-path "$HOME/Code/active-project" \
  --exclude-path "$HOME/Code/client-work" --dry-run
```

### `--archive-path PATH` {#archive-path}

Avant que `PATH` (ou quoi que ce soit dedans) soit supprimé ou placé dans la Corbeille, macleanup l’écrit dans une archive gzip dans `~/.macleanup/archives/`, nommée `<date>-<name>.tar.gz`. Le dossier est en mode 700 et chaque archive en mode 600, car une archive peut contenir des réglages, des sessions ou des clés. Si l’archive ne peut pas être écrite, `PATH` reste en place. Répétable. Dans une simulation, elle indique seulement ce qu’elle archiverait. Depuis la 5.1.0.

```bash
macleanup --only 12 \
  --archive-path "$HOME/Library/Application Support/SomeApp" --dry-run
```

## Sortie et conservation {#output-and-persistence}

### `--logs-dir PATH` {#logs-dir}

Dossier permanent des journaux. Par défaut `$HOME/.macleanup/logs`. Le journal du jour est `macleanup-YYYY-MM-DD.log`. Variable d’environnement : `MACLEANUP_LOGS_DIR`.

### `--reports-dir PATH` {#reports-dir}

Dossier permanent des rapports. Par défaut `$HOME/.macleanup/reports`. Variable d’environnement : `MACLEANUP_REPORTS_DIR`. Voir [Rapports et journaux](/reference/reports-and-logs).

### `--no-reports` {#no-reports}

Ne pas écrire les rapports `.txt` des sections. Le journal de session est tout de même écrit.

### `--cleanup-logs-on-finish` {#cleanup-logs-on-finish}

Supprimer le journal de cette exécution en sortant. Par défaut, tous les journaux sont conservés — un par jour, d’environ 50 Ko chacun.

## Commandes d’information {#informational-commands}

Chacune affiche son texte et se termine sans ouvrir le menu.

### `--list` {#list}

Afficher le numéro et le nom de chaque section. Le catalogue va de 0 à 27 (28 sections). La section 27 n’existe que par le menu ou `--only` et ne fait pas partie du lot sûr de `--all`.

### `--version`, `-V` {#version}

Afficher la version et se terminer.

### `--contact` {#contact}

Afficher la carte de contact de l’auteur — e-mail, site web, LinkedIn, GitHub, dépôt, npm.

### `--feedback` {#feedback}

Ouvrir votre messagerie avec un message prérempli pour l’auteur. L’objet se remplit tout seul ; le texte contient votre version de macOS. **Rien n’est envoyé automatiquement** — vous relisez et appuyez sur Envoyer. Affiche simplement l’adresse si `open` n’est pas disponible.

### `--report-issue` {#report-issue}

Alias `--report-bug`. Ouvre une issue GitHub préremplie avec la version de macleanup, la version de macOS et la puce, la RAM, les versions de bash et de Node, et le chemin du journal le plus récent. Les informations sur l’environnement sont recueillies **entièrement sur votre machine** ; rien n’est transmis tant que vous ne cliquez pas sur Submit sur github.com. Si `pbcopy` est disponible, les 50 dernières lignes du journal sont copiées dans votre presse-papiers.

### `--stats` {#stats}

Un résumé en lecture seule de `~/.macleanup/` : emplacement du dossier, nombre et taille des journaux, journal le plus ancien et le plus récent, nombre et taille des rapports, les 8 rapports les plus récents.

### `--prune-history [N]` {#prune-history}

Supprimer les journaux et rapports de plus de N jours des deux sous-dossiers de `~/.macleanup`. `N` vaut `90` par défaut. Respecte `--dry-run`.

```bash
macleanup --prune-history 30 --dry-run
macleanup --prune-history
```

### `--uninstall-data` {#uninstall-data}

Supprimer tout le dossier `~/.macleanup` — journaux, rapports et repère de première exécution — après la saisie exacte de `yes`. Respecte `--dry-run`.

### `-h`, `--help` {#help}

Afficher l’aide intégrée, avec les valeurs par défaut de votre configuration du moment.

## Codes de sortie {#exit-codes}

| Code | Signification |
|---|---|
| `0` | Exécution terminée, ou commande d’information achevée normalement |
| `1` | Vérification de la plateforme en échec — pas macOS, ou bash trop ancien |
| `2` | Erreur dans la ligne de commande — option incorrecte, argument manquant, profil inconnu |
| `127` | Le lanceur Node n’a pas pu démarrer `bash` |
| signal | Le signal même qu’il a reçu, renvoyé (Ctrl+C, SIGTERM, …) |

`--json-events` a ses propres codes — `0`, `1` quand une section a échoué, `2`, et `130` en cas d’interruption. Voir [Flux d’événements JSON](/reference/json-events#exit-codes).

`SIGINT`, `SIGTERM`, `SIGHUP` et `SIGQUIT` passent du lanceur Node au processus bash enfant ; Ctrl+C dans `npx` arrête donc proprement le script.

## Combinaisons courantes {#common-compounds}

| But | Options |
|---|---|
| Aperçu du lot sûr | `--dry-run --all` |
| Cron / launchd sans surveillance | `--all --yes --quiet --notify` |
| Examen en lecture seule | `--profile audit --dry-run` |
| Caches de développement seulement | `--profile dev --cache-age-days 60 --yes` |
| Anciens `node_modules` seulement | `--only 23 --stale-build-days 90 --dry-run` |
| Gros fichiers dormants seulement | `--only 24 --large-file-size-gb 5 --large-file-days 180 --dry-run` |
| Ignorer tout ce qui demande sudo | `--all --no-sudo` |
| Grand balayage, sans la section à redémarrage | `--profile deep --exclude 14 --yes` |

## Suite {#next}

- [Les 28 sections](/reference/sections) — ce que fait chaque numéro.
- [Profils](/reference/profiles) — les cinq ensembles en détail.
- [Configuration](/reference/configuration) — le fichier de configuration et les variables d’environnement.
- [Flux d’événements JSON](/reference/json-events) — le schéma de `--json-events`.
- [Recettes](/recipes) — des commandes toutes prêtes, par but.
