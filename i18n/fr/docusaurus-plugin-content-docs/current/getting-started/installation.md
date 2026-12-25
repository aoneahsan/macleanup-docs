---
title: "Installer macleanup avec npx, npm ou git"
description: "Trois façons d’exécuter macleanup sur macOS 11 ou ultérieur : avec npx sans rien installer, une installation npm globale, ou un checkout git qui se passe de Node."
topics: [installation, npx, npm, macos, setup]
sidebar_position: 1
sidebar_label: "Installation"
keywords: [install macleanup, npx macleanup, macleanup npm, macos cleanup install]
---

# Installation

**macleanup s’exécute de trois façons, et toutes lancent le même script avec les mêmes options.** Choisissez selon la fréquence d’utilisation : `npx` pour un nettoyage occasionnel, une installation globale pour un usage régulier, un checkout git si vous voulez d’abord lire chaque ligne ou si vous n’avez pas Node du tout.

## Configuration requise {#requirements}

| | |
|---|---|
| Système d’exploitation | **macOS 11 ou ultérieur.** L’outil refuse de démarrer ailleurs — il n’existe pas de version Linux ou Windows |
| Shell | bash **3.2+** — la version fournie par Apple, donc rien à installer |
| Node.js | Seulement pour les méthodes 1 et 2. Le checkout git n’en a pas besoin |
| Architecture | Puces Apple (arm64) et Intel (x64) |
| Disque | Le script est un seul fichier, d’environ 150 Ko |

## Méthode 1 — Sans installation, avec `npx` (recommandée) {#method-1--zero-install-via-npx-recommended}

```bash
npx macleanup
```

npm télécharge le paquet dans son cache, lance le menu interactif, puis récupère la place du cache. Rien n’est installé durablement.

```bash
npx macleanup --dry-run --all   # aperçu du lot sûr, sans rien supprimer
npx macleanup --list            # affiche toutes les sections, puis se termine
npx macleanup --version         # affiche la version
```

Pour forcer la version publiée la plus récente, sans passer par un cache npx périmé :

```bash
npx macleanup@latest --version
```

:::tip[Vos journaux et rapports ne sont jamais dans le cache npx]
Ils sont écrits dans `~/.macleanup/{logs,reports}/`, dans votre dossier personnel ; ils restent donc après chaque `npx` et après la récupération du cache qui suit. Voir [Rapports et journaux](/reference/reports-and-logs).
:::

## Méthode 2 — Installation globale, avec `npm` {#method-2--global-install-via-npm}

Le mieux si vous nettoyez régulièrement ou depuis cron, où le téléchargement npx à chaque exécution est du travail perdu.

```bash
npm install -g macleanup
```

Cela place **deux commandes identiques** dans votre `PATH` :

```bash
macleanup --version
macleanup --version      # même binaire, même comportement
```

Dans toute cette documentation, les exemples utilisent `macleanup`. Remplacez-le librement par `npx macleanup` ou `./macleanup.sh` — les arguments sont lus de la même façon.

Mettre à jour et retirer :

```bash
npm update -g macleanup     # mettre à jour
npm uninstall -g macleanup  # retirer la commande
```

Désinstaller le paquet ne supprime **pas** `~/.macleanup/`. Pour supprimer aussi ce dossier de données, lancez [`macleanup --uninstall-data`](/reference/cli#uninstall-data) avant de désinstaller, ou retirez le dossier à la main ensuite.

## Méthode 3 — Checkout git direct, sans Node {#method-3--direct-git-checkout-no-node-required}

L’option à choisir si vous voulez lire le code avant de l’exécuter — une envie raisonnable face à un outil qui supprime des fichiers.

```bash
git clone https://github.com/aoneahsan/macleanup.git
cd macleanup
chmod +x macleanup.sh
./macleanup.sh
```

Tout l’outil tient en deux fichiers :

| Fichier | Ce que c’est |
|---|---|
| `macleanup.sh` | L’outil entier — du bash simple, sans dépendances |
| `bin/macleanup.js` | Un petit lanceur Node qui ne fait que démarrer `bash` sur le script ci-dessus ; il existe pour que `npx` fonctionne |

Ouvrez l’un ou l’autre dans n’importe quel éditeur. Il n’y a ni étape de compilation, ni minification, ni binaire inclus.

## Vérifier l’installation {#verify-the-install}

```bash
macleanup --version     # affiche la version
macleanup --list        # affiche les 28 sections et se termine
```

Aucune des deux commandes ne supprime quoi que ce soit, et `--list` est le moyen le plus rapide d’apprendre ce que veulent dire les numéros de section.

## La première commande à lancer {#first-command-to-run}

Ne commencez pas par un vrai nettoyage. Commencez par un aperçu :

```bash
macleanup --dry-run --all
```

Lisez ensuite [Votre première exécution](/getting-started/first-run) pour un guide complet.

## Facultatif : un fichier de configuration {#optional-a-config-file}

Si vous répétez toujours les mêmes seuils, mettez-les plutôt dans `~/.macleanuprc` :

```ini
# ~/.macleanuprc
cache-age-days = 60
idle-days = 120
large-file-size-gb = 2
```

Les options données en ligne de commande l’emportent toujours sur le fichier. Voir [Configuration](/reference/configuration).

## Problèmes d’installation {#troubleshooting-the-install}

| Symptôme | Cause et solution |
|---|---|
| `npx: command not found` | Node n’est pas installé. Installez-le depuis [nodejs.org](https://nodejs.org), ou utilisez la méthode 3, qui se passe de Node |
| `permission denied: ./macleanup.sh` | Le droit d’exécution a été perdu. `chmod +x macleanup.sh` |
| `this tool only runs on macOS. Detected platform: linux` | Il n’existe pas de version Linux — le script utilise des chemins et des commandes propres à macOS |
| `bash 3.2+ required` | Un bash anormalement vieux est utilisé pour lancer le script |

D’autres symptômes et solutions : [Dépannage](/troubleshooting).

## Suite {#next}

- [Votre première exécution](/getting-started/first-run) — une session guidée, l’aperçu d’abord.
- [Ce qui est supprimé](/before-you-run/what-gets-deleted) — à lire avant toute exécution réelle.
- [Référence de la ligne de commande](/reference/cli) — toutes les options.
