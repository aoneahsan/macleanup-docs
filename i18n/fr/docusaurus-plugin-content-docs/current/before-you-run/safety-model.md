---
title: "Modèle de sécurité : ce que garantit macleanup"
description: "Les six règles qui empêchent macleanup de supprimer plus que vous n’avez choisi : la règle des deux conditions, la barrière des sections profondes, sudo, et où elles s’arrêtent."
topics: [safety, design, sudo, confirmation, macos]
sidebar_position: 3
sidebar_label: "Modèle de sécurité"
keywords: [macleanup safety, is macleanup safe, i-understand-deep, two condition rule]
---

# Modèle de sécurité

**macleanup est sûr par défaut, et c’est tout de même un outil qui exécute `rm -rf` et `sudo` sur votre machine.** Les deux moitiés de cette phrase sont vraies, et aucune n’annule l’autre. Cette page dit exactement ce que la conception garantit, et où la garantie s’arrête et votre jugement commence.

## Les six règles {#the-six-rules}

### 1. Les opérations de suppression demandent confirmation avant de s’exécuter {#1-destructive-operations-confirm-before-running}

Chaque section qui supprime pose la question `[y/N]` avant d’agir. `--yes` répond oui à ces questions ; la barrière du `yes` saisi de la section 14 est indépendante et `--yes` n’y change rien.

### 2. `--dry-run` ne supprime jamais rien {#2---dry-run-never-deletes-anything}

Chaque appel de suppression passe par une fonction qui ne fait rien en mode simulation. Voir [L’aperçu avec `--dry-run`](/before-you-run/dry-run).

### 3. Les données d’apps et les apps vont dans la Corbeille {#3-app-data-and-apps-are-moved-to-the-trash}

Les sections 12 et 21 passent par le Finder pour placer les restes d’apps et les applications dans la Corbeille ; ils restent donc récupérables tant qu’elle n’est pas vidée. La section 24 fait de même pour les fichiers volumineux et anciens. Si le Finder échoue, l’élément concerné reste à sa place.

### 4. Les sections sudo sont ignorées, jamais contournées en silence {#4-sudo-sections-are-skipped-never-silently-bypassed}

Les sections qui ont besoin de root demandent `sudo`. Si sudo n’est pas disponible — ou si vous avez passé `--no-sudo` — la section est **ignorée et signalée**, jamais exécutée à moitié. Sections qui demandent sudo : 6, 7 (journaux du système), 9 (mises à jour du système), 11, 13, 14, 20, 25 (LaunchAgents du système) et 27 (seulement le nettoyage facultatif du cache des polices du système).

### 5. Les sections les plus profondes ne s’exécutent jamais sans surveillance par accident {#5-the-deepest-sections-never-run-unattended-by-accident}

Six sections sont protégées : **6** (caches du système en root), **10** (Vider la Corbeille), **11** (instantanés Time Machine), **14** (effacement de `/private/var/folders`), **21** (désinstallation d’apps) et **24** (fichiers volumineux et anciens → Corbeille).

- Elles ne font **jamais** partie de `--all` — pas même de `--all --yes`.
- Pour en exécuter une sans surveillance avec `--only` ou `--profile`, il faut **`--i-understand-deep` en plus de `--yes`**. `--yes` seul est refusé, avec un avertissement, et la section est ignorée.
- Les aperçus avec `--dry-run` sont toujours permis : ils ne suppriment rien, même si les journaux et rapports habituels peuvent être écrits sur le disque.
- La section 14 demande en plus un `yes` saisi au clavier.

Cette barrière existe pour qu’une faute d’un seul caractère dans un numéro de section ne puisse pas déclencher une opération irréversible.

### 6. Chaque exécution est consignée {#6-every-run-is-logged}

Un journal daté arrive dans `~/.macleanup/logs/`, et les sections qui produisent des listes écrivent des rapports `.txt` datés dans `~/.macleanup/reports/`. Les deux se trouvent dans votre dossier personnel, hors de tout cache npx, et restent là après chaque exécution. Voir [Rapports et journaux](/reference/reports-and-logs).

## La règle des deux conditions {#the-two-condition-rule}

Introduite dans la 4.3.3, elle régit la sélection des candidats dans quatre sections qui peuvent supprimer autre chose que des caches : **12** (restes d’apps), **21** (apps inutilisées), **23** (anciens fichiers de compilation) et **24** (fichiers volumineux inutilisés).

Un élément n’est retenu que si **les deux** conditions sont vraies :

1. **Aucun logiciel ni outil installé ne l’utilise.** C’est la détection propre à chaque section qui en décide — aucune app installée correspondante pour des restes, aucun signe d’utilisation récente et pas en cours d’exécution pour une app inutilisée.
2. **Il atteint le seuil d’âge de la section** — `--idle-days` pour les 12 et 23, `--threshold` pour la 21, ou `--large-file-days` pour la 24. Tous valent 100 jours par défaut. Les sections 12, 23 et 24 vérifient `atime` et `mtime` ; la section 21 utilise les signes de dernière utilisation disponibles et ignore les apps qui n’en donnent aucun d’exploitable.

C’est la condition 2 qui fait marcher la règle en pratique. Un `node_modules` que votre éditeur lit pour l’autocomplétion garde une date d’accès récente et survit. Une distribution Gradle que vous lancez chaque mois survit. Baisser un seuil d’âge allonge la liste des candidats ; relisez-la avant de confirmer une suppression.

:::note[Les sections 16 et 17 sont différentes]
Pour les sauvegardes iOS (16) et les archives Xcode (17), `--idle-days` ne fait que **mettre en évidence** les éléments inactifs avec un repère `[idle ≥Nd]`. Il n’y a pas de barrière de suppression automatique — les deux sont uniquement interactives et supprimeront tout élément que vous confirmez, récent ou non.
:::

## La détection des apps inutilisées, et pourquoi elle en signale trop peu {#idle-app-detection-and-why-it-under-flags}

La section 21 juge une app inutilisée d’après cinq signes, par ordre de priorité : `kMDItemLastUsedDate` de Spotlight, la mtime de Saved Application State, la mtime du Container, la mtime du plist de Preferences et `kMDItemUseCount` de Spotlight.

**Une app sans signe exploitable est ignorée.** L’outil en signale volontairement trop peu : rater une vieille app coûte peu, en désinstaller une dont vous avez besoin, non.

## La liste protégée de la section 23 {#the-section-23-allowlist}

`CRITICAL_HOME_DIRS` est une liste de refus stricte. La section 23 n’entre pas dans les dossiers des gestionnaires d’outils comme `~/.bun`, `~/.pnpm-store`, `~/.local/share/pnpm`, `~/.npm-packages` et `~/.volta`, même si leur contenu paraît ancien.

La section 23 **refuse aussi d’analyser sans dossiers d’analyse**. Si aucun des dossiers de développement habituels n’existe (`~/Projects`, `~/Code`, `~/Developer`, `~/dev`, `~/repos`, `~/work`, `~/Documents`, `~/Desktop`, `~/Downloads`) et que vous n’avez pas passé `--scan-roots`, elle s’arrête sur une erreur et en demande un, au lieu de se rabattre sur tout votre dossier personnel.

Ces deux garde-fous existent parce que la v4.3.0 ne les avait pas et a cassé les outils globaux de certaines personnes. Cet incident, et la façon de s’en remettre, est décrit en entier dans [Récupération](/recovery). C’est le meilleur argument de ce site pour lancer d’abord `--dry-run`.

Ajoutez vos propres dossiers protégés avec `--exclude-path`, qui peut être répétée :

```bash
npx macleanup --only 23 \
  --exclude-path "$HOME/Code/active-project" \
  --exclude-path "$HOME/Code/client-work" --dry-run
```

## Niveaux de confirmation, du plus faible au plus fort {#confirmation-levels-from-weakest-to-strongest}

| Niveau | Où | Contourné par |
|---|---|---|
| Question de section en mode par lot | La plupart des sections qui suppriment | `--yes` |
| Sélection interactive élément par élément | Sections 12, 16, 17, 21, 23, 24 | L’exécution de la section en mode par lot |
| Barrière des sections profondes | Sections 6, 10, 11, 14, 21, 24 | `--yes` **et** `--i-understand-deep` ensemble |
| `yes` saisi | Section 14 | Rien — toujours exigé |

## Confidentialité : aucune télémétrie {#privacy-no-telemetry}

Le script ne fait **aucun appel réseau par défaut**. Le lanceur Node ne fait que démarrer bash — pas d’analyse d’audience, pas de rapport de plantage, aucun contact avec un serveur. Les journaux et rapports ne quittent jamais `~/.macleanup/`.

La seule exception est facultative : `--check-update` fait un unique `GET` non authentifié vers `https://registry.npmjs.org/macleanup/latest` pour comparer les versions. Elle n’envoie ni chemins de nettoyage ni rapports. npm reçoit tout de même les métadonnées normales d’une requête, comme votre adresse IP. La vérification expire en quelques secondes et ne bloque jamais l’exécution. `--feedback` et `--report-issue` ouvrent votre messagerie ou une issue GitHub préremplie que **vous** relisez et envoyez — rien n’est envoyé automatiquement.

## Où s’arrêtent les garanties {#where-the-guarantees-stop}

Les règles ci-dessus limitent ce que fait macleanup. Elles ne limitent pas les conséquences d’un nettoyage que vous avez demandé :

- **Il n’y a pas d’annulation.** Pas de point de restauration, pas de journal de transactions, pas de `macleanup --undo`. La Corbeille est la seule seconde chance intégrée, et seulement pour les sections 12, 21 et 24.
- **Supprimer le bon fichier au mauvais moment fait mal quand même.** Un ancien `node_modules` ne peut être réinstallé que tant que le lockfile se résout et que le registre a encore ces versions.
- **Une heuristique reste une heuristique.** « Restes », « inutilisé » et « ancien » sont des suppositions éclairées sur votre intention. Relisez les listes interactives.
- **`--yes` vous transfère le jugement.** C’est la bonne option pour une tâche cron déjà validée avec `--dry-run`, et la mauvaise pour une commande que vous essayez pour la première fois.
- **Les apps tierces peuvent cacher des données n’importe où.** Une désinstallation retire les emplacements connus, pas tous les emplacements.

**Faites une sauvegarde avant tout outil de nettoyage.** Un instantané Time Machine épinglé ou un `tmutil snapshot` est la dernière ligne de défense qui marche vraiment.

## Suite {#next}

- [Ce qui est supprimé](/before-you-run/what-gets-deleted) — l’inventaire complet, par niveau.
- [Les 28 sections](/reference/sections) — confirmations et besoins en sudo de chaque section.
- [Récupération](/recovery) — remettre en place les outils après le bug de la section 23 de la v4.3.0.
