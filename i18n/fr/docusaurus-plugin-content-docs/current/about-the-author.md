---
title: "À propos de macleanup et comment nous joindre"
description: "Comment joindre les personnes qui font macleanup : signaler un problème sur GitHub, proposer un changement, contribuer au code, ou signaler une faille en privé."
topics: [about, contact, contributing, security]
sidebar_position: 1
sidebar_label: "À propos et contact"
keywords: [macleanup contact, macleanup support, macleanup security, macleanup contributing]
---

# À propos et contact

macleanup est créé et maintenu par **l’équipe macleanup**. La ligne de commande est open source sous licence MIT ; l’app de bureau exécute ce même script. Qui l’a lancé et pourquoi, avec chaque étape datée, se trouve dans [À propos du développeur](/about-developer/).

<div className="ml-author-card">

**L’équipe macleanup**

- E-mail — [aoneahsan@gmail.com](mailto:aoneahsan@gmail.com)
- Issues — [github.com/aoneahsan/macleanup/issues](https://github.com/aoneahsan/macleanup/issues)
- Site web — [macleanup.aoneahsan.com](https://macleanup.aoneahsan.com)
- Les autres travaux de l’équipe — [aoneahsan.com](https://aoneahsan.com)

</div>

## Nous joindre depuis le terminal {#getting-in-touch-from-the-terminal}

Trois options, qui restent d’abord sur votre machine. Rien n’est envoyé automatiquement — vous relisez chaque message prérempli avant de l’envoyer.

```bash
macleanup --contact         # la carte de contact
macleanup --feedback        # ouvre votre messagerie, message prérempli
macleanup --report-issue    # ouvre une issue GitHub préremplie
macleanup --stats           # l’historique de vos exécutions sous ~/.macleanup
```

`--report-issue` recueille la version, la version de macOS et la puce, la RAM, les versions de bash et de Node, et le chemin du dernier journal — **entièrement sur votre machine**. Quand `pbcopy` est disponible, les 50 dernières lignes du journal arrivent dans votre presse-papiers pour les coller dans l’issue. Rien n’arrive à GitHub tant que vous n’appuyez pas sur Submit.

Si une exécution se termine sur une erreur, le script affiche un conseil qui renvoie à `--report-issue` ; vous n’avez donc pas à retenir l’option.

## Signaler un bug {#reporting-a-bug}

Ouvrez une issue sur [github.com/aoneahsan/macleanup/issues](https://github.com/aoneahsan/macleanup/issues), de préférence avec `macleanup --report-issue`, pour que les détails de l’environnement suivent.

Un bon signalement donne la version, la commande exacte, ce que vous attendiez, ce qui s’est passé et les lignes utiles du journal dans `~/.macleanup/logs/`.

## Signaler un problème de sécurité {#reporting-a-security-issue}

**En privé, par e-mail à [aoneahsan@gmail.com](mailto:aoneahsan@gmail.com)** — pas dans une issue publique. Une traversée de chemins, un `rm -rf` involontaire ou un cas de fuite de données en font tous partie. Voir [SECURITY.md](https://github.com/aoneahsan/macleanup/blob/main/SECURITY.md).

Ce projet supprime des fichiers ; un signalement de sécurité peut donc être un signalement de perte de données. Les deux sont bienvenus, et les deux sont pris au sérieux.

## Contribuer {#contributing}

macleanup est open source sous licence MIT. Les issues et les pull requests sont bienvenues, mais leur acceptation revient aux mainteneurs. Voir [CONTRIBUTING.md](https://github.com/aoneahsan/macleanup/blob/main/CONTRIBUTING.md) et le [code de conduite](https://github.com/aoneahsan/macleanup/blob/main/CODE_OF_CONDUCT.md).

Tout l’outil tient en deux fichiers lisibles — `macleanup.sh` en bash simple et un court lanceur Node — donc une première contribution ne demande pas d’apprendre un système de compilation.

## À propos de ce site de documentation {#about-this-documentation-site}

Ce site est open source lui aussi. Si une page est fausse, peu claire ou s’il y manque quelque chose dont vous aviez besoin, chaque page a un lien **Modifier cette page** en bas, ou vous pouvez ouvrir une issue sur [github.com/aoneahsan/macleanup-docs](https://github.com/aoneahsan/macleanup-docs/issues).

La documentation d’un outil qui supprime des fichiers a un devoir avant tous les autres : vous faire savoir ce qui sera supprimé *avant* de le lancer. Une page qui y échoue est un bug qui mérite d’être signalé.

## Licence {#licence}

**MIT.** Utilisez, copiez, modifiez, fusionnez, publiez, distribuez, concédez en sous-licence et vendez macleanup, à condition de conserver la mention de copyright et la licence dans toutes les copies. Le logiciel est fourni **tel quel, sans garantie**, et l’équipe macleanup n’est **pas responsable** des pertes de données ou des dommages résultant de son utilisation. Texte complet : [LICENSE.md](https://github.com/aoneahsan/macleanup/blob/main/LICENSE.md).

## Soutenir le projet {#support-the-project}

Si macleanup vous a fait gagner du temps, une étoile sur le [dépôt GitHub](https://github.com/aoneahsan/macleanup) et un mot à une autre personne qui développe sur Mac sont les plus beaux remerciements.
