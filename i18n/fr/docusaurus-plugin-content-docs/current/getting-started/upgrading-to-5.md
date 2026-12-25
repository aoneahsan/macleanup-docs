---
title: "Passer à macleanup 5.0"
description: "macleanup 5.0.0 utilise un seul nom partout : ce qui a changé pour la commande, le dossier, la configuration et les variables, et ce que fait la première exécution 5.x."
topics: [upgrade, migration, installation, configuration]
sidebar_position: 3
sidebar_label: "Passer à la 5.0"
keywords: [macleanup 5.0.0, upgrade macleanup, macleanup command renamed, macleanuprc, MACLEANUP_LOGS_DIR]
---

# Passer à la 5.0

**macleanup 5.0.0 utilise un seul nom pour tout : la commande, le script, le dossier de données, le fichier de configuration et les variables d’environnement.** Lancez-le avec `macleanup` ou `npx macleanup`. La plupart des mises à niveau ne demandent rien à la main, car la première exécution 5.x copie vos anciens journaux et rapports.

## Ce qui a changé {#what-changed}

| Avant la 5.0.0 | À partir de la 5.0.0 | Ce que devient l’ancien nom |
|---|---|---|
| Commande `mac-cleanup` | Commande `macleanup` | Retirée. Modifiez vos scripts et alias du shell pour appeler `macleanup`. |
| `mac-cleanup.sh` | `macleanup.sh` | Renommé dans le paquet et dans le dépôt. |
| `~/.mac-cleanup/` | `~/.macleanup/` | Copié une fois lors de la première exécution 5.x. L’original reste en place. |
| `~/.mac-cleanuprc` | `~/.macleanuprc` | Encore lu quand le nouveau fichier n’existe pas, avec une note. |
| `MAC_CLEANUP_LOGS_DIR`, `MAC_CLEANUP_REPORTS_DIR`, `MAC_CLEANUP_RC` | `MACLEANUP_LOGS_DIR`, `MACLEANUP_REPORTS_DIR`, `MACLEANUP_RC` | Encore lues pendant la 5.x quand la nouvelle variable n’est pas définie, avec une note. |
| Journal quotidien `mac-cleanup-YYYY-MM-DD.log` | `macleanup-YYYY-MM-DD.log` | Les nouveaux journaux prennent le nouveau nom. Les journaux copiés gardent le leur. |

## Ce que fait la première exécution 5.x {#what-the-first-5x-run-does}

Quand `~/.mac-cleanup/` existe et que `~/.macleanup/` n’existe pas, macleanup copie tout le dossier dans `~/.macleanup/` et y écrit un repère `.migrated-from-4x`. Il ne déplace ni ne supprime jamais l’original. `--stats` et `--prune-history` lisent ensuite le nouveau dossier.

```text
[NOTE] Copied /Users/you/.mac-cleanup to /Users/you/.macleanup. The old folder was left in place; remove it when you no longer need it.
```

Si la copie échoue, par exemple parce que le disque est plein, macleanup le dit, et vos anciens journaux et rapports restent où ils étaient.

## Terminer la mise à niveau {#finish-the-upgrade}

1. Modifiez tout script, alias ou tâche planifiée qui appelle l’ancienne commande :

   ```bash
   macleanup --version   # macleanup 5.0.0
   ```

2. Renommez votre fichier de configuration, si vous en avez un :

   ```bash
   mv ~/.mac-cleanuprc ~/.macleanuprc
   ```

3. Renommez les variables `MAC_CLEANUP_*` de votre profil de shell en `MACLEANUP_*`.
4. Quand vous n’avez plus besoin des anciens journaux et rapports, supprimez vous-même l’ancien dossier. C’est une suppression définitive, alors vérifiez d’abord la copie :

   ```bash
   ls ~/.macleanup/reports
   rm -rf ~/.mac-cleanup
   ```

Les lignes `[NOTE]` cessent dès que plus rien n’utilise un ancien nom.
