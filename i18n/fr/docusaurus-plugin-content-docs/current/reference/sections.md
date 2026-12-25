---
title: "Les 28 sections de macleanup, une par une"
description: "Chaque section de macleanup, de 0 à 27 : ce qu’elle supprime, si elle a besoin de sudo, si c’est réversible et quelles options changent sa sélection."
topics: [reference, sections, macos, cleanup, sudo]
sidebar_position: 2
sidebar_label: "Les 28 sections"
keywords: [macleanup sections, macleanup section 23, section 21 uninstall, macleanup section list]
---

# Les 28 sections

**macleanup est organisé en vingt-huit sections numérotées, et rien ne s’exécute si vous ne le sélectionnez pas** — dans le menu interactif, par numéro avec `--only`, ou avec `--all` / `--profile`.

Affichez le catalogue à jour quand vous voulez :

```bash
macleanup --list
```

## Légende {#legend}

| Colonne | Signification |
|---|---|
| **Sudo** | A besoin de root. Ignorée, jamais exécutée à moitié, quand sudo n’est pas disponible ou que `--no-sudo` est donnée |
| **Risque** | 🟢 suppression directe courante (pas toujours reconstructible) · 🟡 va dans la Corbeille · 🔴 suppression définitive aux effets plus lourds · ⚪️ rapport seulement |
| **Dans `--all`** | Fait partie du lot sûr `0, 3, 5, 7, 8, 9, 15, 18, 22, 26` |
| **Profonde** | Demande `--i-understand-deep` en plus de `--yes` pour s’exécuter sans surveillance |

## Le catalogue complet {#the-full-catalogue}

| # | Section | Sudo | Risque | Dans `--all` | Profonde |
|---|---|:-:|:-:|:-:|:-:|
| 0 | Santé du système et suivi des processus | — | ⚪️ | ✅ | — |
| 1 | Caches Xcode, DerivedData, simulateurs | — | 🟢 | — | — |
| 2 | Caches Android / Gradle | — | 🟢 | — | — |
| 3 | Caches des gestionnaires de paquets | — | 🟢 | ✅ | — |
| 4 | Nettoyage de Docker ; nettoyage facultatif des volumes, en interactif | — | 🔴* | — | — |
| 5 | Caches de l’utilisateur | — | 🟢 | ✅ | — |
| 6 | Caches du système (`/Library/Caches`) | ✅ | 🟢 | — | ✅ |
| 7 | Journaux, utilisateur et système | ✅ | 🟢 | ✅ | — |
| 8 | Fichiers temporaires | — | 🟢 | ✅ | — |
| 9 | Caches de mise à jour | ✅ | 🟢 | ✅ | — |
| 10 | Vider la Corbeille | — | 🔴 | — | ✅ |
| 11 | Instantanés locaux de Time Machine | ✅ | 🔴 | — | ✅ |
| 12 | Recherche de restes d’apps | — | 🟡 | — | — |
| 13 | Entretien du système (`periodic`) | ✅ | 🟢 | — | — |
| 14 | Cache profond `/private/var/folders` — **demande un redémarrage** | ✅ | 🔴 | — | ✅ |
| 15 | Rapport sur les restes d’installation | — | ⚪️ | ✅ | — |
| 16 | Sauvegardes d’appareils iOS / iPadOS | — | 🔴 | — | — |
| 17 | Archives Xcode | — | 🔴 | — | — |
| 18 | Rapport sur les fichiers volumineux (≥ 500 Mo dans `$HOME`) | — | ⚪️ | ✅ | — |
| 19 | Caches de navigateurs | — | 🟢 | — | — |
| 20 | Réinitialisation DNS / mDNS | ✅ | 🟢 | — | — |
| 21 | Apps inutilisées N+ jours — vérification ou désinstallation groupée | — | 🟡 | — | ✅ |
| 22 | Libération de l’espace purgeable | — | 🟢 | ✅ | — |
| 23 | Anciens fichiers de compilation N+ jours | — | 🔴 | — | — |
| 24 | Fichiers volumineux et anciens ≥ N Go, inutilisés N+ jours | — | 🟡 | — | ✅ |
| 25 | Contrôle des LaunchAgents / LaunchDaemons et suppression facultative | ✅* | 🔴 | — | Suppression* |
| 26 | Rapport d’utilisation du disque | — | ⚪️ | ✅ | — |
| 27 | Entretien de l’interface de macOS — QuickLook + caches de polices | ✅† | 🟢 | — | — |

\* La section 4 conserve les volumes par défaut. Son nettoyage des volumes, à part et uniquement interactif, supprime définitivement leurs données. La section 25 n’a besoin de sudo que pour supprimer des éléments sous `/Library/` ; la suppression par lot demande à la fois `--yes` et `--i-understand-deep`. † Sudo seulement pour le nettoyage facultatif du cache des polices de tout le système. Menu / `--only` uniquement.

## Sections en lecture seule {#read-only-sections}

Elles écrivent un `.txt` daté dans `~/.macleanup/reports/` et ne suppriment rien. `--profile audit` les contient, avec les sections 12 et 21, qui peuvent placer des éléments dans la Corbeille après confirmation, et la section 25, qui peut supprimer des éléments de démarrage.

### Section 0 — Santé du système et suivi des processus {#section-0--system-health-and-process-monitor}

Une vue d’ensemble de l’état du système et des processus en cours. Purement diagnostique.

### Section 15 — Rapport sur les restes d’installation {#section-15--installer-leftovers-report}

Liste les restes d’installateurs qu’elle sait reconnaître. À titre indicatif — elle ne supprime rien.

### Section 18 — Rapport sur les fichiers volumineux {#section-18--large-files-report}

Tout ce qui fait ≥ 500 Mo sous `$HOME`. Contrairement à la section 24, elle n’applique **aucun filtre d’âge** ; c’est donc la bonne section pour voir les gros fichiers, quelle que soit la dernière fois que vous les avez ouverts.

### Section 26 — Rapport d’utilisation du disque {#section-26--disk-usage-report}

Utilisation par dossier pour `$HOME` et `~/Library`. En général, la réponse la plus rapide à « où est passé mon disque ».

## Contrôle avec suppression facultative {#audit-with-optional-removal}

### Section 25 — Contrôle des LaunchAgents / LaunchDaemons {#section-25--launchagents--launchdaemons-audit}

Trouve les éléments d’ouverture orphelins — des entrées de démarrage dont la cible n’existe plus. En mode interactif, vous sélectionnez les plists à décharger et à supprimer définitivement. En mode par lot, elle reste un simple rapport si `--yes` **et** `--i-understand-deep` ne sont pas présentes toutes les deux ; cette combinaison sélectionne tous les anciens éléments signalés. Supprimer un élément sous `/Library/` demande sudo. Utilisez `--dry-run` pour examiner d’abord les candidats.

La version 4.7.1 conserve les espaces dans le chemin de programme structuré d’un plist ; une cible existante sous `Application Support` n’est donc plus prise pour un orphelin. Le contrôle ignore une chaîne brute ambiguë au lieu de deviner son chemin.

## Sections de cache {#cache-sections}

### Section 1 — Caches Xcode, DerivedData, simulateurs {#section-1--xcode-caches-deriveddata-simulators}

Nettoyage selon l’âge de `~/Library/Developer/Xcode/DerivedData`, des dossiers `iOS`, `tvOS` et `watchOS DeviceSupport`, des `Logs` de Xcode, de `DocumentationCache` et de `~/Library/Caches/com.apple.dt.Xcode`. Exécute aussi `xcrun simctl delete unavailable`.

Une **confirmation facultative à part** propose d’effacer entièrement `~/Library/Developer/CoreSimulator` — l’état enregistré de tous les simulateurs est alors perdu, et les apps installées reviennent à leur première ouverture.

Se règle avec `--cache-age-days`. Les projets compilés récemment survivent même quand le dossier parent est énorme, car la vérification d’âge lit atime en plus de mtime.

### Section 2 — Caches Android / Gradle {#section-2--android--gradle-caches}

Nettoyage selon l’âge des caches de compilation Gradle et du SDK Android. Se règle avec `--cache-age-days`.

### Section 3 — Caches des gestionnaires de paquets {#section-3--package-manager-caches}

Caches de npm, yarn, pnpm, Homebrew, pip, CocoaPods, cargo, go, Ruby et Flutter. Les caches de paquets choisis peuvent en général être téléchargés de nouveau. Les reconstruire peut prendre du temps ou demander une connexion réseau.

`brew autoremove` est **désactivé par défaut** et doit être demandé avec `--brew-autoremove` — il peut désinstaller des formules jugées désormais dépendances inutilisées et casser des outils installés globalement. Voir [Récupération](/recovery).

### Section 4 — Nettoyage de Docker {#section-4--docker-prune}

Nettoie les conteneurs, images, réseaux et le cache de compilation inutilisés. Les volumes sont conservés par défaut. Une question à part, uniquement interactive et à `yes` saisi, propose de nettoyer les volumes inutilisés ; ils peuvent contenir la seule copie d’une base de données. Le mode par lot ignore le nettoyage des volumes. Le démon Docker doit être en marche.

### Section 5 — Caches de l’utilisateur {#section-5--user-caches}

Balaie `~/Library/Caches`, en option `~/Library/Saved Application State` (oui par défaut, confirmation à part) et `~/Library/Logs/DiagnosticReports`.

**Toujours conservés :** les entrées d’Apple (`com.apple.*`), tous les navigateurs pris en charge, les gestionnaires de mots de passe (1Password, Bitwarden, KeePassXC) et `Caches/node` — supprimer ce dernier casserait tous les yarn ou pnpm fixés par corepack.

Effacer Saved Application State fait que les apps ne rouvrent plus les fenêtres que vous aviez laissées ouvertes. C’est le comportement attendu, pas une panne.

### Section 6 — Caches du système {#section-6}

Balaie les entrées de `/Library/Caches` qui ne sont pas d’Apple. Les caches Apple sont conservés. **Demande sudo** — la barrière sudo tient lieu de confirmation. Derrière la barrière des sections profondes.

### Section 7 — Journaux {#section-7--logs}

Nettoie les fichiers journaux de l’utilisateur et du système, avec un seuil d’âge différent selon l’emplacement. Seuls les anciens fichiers partent. sudo est nécessaire pour la partie système.

### Section 8 — Fichiers temporaires {#section-8--temp-files}

Seulement les fichiers ordinaires de l’utilisateur, au premier niveau de `$TMPDIR` et `/private/tmp`, vieux d’au moins deux jours. Les entrées imbriquées et `~/tmp` ne sont pas touchées.

### Section 9 — Caches de mise à jour {#section-9--update-caches}

Caches des mises à jour macOS téléchargées. Demande sudo.

### Section 19 — Caches de navigateurs {#section-19--browser-caches}

Vide les caches HTTP et de code dans **chaque profil**, pas seulement `Default`.

**Famille Chromium :** Chrome, Chrome Canary, Brave, Edge, Vivaldi, Chromium, Opera, Opera GX, DuckDuckGo, Arc. Seuls ces sous-dossiers sont touchés : `Cache`, `Code Cache`, `GPUCache`, `DawnGraphiteCache`, `DawnWebGPUCache`, `Service Worker/CacheStorage`, `Service Worker/ScriptCache`.

**Famille Firefox :** Firefox, Developer Edition, Nightly, LibreWolf, Floorp, Zen — l’entrée de cache du premier niveau et le `cache2` de chaque profil.

**Les données de profil, l’historique, les identifiants, les favoris et les extensions restent intacts.** Safari n’a droit qu’à un conseil : macleanup vous dit de le vider depuis le menu de Safari.

Attendez-vous à des pages plus lentes à charger le temps que le cache se refasse, et peut-être à être déconnecté de certains sites.

### Section 20 — Réinitialisation DNS / mDNS {#section-20--dns--mdns-reset}

`dscacheutil -flushcache`, `killall -HUP mDNSResponder`, et `ipconfig set en0 DHCP` quand `en0` existe. Tout avec sudo. Aucune donnée de l’utilisateur.

### Section 22 — Libération de l’espace purgeable {#section-22--purgeable-space-trigger}

Demande à macOS de récupérer l’espace purgeable. C’est macOS qui décide de ce qui est vraiment purgé.

### Section 27 — Entretien de l’interface de macOS {#section-27--macos-ui-maintenance}

Vide le cache des vignettes QuickLook et les caches de polices. sudo seulement pour le nettoyage facultatif des polices de tout le système. Menu / `--only` uniquement — jamais dans `--all`.

## Sections qui suppriment {#destructive-sections}

### Section 10 — Vider la Corbeille {#section-10--empty-trash}

Compte, puis vide `~/.Trash` après une confirmation explicite, puis la corbeille de l’utilisateur sur chaque volume **externe** monté — chacune avec sa propre confirmation et son calcul de taille. Le volume de démarrage et les montages en lecture seule sont ignorés.

:::danger[C’est irréversible]
Vider la Corbeille, c’est aussi renoncer à récupérer ce que les sections 12, 21 et 24 y ont placé plus tôt dans la même session.

La section 10 n’est ni dans `--all` ni dans `minimal`. Pour une exécution sans surveillance, sélectionnez-la explicitement et passez à la fois `--yes` et `--i-understand-deep`.
:::

### Section 11 — Instantanés locaux de Time Machine {#section-11--time-machine-local-snapshots}

Liste les instantanés APFS locaux avec `tmutil listlocalsnapshots /` et supprime ceux que vous confirmez. Demande sudo. Derrière la barrière des sections profondes.

Ces instantanés sont vos points de retour locaux ; les supprimer retire la possibilité de restaurer des changements locaux récents. APFS peut ne pas indiquer tout de suite l’espace libéré — il le récupère à son rythme ; un `df -h /` inchangé est donc normal.

### Section 12 — Restes d’apps {#section-12--orphaned-app-data}

Cherche dans `~/Library` les données d’applications dont l’app parente n’est plus installée, et propose de les placer dans la Corbeille. Interactive. Si le Finder n’arrive pas à les déplacer, les données concernées restent à leur place.

Soumise à la [règle des deux conditions](/before-you-run/safety-model#the-two-condition-rule) : un élément n’est proposé que s’il ne correspond à aucune app installée **et** n’a pas été touché depuis au moins `--idle-days` jours. C’est encore vous qui le sélectionnez.

« Restes d’apps » est une heuristique. Relisez la liste au lieu de confirmer les yeux fermés.

### Section 13 — Entretien du système (`periodic`) {#section-13--system-maintenance-periodic}

Exécute l’entretien `periodic` propre à macOS — surtout la rotation des journaux. Demande sudo. Retirée du lot sûr de `--all` dans la 4.5.0, car lancer sans surveillance un entretien privilégié du système est autre chose que vider un cache.

### Section 14 — Cache profond `/private/var/folders` {#section-14}

Efface le cache profond de l’utilisateur. **Demande un redémarrage ensuite** — macOS se comporte bizarrement tant que vous n’avez pas redémarré, car des processus en cours gardent cet état ouvert.

La barrière la plus forte de l’outil : sudo, un **`yes` saisi** (pas seulement `y`), jamais dans `--all`, et `--i-understand-deep` pour s’exécuter sans surveillance.

### Section 16 — Sauvegardes d’appareils iOS / iPadOS {#section-16--ios--ipados-device-backups}

Liste les sauvegardes d’appareils pour les vérifier une par une et supprime celles que vous confirmez.

Ici, `--idle-days` ne fait que **mettre en évidence** avec un repère `[idle ≥Nd]` — il n’y a pas de barrière de suppression, et la section supprimera toute sauvegarde que vous confirmez, récente ou non. Une sauvegarde d’appareil peut être la seule copie des données d’un téléphone.

### Section 17 — Archives Xcode {#section-17--xcode-archives}

Vérification et suppression archive par archive. `--idle-days` met seulement en évidence, comme dans la section 16.

Les archives contiennent les dSYM nécessaires pour symboliser les rapports de plantage des versions que vous avez déjà livrées. Supprimer l’archive d’une version publiée veut dire que vous ne pourrez plus symboliser ses plantages.

### Section 21 — Apps inutilisées N+ jours {#section-21}

Trouve les applications inutilisées depuis au moins `--threshold` jours (100 par défaut) et propose une vérification ou une désinstallation groupée, avec sélection multiple.

Une désinstallation place l’app dans la **Corbeille** et retire ses données associées connues — support d’application, caches, préférences, conteneurs et Group Containers. C’est ce qui en fait une vraie désinstallation, et cela veut dire aussi que les données locales de l’app partent avec elle. Exportez d’abord du conteneur d’une app ce dont vous avez besoin.

La détection d’inactivité utilise cinq signes et **ignore toute app sans signe exploitable** ; elle en signale volontairement trop peu.

Derrière la barrière des sections profondes. `--only 21 --yes --i-understand-deep` désinstalle toutes les apps inutilisées sans autre question.

### Section 23 — Anciens fichiers de compilation {#section-23}

Balaie vos dossiers d’analyse à la recherche de dossiers de compilation — `node_modules`, `vendor`, `dist`, `.next`, `target`, `Pods` et similaires — non touchés depuis au moins `--stale-build-days` jours (se rabat sur `--idle-days` ; 100 par défaut).

**Supprimés définitivement, pas placés dans la Corbeille.** Réinstallables en principe, mais seulement tant que le lockfile se résout et que le registre fournit encore ces versions.

Deux garde-fous, ajoutés tous les deux après l’incident de la v4.3.0 :

- Une liste stricte, `CRITICAL_HOME_DIRS`. La section 23 refuse d’entrer dans `~/.bun`, `~/.pnpm-store`, `~/.local/share/pnpm`, `~/.npm-packages`, `~/.volta` et leurs semblables, quelles que soient les dates.
- **Aucun repli silencieux sur `$HOME`.** Si aucun dossier de développement habituel n’existe et que `--scan-roots` n’a pas été donnée, elle s’arrête sur une erreur et demande des dossiers d’analyse.

Protégez d’autres dossiers avec `--exclude-path`, qui peut être répétée.

### Section 24 — Fichiers volumineux et anciens {#section-24--large-stale-files}

Trouve les fichiers d’au moins `--large-file-size-gb` Go (1 par défaut) dont l’atime **et** le mtime datent d’au moins `--large-file-days` jours (100 par défaut), et place dans la **Corbeille** ceux que vous confirmez. Derrière la barrière des sections profondes.

Comme les deux dates comptent, un gros fichier que vous avez simplement ouvert récemment n’est pas signalé. Si vous attendiez un fichier et qu’il n’apparaît pas, c’est la raison — baissez le seuil ou utilisez la section 18, qui n’a pas de filtre d’âge.

## Sélection multiple interactive {#interactive-multi-select}

Quand une section demande **"Select items (1..N)"** :

| Saisie | Signification |
|---|---|
| `all` ou `a` | Tous les éléments |
| `none` ou vide | Rien |
| `1,3,5-7,12` | Éléments 1, 3, 5, 6, 7, 12 |
| `7-3` | Intervalle inversé — remis automatiquement en 3..7 |

Les valeurs hors intervalle ou illisibles sont ignorées sans message.

## Suite {#next}

- [Référence de la ligne de commande](/reference/cli) — les options qui règlent ces sections.
- [Profils](/reference/profiles) — les sections qu’exécute chaque ensemble.
- [Modèle de sécurité](/before-you-run/safety-model) — les barrières en détail.
