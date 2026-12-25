---
title: "Profils : les ensembles de sections de macleanup"
description: "Les cinq profils de macleanup, dev, minimal, cache-only, deep et audit : ce que chacun exécute, quand l’utiliser et lesquels suppriment définitivement des fichiers."
topics: [reference, profiles, presets, cli]
sidebar_position: 3
sidebar_label: "Profils"
keywords: [macleanup profiles, macleanup dev profile, macleanup audit profile, mac cleanup preset]
---

# Profils

**Un profil est un ensemble nommé de numéros de section** : une tâche courante devient une seule option au lieu d’une liste. `--profile NAME` en sélectionne un ; `--exclude` en retire des sections.

```bash
macleanup --profile dev --dry-run
macleanup --profile deep --exclude 14,17 --yes
```

## Les cinq profils {#the-five-profiles}

| Profil | Sections | Supprime définitivement ? | Quand l’utiliser |
|---|---|:-:|---|
| `audit` | `0, 12, 18, 21, 25, 26` | mise à la Corbeille et suppression d’éléments de démarrage facultatives, si confirmées | Savoir où est passé le disque, avant de décider quoi que ce soit |
| `dev` | `1, 2, 3, 4, 23` | ⚠️ oui — section 23 | Récupérer les caches des outils de développement et les anciens `node_modules` |
| `minimal` | `5, 7, 8, 9` | non | Un petit balayage hebdomadaire qui ne touche pas à la Corbeille |
| `cache-only` | `3, 5, 6, 7, 9, 19` | suppression directe de journaux et de caches | Les couches de caches et de journaux |
| `deep` | `0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 17, 19, 23, 26` | ⚠️ oui — sections 17 et 23 | Un grand nettoyage mensuel |

:::warning[« Profil » ne veut pas dire « sûr »]
Deux des cinq contiennent une section qui supprime définitivement. Exécutez tout profil avec `--dry-run` avant de l’exécuter avec `--yes`.
:::

## `audit` — regarder sans toucher {#audit--look-dont-touch}

```bash
macleanup --profile audit
```

Sections `0, 12, 18, 21, 25, 26` : santé du système, restes d’apps, fichiers volumineux, apps inutilisées, contrôle des LaunchAgents et rapport d’utilisation du disque. Écrit des fichiers `.txt` datés dans `~/.macleanup/reports/`.

Les sections 0, 18 et 26 sont de purs rapports. Les sections **12 et 21 peuvent placer des données dans la Corbeille** après confirmation. La section 25 peut supprimer définitivement les éléments de démarrage sélectionnés. En mode par lot, elle reste un simple rapport si `--yes` et `--i-understand-deep` ne sont pas données toutes les deux ; cette combinaison supprime tous les candidats. La section 21 a aussi besoin des deux options pour s’exécuter sans surveillance.

Ajoutez `--dry-run` si vous voulez la garantie de ne faire que regarder :

```bash
macleanup --profile audit --dry-run
```

C’est la meilleure première commande après l’installation.

## `dev` — récupérer l’espace du développement {#dev--reclaim-developer-space}

```bash
macleanup --profile dev --dry-run
```

Sections `1, 2, 3, 4, 23` : Xcode, Gradle/Android, gestionnaires de paquets, Docker et anciens fichiers de compilation.

Les trois premières couvrent les caches de développement. La section 4 propose aussi, en mode interactif, un nettoyage des volumes Docker qui peut supprimer définitivement les données d’une base ; le mode par lot saute cette proposition. **La section 23 supprime définitivement des dossiers de compilation** — `node_modules`, `vendor`, `dist`, `.next`, `target`, `Pods` — non touchés depuis `--stale-build-days` jours. Combinez avec un seuil plus serré et des chemins protégés :

```bash
macleanup --profile dev --stale-build-days 120 \
  --exclude-path "$HOME/Code/active-client" --dry-run
```

Ou retirez complètement la section 23 pour un entretien de développement sans suppression de dossiers de compilation. En mode interactif, la section 4 propose toujours un nettoyage facultatif des volumes Docker ; refusez-le si les volumes comptent :

```bash
macleanup --profile dev --exclude 23 --yes
```

## `minimal` — le balayage hebdomadaire {#minimal--the-weekly-sweep}

```bash
macleanup --profile minimal --dry-run
```

Sections `5, 7, 8, 9` : caches de l’utilisateur, journaux, vieux fichiers temporaires du premier niveau et caches de mise à jour. Ce profil ne vide pas la Corbeille. La section 10 demande une sélection explicite et, sans surveillance, à la fois `--yes` et `--i-understand-deep`.

## `cache-only` — toutes les couches de cache {#cache-only--every-cache-layer}

```bash
macleanup --profile cache-only --dry-run
```

Sections `3, 5, 6, 7, 9, 19` : gestionnaires de paquets, caches de l’utilisateur, caches du système (sudo), journaux, caches de mise à jour et caches de navigateurs.

Ce profil se concentre sur les caches et les journaux, mais les journaux supprimés et l’état enregistré des fenêtres peuvent être uniques. La section 6 a besoin de sudo et se trouve derrière la barrière des sections profondes ; sans surveillance, il faut donc `--i-understand-deep`, ou bien l’ignorer :

```bash
macleanup --profile cache-only --no-sudo --yes
```

Attendez-vous à un premier chargement des pages plus lent ensuite, le temps que les caches de navigateurs se reconstruisent.

## `deep` — le nettoyage mensuel {#deep--the-monthly-clean}

```bash
macleanup --profile deep --dry-run
```

Sections `0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 17, 19, 23, 26` — l’ensemble le plus large.

Deux d’entre elles suppriment définitivement :

- **Section 17** — archives Xcode, qui contiennent les dSYM servant à symboliser les plantages des versions déjà livrées.
- **Section 23** — anciens dossiers de compilation.

Une forme courante est le balayage profond moins les deux que vous voulez garder en main :

```bash
macleanup --profile deep --exclude 17,23 --yes
```

Notez que `deep` ne contient **pas** la section 14 (`/private/var/folders`), même si son nom peut le laisser croire. La section 14 n’est accessible que par le menu ou par `--only`, et demande un `yes` saisi.

## Combiner les profils avec d’autres options {#combining-profiles-with-other-flags}

```bash
# Retirer des sections
macleanup --profile deep --exclude 14,17

# Régler un seuil pour les sections du profil
macleanup --profile dev --cache-age-days 60 --yes

# Sans surveillance, sections profondes comprises
macleanup --profile deep --yes --i-understand-deep

# Ignorer tout ce qui demande sudo
macleanup --profile cache-only --no-sudo --yes
```

`--exclude` s’applique par-dessus le profil. Il n’existe aucun moyen d’*ajouter* une section à un profil — utilisez plutôt `--only` avec une liste explicite.

## Choisir un profil {#choosing-a-profile}

```mermaid
flowchart TD
  A["Que voulez-vous ?"] --> B["Savoir où est passé l’espace"]
  A --> C["Libérer de l’espace, sans risque"]
  A --> D["Récupérer le disque du développement"]
  A --> E["Grand nettoyage périodique"]
  B --> B1["--profile audit --dry-run"]
  C --> C1["--profile cache-only"]
  D --> D1["--profile dev --dry-run<br/>puis décider pour la section 23"]
  E --> E1["--profile deep --dry-run<br/>puis --exclude ce que vous gardez"]
```

## Suite {#next}

- [Les 28 sections](/reference/sections) — ce que fait chaque numéro d’un profil.
- [Référence de la ligne de commande](/reference/cli) — `--profile`, `--exclude` et les seuils.
- [Recettes](/recipes) — des commandes par but, profils compris.
