---
title: "Historique des versions de macleanup"
description: "Ce qui a changé dans chaque version de macleanup : corrections de sécurité, règle des deux conditions, nettoyage des caches selon l’âge et sections ajoutées."
topics: [changelog, releases, versions, history]
sidebar_position: 6
sidebar_label: "Historique des versions"
keywords: [macleanup changelog, macleanup versions, macleanup 5.2.2, macleanup 5.2.1, macleanup 5.2.0, macleanup 5.1.0, macleanup 5.0.0, macleanup 4.7.1, macleanup 4.3.1 safety fix]
---

# Historique des versions

**L’essentiel de chaque version, la plus récente d’abord.** L’historique complet qui fait foi se trouve avec le code : [CHANGELOG.md](https://github.com/aoneahsan/macleanup/blob/main/CHANGELOG.md). Les versions suivent le [versionnage sémantique](https://semver.org).

Cette documentation décrit la **5.3.3**. Vérifiez la version publiée avec `macleanup --check-update` avant d’installer ou de mettre à jour.

```bash
macleanup --version        # ce que vous avez
macleanup --check-update   # ce qui est publié
```

Les entrées d’avant la 5.0.0 utilisent les noms de l’époque.

## 5.3.3 — un aperçu montre tout ce que l’exécution supprime {#533--a-preview-lists-everything-the-run-deletes}

*Publiée le 2026-12-25.*

- Avec `--only` ou `--profile`, `--dry-run` omettait les étapes qui posent d’abord une question, alors que la même exécution avec `--yes` les effectuait. Il les montre maintenant : caches des navigateurs (19), toutes les données des simulateurs (1), anciennes distributions Gradle (2), Docker (4), instantanés locaux (11), cache profond (14) et cache des polices du système (27).

## 5.3.2 — le tableau des sections du README corrigé {#532--the-readmes-section-table-corrected}

*Publiée le 2026-12-24.*

- Le [README du code](https://github.com/aoneahsan/macleanup#readme) donne maintenant aux sections 4, 13, 14, 20 et 23 le même niveau de récupération que le script. Les sections 14 et 23 suppriment définitivement. Le script de nettoyage n’a pas changé.

## 5.3.1 — où obtenir macleanup {#531--where-to-get-macleanup}

*Publiée le 2026-11-21.*

- Le [README du code](https://github.com/aoneahsan/macleanup#available-on) liste les endroits où macleanup est publié. Le script de nettoyage n’a pas changé.

## 5.3.0 — un assistant, des sauvegardes de reçus et des mises à jour obligatoires {#530--an-assistant-receipt-backups-and-required-updates}

*Publiée le 2026-10-30.*

- La section 26 (rapport d’utilisation du disque) ne mesure plus `~/Music`, `~/Movies` ni `~/Pictures` ; l’app de bureau ne demande donc plus l’accès à Apple Music, aux médias ou à Photos lors d’un premier aperçu. Le rapport dit qu’ils n’ont pas été mesurés.
- Dans l’app de bureau : un [assistant](/desktop-app/assistant) qui explique un aperçu, au clavier ou à la voix ; des sauvegardes de reçus avec Pro et Team ; et des [mises à jour obligatoires](/desktop-app/install#required-updates). Les mises à jour automatiques relancent maintenant l’app à un moment calme, jamais pendant une exécution.

## 5.2.2 — conserver veut dire conserver, une recherche de gros fichiers plus rapide {#522--keep-means-keep-a-faster-large-file-scan}

*Publiée le 2026-10-30.*

- `--exclude-path` conserve maintenant un chemin dans chaque effacement de masse et chaque nettoyage selon l’âge, et non plus seulement dans les suppressions élément par élément ; un dossier qui contient un chemin conservé reste entier.
- La section 18 saute les photothèques, les dossiers iCloud, Movies, Music, les machines virtuelles et la Corbeille au lieu de les parcourir ; l’analyse prend donc quelques secondes.
- Le script est divisé en un fichier d’entrée et de courts modules dans `lib/` ; ce qu’il fait n’a pas changé. La sortie nomme l’équipe macleanup au lieu d’une personne.
- Dans l’app de bureau, les exécutions planifiées rendent maintenant compte avec un reçu.

## 5.2.1 — page du paquet rafraîchie {#521--package-page-refresh}

*Publiée le 2026-10-30.*

- README et métadonnées du paquet seulement : la page npm montre la version et la taille actuelles et donne le site web comme page d’accueil. Le script n’a pas changé.

## 5.2.0 — l’app de bureau et un inventaire des outils {#520--the-desktop-app-and-a-toolchain-inventory}

*Publiée le 2026-10-30.*

- L’[app de bureau macleanup](/desktop-app/overview) pour macOS sort avec cette version : une seule image disque pour les Mac à puce Apple et Intel, qui exécute ce même script avec une jauge de disque, un relevé de simulation et un reçu de chaque exécution.
- La section 0 (santé du système, lecture seule) liste les outils de développement installés — versions de Node sous nvm, Python de pyenv, Ruby de rbenv, toolchains de rustup, VM Java, Xcode, le SDK Android et Studio, Docker Desktop, Flutter et Homebrew — avec l’espace que prend chacun. Elle ne modifie rien.
- Dans le [flux d’événements JSON](./reference/json-events.md), chaque `item` porte `age_days`, les éléments d’outils portent `tool` et `version`, et la section 5 nomme chaque dossier de cache qu’elle viderait. Le schéma reste en version 1.

## 5.1.0 — flux d’événements, archives et comptage des exécutions {#510--event-stream-archives-and-run-accounting}

*Publiée le 2026-10-30.*

- `--json-events` affiche sur stdout, pendant l’exécution, un flux d’événements JSON délimité par des retours à la ligne : `plan`, `disk`, `section_start`, `item`, `progress`, `section_result`, `error` et `summary`. La version 1 du schéma est sur la page [Flux d’événements JSON](./reference/json-events.md). L’app de bureau macleanup lit ce flux.
- `--archive-path PATH` (répétable) écrit PATH dans une archive gzip dans `~/.macleanup/archives/` avant sa suppression ou sa mise à la Corbeille. Le dossier est en mode 700 et chaque archive en mode 600. Si l’archive ne peut pas être écrite, PATH reste en place.
- `--exclude-path` protège maintenant un chemin dans la suppression et la mise à la Corbeille de toutes les sections, et non plus seulement des sections 23 et 24.
- `--all` fait passer les sections de son lot sûr par le même répartiteur que `--only` ; toutes les exécutions utilisent donc un seul comptage.
- Le résumé de session compte les sections tentées, ignorées et en échec à côté de celles qui sont terminées. Il montre aussi le nombre d’instantanés locaux, avec une note : les fichiers supprimés peuvent ne pas libérer d’espace tant que macOS n’a pas libéré ces instantanés.
- La section 12 liste dans son rapport, pour vérification, les entrées qui ressemblent à des restes mais qu’elle a ignorées car touchées récemment. Une entrée ignorée ne prouve pas qu’il ne reste rien.
- La section 25 liste les services Homebrew et tiers chargés dans les deux domaines launchd, celui de l’utilisateur et celui du système. `brew services list` dans un domaine peut dire `none` alors qu’un service root est en cours.
- Le lanceur est vérifié avec Node 14.21.3 ; le minimum `>=14` déclaré dans `engines.node` tient donc.

L’[app de bureau macleanup](./desktop-app/overview.md) est publiée en même temps que la 5.1.0. Elle exécute ce même script.

## 5.0.0 — un seul nom : macleanup {#500--one-name-macleanup}

*Publiée le 2026-10-29.*

- La commande, le script, le dossier de données, le fichier de configuration et les variables d’environnement utilisent tous un seul nom : `macleanup`, `macleanup.sh`, `~/.macleanup/`, `~/.macleanuprc` et `MACLEANUP_*`. Lancez-le avec `macleanup` ou `npx macleanup`.
- Le second nom de commande qu’installaient les versions antérieures a disparu. Les scripts et alias du shell qui l’appelaient doivent appeler `macleanup`.
- La première exécution 5.x copie un dossier de données 4.x existant dans `~/.macleanup/` et laisse l’original en place. Le fichier de configuration et les noms de variables de la 4.x sont encore lus pendant la 5.x, avec une note qui vous demande de les renommer.
- Le paquet ne déclare plus d’entrée `main` ; importer `macleanup` depuis Node échoue donc au lieu de lancer l’outil de nettoyage.

Voir [Passer à la 5.0](./getting-started/upgrading-to-5.md) pour le tableau complet.

## 4.7.1 — correction du contrôle des éléments de démarrage {#471--launch-item-audit-correction}

*Publiée le 2026-10-26.*

- La section 25 conserve les espaces dans les chemins de programme structurés des LaunchAgents. Elle ne signale plus comme absente une cible existante, par exemple sous `Application Support`. Les chaînes brutes ambiguës des plists sont ignorées ; les cibles vraiment absentes apparaissent toujours dans le contrôle.
- La section 25 n’est qu’un rapport en mode par lot si `--yes` et `--i-understand-deep` ne sont pas données toutes les deux. Le menu interactif demande toujours quels candidats supprimer. Avant, `--yes` seul sélectionnait et supprimait tous les anciens éléments de démarrage signalés.

## 4.7.0 — version de sécurité {#470--safety-release}

*Publiée le 2026-10-23.*

- Le profil `minimal` ne sélectionne plus Vider la Corbeille. La section 10 a maintenant besoin de `--yes` et de `--i-understand-deep` pour s’exécuter sans surveillance.
- Une section profonde refusée n’apparaît plus comme terminée dans le résumé.
- La section 8 ne touche plus à `~/tmp` ni aux entrées temporaires imbriquées. Elle ne retire que les vieux fichiers ordinaires au premier niveau des emplacements temporaires du système.
- Les sections 12 et 21 laissent les données concernées à leur place quand le Finder ne peut pas les placer dans la Corbeille. Elles ne se rabattent plus sur la suppression définitive.

## 4.6.3 — correctif {#463--patch}

*Publiée le 2026-07-25.*

- Correction de la ligne de version du README pour qu’elle corresponde à la version publiée du paquet.

## 4.6.2 — licence et documentation {#462--licensing-and-documentation}

*Publiée le 2026-07-25.*

- La licence du paquet devient MIT.
- README retravaillé pour que les suppressions, les limites de récupération et l’interface publique du paquet soient plus claires.

## 4.6.1 — correctif {#461--patch}

*Publiée le 2026-06-08.*

- **Une simulation estime maintenant l’espace qu’elle libérerait.** Avant, `--dry-run` indiquait `freed_kb: 0` : elle affichait des notes « would clear … » par dossier mais n’additionnait jamais de total ; les aperçus montraient donc `0 B`. Les fonctions de nettoyage et la section 5 mesurent maintenant ce qu’elles supprimeraient et donnent l’estimation.
- **`--json` ne liste que les fichiers de rapport de cette exécution.** Avant, il donnait tous les fichiers du dossier des rapports, y compris les restes d’exécutions plus anciennes du même jour ; il se limite maintenant aux fichiers écrits pendant l’exécution en cours.

## 4.6.0 — opérations privilégiées de l’interface graphique et confort d’utilisation {#460--gui-privileged-operations-and-ux}

*Publiée le 2026-06-08.*

- **Une seule demande d’administrateur par exécution dans l’app de bureau.** Lancé par l’app macOS associée, l’outil fait passer `sudo` par un askpass graphique ; les sections privilégiées (6, 7, 9, 11, 13, 14, 20) s’exécutent donc vraiment depuis l’interface et demandent le mot de passe une seule fois. Avant, elles étaient ignorées en silence, faute de terminal où poser la question. **Rien ne change pour qui utilise le terminal.**
- **`--dry-run` n’essaie plus d’obtenir des privilèges** — un aperçu ne demande jamais de mot de passe ; seule une exécution réelle le fait.

## 4.5.1 — correctif {#451--patch}

*Publiée le 2026-06-08.*

- **`--flag=value` est accepté**, à côté de `--flag value`. Un argument comme `--cache-age-days=30` était auparavant refusé avec le code de sortie 2.
- **Des erreurs d’option inconnue plus claires** — l’option en cause et un conseil d’une ligne, au lieu de toute l’aide.

## 4.5.0 — sécurité, exactitude, fonctions {#450--safety-correctness-features}

*Publiée le 2026-06-08.*

Une grande version née d’un audit, avec deux changements de comportement qui comptent pour les exécutions sans surveillance.

- **Ctrl-C interrompt vraiment maintenant.** Le piège commun de sortie et d’interruption revenait sans quitter ; sur `SIGINT`/`SIGTERM`, bash faisait donc le ménage puis **reprenait** l’opération interrompue — même une suppression.
- **`--i-understand-deep` fait son entrée.** Les sections profondes (6, 11, 14, 21, 24) ont maintenant besoin de cette option *en plus de* `--yes` pour s’exécuter sans surveillance. `--yes` seul ne les active plus, et `--all` jamais.
- **La section 13 est retirée du lot sûr de `--all`.** Exécuter `sudo periodic` sans surveillance est un entretien privilégié du système, pas un nettoyage de caches.
- **La section 27 est ajoutée** — caches QuickLook et de polices. Menu / `--only` uniquement.
- **`--json`** : résumé de l’exécution en une ligne, pour les scripts et la CI.
- **`--exclude-path PATH`** — répétable, protège un dossier des sections 23 et 24.
- **`--prune-history [N]`** et **`--uninstall-data`** pour l’entretien.
- **Fichier de configuration `~/.mac-cleanuprc`** — valeurs par défaut sous la forme `key = value`, sur lesquelles l’emporte toute option explicite.

## 4.4.2 — correctif de sécurité {#442--safety-patch}

*Publiée le 2026-05-13.*

Renforcement de la liste `CRITICAL_HOME_DIRS`, qui rend explicites les protections de pnpm et de corepack pour qu’un changement futur ne puisse pas les faire disparaître sans bruit. Aucun changement si votre section 23 fonctionnait correctement.

## 4.4.1 — version de documentation {#441--documentation-release}

*Publiée le 2026-05-10.*

Une documentation complète pour les utilisateurs sous `docs/` dans le dépôt du code. Aucun comportement du script n’a changé.

## 4.4.0 — finitions pour les utilisateurs {#440--user-facing-polish}

*Publiée le 2026-05-10.*

Les moyens de donner son avis prennent une vraie place, avec la même promesse sans télémétrie — rien n’est jamais envoyé automatiquement.

- **`--contact`** — la carte de contact de l’auteur.
- **`--feedback`** — ouvre votre messagerie avec un message prérempli.
- **`--report-issue`** (alias `--report-bug`) — recueille les informations sur l’environnement **entièrement sur votre machine**, ouvre une issue GitHub préremplie et copie les 50 dernières lignes du journal dans le presse-papiers. Rien n’est transmis tant que vous ne cliquez pas sur Submit.
- **`--stats`** — un résumé en lecture seule de `~/.mac-cleanup/`.

## 4.3.3 — la règle des deux conditions {#433--the-two-condition-rule}

*Publiée le 2026-05-10.*

Tout ce qui n’est pas du simple cache doit maintenant remplir **les deux** conditions avant d’être supprimé automatiquement : n’être utilisé par aucun logiciel installé, **et** ne pas avoir été touché (atime *et* mtime) depuis au moins `--idle-days` jours, 100 par défaut.

Cela a corrigé le cas où la première condition était vraie mais la seconde jamais vérifiée — un dossier de conteneur dont l’app propriétaire ne pouvait pas être reconnue par son identifiant de bundle, mais que quelque chose touchait encore. S’applique aux sections 12, 21, 23 et 24.

## 4.3.2 — nettoyage des caches selon l’âge {#432--age-aware-cache-pruning}

*Publiée le 2026-05-10.*

**Les sections 1, 2 et 3 n’effacent plus des caches entiers.** Avant, elles supprimaient chaque fichier même utilisé récemment, d’où des signalements comme « ma distribution Gradle a disparu ». Elles conservent maintenant tout ce dont l’atime ou le mtime est dans la limite de `--cache-age-days`.

## 4.3.1 — correctif de sécurité {#431--safety-fix}

*Publiée le 2026-05-10.*

**Si vous êtes encore en 4.3.0, mettez à niveau.**

- **La section 23 n’entre plus dans les dossiers d’outils ou de configuration.** La 4.3.0 pouvait retenir des dossiers du genre `node_modules` imbriqués dans `~/.bun`, `~/.pnpm-store`, `~/.local/share/pnpm`, `~/.npm-packages`, `~/.volta`, `~/.asdf` et similaires, et choisir « all » cassait alors des outils installés globalement. Corrigé par une liste stricte `CRITICAL_HOME_DIRS` de plus de 35 entrées.
- **Aucun repli silencieux sur `$HOME`.** La section 23 s’arrête maintenant sur une erreur et demande `--scan-roots` quand elle ne trouve pas de dossier de développement habituel.
- **`brew autoremove` ne s’exécute plus que sur demande**, avec `--brew-autoremove`.

Instructions de récupération pour les machines touchées par le comportement de la 4.3.0 : [Récupération](/recovery).

## 4.3.0 {#430}

*Publiée le 2026-05-10.*

La version qui a introduit le bug de la section 23 corrigé dans la 4.3.1. Ajout des profils et de plusieurs options. **N’exécutez pas cette version.**

## 4.2.0 — distribution sans installation {#420--zero-install-distribution}

*Publiée le 2026-05-09.*

- **Publié sur npm sous le nom [`macleanup`](https://www.npmjs.com/package/macleanup)** ; `npx macleanup` marche donc sans installation. Un lanceur `bin/mac-cleanup.js` sans dépendances vérifie Darwin et démarre bash. `macleanup` et `mac-cleanup` sont tous deux enregistrés comme noms de commande.
- **Les journaux et rapports permanents passent dans `~/.mac-cleanup/{logs,reports}/`**, hors du dossier du dépôt que npm récupère avec son cache après une exécution `npx`.
- Un en-tête de crédits à la marque a été ajouté à chaque journal et rapport.
- Nouvelles options `--logs-dir`, `--reports-dir`, `--no-reports`, `--cleanup-logs-on-finish`.

## 4.1.0 — quatre nouvelles sections {#410--four-new-sections}

*Publiée le 2026-05-09.*

- **Section 23** — anciens fichiers de compilation (`node_modules`, `vendor`, `dist`, `build`, `.next`, `.nuxt`, `.turbo`, `.vite`, `.parcel-cache`, `.svelte-kit`, `.astro`, `.cache`, `target`, `Pods`, `coverage`, `.nyc_output`), triés par taille, avec sélection multiple et suppression groupée.
- **Section 24** — fichiers volumineux et anciens, placés dans la Corbeille par sécurité.
- **Section 25** — contrôle des LaunchAgents / LaunchDaemons.
- **Section 26** — rapport d’utilisation du disque.
- Nouvelles options `--scan-roots`, `--list`, `--version`, `--no-color` ; sélection multiple dans la section 21 ; chemins mieux protégés entre guillemets, et vérification préalable des versions de bash et de macOS.

## 4.0.0 — réécriture en un seul fichier {#400--single-file-rewrite}

*Publiée le 2026-04-17.*

Une réécriture complète en un seul `mac-cleanup.sh` autonome, qui remplace l’ancien découpage en modules et quatre anciens scripts séparés. Mêmes fonctions, avec un seul modèle d’état, de journal et de question — et un `safe_rm_rf`, un `clean_dir_contents` et un `confirm` partagés par toutes les sections.

**`--all` n’exécute plus de lui-même les sections qui suppriment** ; il se limite aux rapports en lecture seule et aux caches. Ajout de `--threshold N` et de journaux quotidiens.

## Licence {#licence}

macleanup est **sous licence MIT** : utilisez-le, copiez-le, modifiez-le, fusionnez-le, publiez-le, distribuez-le, concédez-en des sous-licences et vendez-le, à condition de conserver la mention de copyright et la licence. Il est fourni **tel quel, sans garantie**, et l’auteur n’est **pas responsable** des pertes de données résultant de son utilisation.

## Suite {#next}

- [Présentation](/intro) — ce que fait la version actuelle.
- [Référence de la ligne de commande](/reference/cli) — toutes les options, avec leur valeur par défaut.
- [Récupération](/recovery) — l’incident de la 4.3.0 en entier.
