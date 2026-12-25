---
title: "Le flux d’événements JSON de macleanup"
description: "Le schéma de --json-events de macleanup, version 1 : les événements JSON qu’une exécution écrit sur stdout, leurs champs, leur ordre garanti et les codes de sortie."
topics: [reference, json, events, automation, scripting]
sidebar_position: 6
sidebar_label: "Flux d’événements JSON"
keywords: [macleanup json-events, macleanup ndjson, macleanup event schema, macleanup automation, section_result]
---

# Flux d’événements JSON

**`--json-events` transforme une exécution en flux de JSON délimité par des retours à la ligne (NDJSON) sur stdout, un événement par ligne.** Toutes les lignes pour l’œil humain, les questions et les lignes de journal vont vers stderr. L’app de bureau macleanup lit ce flux ; les scripts et la CI peuvent le lire aussi. Version de schéma **1**, depuis macleanup 5.1.0.

```bash
npx macleanup --dry-run --all --json-events
npx macleanup --only 3,5,23 --yes --json-events 2>/dev/null | jq -c 'select(.type=="section_result")'
```

`--json-events` implique `--quiet`. Elle ne se combine pas avec [`--json`](/reference/cli#json-output), qui affiche toujours un seul objet de résumé à la fin. Donner les deux termine avec le code `2`.

`--json-events` demande aussi une sélection non interactive : `--only`, `--profile` ou `--all`. Sans cela, elle se termine avec le code `2`.

## Enveloppe {#envelope}

Chaque événement porte les trois mêmes champs.

| Champ | Type | Signification |
|---|---|---|
| `v` | entier | Version du schéma. Elle vaut `1` pour cette page. Un consommateur refuse une version majeure supérieure qu’il ne connaît pas. |
| `type` | texte | L’un des types d’événement ci-dessous. |
| `ts` | entier | Heure Unix en millisecondes à laquelle l’événement a été écrit. |

Ignorez les champs que vous ne connaissez pas. L’ajout de champs n’augmente pas `v`.

## Types d’événement, dans l’ordre du flux {#event-types}

| `type` | Quand | Champs |
|---|---|---|
| `plan` | une fois, en premier | `version` (version de l’outil), `dry_run` (booléen), `profile` (texte ou null), `sections` — tableau de `{id, title, stamp, sudo, deep}` |
| `disk` | après `plan`, et de nouveau avant `summary` | `phase` (`"before"` ou `"after"`), `total_kb`, `free_kb`, `purgeable_kb` (null si inconnu), `snapshots` (nombre d’instantanés APFS locaux), `snapshot_note` (booléen : vrai quand des instantanés peuvent retenir l’espace libéré) |
| `section_start` | chaque section | `id`, `title`, `stamp` |
| `item` | chaque chemin qu’une section toucherait (simulation) ou a touché (exécution réelle) | `id` (section), `path`, `kb`, `action` (`"delete"`, `"trash"`, `"archive"`, `"report"`, `"skip"`), `unique` (booléen : données de l’utilisateur sans autre copie, qui demandent un choix entre conserver, archiver et supprimer) |
| `progress` | pendant qu’une section traite ses éléments | `id`, `done`, `total` (null si inconnu) |
| `section_result` | chaque section, après son dernier `item` | `id`, `status` (`"completed"`, `"skipped"`, `"failed"`), `freed_kb`, `items` (nombre), `reason` (texte ou null ; obligatoire pour `skipped` et `failed`) |
| `error` | un problème non fatal | `id` (section ou null), `message` |
| `summary` | une fois, en dernier | `attempted`, `completed`, `skipped`, `failed` (chacun un tableau d’id de sections), `freed_kb`, `disk_free_before_kb`, `disk_free_after_kb`, `elapsed_s`, `reports` (chemins), `log` (chemin), `dry_run` (booléen) |

### Champs de section {#section-fields}

| Champ | Valeurs |
|---|---|
| `id` | Un entier de 0 à 27 — le [numéro de section](/reference/sections). |
| `title` | Le même texte que celui affiché par `--list`. |
| `stamp` | Le niveau de récupération de la section : les trois niveaux de [Ce qui est supprimé](/before-you-run/what-gets-deleted), plus les sections en lecture seule. L’une de ces valeurs : `"routine"` (caches et journaux que le système ou l’outil reconstruit), `"trash"` (placé dans la Corbeille, récupérable tant que vous ne la videz pas), `"permanent"` (supprimé pour de bon ; seule votre propre sauvegarde le ramène) ou `"read"` (lit et fait un rapport, ne modifie aucun fichier). |
| `sudo` | `true` pour les sections qui demandent un mot de passe administrateur : 6, 7, 11, 13, 14, 20, 25. |
| `deep` | `true` pour les sections qu’une exécution non interactive refuse sans `--i-understand-deep` : 6, 10, 11, 14, 21, 24. |

## Exemple de flux {#example}

Raccourci et remis en forme à partir de la simulation d’une section. Les valeurs sont illustratives, pas une mesure ; chaque événement réel tient sur une ligne.

```json
{"v":1,"type":"plan","ts":1793318400000,"version":"5.1.0","dry_run":true,"profile":null,"sections":[{"id":3,"title":"Package-manager caches","stamp":"routine","sudo":false,"deep":false}]}
{"v":1,"type":"disk","ts":1793318400100,"phase":"before","total_kb":0,"free_kb":0,"purgeable_kb":null,"snapshots":0,"snapshot_note":false}
{"v":1,"type":"section_start","ts":1793318400200,"id":3,"title":"Package-manager caches","stamp":"routine"}
{"v":1,"type":"item","ts":1793318400300,"id":3,"path":"/Users/you/Library/Caches/Yarn","kb":0,"action":"delete","unique":false}
{"v":1,"type":"section_result","ts":1793318400400,"id":3,"status":"completed","freed_kb":0,"items":1,"reason":null}
{"v":1,"type":"disk","ts":1793318400500,"phase":"after","total_kb":0,"free_kb":0,"purgeable_kb":null,"snapshots":0,"snapshot_note":false}
{"v":1,"type":"summary","ts":1793318400600,"attempted":[3],"completed":[3],"skipped":[],"failed":[],"freed_kb":0,"disk_free_before_kb":0,"disk_free_after_kb":0,"elapsed_s":1,"reports":[],"log":"/Users/you/.macleanup/logs/macleanup-2026-10-30.log","dry_run":true}
```

Une section profonde ignorée dans une exécution non interactive ressemble à ceci :

```json
{"v":1,"type":"section_result","ts":1793318400400,"id":10,"status":"skipped","freed_kb":0,"items":0,"reason":"needs --i-understand-deep"}
```

## Garanties {#guarantees}

- **`plan` est la première ligne et `summary` la dernière.** Un flux qui se termine sans `summary` veut dire que le processus a été interrompu. Traitez toute section sans `section_result` comme `failed`, avec la raison `"interrupted"`.
- **Dans une simulation, `item.action` est ce qui se passerait.** Rien n’est modifié, et `freed_kb` est l’estimation que la section affiche aujourd’hui.
- **Les chemins restent sur le Mac.** Ils n’apparaissent que dans ce flux local, le journal local et le rapport local. macleanup n’envoie rien nulle part. L’app de bureau n’envoie jamais `path` ; un résumé d’exécution synchronisé ne contient que les id de sections, les nombres d’octets, les états et la version de macOS.
- **Les chaînes sont échappées en JSON** — barre oblique inverse, guillemet double et caractères de contrôle.
- **Les sections profondes ont toujours besoin de `--i-understand-deep`** dans une exécution non interactive. Sans elle, les sections 6, 10, 11, 14, 21 et 24 reviennent `skipped` avec la raison `"needs --i-understand-deep"`.
- **Les sections à mot de passe ont besoin d’un programme askpass.** Un consommateur non interactif met dans `MACLEANUP_ASKPASS` un programme askpass exécutable (l’app de bureau le fait), et le script fait passer `sudo` par lui. Sans cela, ces sections reviennent `skipped` avec la raison `"needs administrator password"`.

## Codes de sortie {#exit-codes}

| Code | Avec `--json-events` |
|---|---|
| `0` | L’exécution est terminée, même si certaines sections ont été ignorées |
| `1` | Au moins une section a échoué |
| `2` | Arguments invalides |
| `130` | Interrompue |

Sans `--json-events`, les codes de sortie sont les mêmes qu’en 5.0.0 — voir les [codes de sortie](/reference/cli#exit-codes).

## Suite {#next}

- [Référence de la ligne de commande](/reference/cli) — toutes les options, y compris `--json-events`.
- [Rapports et journaux](/reference/reports-and-logs) — les fichiers qu’écrit une exécution.
- [App de bureau](/desktop-app/overview) — la fenêtre qui lit ce flux.
