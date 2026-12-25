---
title: "Atualização para o macleanup 5.0"
description: "O macleanup 5.0.0 usa um só nome em tudo: o que mudou no comando, na pasta de dados, na configuração e nas variáveis, e o que faz a primeira execução 5.x."
topics: [upgrade, migration, installation, configuration]
sidebar_position: 3
sidebar_label: "Atualização para a 5.0"
keywords: [macleanup 5.0.0, upgrade macleanup, macleanup command renamed, macleanuprc, MACLEANUP_LOGS_DIR]
---

# Atualização para a 5.0

**O macleanup 5.0.0 usa um só nome para tudo: o comando, o script, a pasta de dados, o arquivo de configuração e as variáveis de ambiente.** Execute como `macleanup` ou `npx macleanup`. A maioria das atualizações não exige nada manual, porque a primeira execução 5.x copia seus registros e relatórios anteriores.

## O que mudou {#what-changed}

| Antes da 5.0.0 | A partir da 5.0.0 | O que acontece com o nome antigo |
|---|---|---|
| Comando `mac-cleanup` | Comando `macleanup` | Removido. Atualize scripts e aliases do shell para chamar `macleanup`. |
| `mac-cleanup.sh` | `macleanup.sh` | Renomeado no pacote e no repositório. |
| `~/.mac-cleanup/` | `~/.macleanup/` | Copiada uma vez na primeira execução 5.x. A original fica no lugar. |
| `~/.mac-cleanuprc` | `~/.macleanuprc` | Ainda é lido quando o arquivo novo não existe, com um aviso. |
| `MAC_CLEANUP_LOGS_DIR`, `MAC_CLEANUP_REPORTS_DIR`, `MAC_CLEANUP_RC` | `MACLEANUP_LOGS_DIR`, `MACLEANUP_REPORTS_DIR`, `MACLEANUP_RC` | Ainda são lidas na 5.x quando a variável nova não está definida, com um aviso. |
| Registro diário `mac-cleanup-YYYY-MM-DD.log` | `macleanup-YYYY-MM-DD.log` | Os registros novos usam o nome novo. Os copiados mantêm o deles. |

## O que a primeira execução 5.x faz {#what-the-first-5x-run-does}

Quando `~/.mac-cleanup/` existe e `~/.macleanup/` não, o macleanup copia a pasta inteira para `~/.macleanup/` e grava um marcador `.migrated-from-4x` dentro dela. Ele nunca move nem exclui a original. Depois disso, `--stats` e `--prune-history` leem a pasta nova.

```text
[NOTE] Copied /Users/you/.mac-cleanup to /Users/you/.macleanup. The old folder was left in place; remove it when you no longer need it.
```

Se a cópia falhar, por exemplo porque o disco está cheio, o macleanup avisa, e seus registros e relatórios antigos ficam onde estavam.

## Conclua a atualização {#finish-the-upgrade}

1. Atualize qualquer script, alias ou tarefa agendada que chame o comando antigo:

   ```bash
   macleanup --version   # macleanup 5.0.0
   ```

2. Renomeie seu arquivo de configuração, se tiver um:

   ```bash
   mv ~/.mac-cleanuprc ~/.macleanuprc
   ```

3. Renomeie qualquer variável `MAC_CLEANUP_*` no perfil do seu shell para `MACLEANUP_*`.
4. Quando não precisar mais dos registros e relatórios antigos, remova você mesmo a pasta antiga. É uma exclusão permanente, então confira a cópia antes:

   ```bash
   ls ~/.macleanup/reports
   rm -rf ~/.mac-cleanup
   ```

As linhas `[NOTE]` param quando nada mais usa um nome antigo.
