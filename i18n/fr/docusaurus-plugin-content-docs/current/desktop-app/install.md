---
title: "Installer l’app de bureau"
description: "Installez l’app Mac de macleanup sur macOS 11 ou ultérieur : une image disque pour puces Apple et Intel, Ouvrir quand même une fois, l’accès au disque et les mises à jour."
topics: [desktop-app, installation, gatekeeper, full-disk-access]
sidebar_position: 2
sidebar_label: "Installation et première ouverture"
keywords: [install macleanup app, macleanup gatekeeper, open anyway macos, macleanup full disk access, macleanup dmg]
---

# Installer l’app de bureau

**L’app de bureau est une seule image disque pour les Mac à puce Apple et Intel, sur macOS 11 ou ultérieur.** Elle est sortie avec macleanup 5.2.0 le 30 octobre 2026. Obtenez-la sur la [page de téléchargement](https://macleanup.aoneahsan.com/download) ou dans la [version GitHub](https://github.com/aoneahsan/macleanup/releases/latest).

| | |
|---|---|
| Demande | macOS 11 ou ultérieur |
| Puces | Apple et Intel |
| Mises à jour | Vérifiées dans l’app ; les paquets de mise à jour sont signés et vérifiés par l’app |
| Ligne de commande | Pas nécessaire. `npx macleanup` continue de fonctionner à côté de l’app |

## Installer {#install}

1. Ouvrez l’image disque.
2. Faites glisser macleanup dans Applications.
3. Ouvrez macleanup depuis Applications.

## La première fois que macOS refuse de l’ouvrir {#gatekeeper}

macleanup n’est pas encore signé avec un certificat de développeur Apple ; la première ouverture peut donc être refusée. Vous l’autorisez **une fois** :

1. Ouvrez **Réglages Système → Confidentialité et sécurité**.
2. Faites défiler jusqu’à **Sécurité**.
3. Choisissez **Ouvrir quand même** à côté de macleanup.

Ensuite, l’app s’ouvre normalement.

## L’accès complet au disque avant une analyse {#full-disk-access}

L’accès complet au disque permet à macleanup d’analyser les dossiers protégés sans demander pour chacun. L’app le vérifie avant un aperçu ou une exécution.

Pour l’accorder :

1. Ouvrez **Réglages Système → Confidentialité et sécurité → Accès complet au disque**.
2. Activez macleanup.
3. Revenez à l’app.

Si une exécution place des éléments dans la Corbeille dans les sections 12, 21 ou 24, l’app explique l’accès au Finder et le vérifie avant de commencer. macOS demande une fois si l’accès n’est pas déjà activé. L’accès Accessibilité n’est pas nécessaire.

## Mises à jour {#updates}

L’app cherche elle-même les mises à jour quand elle démarre, quand vous y revenez et dès qu’une nouvelle version est publiée. Avec **Installer les mises à jour automatiquement** activé, elle télécharge la mise à jour signée et se relance à un moment calme — jamais pendant une exécution. La vérification contacte GitHub Releases, qui reçoit les détails normaux d’une requête, comme une adresse IP. Voir [Confidentialité dans l’app](/desktop-app/privacy).

### Mises à jour obligatoires {#required-updates}

Parfois, une mise à jour doit être installée avant de continuer, par exemple quand elle corrige une règle de sécurité. L’app lit l’avis de version quand elle démarre, quand vous y revenez et dès qu’un avis est publié :

- **Urgente :** l’app s’arrête et montre la raison avec un seul bouton **Mettre à jour**. Il installe la mise à jour et relance l’app ; vos reçus et réglages restent.
- **Normale :** l’app vous dit qu’une nouvelle version est sortie et qu’elle sera obligatoire au prochain démarrage. À partir du prochain démarrage, elle vous demande de mettre à jour d’abord.

Si l’avis ne peut pas être lu, par exemple hors ligne, l’app continue de fonctionner. Ce site et la documentation utilisent les mêmes avis ; là, **Mettre à jour** recharge la page.

## Suite {#next}

- [Plans et quota](/desktop-app/plans) — les aperçus sont toujours gratuits.
- [L’aperçu avec `--dry-run`](/before-you-run/dry-run) — ce qu’un aperçu prouve et ne prouve pas.
