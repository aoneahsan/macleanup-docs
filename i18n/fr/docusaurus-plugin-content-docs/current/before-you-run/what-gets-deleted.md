---
title: "Ce que macleanup supprime, section par section"
description: "Mode de suppression, moyen de récupération et limites de chaque section de macleanup, par niveau : suppression directe courante, Corbeille ou suppression définitive."
topics: [safety, deletion, macos, cleanup, reference]
sidebar_position: 1
sidebar_label: "Ce qui est supprimé"
keywords: [what does macleanup delete, is macleanup safe, mac cleanup irreversible, macleanup trash]
---

# Ce qui est supprimé

**macleanup supprime des fichiers de différentes façons, et le moyen de les récupérer dépend de la section.** Certains caches se reconstruisent. Les journaux, les fichiers temporaires et les états d’apps peuvent contenir des données uniques. Les éléments placés dans la Corbeille peuvent être restaurés tant qu’elle n’est pas vidée. Une suppression directe demande une sauvegarde pour être récupérée.

Cette page est l’inventaire complet. Lisez les trois niveaux ci-dessous, puis cherchez les sections que vous comptez exécuter dans [Les 28 sections](/reference/sections).

:::tip[Rien sur cette page ne s’exécute tout seul]
macleanup ne touche qu’à une section que vous avez sélectionnée — dans le menu interactif, par numéro avec `--only`, ou avec `--all` / `--profile`. Les sections que vous ne choisissez pas ne s’exécutent jamais.
:::

## Les trois niveaux {#the-three-tiers}

| Niveau | Ce qui se passe | Récupération |
|---|---|---|
| **1 — Suppression directe courante** | Caches, journaux, fichiers temporaires et certains états d’apps sont supprimés | Certains caches se reconstruisent ; les journaux, données temporaires et états d’apps uniques demandent une sauvegarde |
| **2 — Placé dans la Corbeille** | Les restes d’apps (section 12), les apps (section 21) et les fichiers volumineux et anciens (section 24) vont dans la Corbeille | Remettez-les en place, tant que vous n’avez pas vidé la Corbeille |
| **3 — Supprimé définitivement** | Effacé directement. Instantanés, archives, sauvegardes, dossiers de compilation, contenu de la Corbeille | **Votre sauvegarde uniquement.** Il n’y a pas d’annulation |

## Niveau 1 — Suppression directe courante {#tier-1--routine-direct-removal}

Ces entrées comprennent des caches, des journaux, des états enregistrés ou des fichiers temporaires. Tout ne se reconstruit pas. La section 4 propose aussi, à part et en mode interactif, un nettoyage irréversible des volumes Docker ; voir le niveau 3. La section 5 peut effacer l’état enregistré des fenêtres.

| Section | Ce qu’elle supprime | Protection notable |
|---|---|---|
| 1 | `DerivedData` de Xcode, `iOS`/`tvOS`/`watchOS DeviceSupport`, `Logs` de Xcode, `DocumentationCache`, le cache `com.apple.dt.Xcode` ; les simulateurs indisponibles | Tient compte de l’âge — les projets compilés récemment survivent. Effacer entièrement `CoreSimulator` demande une confirmation à part |
| 2 | Caches de compilation Gradle, caches de compilation du SDK Android | Tient compte de l’âge |
| 3 | Caches des gestionnaires de paquets : npm, yarn, pnpm, Homebrew, pip, CocoaPods, cargo, go, Ruby, Flutter | Tient compte de l’âge. `brew autoremove` est **désactivé par défaut** — voir [la note sur la 4.3.0](/recovery) |
| 4 | Conteneurs, images, réseaux et cache de compilation Docker inutilisés | Demande le démon Docker ; les volumes nommés sont conservés par défaut |
| 5 | Entrées de `~/Library/Caches`, `~/Library/Saved Application State`, `~/Library/Logs/DiagnosticReports` | Apple (`com.apple.*`), tous les navigateurs pris en charge, les gestionnaires de mots de passe (1Password, Bitwarden, KeePassXC) et `Caches/node` sont **toujours conservés** |
| 6 | Entrées de `/Library/Caches` qui ne sont pas d’Apple (sudo) | Caches Apple conservés. Entièrement ignorée sans sudo |
| 7 | Anciens fichiers journaux de l’utilisateur et du système (sudo pour ceux du système) | Seuil d’âge par emplacement — les journaux récents sont conservés |
| 8 | Vieux fichiers ordinaires au premier niveau de `$TMPDIR` et `/private/tmp` | Seulement les fichiers de l’utilisateur vieux d’au moins deux jours ; ne touche ni aux entrées imbriquées ni à `~/tmp` |
| 9 | Caches des mises à jour téléchargées (sudo) | — |
| 19 | Caches HTTP et de code de Chrome, Chrome Canary, Brave, Edge, Vivaldi, Chromium, Opera, Opera GX, DuckDuckGo, Arc et de la famille Firefox (Firefox, Dev Edition, Nightly, LibreWolf, Floorp, Zen), dans **chaque profil** | Seulement les sous-dossiers de cache (`Cache`, `Code Cache`, `GPUCache`, caches des service workers). **Les données de profil, l’historique, les identifiants, les favoris et les extensions restent intacts.** Safari n’a droit qu’à un conseil — macleanup vous dit de le vider vous-même |
| 27 | Cache des vignettes QuickLook et caches de polices (sudo seulement pour le nettoyage facultatif des polices de tout le système) | Menu / `--only` uniquement — jamais dans `--all` |

**À savoir sur la section 5.** Effacer Saved Application State fait que les apps ne rouvrent plus les fenêtres que vous aviez laissées ouvertes. C’est un vrai changement de comportement, pas un bug, et une confirmation facultative à part.

**À savoir sur la section 19.** Vider les caches de navigateurs peut vous déconnecter de certains sites et ralentit le prochain chargement des pages, le temps que le cache se refasse. Cela ne supprime ni vos mots de passe, ni vos favoris, ni votre historique.

## Niveau 2 — Placé dans la Corbeille {#tier-2--moved-to-the-trash}

Récupérable — mais seulement tant que la Corbeille n’est pas vidée, y compris par la section 10 dans la même session.

| Section | Ce qui va dans la Corbeille |
|---|---|
| 12 | Données de support et de conteneurs d’applications sans app parente installée |
| 21 | Applications inutilisées depuis au moins `--threshold` jours, **avec leurs données associées connues** — support d’application, caches, préférences, conteneurs et Group Containers |
| 24 | Fichiers d’au moins `--large-file-size-gb` Go et non touchés depuis au moins `--large-file-days` jours |

:::warning[La section 21 retire aussi les données associées]
Une désinstallation, ce n’est pas seulement le `.app`. La section 21 retire aussi les dossiers de support et de conteneur connus de l’app. C’est ce qui en fait une vraie désinstallation — et cela veut dire aussi que les données locales de l’app partent avec elle. Si une app garde dans son conteneur des documents auxquels vous tenez, exportez-les d’abord.

Si le Finder ne peut pas placer un élément dans la Corbeille, macleanup le laisse à sa place et signale l’échec. Il ne supprime pas cet élément directement.

macleanup retire les emplacements qu’il connaît. Une application qui range des données à un endroit inhabituel peut laisser des fichiers — aucun désinstalleur ne peut promettre le contraire.
:::

## Niveau 3 — Supprimé définitivement {#tier-3--permanently-deleted}

Rien ici ne va dans la Corbeille. Quand une section de ce niveau s’exécute, les données sont effacées, et seule une sauvegarde les ramène.

| Section | Ce qui est supprimé définitivement | Pourquoi c’est ici |
|---|---|---|
| 4 (facultatif) | Volumes Docker inutilisés, seulement après un `yes` saisi à part en mode interactif | Un volume nommé peut contenir la seule copie d’une base de données ; le mode par lot ignore le nettoyage des volumes |
| 10 | Tout ce qui est dans `~/.Trash`, et la corbeille de l’utilisateur sur chaque volume **externe** monté | Vider la Corbeille est définitif — y compris ce que les sections 12, 21 et 24 y ont mis plus tôt dans la même session |
| 11 | Instantanés locaux APFS de Time Machine | Ce sont vos points de retour locaux. Les supprimer retire la possibilité de restaurer des changements locaux récents |
| 14 | Le cache profond `/private/var/folders` (sudo) | **Demande un redémarrage ensuite.** Exige un `yes` saisi, pas seulement `y` |
| 16 | Sauvegardes d’appareils iOS / iPadOS que vous sélectionnez | Une sauvegarde d’appareil peut être la seule copie des données d’un téléphone. Vérification interactive, appareil par appareil |
| 17 | Archives Xcode que vous sélectionnez | Les archives contiennent les dSYM nécessaires pour symboliser les rapports de plantage des versions déjà livrées |
| 23 | Anciens dossiers de compilation dans vos dossiers d’analyse — `node_modules`, `vendor`, `dist`, `.next`, `target`, `Pods` et similaires | Réinstallables en principe, mais seulement si le lockfile et le réseau suivent. Une dépendance privée ou retirée peut ne pas revenir |
| 25 (facultatif) | Fichiers `.plist` des anciens LaunchAgents ou LaunchDaemons sélectionnés | Ils sont déchargés et supprimés définitivement. En mode par lot, `--yes` et `--i-understand-deep` sont toutes les deux exigées ; cette combinaison sélectionne tous les candidats |
| 13 | Exécute `sudo periodic` — la rotation des journaux et l’entretien propres à macOS | Pas une suppression de macleanup à proprement parler ; c’est macOS qui décide de ce qu’il fait tourner |
| 20 | Vide les caches DNS/mDNS et renouvelle le DHCP sur `en0` (sudo) | Aucune donnée de l’utilisateur ; listée pour être complet |
| 22 | Demande à macOS de récupérer l’espace purgeable | C’est macOS qui décide de ce qu’il purge |

:::danger[La section 14 demande un redémarrage]
L’effacement de `/private/var/folders` retire un état temporaire de l’utilisateur que des processus en cours gardent ouvert. macOS se comporte bizarrement tant que vous n’avez pas redémarré. Cette section demande un `yes` saisi, ne fait jamais partie de `--all`, et a besoin de `--i-understand-deep` pour s’exécuter sans surveillance.
:::

## Les sections qui ne suppriment rien {#sections-that-delete-nothing}

Elles ne font que lire et écrire un rapport dans `~/.macleanup/reports/`. Vous pouvez les exécuter sans risque à tout moment, et `--profile audit` les regroupe.

| Section | Produit |
|---|---|
| 0 | Santé du système et vue d’ensemble des processus en cours |
| 15 | Rapport sur les restes d’installation — à titre indicatif |
| 18 | Rapport sur les fichiers volumineux — tout ce qui fait ≥ 500 Mo sous `$HOME` |
| 26 | Rapport d’utilisation du disque pour `$HOME` et `~/Library` |

## Chemins protégés dans les sections de cache courantes {#paths-protected-in-routine-cache-sections}

- **Documents, photos, musique et code hors des chemins de nettoyage choisis.** La section 23 peut supprimer des fichiers dans un dossier de compilation retenu ; la section 24 peut retenir un gros fichier personnel ancien ; la section 21 peut placer dans la Corbeille les données du conteneur d’une app ; la section 10 vide ce qui est déjà dans la Corbeille. Vérifiez celles-là à part.
- **Favoris, historique, identifiants enregistrés, cookies en tant que données de profil et extensions des navigateurs** — la section 19 ne vide que les sous-dossiers de cache.
- **Données des gestionnaires de mots de passe** — les caches de 1Password, Bitwarden et KeePassXC sont sur la liste conservée de la section 5.
- **Caches système d’Apple** dans les sections 5 et 6.
- **Dossiers des gestionnaires d’outils** — `~/.bun`, `~/.pnpm-store`, `~/.local/share/pnpm`, `~/.npm-packages`, `~/.volta` et leurs semblables sont sur une liste stricte où la section 23 refuse d’entrer. Voir [Récupération](/recovery) pour l’incident qui l’a fait naître.
- **Tout ce qui est sur un montage en lecture seule, ou la corbeille du volume de démarrage sous `/Volumes`.**

## Les deux seuils qui décident de la plupart des suppressions {#the-two-thresholds-that-decide-most-deletions}

Deux nombres décident si un élément assez ancien pour être supprimé l’est vraiment. Les deux valent **100 jours** par défaut et regardent `atime` **et** `mtime`.

| Seuil | S’applique à | Option |
|---|---|---|
| Âge du cache | Sections 1, 2, 3 | `--cache-age-days N` |
| Âge d’inactivité | Sections 12 et 23 (barrière de suppression) ; 16 et 17 (mise en évidence seulement) | `--idle-days N` |

Comme `atime` compte, un fichier que vous avez simplement *ouvert* récemment survit. Une distribution Gradle lancée une fois par mois garde une date d’accès récente et est conservée, même si elle a été téléchargée il y a un an. Passer `0` désactive le filtre et transforme la section en effacement complet.

## Deux choses qui surprennent {#two-things-that-surprise-people}

**`--all` n’est pas « tout ».** Il n’exécute que le lot sûr — sections `0, 3, 5, 7, 8, 9, 15, 18, 22, 26`. Il ne sélectionne aucune des six sections profondes (6, 10, 11, 14, 21, 24).

**`--profile minimal --yes` conserve votre Corbeille.** Le profil `minimal`, c’est `5, 7, 8, 9`. Pour vider la Corbeille sans surveillance avec la section 10, sélectionnez-la explicitement et passez à la fois `--yes` et `--i-understand-deep`. Faites un aperçu de tout profil avec `--dry-run` avant d’ajouter `--yes`.

## Suite {#next}

- [L’aperçu avec `--dry-run`](/before-you-run/dry-run) — voir les chemins exacts avant toute suppression.
- [Modèle de sécurité](/before-you-run/safety-model) — les garanties, et leurs limites.
- [Les 28 sections](/reference/sections) — détail, besoins en sudo et options de chaque section.
