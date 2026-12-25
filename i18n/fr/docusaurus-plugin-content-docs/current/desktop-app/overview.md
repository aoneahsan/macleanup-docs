---
title: "L’app de bureau macleanup"
description: "Ce que l’app Mac de macleanup ajoute à la ligne de commande : le même script, une jauge de disque, un relevé, des reçus, les apps et les deux domaines launchd."
topics: [desktop-app, macos, overview]
sidebar_position: 1
sidebar_label: "Vue d’ensemble"
keywords: [macleanup app, macleanup desktop app, macleanup mac app, macos cleanup app, dry-run ledger]
---

# L’app de bureau macleanup

**L’app de bureau macleanup exécute le même script macleanup sur votre Mac, dans une fenêtre.** Chaque section, profil et règle de sécurité est celui de la ligne de commande. L’app rend chaque étape visible : ce qu’une exécution toucherait avant de commencer, et ce qu’elle a fait une fois finie.

:::info[État de publication]
L’app de bureau est sortie avec macleanup 5.2.0 le 30 octobre 2026. Obtenez-la sur la [page de téléchargement](https://macleanup.aoneahsan.com/download). La ligne de commande fonctionne avec ou sans elle.
:::

## Ce que la fenêtre ajoute {#what-it-adds}

| Écran | Ce qu’il montre |
|---|---|
| Jauge de disque | L’espace utilisé, purgeable, retenu par les instantanés et libre, pour voir pourquoi supprimer des fichiers ne libère pas toujours d’espace |
| Relevé de simulation | Chaque chemin et chaque taille avant une exécution. Les lignes qui peuvent être la seule copie de certaines données ont un choix : conserver, archiver ou supprimer |
| Reçu d’exécution | Sections tentées, terminées, ignorées et en échec, comptées séparément, avec l’espace libre avant et après |
| Apps et restes | Bundles d’apps, dossiers de support, conteneurs et programmes auxiliaires, avec une explication pour les éléments protégés |
| Éléments de démarrage | Les agents de votre compte à côté des démons du système et des services Homebrew en root — les deux domaines launchd |

Le relevé et le reçu viennent du [flux d’événements JSON](/reference/json-events) qu’écrit le script. Une ligne marquée comme peut-être unique est un événement `item` avec `unique: true`. Les archives sont écrites dans `~/.macleanup/archives/`, le même dossier que [`--archive-path`](/reference/cli#archive-path).

## Même script, même sécurité {#same-script}

- **L’aperçu d’abord.** Un aperçu ne modifie aucun fichier. Lisez le relevé, puis décidez.
- **Les mêmes limites de récupération.** Une mise à la Corbeille peut être annulée tant que vous ne la videz pas ; les sections définitives demandent votre propre sauvegarde. L’inventaire complet est dans [Ce qui est supprimé](/before-you-run/what-gets-deleted).
- **La même gestion du mot de passe.** Les sections qui ont besoin d’un mot de passe administrateur le demandent par `MACLEANUP_ASKPASS`, le programme que l’app fournit.
- **Un seul historique.** L’app et `npx macleanup` partagent `~/.macleanup/` ; les journaux, rapports et reçus des deux sont donc au même endroit.

Vous préférez la ligne de commande ? Rien ne change pour `npx macleanup`. Il reste sous licence MIT et n’a pas de limite d’exécutions.

## Dans cette partie {#in-this-section}

- [Installation et première ouverture](/desktop-app/install) — Gatekeeper, accès complet au disque, mises à jour.
- [Plans et quota](/desktop-app/plans) — ce que comprennent Free, Pro et Team.
- [Confidentialité dans l’app](/desktop-app/privacy) — ce qui reste sur votre Mac et ce qui se synchronise.
- [Raccourcis clavier](/desktop-app/keyboard-shortcuts) — les six que vous pouvez changer, et ceux du menu du Mac.
