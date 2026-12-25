---
title: "Recettes macleanup : commandes par but"
description: "Des commandes macleanup à copier, classées par but : récupérer l’espace du développement, examiner d’abord, bien désinstaller une app, automatiser un balayage."
topics: [recipes, examples, cookbook, cli]
sidebar_position: 4
sidebar_label: "Recettes"
keywords: [macleanup examples, free disk space mac command, delete old node_modules, mac cleanup cron]
---

# Recettes

**Des commandes qui marchent, regroupées selon ce que vous cherchez à faire.** Chaque recette qui peut supprimer est d’abord montrée avec `--dry-run`. Retirez `--dry-run` quand l’aperçu vous convient — le reste de la commande ne change pas.

Remplacez librement par `npx macleanup`, `macleanup` ou `./macleanup.sh` ; les options sont les mêmes.

## Savoir où est passé l’espace {#find-out-where-the-space-went}

```bash
# Examen complet en lecture seule — écrit des fichiers .txt à lire tranquillement
macleanup --profile audit --dry-run
open ~/.macleanup/reports/

# Utilisation par dossier pour $HOME et ~/Library
macleanup --only 26

# Tous les fichiers ≥ 500 Mo sous $HOME, sans filtre d’âge
macleanup --only 18

# Santé du système et ce qui tourne en ce moment
macleanup --only 0
```

Commencez ici. Savoir quel dossier contient 40 Go vaut en général mieux que nettoyer à l’aveugle.

## Récupérer l’espace disque du développement {#reclaim-developer-disk-space}

```bash
# Aperçu de tout l’ensemble de développement
macleanup --profile dev --dry-run

# Caches de développement et nettoyage de Docker ; les volumes Docker ont une question à part
macleanup --only "1,2,3,4" --dry-run

# Xcode seul : DerivedData, DeviceSupport, restes de simulateurs
macleanup --only 1 --dry-run

# Caches des gestionnaires de paquets avec un seuil d’âge plus serré
macleanup --only 3 --cache-age-days 30 --dry-run

# Docker : conteneurs, images et cache de compilation ; les volumes demandent un yes interactif à part
macleanup --only 4 --dry-run
```

## Balayer les anciens dossiers de compilation {#sweep-stale-build-directories}

La section 23 supprime définitivement. Faites l’aperçu, protégez ce qui compte, puis exécutez.

```bash
# Tous les dossiers du genre node_modules non touchés depuis 90 jours ou plus
macleanup --only 23 --stale-build-days 90 --dry-run

# Indiquez-lui les vrais dossiers de vos projets
macleanup --only 23 --scan-roots "$HOME/repos:$HOME/code" --dry-run

# Protéger des dossiers précis — l’option peut être répétée
macleanup --only 23 \
  --exclude-path "$HOME/Code/active-client" \
  --exclude-path "$HOME/Code/side-project" \
  --stale-build-days 120 --dry-run
```

:::warning[Réinstallable ne veut pas dire garanti]
Un `node_modules` supprimé ne revient que tant que le lockfile se résout et que le registre fournit encore ces versions. Pour un dépôt que vous livrez en ce moment, protégez-le avec `--exclude-path`.
:::

## Trouver les gros fichiers dormants {#find-big-dormant-files}

```bash
# 2 Go ou plus, non touchés depuis 180 jours
macleanup --only 24 --large-file-size-gb 2 --large-file-days 180 --dry-run

# 5 Go ou plus, non touchés depuis un an
macleanup --only 24 --large-file-size-gb 5 --large-file-days 365 --dry-run
```

La section 24 demande que l’atime **et** le mtime soient plus anciens que le seuil. Un fichier ouvert récemment n’est pas signalé, même si vous ne l’avez pas modifié depuis des années. Si un fichier attendu manque à la liste, baissez le seuil ou utilisez la section 18, qui n’a pas de filtre d’âge.

Les fichiers sélectionnés vont dans la **Corbeille** ; ils sont donc récupérables tant que vous ne la videz pas.

## Désinstaller les apps que vous n’utilisez plus {#uninstall-apps-you-no-longer-use}

```bash
# Quelles apps sont inutilisées depuis 60 jours ou plus ?
macleanup --only 21 --threshold 60 --dry-run

# Un an ou plus
macleanup --only 21 --threshold 365 --dry-run

# Vérifier et choisir en interactif (recommandé)
macleanup --only 21 --threshold 180
```

L’exécution interactive accepte la sélection multiple — `all`, `1,3,5-7,12` ou `none`. Les apps et leurs données associées vont dans la Corbeille.

:::danger[Désinstallation sans surveillance]
`macleanup --only 21 --yes --i-understand-deep` place **toutes** les apps inutilisées dans la Corbeille sans autre question. L’aperçu d’abord, toujours.
:::

## Vider les caches sans perdre de réglages {#clear-caches-without-losing-settings}

```bash
# Toutes les couches de cache
macleanup --profile cache-only --dry-run

# Caches de navigateurs seulement — historique, identifiants et favoris ne sont pas touchés
macleanup --only 19

# Caches de l’utilisateur, en ignorant tout ce qui demande sudo
macleanup --only 5 --no-sudo
```

## Avant de réinstaller Xcode {#pre-flight-before-reinstalling-xcode}

```bash
macleanup --only "1,17" --dry-run
```

La section 1 retire DerivedData et les restes de simulateurs ; la section 17 propose les archives Xcode à vérifier.

:::note[Les archives contiennent vos dSYM]
Supprimer l’archive d’une version déjà livrée veut dire que ses rapports de plantage ne pourront plus être symbolisés. Gardez les archives des versions en service.
:::

## Contrôler les éléments d’ouverture {#audit-login-items}

```bash
macleanup --only 25
```

Trouve les LaunchAgents et LaunchDaemons dont la cible n’existe plus — une cause fréquente d’ouvertures de session lentes et de processus d’arrière-plan mystérieux. sudo n’est nécessaire que si vous choisissez de supprimer quelque chose sous `/Library/`. En mode par lot, la commande ci-dessus signale les candidats sans les supprimer. Les supprimer sans surveillance demande à la fois `--yes` et `--i-understand-deep` et sélectionne tous les candidats ; faites donc d’abord un aperçu avec `--dry-run`.

## Automatiser un balayage régulier {#automate-a-routine-sweep}

Validez la commande exacte avec `--dry-run` avant qu’elle s’exécute une seule fois sans surveillance.

```bash
# Étape 1 — vérifier
macleanup --all --dry-run

# Étape 2 — automatiser la commande vérifiée
macleanup --all --yes --quiet --notify
```

Une tâche `launchd` hebdomadaire, avec l’installation globale :

```bash
# ~/Library/LaunchAgents/com.aoneahsan.macleanup.plist exécute ceci :
/usr/local/bin/macleanup --all --yes --quiet --no-reports
```

`--all` n’est que le lot sûr et ne contient jamais les sections profondes — exactement ce qu’on veut d’une tâche sans surveillance.

## Scripts avec JSON {#scripting-with-json}

```bash
# Seulement le nombre de Ko libérés
macleanup --all --yes --json | jq .freed_kb

# L’espace libéré et les sections exécutées
macleanup --only 3,5 --yes --json | jq '{freed: .freed_kb, sections: .sections_done}'

# Mettre une étape de CI en échec si rien n’a été récupéré
test "$(macleanup --all --yes --json | jq .freed_kb)" -gt 0
```

`--json` implique `--quiet` et envoie tout sauf l’unique objet JSON vers stderr ; stdout reste donc propre pour un pipe.

## Enregistrer un aperçu pour le relire {#save-a-preview-for-review}

```bash
macleanup --profile deep --dry-run --no-color > ~/Desktop/macleanup-preview.txt
```

`--no-color` retire les codes ANSI pour que le fichier soit lisible dans n’importe quel éditeur.

## Entretien des fichiers de macleanup {#housekeeping}

```bash
macleanup --stats                        # ce qu’il y a dans ~/.macleanup
macleanup --prune-history 30 --dry-run   # aperçu d’un tri à 30 jours
macleanup --prune-history 30             # faire le tri
macleanup --uninstall-data               # supprimer entièrement ~/.macleanup
macleanup --check-update                 # une version plus récente est-elle publiée ?
```

## Le grand nettoyage mensuel {#the-heavy-monthly-clean}

```bash
# 1. D’abord un instantané
tmutil snapshot

# 2. L’aperçu
macleanup --profile deep --dry-run

# 3. L’exécution, sans les sections que vous voulez garder en main
macleanup --profile deep --exclude 17,23 --yes
```

## Suite {#next}

- [Référence de la ligne de commande](/reference/cli) — toutes les options utilisées ci-dessus.
- [Les 28 sections](/reference/sections) — ce que fait chaque numéro.
- [Profils](/reference/profiles) — les ensembles derrière `--profile`.
