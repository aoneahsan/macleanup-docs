---
title: "L’aperçu avec --dry-run"
description: "Comment voir exactement quels fichiers macleanup supprimerait, sans rien supprimer : l’option à utiliser d’abord sur chaque nouvelle machine, section ou script."
topics: [safety, dry-run, preview, cli]
sidebar_position: 2
sidebar_label: "L’aperçu avec --dry-run"
keywords: [macleanup dry run, preview mac cleanup, test cleanup without deleting]
---

# L’aperçu avec `--dry-run`

**Avec `--dry-run`, macleanup indique ce qu’il supprimerait et ne supprime rien.** Chaque fonction de suppression du script vérifie l’option et affiche une ligne `[dry-run] …` au lieu d’agir. C’est l’option la plus utile de l’outil, et elle ne coûte que le temps d’une exécution de plus.

```bash
npx macleanup --dry-run --all
```

## Utilisez-la dans ces quatre cas, à chaque fois {#use-it-in-these-four-situations-every-time}

1. **La première exécution sur une nouvelle machine.** L’organisation des dossiers varie ; voyez la vôtre.
2. **La première fois que vous exécutez une section.** Surtout les 12, 21, 23 et 24, qui jugent par heuristique et non d’après une liste fixe de chemins.
3. **Avant de mettre une commande dans un script, une tâche cron ou une étape de CI.** Une faute de frappe dans un numéro de section coûte bien moins cher dans un aperçu.
4. **Après avoir changé un seuil.** Baisser `--cache-age-days` ou `--idle-days` élargit ce qui est retenu, parfois bien plus que prévu.

## Ce qu’un aperçu vous montre vraiment {#what-a-preview-actually-shows-you}

- Les chemins que chaque section choisie toucherait.
- Une **estimation de l’espace qui serait libéré**. Avant la 4.6.1, une simulation indiquait toujours `0` ici ; elle mesure maintenant la taille de ce qu’elle supprimerait.
- Pour les sections interactives, la liste des candidats — restes d’apps, apps inutilisées, anciens dossiers de compilation, fichiers volumineux dormants — pour voir les vrais noms avant que quoi que ce soit soit menacé.
- Les fichiers de rapport qu’elle écrirait.

`--dry-run` se combine avec toutes les autres options et l’emporte toujours. Aucun ordre d’options ne transforme une simulation en exécution réelle.

## Un aperçu, une section à la fois {#preview-one-section-at-a-time}

Les aperçus les plus utiles sont étroits. Les numéros de section viennent de [Les 28 sections](/reference/sections) ou de `npx macleanup --list`.

```bash
# Quels anciens dossiers de compilation partiraient, avec un seuil de 90 jours ?
npx macleanup --only 23 --stale-build-days 90 --dry-run

# Quelles apps comptent comme inutilisées après 60 jours ?
npx macleanup --only 21 --threshold 60 --dry-run

# Quels fichiers font 2 Go ou plus et n’ont pas été touchés depuis 180 jours ?
npx macleanup --only 24 --large-file-size-gb 2 --large-file-days 180 --dry-run

# Que ferait un profil entier ?
npx macleanup --profile deep --dry-run
```

## Les sections profondes ont aussi leur aperçu sans risque {#deep-sections-preview-safely-too}

Les six sections profondes — 6, 10, 11, 14, 21 et 24 — sont refusées en mode par lot sans surveillance si `--yes` et `--i-understand-deep` ne sont pas présentes toutes les deux. **Un aperçu avec `--dry-run` est toujours permis** et ne supprime pas de fichiers ; il écrit tout de même son journal habituel :

```bash
npx macleanup --only 21 --yes --dry-run   # aperçu ; ne supprime rien
npx macleanup --only 21 --yes             # refusée en mode par lot sans --i-understand-deep
```

Depuis la 4.6.0, une simulation n’essaie jamais non plus d’obtenir des privilèges : l’aperçu d’une section sudo ne demande donc pas votre mot de passe.

## Enregistrez l’aperçu pour bien le lire {#capture-the-preview-so-you-can-read-it-properly}

L’historique du Terminal se prête mal à la relecture de quelques centaines de chemins. Deux meilleures options :

```bash
# L’enregistrer dans un fichier et le lire dans un éditeur
npx macleanup --only 23 --dry-run --no-color > ~/Desktop/macleanup-preview.txt

# Ou obtenir un résumé lisible par une machine
npx macleanup --only 3,5 --dry-run --json
```

`--no-color` retire les codes ANSI pour que le fichier reste lisible. `--json` émet un objet sur une ligne vers stdout — tout le reste va vers stderr — avec `freed_kb`, `sections_done` et les chemins des rapports. Voir [`--json`](/reference/cli#json-output) pour la forme complète.

Plusieurs sections écrivent aussi un rapport `.txt` daté dans `~/.macleanup/reports/` pendant une simulation ; c’est souvent la liste la plus commode pour travailler. Voir [Rapports et journaux](/reference/reports-and-logs).

## Les limites réelles d’un aperçu {#the-honest-limits-of-a-preview}

`--dry-run` est une garantie forte sur le comportement de macleanup lui-même. Ce n’est pas une promesse sur votre système de fichiers :

- **C’est une photo de l’instant.** Un aperçu reflète l’état à ce moment-là. Si vous ouvrez un fichier après l’aperçu, sa date d’accès change et il peut ne plus être retenu lors de l’exécution réelle — ou l’inverse.
- **Une exécution réelle peut en trouver plus.** Entre les deux exécutions, des fichiers vieillissent et passent un seuil. Refaites un aperçu si du temps a passé.
- **Les sections interactives demandent toujours.** Un aperçu montre la liste des candidats ; lors de l’exécution réelle, vous y choisissez. Ce que vous sélectionnez est ce qui part.
- **Il ne valide pas votre jugement.** macleanup peut vous dire qu’un dossier n’a pas été touché depuis 200 jours. Il ne peut pas vous dire si vous en avez besoin.
- **Ce n’est pas une sauvegarde.** Gardez une sauvegarde séparée et récente avant une grosse exécution. Si Time Machine est configuré, vous pouvez aussi demander un instantané local :

  ```bash
  tmutil snapshot
  ```

## Suite {#next}

- [Modèle de sécurité](/before-you-run/safety-model) — ce que garantissent vraiment les confirmations et les barrières.
- [Votre première exécution](/getting-started/first-run) — une session complète, l’aperçu d’abord.
- [Référence de la ligne de commande](/reference/cli) — toutes les options avec lesquelles `--dry-run` se combine.
