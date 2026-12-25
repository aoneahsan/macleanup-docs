---
title: "Confidentialité dans l’app de bureau"
description: "Ce que l’app Mac de macleanup garde sur votre Mac et ce qu’elle synchronise : les chemins ne le quittent jamais ; seuls id de sections, tailles et états partent."
topics: [desktop-app, privacy, sync]
sidebar_position: 5
sidebar_label: "Confidentialité dans l’app"
keywords: [macleanup privacy, macleanup telemetry, macleanup sync, macleanup data, macleanup account]
---

# Confidentialité dans l’app de bureau

**Les chemins de fichiers ne quittent jamais votre Mac.** L’app lit les dossiers de votre Mac pour les mesurer, vous montre le résultat et n’envoie cette information nulle part. Elle compte les écrans ouverts et les actions exécutées, avec Google Analytics et Amplitude ; un compte ne porte jamais de chemin, de nom de fichier ni votre e-mail. Elle n’enregistre pas votre écran. La seule promotion ici concerne d’autres produits du créateur de macleanup. Aucune régie publicitaire n’est utilisée. La ligne de commande ne compte rien.

## Sur votre Mac {#on-your-mac}

Les journaux, rapports, reçus et archives sont écrits dans `~/.macleanup/` et y restent, partagés avec la ligne de commande. Les réglages se trouvent dans `~/.macleanuprc` et dans le stockage local de l’app.

## Ce qui se synchronise quand vous vous connectez {#sync}

Un compte est facultatif. Avec une connexion Google, chaque résumé d’exécution synchronise **uniquement** :

| Synchronisé | Jamais synchronisé |
|---|---|
| Id de sections | Chemins de fichiers et de dossiers |
| Nombres d’octets | Noms ou contenu des fichiers |
| États — terminée, ignorée, en échec | Rapports, journaux et reçus |
| Version de macOS | Archives |

Le compte lui-même contient votre adresse e-mail et votre nom de Google, votre langue, votre plan, le nombre de vos exécutions du mois et vos raccourcis enregistrés. Il est stocké chez Supabase, le fournisseur du backend. Les paiements passent par Polar, qui indique à l’app votre plan et l’état du paiement ; le numéro de carte n’arrive jamais à macleanup.

La même règle est une garantie du [flux d’événements JSON](/reference/json-events#guarantees) : `path` n’apparaît que dans le flux, le journal et le rapport locaux.

## Requêtes réseau {#network}

- **Recherche de mises à jour** — contacte GitHub Releases et demande à Native Update, notre service de mise à jour, quelle est la plus ancienne version qui fonctionne encore. Elle envoie la version de l’app et un nombre aléatoire créé pour cette installation. Une copie qui ne parvient pas à se mettre à jour envoie aussi la version de macOS et un journal de ses tentatives.
- **Connexion et synchronisation** — seulement quand vous vous connectez.
- **Paiement** — s’ouvre dans votre navigateur.
- **Avis de version** — l’app lit l’avis de version le plus récent chez le fournisseur du backend au démarrage et quand vous revenez, et garde une connexion ouverte pour qu’un avis tout juste publié arrive aussitôt. Elle dit quel produit demande et rien sur vous.
- **Assistant** — seulement quand vous posez une question. Il envoie votre question et, par section, les numéros, tailles et nombres, jamais de chemins. Les réponses viennent des modèles Claude d’Anthropic par FilesHub, ou, avec Pro et Team, d’un modèle d’OpenAI quand ce compte n’est pas disponible ; une question parlée est transcrite par Groq et l’enregistrement n’est pas conservé. Voir [Assistant et sauvegardes](/desktop-app/assistant).
- **Sauvegardes de reçus** — seulement avec Pro ou Team, quand vous sauvegardez ou restaurez. Le résumé est stocké en privé chez FilesHub et ne contient aucun chemin.
- **Comptage de l’usage** — un nom d’écran ou d’action et des nombres simples, comme le nombre de sections d’un aperçu, envoyés à Google Analytics et Amplitude avec un identifiant de comptage aléatoire pour l’installation (et l’identifiant aléatoire de votre compte quand vous êtes connecté).
- **E-mails de nouvelle version** — seulement quand vous activez **Compte → E-mails** (app 5.3.2 ou ultérieure). Votre adresse Google rejoint la liste facultative des nouvelles versions sur FilesHub ; l’interrupteur ou le lien de désinscription de n’importe quel e-mail l’en retire.

Chaque service reçoit les détails normaux d’une requête, comme une adresse IP.

## E-mails {#emails}

Les e-mails de compte (reçus, invitations, résultat d’une exécution planifiée) et les rares nouvelles importantes sur le produit, comme une mise à jour obligatoire ou un changement des plans ou des conditions, vont à tous les comptes. Les nouvelles versions et les autres nouvelles facultatives ne vont qu’aux personnes qui les demandent, sur l’écran Compte ou sur la [page de téléchargement](https://macleanup.aoneahsan.com/download#updates) du site. Le texte complet est dans la [Politique de confidentialité](https://macleanup.aoneahsan.com/privacy#p-email).

## Télécharger ou supprimer vos données {#your-data}

Vous pouvez télécharger les données de votre compte ou supprimer votre compte depuis l’écran Compte. Le supprimer retire des serveurs le compte, les informations du plan, les chiffres d’exécution synchronisés et les sauvegardes de reçus ; tout ce qui est sur votre Mac reste jusqu’à ce que vous le retiriez. Le texte complet est la [Politique de confidentialité](https://macleanup.aoneahsan.com/privacy).

## Suite {#next}

- [Plans et quota](/desktop-app/plans)
- [FAQ](/faq) — questions de confidentialité sur la ligne de commande.
