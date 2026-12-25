---
title: "Dépanner macleanup à partir du symptôme"
description: "Symptôme, cause et solution des problèmes réels avec macleanup : échecs d’installation, sections qui ne trouvent rien, demandes d’autorisation et analyses lentes."
topics: [troubleshooting, errors, fixes, support]
sidebar_position: 1
sidebar_label: "Dépannage"
keywords: [macleanup not working, macleanup command not found, section 23 finds nothing, macleanup permission]
---

# Dépannage

**Le symptôme, puis la cause, puis la solution.** Pour les questions du type « pourquoi ça marche comme ça », lisez plutôt la [FAQ](/faq). Pour remettre en place les outils retirés par le bug de la section 23 de la v4.3.0, allez à [Récupération](/recovery).

Si rien ici ne vous aide :

```bash
macleanup --report-issue
```

Cela ouvre une issue GitHub préremplie avec des informations sur l’environnement recueillies **sur votre machine**. Rien n’est transmis tant que vous n’appuyez pas sur Submit.

## Installation et lancement {#install-and-invocation}

### `npx: command not found` {#npx-command-not-found}

Node n’est pas installé. Installez-le depuis [nodejs.org](https://nodejs.org), ou utilisez la [méthode du checkout git](/getting-started/installation), qui se passe de Node.

### `permission denied: ./macleanup.sh` {#permission-denied-macleanupsh}

Le droit d’exécution a été perdu — en général par l’extraction d’un zip ou une copie entre volumes.

```bash
chmod +x macleanup.sh
./macleanup.sh
```

### `command not found: macleanup` après `npm install -g` {#command-not-found-macleanup-after-npm-install--g}

Le `PATH` de votre shell ne contient pas le dossier global des binaires de npm.

```bash
npm config get prefix          # par ex. /usr/local
echo $PATH | tr ':' '\n'       # <prefix>/bin s’y trouve-t-il ?
```

Ajoutez-le à `~/.zshrc` (ou `~/.bash_profile`) et rechargez :

```bash
export PATH="$(npm config get prefix)/bin:$PATH"
```

`which macleanup` doit alors répondre.

### `bundled script not found at …macleanup.sh` {#bundled-script-not-found-at-macleanupsh}

Le paquet npm est corrompu ou n’a été extrait qu’en partie.

```bash
npm uninstall -g macleanup
npm cache clean --force
npm install -g macleanup
```

Ou passez-vous complètement du cache : `npx --yes macleanup --version`.

### `this tool only runs on macOS. Detected platform: linux` {#this-tool-only-runs-on-macos-detected-platform-linux}

Il n’y a pas de solution et pas de version Linux. macleanup lit des chemins propres à macOS (`~/Library`, `/private/var/folders`, instantanés APFS) et appelle `tmutil`, `xcrun`, `dscacheutil`, `mDNSResponder`, `launchctl` et `osascript`. Rien de tout cela n’a d’équivalent sous Linux.

### `bash 3.2+ required` {#bash-32-required}

Un bash anormalement vieux est utilisé. Lancez-le avec le bash du système :

```bash
/bin/bash --version
/bin/bash macleanup.sh
```

### `Unknown option` pour une option qui existe {#unknown-option-on-a-flag-that-exists}

Avant la 4.5.1, la forme `--flag=value` était refusée avec le code de sortie 2. Mettez à niveau, ou utilisez la forme séparée par une espace :

```bash
macleanup --cache-age-days 30    # marche toujours
macleanup --cache-age-days=30    # 4.5.1 et ultérieures
```

## Une section ne trouve rien {#a-section-finds-nothing}

### "No large stale files found" — mais le Finder montre un fichier de 5 Go {#no-large-stale-files-found--but-finder-shows-a-5-gb-file}

La section 24 demande que `atime` **et** `mtime` soient plus anciens que le seuil. Si vous avez ouvert le fichier récemment, sa date d’accès est fraîche et il n’est pas signalé. C’est la règle de sécurité qui fonctionne, pas un bug.

```bash
macleanup --only 24 --large-file-days 30 --dry-run   # fenêtre plus étroite
macleanup --only 18                                  # par taille seulement, sans filtre d’âge
```

### La section 23 ne signale aucune ancienne compilation, mais le vieux `node_modules` est bien là {#section-23-reports-zero-stale-builds-but-the-old-node_modules-is-right-there}

Trois causes possibles :

**Votre éditeur garde l’atime fraîche.** Un serveur de langage qui lit des fichiers pour l’autocomplétion compte comme un accès. Baissez le seuil :

```bash
macleanup --only 23 --stale-build-days 30 --dry-run
```

**Le dossier est dans un chemin d’outils protégé.** La section 23 n’entre jamais dans `~/.bun`, `~/.pnpm-store`, `~/.local/share/pnpm`, `~/.npm-packages`, `~/.volta` ni leurs semblables. Les caches d’outils sont l’affaire de la section 3 :

```bash
macleanup --only 3
```

**Vos dossiers d’analyse ne le couvrent pas.** Dites où se trouve votre code :

```bash
macleanup --only 23 --scan-roots "$HOME/repos:$HOME/work:$HOME/code" --dry-run
```

### La section 23 s’arrête sur l’erreur : "no scan roots found, pass `--scan-roots`" {#section-23-errors-no-scan-roots-found-pass---scan-roots}

C’est voulu. La section 23 refuse d’analyser tout `$HOME` en silence — c’était [le bug de la v4.3.0](/recovery). Elle détecte les dossiers de développement habituels (`~/Projects`, `~/Code`, `~/Developer`, `~/dev`, `~/repos`, `~/work`, `~/Documents`, `~/Desktop`, `~/Downloads`) et, si elle n’en trouve aucun, vous demande d’être explicite :

```bash
macleanup --only 23 --scan-roots "$HOME/path/to/your/code"
```

### La section 21 a raté une app que je n’utilise plus depuis des années {#section-21-missed-an-app-i-have-not-used-in-years}

Aucun des cinq signes de dernière utilisation n’a donné de date exploitable, donc l’app a été ignorée — l’outil en signale volontairement trop peu au lieu de risquer un faux positif.

Raisons courantes : Spotlight refait son index après une mise à jour de macOS ou un `mdutil -E /` ; l’app a été installée mais jamais ouverte, donc aucune date de dernière utilisation n’existe nulle part ; ou l’app garde son état hors des emplacements habituels.

Il n’y a pas de solution automatique. Attendez que Spotlight ait fini, ou glissez vous-même l’app dans la Corbeille.

### La section Docker dit que le démon n’est pas en marche {#docker-section-says-the-daemon-is-not-running}

Démarrez Docker Desktop, attendez que l’icône de la baleine se stabilise, puis relancez la section 4. Ou ignorez-la :

```bash
macleanup --all --exclude 4 --yes
```

### `xcrun simctl delete unavailable failed` {#xcrun-simctl-delete-unavailable-failed}

Xcode est ouvert ou compile, et verrouille le moteur du simulateur. Quittez complètement Xcode et relancez la section 1.

## Suppressions sans effet {#deletions-that-did-not-take-effect}

### La Corbeille ne s’est pas vraiment vidée {#the-trash-did-not-actually-empty}

Un fichier dedans est verrouillé, utilisé par une app ouverte ou appartient à un autre utilisateur.

```bash
ls -la  ~/.Trash/       # ce qui s’y trouve encore
ls -laO ~/.Trash/       # un indicateur 'uchg' veut dire verrouillé par l’utilisateur
chflags -R nouchg ~/.Trash/
macleanup --only 10
```

### Les instantanés Time Machine ont été supprimés, mais l’espace libre n’a pas changé {#time-machine-snapshots-were-deleted-but-free-space-did-not-change}

C’est normal. APFS récupère l’espace des instantanés **à son rythme**, quand le disque en a vraiment besoin. Déclenchez une purge ou attendez :

```bash
macleanup --only 22
```

### Une section a été ignorée avec un message sur sudo {#a-section-was-skipped-with-a-sudo-message}

La section a besoin de root, et sudo n’était pas disponible ou vous avez passé `--no-sudo`. macleanup ignore ces sections au lieu de les exécuter à moitié. Les sections sudo sont 6, 7 (journaux du système), 9 (mises à jour du système), 11, 13, 14, 20, 25 (LaunchAgents du système) et 27 (seulement le nettoyage facultatif des polices).

### Une section profonde a été refusée en mode par lot {#a-deep-section-was-refused-in-batch-mode}

C’est normal aussi. Les sections 6, 10, 11, 14, 21 et 24 ont besoin de `--i-understand-deep` **en plus de** `--yes` pour s’exécuter sans surveillance :

```bash
macleanup --only 21 --yes                       # refusée, avertit et ignore
macleanup --only 21 --yes --i-understand-deep   # s’exécute
macleanup --only 21 --yes --dry-run             # aperçu toujours permis
```

## Autorisations {#permissions}

### `osascript` redemande sans cesse l’autorisation d’automatisation {#osascript-keeps-asking-for-automation-permission}

macOS exige une autorisation explicite pour qu’une app en contrôle une autre — ici le Finder, pour la mise à la Corbeille et la notification.

Ouvrez **Réglages Système → Confidentialité et sécurité → Automatisation**, trouvez votre terminal (Terminal, iTerm, Warp…) et autorisez-le à contrôler **Finder** et **System Events**.

`--notify` règle la notification de fin, pas l’opération Corbeille du Finder. Si l’accès au Finder est refusé, les sections 12, 21 et 24 avertissent et laissent les éléments concernés à leur place. Accordez l’autorisation avant de relancer ces sections.

## Journaux et rapports {#logs-and-reports}

### `~/.macleanup/` n’existe pas {#macleanup-does-not-exist}

Rien de ce qui écrit n’a encore été exécuté — `--list` et `--version` ne le créent pas. Exécutez une section :

```bash
macleanup --only 0
```

### Les fichiers de rapport n’apparaissent plus {#report-files-stopped-appearing}

Soit `--no-reports` est active, soit `MACLEANUP_REPORTS_DIR` pointe vers un endroit où vous ne pouvez pas écrire.

```bash
echo "$MACLEANUP_REPORTS_DIR"
macleanup --reports-dir ~/.macleanup/reports --only 23 --dry-run
ls -la ~/.macleanup/reports/
```

### Les journaux s’accumulent {#logs-are-piling-up}

Un fichier par jour, conservé pour toujours, d’environ 50 Ko chacun. Au bout de quelques années, cela compte :

```bash
macleanup --prune-history 90            # tri intégré
macleanup --cleanup-logs-on-finish      # par exécution : supprimer le journal de celle-ci
macleanup --uninstall-data              # supprimer entièrement ~/.macleanup
```

### Une simulation a indiqué `freed_kb: 0` {#a-dry-run-reported-freed_kb-0}

Corrigé dans la 4.6.1. Les versions antérieures affichaient des notes « would clear » par dossier mais n’additionnaient jamais de total ; un aperçu montrait donc toujours `0 B`. Mettez à niveau :

```bash
npx macleanup@latest --version
```

## Performances {#performance}

### La section 18 ou 24 prend longtemps {#section-18-or-24-takes-a-long-time}

Les deux parcourent tout `$HOME`, ce qui est lent avec un gros dossier personnel.

La section 18 est en lecture seule — laissez-la finir ; une minute environ est courante. La section 24 peut être resserrée :

```bash
macleanup --only 24 --large-file-size-gb 5 --large-file-days 365 --dry-run
```

### La section 23 est lente {#section-23-is-slow}

Donnez-lui des dossiers d’analyse précis au lieu de la laisser en parcourir de très larges :

```bash
macleanup --only 23 --scan-roots "$HOME/Code" --dry-run
```

`~/Downloads` et `~/Documents` sont détectés automatiquement et sont souvent les plus gros et les moins intéressants pour des fichiers de compilation.

## Toujours bloqué {#still-stuck}

```bash
macleanup --stats          # ce qui a été exécuté, et où sont les journaux
macleanup --check-update   # une version plus récente est-elle publiée ?
macleanup --report-issue   # issue GitHub préremplie, informations recueillies sur votre machine
```

Les 50 dernières lignes de votre journal le plus récent sont copiées dans le presse-papiers (quand `pbcopy` est disponible) pour les coller directement dans l’issue.

## Suite {#next}

- [Récupération](/recovery) — remettre en place les outils retirés par le bug de la v4.3.0.
- [FAQ](/faq) — les questions « pourquoi ça marche comme ça ».
- [Modèle de sécurité](/before-you-run/safety-model) — ce que garantissent les barrières.
