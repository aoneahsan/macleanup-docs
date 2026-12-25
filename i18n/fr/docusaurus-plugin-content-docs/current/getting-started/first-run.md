---
title: "Votre première exécution de macleanup, pas à pas"
description: "Une première session avec macleanup, pas à pas : l’aperçu, le rapport, une section, puis plus large. Rien n’est supprimé avant que vous choisissiez de nettoyer."
topics: [getting-started, tutorial, dry-run, walkthrough]
sidebar_position: 2
sidebar_label: "Votre première exécution"
keywords: [macleanup tutorial, first cleanup mac, how to use macleanup]
---

# Votre première exécution

**Ce guide ne supprime rien avant l’étape 5.** Relisez l’aperçu et ses [limites](/before-you-run/dry-run#the-honest-limits-of-a-preview) avant de choisir le premier nettoyage.

## Étape 0 — Vérifiez votre sauvegarde {#step-0--check-your-backup}

Ayez une sauvegarde récente avant le premier nettoyage, surtout avant une section qui supprime directement. Si Time Machine est configuré, vous pouvez aussi demander un instantané local :

```bash
tmutil snapshot
```

Un instantané local ne remplace pas une sauvegarde séparée et peut être indisponible quand Time Machine n’est pas configuré. macleanup n’a pas d’annulation intégrée.

## Étape 1 — Voyez le catalogue des sections {#step-1--see-the-section-catalogue}

```bash
npx macleanup --list
```

Cette commande affiche les 28 sections et se termine. Les numéros de section sont le vocabulaire de tout le reste — `--only 23` et `--profile dev` veulent dire tous les deux « ces numéros ». En détail : [Les 28 sections](/reference/sections).

## Étape 2 — Faites l’aperçu du lot sûr {#step-2--preview-the-safe-batch}

```bash
npx macleanup --dry-run --all
```

`--all` exécute le **lot sûr** — sections `0, 3, 5, 7, 8, 9, 15, 18, 22, 26` : caches des gestionnaires de paquets, caches de l’utilisateur, vieux journaux, fichiers temporaires, caches de mise à jour et plusieurs rapports en lecture seule. Avec `--dry-run`, il ne supprime rien et indique ce qu’il supprimerait, avec une estimation de l’espace libéré.

Lisez la sortie. Si quelque chose dans la liste vous inquiète, arrêtez-vous et lisez la page de cette section avant de continuer.

Enregistrez-la si elle est longue :

```bash
npx macleanup --dry-run --all --no-color > ~/Desktop/macleanup-preview.txt
```

## Étape 3 — Faites un examen qui ne supprime rien {#step-3--run-an-audit-that-deletes-nothing}

```bash
npx macleanup --profile audit --dry-run
```

Le profil `audit`, ce sont les sections `0, 12, 18, 21, 25, 26` : santé du système, restes d’apps, fichiers volumineux, apps inutilisées, contrôle des LaunchAgents et rapport d’utilisation du disque. `--dry-run` garantit que ce premier passage ne supprime rien. Il peut tout de même écrire des fichiers `.txt` datés dans `~/.macleanup/reports/`.

```bash
open ~/.macleanup/reports/
```

Ces rapports vous disent où est vraiment passé votre disque, ce qui est en général plus utile que n’importe quel nettoyage isolé.

## Étape 4 — Choisissez une section et faites-en l’aperçu {#step-4--pick-one-section-and-preview-it}

Commencez petit. La section 3 couvre les caches des gestionnaires de paquets. Les paquets supprimés devront peut-être être téléchargés de nouveau, et un paquet peut ne plus être disponible dans son registre.

```bash
npx macleanup --only 3 --dry-run
```

Si l’espace vous manque à cause d’anciennes compilations, faites plutôt l’aperçu de la section 23 — mais lisez d’abord [ce que fait la section 23](/before-you-run/what-gets-deleted), car un `node_modules` supprimé ne peut être réinstallé que tant que le lockfile se résout encore :

```bash
npx macleanup --only 23 --stale-build-days 90 --dry-run
```

## Étape 5 — Exécutez pour de vrai {#step-5--run-it-for-real}

Retirez `--dry-run`, gardez tout le reste à l’identique :

```bash
npx macleanup --only 3
```

La section demande avant d’agir. Répondez, regardez-la travailler, puis vérifiez l’espace :

```bash
df -h /
```

## Étape 6 — Utilisez le menu interactif {#step-6--use-the-interactive-menu}

```bash
npx macleanup
```

Sans option, vous obtenez le menu : choisissez une section à la fois, avec une confirmation pour chaque étape qui supprime. C’est le meilleur mode tant que vous apprenez ce que fait chaque section sur *votre* machine — et le seul moyen d’atteindre les sections profondes sans l’option `--i-understand-deep`.

Quand une section demande **"Select items (1..N)"** :

| Vous tapez | Cela veut dire |
|---|---|
| `all` ou `a` | Tous les éléments |
| `none` ou rien | Rien |
| `1,3,5-7,12` | Éléments 1, 3, 5, 6, 7 et 12 |
| `7-3` | Un intervalle inversé — corrigé automatiquement en 3..7 |

Les valeurs hors intervalle ou illisibles sont ignorées.

## Étape 7 — Prenez un rythme {#step-7--settle-into-a-routine}

Quand vous savez quelles sections conviennent à votre machine, choisissez une fréquence :

```bash
# Chaque semaine, surtout le lot sûr. Un aperçu une fois avant d’ajouter --yes.
macleanup --profile minimal --dry-run

# Caches de développement et anciens dossiers de compilation
macleanup --profile dev --dry-run

# Sans surveillance, après avoir validé la commande exacte
macleanup --all --yes --quiet --notify
```

:::warning[Vérifiez un profil avant de l’automatiser]
`--profile minimal` ne touche plus à la Corbeille. D’autres profils peuvent encore supprimer des données dont vous avez besoin. Exécutez toujours un profil avec `--dry-run` avant d’ajouter `--yes`.
:::

D’autres commandes toutes prêtes : [Recettes](/recipes).

## Ce que vous avez maintenant sur le disque {#what-you-now-have-on-disk}

```
~/.macleanup/
├── logs/
│   └── macleanup-YYYY-MM-DD.log
└── reports/
    ├── orphans-YYYY-MM-DD.txt
    ├── unused-apps-YYYY-MM-DD.txt
    ├── large-files-YYYY-MM-DD.txt
    └── …
```

Les journaux sont conservés sans limite de durée et prennent peu de place. Faites le tri quand vous voulez :

```bash
macleanup --prune-history 30 --dry-run   # aperçu
macleanup --prune-history 30             # supprimer les journaux et rapports de plus de 30 jours
```

## Si quelque chose s’est mal passé {#if-something-went-wrong}

- Un outil ne marche plus après un nettoyage → [Récupération](/recovery)
- Une commande a échoué ou s’est comportée de façon inattendue → [Dépannage](/troubleshooting)
- Une section n’a rien trouvé de ce que vous attendiez → [FAQ](/faq)

`macleanup --report-issue` ouvre une issue GitHub préremplie avec des informations sur l’environnement recueillies sur votre machine. Rien n’est transmis tant que vous n’appuyez pas sur Submit.

## Suite {#next}

- [Les 28 sections](/reference/sections) — ce que fait chaque numéro.
- [Profils](/reference/profiles) — les cinq ensembles nommés.
- [Référence de la ligne de commande](/reference/cli) — toutes les options en une page.
