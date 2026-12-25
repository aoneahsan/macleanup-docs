---
title: "Où macleanup écrit ses rapports et journaux"
description: "Où macleanup écrit ses journaux de session datés et les rapports de ses sections, ce que chacun contient, et comment les déplacer, les éviter ou trier les anciens."
topics: [reference, logs, artefacts, output]
sidebar_position: 5
sidebar_label: "Rapports et journaux"
keywords: [macleanup logs, macleanup report files, dot macleanup directory, prune-history]
---

# Rapports et journaux

**Chaque exécution de macleanup écrit un journal daté, et les sections qui produisent des listes écrivent aussi un fichier `.txt` daté.** Les deux se trouvent dans votre dossier personnel — jamais dans le cache npx — et restent donc après chaque exécution et après la récupération du cache qui suit.

## Où se trouvent les fichiers {#where-the-files-live}

```
~/.macleanup/
├── archives/          (5.1.0+, only with --archive-path)
│   └── <date>-<name>.tar.gz
├── logs/
│   └── macleanup-YYYY-MM-DD.log
└── reports/
    ├── orphans-YYYY-MM-DD.txt
    ├── unused-apps-YYYY-MM-DD.txt
    ├── large-files-YYYY-MM-DD.txt
    ├── stale-build-YYYY-MM-DD.txt
    ├── large-stale-YYYY-MM-DD.txt
    ├── launch-audit-YYYY-MM-DD.txt
    └── disk-usage-YYYY-MM-DD.txt
```

```bash
open ~/.macleanup/reports/
```

## Ce que contient chaque fichier {#what-each-file-holds}

| Fichier | Écrit par | Contient |
|---|---|---|
| `orphans-*.txt` | Section 12 | Données d’applications sans app parente installée ; depuis la 5.1.0, aussi les entrées qui ressemblent à des restes mais ignorées car touchées récemment, à vérifier |
| `unused-apps-*.txt` | Section 21 | Applications inutilisées depuis plus de `--threshold` jours |
| `large-files-*.txt` | Section 18 | Tout ce qui fait ≥ 500 Mo sous `$HOME`, sans filtre d’âge |
| `stale-build-*.txt` | Section 23 | Dossiers de compilation non touchés depuis plus de `--stale-build-days` |
| `large-stale-*.txt` | Section 24 | Fichiers de ≥ `--large-file-size-gb` Go, inactifs depuis plus de `--large-file-days` |
| `launch-audit-*.txt` | Section 25 | LaunchAgents et LaunchDaemons orphelins ; depuis la 5.1.0, aussi les services Homebrew et tiers chargés dans les deux domaines launchd, celui de l’utilisateur et celui du système |
| `disk-usage-*.txt` | Section 26 | Utilisation par dossier pour `$HOME` et `~/Library` |

Ces fichiers sont écrits **pendant une simulation aussi**, ce qui en fait la façon la plus confortable de relire une longue liste de candidats — bien mieux que de remonter dans un terminal :

```bash
macleanup --only 23 --stale-build-days 90 --dry-run
open ~/.macleanup/reports/
```

Une entrée ignorée dans le rapport de la section 12 ne prouve pas qu’il ne reste rien ; relisez la liste vous-même. La section 25 lit les deux domaines launchd, car `brew services list` dans un domaine peut dire `none` alors qu’un service root est en cours.

Les archives écrites par [`--archive-path`](/reference/cli#archive-path) peuvent contenir des réglages, des sessions ou des clés ; le dossier est donc en mode 700 et chaque fichier en mode 600.

## Le résumé de session {#session-summary}

Depuis la 5.1.0, le résumé à la fin d’une exécution compte les sections de quatre façons :

| Compte | Signification |
|---|---|
| Attempted | Toutes les sections sélectionnées par l’exécution |
| Completed | Les sections qui ont terminé leur travail |
| Skipped | Les sections qui ne se sont pas exécutées, chacune avec une raison, comme une section profonde refusée sans `--i-understand-deep` |
| Failed | Les sections arrêtées sur une erreur |

Une section ignorée ou en échec n’est jamais comptée comme terminée.

Le résumé montre aussi le nombre d’instantanés APFS locaux. **Les fichiers supprimés peuvent ne pas libérer d’espace disque tant que macOS n’a pas libéré ces instantanés** ; l’espace libre peut donc augmenter moins que l’estimation. La section 11 est celle qui traite les instantanés locaux de Time Machine ; lisez [sa fiche](/reference/sections#section-11--time-machine-local-snapshots) avant de la sélectionner.

## L’en-tête de crédits {#the-credits-header}

Chaque journal et chaque `.txt` commence par un en-tête qui donne la version de l’outil, l’auteur, l’URL du dépôt, l’URL npm, l’heure de l’exécution et la machine. Chaque fichier dit donc lui-même d’où il vient — utile quand il a été collé dans un ticket des mois plus tôt et que personne ne sait plus ce qui l’a produit.

## Choisir où ils vont {#controlling-where-they-go}

| Option | Variable d’environnement | Par défaut |
|---|---|---|
| `--logs-dir PATH` | `MACLEANUP_LOGS_DIR` | `~/.macleanup/logs` |
| `--reports-dir PATH` | `MACLEANUP_REPORTS_DIR` | `~/.macleanup/reports` |

```bash
macleanup --logs-dir /tmp/mc --reports-dir /tmp/mc-out --only 18
```

## Les désactiver {#turning-them-off}

| Comportement par défaut | Comment le changer |
|---|---|
| Journaux conservés pour toujours, un par jour | `--cleanup-logs-on-finish` supprime le journal de **cette exécution** en sortant |
| Un `.txt` écrit pour chaque section concernée | `--no-reports` les évite tous ; le journal de session est tout de même écrit |

```bash
macleanup --only 18 --cleanup-logs-on-finish   # analyse unique, sans rien laisser
macleanup --all --yes --no-reports             # exécution cron, journal seulement
```

Un journal pèse environ 50 Ko par jour ; les garder ne coûte presque rien.

## Consulter votre historique {#reviewing-your-history}

```bash
macleanup --stats
```

Affiche l’emplacement du dossier de données, le nombre et la taille totale des journaux, le plus ancien et le plus récent, le nombre et la taille totale des `.txt`, et les huit fichiers les plus récents.

## Trier les anciens fichiers {#pruning-old-artefacts}

```bash
macleanup --prune-history 30 --dry-run   # aperçu d’un tri à 30 jours
macleanup --prune-history 30             # faire le tri pour de vrai
macleanup --prune-history                # par défaut : plus de 90 jours
```

Supprime les journaux **et** les fichiers `.txt` de plus de N jours des deux sous-dossiers. Respecte `--dry-run` et se termine aussitôt — elle n’ouvre jamais le menu et n’exécute aucune section de nettoyage.

## Supprimer le dossier de données {#removing-the-data-directory}

```bash
macleanup --uninstall-data --dry-run   # voir ce qui partirait
macleanup --uninstall-data             # le supprimer, après une confirmation saisie
```

Supprime tout le dossier `~/.macleanup` — journaux, fichiers `.txt` et repère de première exécution. Sans ce repère, l’écran de bienvenue unique réapparaît à la prochaine exécution.

Désinstaller le paquet npm ne supprime **pas** ce dossier. Lancez d’abord `--uninstall-data` si vous voulez tout retirer proprement.

## Sortie lisible par une machine {#machine-readable-output}

Pour un script, `--json` vaut en général mieux que d’analyser un `.txt` :

```bash
macleanup --all --yes --json | jq '{freed: .freed_kb, sections: .sections_done}'
```

Le tableau `reports` de l’objet liste les fichiers écrits **par cette exécution** ; avant la 4.6.1, il listait tout le dossier, y compris les restes d’exécutions plus anciennes du même jour. Forme complète : [`--json`](/reference/cli#json-output).

Pour suivre une exécution pendant qu’elle se déroule — chaque section, élément et résultat — utilisez plutôt [`--json-events`](/reference/json-events). Son événement `summary` porte les id des sections tentées, terminées, ignorées et en échec, et ses événements `disk` portent le nombre d’instantanés.

## Suite {#next}

- [Configuration](/reference/configuration) — fixer ces dossiers une fois pour toutes.
- [Référence de la ligne de commande](/reference/cli) — `--stats`, `--prune-history`, `--json`.
- [Recettes](/recipes) — enregistrer la sortie pour la relire.
