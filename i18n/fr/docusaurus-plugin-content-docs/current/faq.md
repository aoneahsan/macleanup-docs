---
title: "FAQ de macleanup : sécurité, vie privée, usage"
description: "Des réponses simples sur macleanup : s’il est sûr, ce qu’il peut casser, pourquoi c’est un seul fichier Bash, s’il collecte des données et ce qu’il ne fera pas."
topics: [faq, questions, safety, licence, privacy]
sidebar_position: 5
sidebar_label: "FAQ"
keywords: [is macleanup safe, does macleanup collect data, macleanup license, macleanup vs cleanmymac]
---

# FAQ

## Sécurité {#safety}

### Est-ce que cela va rendre mon Mac inutilisable ? {#will-this-brick-my-mac}

Aucun outil de nettoyage ne peut garantir le contraire. La section **14** (`/private/var/folders`) demande une prudence particulière : elle exige un redémarrage ensuite, se trouve derrière un `yes` saisi, ne fait jamais partie de `--all` et a besoin de `--i-understand-deep` pour s’exécuter sans surveillance. Ayez une sauvegarde récente avant de la lancer.

Un autre risque est de **supprimer quelque chose que vous vouliez garder**. Lisez [Ce qui est supprimé](/before-you-run/what-gets-deleted) et faites un aperçu avec [`--dry-run`](/before-you-run/dry-run) avant de choisir une section.

### Puis-je annuler un nettoyage ? {#can-i-undo-a-cleanup}

Non. Il n’y a ni `macleanup --undo`, ni point de restauration, ni journal de transactions.

Trois exceptions partielles : les sections 12, 21 et 24 placent les éléments dans la **Corbeille** ; ils sont donc récupérables tant que vous ne la videz pas. Une suppression directe demande une sauvegarde. Un instantané local peut aider si Time Machine est configuré, mais ce n’est pas une sauvegarde séparée :

```bash
tmutil snapshot
```

### Est-ce sûr de lancer `--all --yes` sans surveillance ? {#is-it-safe-to-run---all---yes-unattended}

Le lot sûr exclut les sections profondes, mais aucune suppression automatique n’est sans risque. Faites un aperçu de la commande exacte avec `--dry-run` et gardez une sauvegarde récente. `--all` sélectionne les sections `0, 3, 5, 7, 8, 9, 15, 18, 22, 26` — et n’exécute **jamais** les sections profondes, même avec `--yes`.

Soyez plus prudent avec `--profile … --yes`. Les profils `dev` et `deep` contiennent des sections qui peuvent supprimer définitivement. `minimal` ne touche pas à la Corbeille. Voir [Profils](/reference/profiles).

### Va-t-il supprimer mes documents ou mes photos ? {#will-it-delete-my-documents-or-photos}

Pas volontairement, et aucune liste fixe de chemins ne vise vos documents. Ces sections peuvent atteindre des données personnelles :

- **La section 24** signale les fichiers qui atteignent votre seuil de taille et dont l’atime et le mtime sont tous deux plus anciens que votre seuil d’âge. Par défaut, 1 Go et 100 jours, et ce qu’elle trouve va dans la **Corbeille**, pas directement à la suppression.
- **La section 23** supprime des dossiers de compilation dans vos dossiers d’analyse. Si vous gardez des documents dans un dossier nommé exactement `dist` ou `vendor`, protégez-le avec `--exclude-path`.
- **La section 12** peut prendre les données de support d’une app pour des restes. Relisez sa liste avant de placer quoi que ce soit dans la Corbeille.
- **La section 21** place une app et ses données associées connues dans la Corbeille. Exportez d’abord les documents gardés dans le conteneur de l’app.
- **La section 4** peut nettoyer des volumes Docker contenant des bases de données, mais seulement après un `yes` saisi à part en mode interactif.

Les autres sections suivent leurs chemins et questions documentés ; voir l’[inventaire complet](/before-you-run/what-gets-deleted).

### Supprime-t-il les mots de passe ou l’historique de mon navigateur ? {#does-it-delete-my-browser-passwords-or-history}

Non. La section 19 ne vide que des **sous-dossiers de cache** — `Cache`, `Code Cache`, `GPUCache` et les caches des service workers. Les données de profil, l’historique, les identifiants enregistrés, les favoris et les extensions restent intacts. Les caches des gestionnaires de mots de passe (1Password, Bitwarden, KeePassXC) sont sur la liste conservée de la section 5.

Attendez-vous à des premiers chargements plus lents et peut-être à être déconnecté de certains sites, car des données de session peuvent se trouver dans les caches.

### Qu’est-ce que la règle des deux conditions ? {#what-is-the-two-condition-rule}

Dans les sections 12, 21, 23 et 24, un élément n’est retenu que si **les deux** sont vraies : les vérifications de la section ne trouvent aucune utilisation actuelle, **et** il atteint le seuil d’âge de la section. Les sections 12 et 23 utilisent `--idle-days` ; la 21 utilise `--threshold` ; la 24 utilise `--large-file-days`. Tous valent 100 jours par défaut. Les sections 12, 23 et 24 vérifient les dates d’accès et de modification ; la 21 utilise les signes de dernière utilisation des apps.

Comme la date d’accès compte, un `node_modules` que votre éditeur lit pour l’autocomplétion survit, tout comme une distribution Gradle que vous lancez chaque mois. Détails : [Modèle de sécurité](/before-you-run/safety-model#the-two-condition-rule).

## Comportement {#behaviour}

### Pourquoi une section n’a-t-elle rien trouvé ? {#why-did-a-section-find-nothing}

En général, c’est le filtre d’âge qui fait son travail — `atime` compte, donc un fichier que vous avez simplement ouvert récemment n’est pas retenu. Voir [Dépannage](/troubleshooting#a-section-finds-nothing) pour les trois causes courantes et leurs solutions.

### Pourquoi `--all` ignore-t-il autant de choses ? {#why-does---all-skip-so-much}

Parce que « all » veut dire « toutes celles qui sont sûres ». Le lot, ce sont des caches, des journaux, des fichiers temporaires et des rapports. Les sections qui vident la Corbeille, suppriment des instantanés, désinstallent des apps ou effacent `/private/var/folders` sont exclues exprès, pour qu’un `--all --yes` lancé par habitude ne devienne jamais un incident.

### Pourquoi `brew autoremove` est-il désactivé par défaut ? {#why-is-brew-autoremove-off-by-default}

Il peut désinstaller des formules installées comme dépendances et jugées désormais inutilisées — en pratique `node`, `python` ou `openssl` — et casser sans bruit tous les outils globaux qui reposent dessus. Il ne s’exécute que sur demande, avec `--brew-autoremove`, depuis la 4.3.1. Voir [Récupération](/recovery).

### Puis-je ajouter ma propre section ? {#can-i-add-my-own-section}

Oui. La licence MIT vous permet de créer un fork, de modifier et de redistribuer vos changements. Pour une fonction que vous aimeriez voir dans la version principale, ouvrez une issue ou une PR qui décrit le cas d’usage.

### Est-ce qu’il marche sous Linux ou Windows ? {#does-it-work-on-linux-or-windows}

Non, et aucune version n’est prévue. Le script lit des chemins propres à macOS et appelle `tmutil`, `xcrun`, `dscacheutil`, `mDNSResponder`, `launchctl` et `osascript`. Il refuse de démarrer sur une plateforme autre que Darwin au lieu de faire quelque chose d’imprévisible.

## Confidentialité et confiance {#privacy-and-trust}

### Collectez-vous des données de télémétrie ? {#do-you-collect-any-telemetry}

Aucune. Le script ne fait **aucun appel réseau par défaut**. Le lanceur Node ne fait que démarrer bash — pas d’analyse d’audience, pas de rapport de plantage, aucun contact avec un serveur. Les journaux et rapports restent sur votre machine dans `~/.macleanup/`.

La seule exception est facultative : `--check-update` fait un `GET` non authentifié vers `https://registry.npmjs.org/macleanup/latest` pour comparer les numéros de version. Elle n’envoie ni chemins de nettoyage ni rapports ; npm voit tout de même les métadonnées normales d’une requête, comme votre adresse IP.

`--feedback` et `--report-issue` ouvrent votre messagerie ou une issue GitHub préremplie que **vous** relisez et envoyez. Rien n’est envoyé automatiquement.

### Qu’est-ce que `npx macleanup` exécute vraiment ? {#what-does-npx-macleanup-actually-run}

npm télécharge le paquet publié dans son cache et exécute `bin/macleanup.js`, un petit lanceur Node qui démarre le `macleanup.sh` inclus avec `bash`. npm récupère ensuite la place du cache.

Vos journaux et rapports sont écrits dans `~/.macleanup/` et ne sont **jamais dans le cache** ; ils restent donc.

### Puis-je lire le code avant de l’exécuter ? {#can-i-read-the-source-before-running-it}

Oui, et vous devriez. Tout l’outil tient en deux fichiers : `macleanup.sh` (du bash simple) et `bin/macleanup.js` (un court lanceur Node). Pas d’étape de compilation, pas de minification, pas de binaire inclus.

```bash
git clone https://github.com/aoneahsan/macleanup.git
cd macleanup && less macleanup.sh
```

### Pourquoi un seul fichier au lieu de `brew install` ? {#why-one-file-instead-of-brew-install}

Un seul fichier, c’est pas de curl passé à bash, pas de clé de signature à protéger, pas de tap Homebrew à qui faire confiance, et vous pouvez lire chaque ligne avant de l’exécuter. Déposez-le dans `~/bin/` et c’est fait.

### Est-ce open source ? {#is-it-open-source}

Oui — **sous licence MIT**. Vous pouvez l’utiliser, le copier, le modifier, le fusionner, le publier, le distribuer, en concéder des sous-licences et le vendre, à condition de conserver la mention de copyright et la licence. Il est fourni **tel quel, sans garantie**, et l’auteur n’est **pas responsable** des pertes de données résultant de son utilisation.

### Où signaler un problème de sécurité ? {#where-do-i-report-a-security-issue}

En privé, à **aoneahsan@gmail.com** — pas dans une issue publique. Une traversée de chemins, un `rm -rf` involontaire ou un cas de fuite de données en font tous partie.

## Pratique {#practical}

### Combien d’espace va-t-il libérer ? {#how-much-space-will-it-free}

Impossible à savoir d’avance, et tout chiffre précis ici serait inventé. Voyez pour votre machine :

```bash
macleanup --dry-run --all          # estime l’espace qu’il libérerait
macleanup --profile audit          # indique où est vraiment passé l’espace
```

Les machines avec des années de DerivedData Xcode ou des dizaines d’anciens `node_modules` récupèrent en général le plus ; une machine neuve peut ne presque rien voir.

### À quelle fréquence le lancer ? {#how-often-should-i-run-it}

L’outil n’exige aucun rythme. Une habitude qui marche :

| Fréquence | Commande |
|---|---|
| Chaque semaine | `macleanup --profile minimal --yes` |
| Chaque mois | `macleanup --profile dev --dry-run`, puis exécutez ce qui vous convient |
| Quand l’espace manque | `macleanup --profile audit`, lisez les rapports, puis décidez |

Si vous le lancez plus souvent, les 100 jours par défaut ne retiennent presque rien. Baissez-les dans `~/.macleanuprc` — voir [Configuration](/reference/configuration).

### Puis-je le lancer depuis cron ou launchd ? {#can-i-run-it-from-cron-or-launchd}

Oui. Validez d’abord la commande avec `--dry-run`, puis automatisez la forme vérifiée :

```bash
macleanup --all --yes --quiet --notify
```

`--json` donne un résumé lisible par une machine pour la CI. Voir [Recettes](/recipes).

### Comment retirer complètement macleanup ? {#how-do-i-remove-macleanup-completely}

```bash
macleanup --uninstall-data      # supprimer ~/.macleanup (demande d’abord)
npm uninstall -g macleanup        # retirer la commande
```

L’ordre compte — désinstaller d’abord le paquet laisse le dossier de données, et vous devriez le supprimer à la main.

### Quel nom de commande utiliser ? {#which-command-name-should-i-use}

`macleanup`. Le paquet npm installe une seule commande, `macleanup`, et `npx macleanup` et `./macleanup.sh` exécutent le même script avec les mêmes options. Avant la 5.0.0, le paquet installait aussi un second nom de commande ; la 5.0.0 l’a retiré. Voir [Passer à la 5.0](./getting-started/upgrading-to-5.md).

### Comment savoir si j’ai la dernière version ? {#how-do-i-know-i-am-on-the-latest-version}

```bash
macleanup --version
macleanup --check-update
```

## Suite {#next}

- [Ce qui est supprimé](/before-you-run/what-gets-deleted) — l’inventaire complet.
- [Dépannage](/troubleshooting) — du symptôme à la solution.
- [Référence de la ligne de commande](/reference/cli) — toutes les options.
