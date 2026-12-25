---
title: "Présentation du manuel de macleanup"
sidebar_label: "Présentation"
description: "macleanup est un outil de nettoyage macOS qui vide les caches, les journaux, les anciennes compilations et les apps inutilisées en 28 sections, avec des questions et une vraie simulation."
topics: [macleanup, macos, cleanup, cli, overview]
sidebar_position: 1
slug: /intro
keywords: [macleanup, mac cleanup, macos disk space, clear cache mac, cleanup cli]
---

# Présentation

**macleanup est un outil en ligne de commande pour nettoyer et entretenir macOS, qui supprime des fichiers de votre machine afin de récupérer de l’espace disque.** Il tient en un script bash de vingt-huit sections numérotées : caches de développement, caches de navigateurs, journaux du système et de l’utilisateur, fichiers temporaires, restes d’apps, anciens fichiers de compilation, fichiers volumineux dormants, apps inutilisées et plusieurs rapports en lecture seule. Vous choisissez les sections à exécuter ; chacune de celles qui suppriment demande par défaut avant d’agir, et `--dry-run` montre le nettoyage prévu sans supprimer de fichiers. Il écrit tout de même son journal d’exécution habituel, sauf si vous choisissez un autre emplacement pour les journaux.

Il est sous licence MIT, ne fait aucun appel réseau en dehors d’une vérification de version facultative, et ne demande rien d’autre que macOS 11+ et bash 3.2+.

L’[app de bureau macleanup](/desktop-app/overview), sortie avec la 5.2.0, exécute le même script dans une fenêtre. La ligne de commande fonctionne avec ou sans elle.

:::danger[Cet outil supprime des fichiers]
Supprimer est la raison d’être de l’outil, et l’essentiel est **irréversible**. Beaucoup de caches se reconstruisent, mais les journaux peuvent servir à un diagnostic. Un `node_modules` supprimé, une archive Xcode effacée ou une Corbeille vidée peuvent demander une sauvegarde pour être récupérés.

Avant votre première exécution réelle : lisez [Ce qui est supprimé](/before-you-run/what-gets-deleted), puis faites un aperçu avec [`--dry-run`](/before-you-run/dry-run). Vérifiez les chemins listés et le moyen de récupération avant de confirmer une section qui supprime.
:::

## La version en trente secondes {#the-thirty-second-version}

```bash
# 1. Voir ce que supprimerait un nettoyage du lot sûr — ne supprime rien.
npx macleanup --dry-run --all

# 2. Lister toutes les sections pour savoir ce que veulent dire les numéros.
npx macleanup --list

# 3. Lancer le mode interactif et choisir les sections une par une.
npx macleanup
```

Aucune étape d’installation n’est nécessaire — `npx` télécharge le paquet et l’exécute. npm peut garder ce téléchargement dans son cache. Vos journaux et rapports sont écrits dans `~/.macleanup/` et restent là après chaque exécution.

## Ce qu’il fait bien {#what-it-is-good-at}

| Tâche | Comment macleanup s’y prend |
|---|---|
| Récupérer l’espace disque du développement | Les sections 1 à 4 couvrent Xcode, Gradle/Android, les gestionnaires de paquets et Docker ; la section 23 balaie les anciens `node_modules` et leurs semblables |
| Vider les caches sans perdre de réglages | Les caches de navigateurs sont vidés profil par profil ; favoris, historique et mots de passe ne sont pas touchés |
| Désinstaller complètement une app | La section 21 place l’app dans la Corbeille et retire ses données associées connues, y compris les Group Containers |
| Examiner avant de décider | Les sections 0, 15, 18 et 26 ne font que des rapports ; la section 25 signale les anciens éléments de démarrage en mode par lot, sauf si les deux options de suppression sont données |
| Des nettoyages répétables, par script | `--only`, `--profile`, `--yes`, `--quiet` et `--json` le rendent utilisable avec cron et en CI |

## Ce qu’il n’est pas {#what-it-is-not}

La franchise compte plus ici que dans la plupart des outils, car l’échec, c’est une perte de données :

- **Ce n’est pas un outil de sauvegarde, et il ne crée pas de points de restauration.** Gardez une sauvegarde externe vérifiée avant une grosse exécution. Un instantané local de Time Machine peut aider à récupérer certaines choses, mais il ne remplace pas une sauvegarde séparée.
- **Il n’y a pas d’annulation.** `macleanup --undo` n’existe pas. Les éléments déplacés par les sections 12, 21 et 24 peuvent être restaurés depuis la Corbeille tant qu’elle n’est pas vidée ; ceux qui sont supprimés directement demandent votre propre sauvegarde.
- **Ce n’est pas un outil pour Linux.** Il lit des chemins propres à macOS et appelle `tmutil`, `xcrun`, `dscacheutil`, `launchctl` et `osascript`. Il n’existe pas de version Linux, et il refuse de démarrer sur une plateforme autre que Darwin.
- **Il ne connaît pas l’organisation de vos projets.** La section 23 supprime des dossiers de compilation que leurs dates font paraître anciens. Si un dossier compte pour vous et que vous ne l’avez pas ouvert depuis des mois, protégez-le avec `--exclude-path`.
- **Il ne peut pas garantir qu’une app est entièrement désinstallée.** Il retire les emplacements associés connus de l’app ; si son développeur a dispersé des fichiers ailleurs, il ne peut pas le savoir.

## Comment les pièces s’assemblent {#how-the-pieces-fit-together}

```mermaid
flowchart LR
  A["Vous choisissez les sections<br/>menu · --only · --profile · --all"] --> B{"--dry-run ?"}
  B -- yes --> C["Afficher ce qui serait supprimé<br/>estimer l’espace libéré<br/>ne rien supprimer"]
  B -- no --> D{"Section qui supprime ?"}
  D -- no --> E["Faire un rapport<br/>écrire un .txt dans ~/.macleanup/reports/"]
  D -- yes --> F{"Confirmé ?<br/>question · --yes · --i-understand-deep"}
  F -- no --> G["Ignorer la section"]
  F -- yes --> H["Supprimer · ou placer dans la Corbeille<br/>journal dans ~/.macleanup/logs/"]
```

## Où aller ensuite {#where-to-go-next}

| Vous voulez | Lire |
|---|---|
| Savoir exactement ce qui disparaît | [Ce qui est supprimé](/before-you-run/what-gets-deleted) |
| Voir l’aperçu d’une exécution sans risque | [L’aperçu avec `--dry-run`](/before-you-run/dry-run) |
| Comprendre les garanties | [Modèle de sécurité](/before-you-run/safety-model) |
| L’installer | [Installation](/getting-started/installation) |
| Suivre une première session | [Votre première exécution](/getting-started/first-run) |
| Chercher une option | [Référence de la ligne de commande](/reference/cli) |
| Chercher un numéro de section | [Les 28 sections](/reference/sections) |
| Copier une commande qui marche | [Recettes](/recipes) |
| Utiliser l’app de bureau | [App de bureau](/desktop-app/overview) |
| Réparer ce qui s’est mal passé | [Dépannage](/troubleshooting) · [Récupération](/recovery) |

## Fiche du projet {#project-facts}

| | |
|---|---|
| Paquet | [`macleanup` sur npm](https://www.npmjs.com/package/macleanup) — version documentée actuelle **5.3.2** |
| Commande installée | `macleanup` |
| Code source | [github.com/aoneahsan/macleanup](https://github.com/aoneahsan/macleanup) |
| Configuration requise | macOS 11+, bash 3.2+ ; Node seulement si vous utilisez `npx` ou une installation npm globale |
| Licence | MIT — utiliser, modifier, redistribuer, vendre ; aucune garantie, aucune responsabilité |
| Maintenu par | [L’équipe macleanup](/about-the-author) |
