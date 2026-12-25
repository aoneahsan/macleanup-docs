---
title: "Vérifier une licence macleanup"
description: "Comment vérifier une licence macleanup en marque blanche par clé ou par site web, le fichier de licence que sert chaque installation, et ce que la vérification montre."
topics: [white-label, licensing, verification]
sidebar_position: 4
sidebar_label: "Vérifier une licence"
keywords: [verify macleanup licence, macleanup licence key, macleanup white-label license file]
---

# Vérifier une licence

Tout le monde peut vérifier une licence sur la [page de vérification](https://macleanup.aoneahsan.com/verify-license), avec la clé de licence ou avec le site web d’où l’app sous marque est téléchargée. La vérification est faite par notre service de licences.

## Le fichier de licence {#file}

Chaque installation sous licence sert :

```text
/.well-known/macleanup-white-label-license.json
```

Une vérification par site web lit ce fichier et confirme la clé qu’il nomme. La réponse montre le titulaire de la licence, ce qu’elle couvre et ses dates ; jamais une adresse e-mail ni un prix.

## Dans une app de bureau sous marque {#in-app}

Une app de bureau sous marque vérifie sa clé une fois au démarrage et quand sa fenêtre revient. Si la clé est révoquée ou inconnue, l’app s’arrête sur un écran « This licence is not active ». Rien n’est modifié ni supprimé sur le Mac. Sans connexion réseau, l’app continue de fonctionner et vérifie de nouveau au prochain démarrage.
