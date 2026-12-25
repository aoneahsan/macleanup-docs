---
title: "Récupérer des fichiers après une exécution de macleanup"
description: "Que faire quand un nettoyage a supprimé quelque chose d’utile, avec les commandes pour remettre en place les outils cassés par le bug de la section 23 de la v4.3.0."
topics: [recovery, incident, restore, 4.3.0, safety]
sidebar_position: 2
sidebar_label: "Récupération"
keywords: [macleanup broke my tools, restore bun pnpm after cleanup, macleanup 4.3.0 bug, brew autoremove undo]
---

# Récupération

**macleanup n’a pas d’annulation.** La Corbeille est la seule seconde chance intégrée, et elle ne couvre que les sections 12, 21 et 24. Tout le reste se restaure depuis une sauvegarde, ou se réinstalle.

Cette page couvre les moyens généraux de récupération, puis l’incident précis de la v4.3.0 qui a donné à la section 23 ses garde-fous.

## D’abord : regardez dans la Corbeille {#first-check-the-trash}

Les sections 12 (restes d’apps), 21 (désinstallation d’apps) et 24 (fichiers volumineux et anciens) **déplacent** les éléments au lieu de les supprimer. Si vous n’avez pas vidé la Corbeille — y compris par la section 10 dans la même session — ouvrez-la et remettez-les en place :

```bash
open ~/.Trash
```

Dans le Finder, faites un clic droit sur un élément et choisissez **Remettre** pour le ramener à son emplacement d’origine.

:::warning[L’autorisation du Finder compte]
Vider la Corbeille met fin à toute récupération. Si macOS refuse l’accès Automatisation au Finder, les sections 12, 21 et 24 laissent les éléments concernés à leur place et avertissent ; elles ne se rabattent pas sur la suppression directe. Voir [Dépannage](/troubleshooting).
:::

## Ensuite : regardez vos instantanés {#then-check-your-snapshots}

Si vous avez pris un instantané avant l’exécution — c’est pour cela que la documentation le suggère si souvent — vous pouvez le parcourir :

```bash
tmutil listlocalsnapshots /
```

Restaurez depuis l’interface de Time Machine, ou montez l’instantané pour en copier des fichiers un par un.

Si vous avez exécuté la section 11, les instantanés locaux ont été supprimés, et cette voie est fermée.

## Ce qui est vraiment irrécupérable {#what-is-genuinely-unrecoverable}

Dit franchement, car le savoir tôt évite de perdre du temps à chercher une solution qui n’existe pas :

| Supprimé par | Récupérable ? |
|---|---|
| Section 10 — Corbeille vidée | Non. Sauvegarde uniquement |
| Section 11 — instantanés locaux de Time Machine | Non |
| Section 14 — `/private/var/folders` | Non, et c’est fait pour être passager. Redémarrez |
| Section 16 — sauvegardes d’appareils iOS | Non. Refaites la sauvegarde de l’appareil si vous l’avez encore |
| Section 17 — archives Xcode | Non. Les plantages d’une version livrée ne peuvent plus être symbolisés |
| Section 23 — dossiers de compilation | Seulement en réinstallant, et seulement tant que le lockfile se résout |
| Sections 1 à 9, 19, 27 — caches et journaux | Rien à récupérer ; ils se reconstruisent |

## L’incident de la section 23 de la v4.3.0 {#the-430-incident}

**La v4.3.0 avait un bug qui cassait des outils de développement installés globalement.** La section 23 pouvait entrer dans les dossiers des gestionnaires d’outils — `~/.bun`, `~/.pnpm-store`, `~/.local/share/pnpm`, `~/.npm-packages`, `~/.volta` — et y supprimer des dossiers du genre `node_modules`.

**Corrigé dans la 4.3.1** par la liste `CRITICAL_HOME_DIRS`, qui fait refuser à la section 23 l’entrée dans ces chemins quelles que soient les dates, et par le retrait du repli silencieux sur `$HOME` : la section s’arrête sur une erreur et demande `--scan-roots` au lieu d’analyser tout votre dossier personnel.

Vous étiez concerné si vous avez exécuté la 4.3.0 avec `--scan-roots $HOME`, ou une 4.3.0 qui s’est rabattue d’elle-même sur `$HOME`, et que vos outils globaux ont ensuite cessé de fonctionner.

### Remettre en place les outils courants {#restoring-the-common-toolchains}

```bash
# bun — une ligne curl le réinstalle proprement
curl -fsSL https://bun.sh/install | bash

# pnpm — corepack est fourni avec Node 16+, rien d’autre à installer
corepack enable
corepack prepare pnpm@latest --activate
# puis réinstallez vos paquets pnpm globaux, par exemple :
pnpm add -g typescript ts-node prettier eslint

# yarn — la même voie, par corepack
corepack prepare yarn@stable --activate

# nvm + Node — si ~/.nvm a survécu, il suffit de le recharger
source "$HOME/.nvm/nvm.sh"
nvm use --lts

# paquets npm globaux — réinstallez depuis un npm-shrinkwrap récent si vous en avez
# un ; sinon, listez-les à la main
npm install -g typescript prettier serve

# Volta, asdf, fnm, Deno, rbenv, pyenv, rustup — relancez leurs installateurs
curl https://get.volta.sh | bash
curl https://raw.githubusercontent.com/asdf-vm/asdf/master/bin/install | sh
curl -fsSL https://fnm.vercel.app/install | bash
curl -fsSL https://deno.land/install.sh | sh
```

### Si `brew autoremove` a désinstallé une formule {#if-brew-autoremove-uninstalled-a-formula}

C’est arrivé quand la 4.3.0 s’exécutait en mode `--all` et qu’une dépendance de l’un de vos outils était jugée « plus nécessaire » — en pratique `node`, `python` ou `openssl`, ce qui casse sans bruit tout ce qui repose dessus.

```bash
brew log                                    # formules désinstallées récemment
brew install node python openssl            # réinstallez celles que vous voulez encore
```

**`brew autoremove` ne s’exécute que sur demande depuis la 4.3.1**, avec [`--brew-autoremove`](/reference/cli#brew-autoremove). Il ne fait pas partie du déroulement par défaut.

### Pourquoi cela compte au-delà de la 4.3.0 {#why-this-matters-beyond-430}

Cet incident est le meilleur argument concret pour les habitudes que cette documentation répète :

- **Un aperçu avec `--dry-run` avant toute exécution réelle.** Les mauvais chemins auraient été visibles dans un aperçu.
- **Donnez à la section 23 des `--scan-roots` explicites.** Ne laissez jamais une section d’analyse deviner où se trouve votre code.
- **Protégez le travail en cours avec `--exclude-path`.** Elle peut être répétée, et ne coûte qu’une option.

## Si les dépendances d’un projet ont été supprimées {#if-a-projects-dependencies-were-removed}

La section 23 supprime des dossiers de compilation, pas du code source. Votre code et votre lockfile sont intacts ; réinstallez donc :

```bash
cd ~/path/to/project
npm ci            # ou : yarn install --immutable / pnpm install --frozen-lockfile
```

Cela marche tant que le lockfile se résout et que le registre fournit encore ces versions. Un registre privé auquel vous n’avez plus accès, ou une version retirée, ne reviendra pas — c’est exactement pour cela que la section 23 est classée comme suppression définitive dans [Ce qui est supprimé](/before-you-run/what-gets-deleted).

## Éviter le prochain {#preventing-the-next-one}

```bash
# Un instantané avant une grosse exécution
tmutil snapshot

# Un aperçu de tout, toujours
macleanup --profile deep --dry-run

# Soyez explicite sur les dossiers d’analyse, et protégez ce qui est en cours
macleanup --only 23 \
  --scan-roots "$HOME/Code:$HOME/repos" \
  --exclude-path "$HOME/Code/active-client" --dry-run

# Gardez des seuils prudents dans ~/.macleanuprc
```

## Signaler un bug de perte de données {#reporting-a-data-loss-bug}

Si macleanup a supprimé quelque chose qu’il n’aurait pas dû, cela vaut la peine d’être signalé — la liste `CRITICAL_HOME_DIRS` existe parce que quelqu’un a signalé exactement cela.

```bash
macleanup --report-issue
```

Pour tout ce qui touche à la sécurité — traversée de chemins, un `rm -rf` involontaire, un cas de fuite de données — écrivez en privé à **aoneahsan@gmail.com** au lieu d’ouvrir une issue publique.

## Suite {#next}

- [Dépannage](/troubleshooting) — du symptôme à la solution, pour les problèmes sans perte de données.
- [Modèle de sécurité](/before-you-run/safety-model) — les garde-fous ajoutés après cet incident.
- [Ce qui est supprimé](/before-you-run/what-gets-deleted) — ce qui est réversible et ce qui ne l’est pas.
