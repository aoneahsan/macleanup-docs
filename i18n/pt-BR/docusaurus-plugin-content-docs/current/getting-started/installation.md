---
title: "Instale o macleanup com npx, npm ou git"
description: "Três formas de executar o macleanup no macOS 11 ou mais recente: com npx e nada instalado, uma instalação global pelo npm ou um checkout do git sem Node."
topics: [installation, npx, npm, macos, setup]
sidebar_position: 1
sidebar_label: "Instalação"
keywords: [install macleanup, npx macleanup, macleanup npm, macos cleanup install]
---

# Instalação

**O macleanup roda de três formas, e as três executam o mesmo script com as mesmas opções.** Escolha pela frequência de uso: `npx` para uma limpeza de vez em quando, uma instalação global para limpezas regulares, um checkout do git se você quer ler cada linha antes ou não tem Node.

## Requisitos {#requirements}

| | |
|---|---|
| Sistema operacional | **macOS 11 ou mais recente.** A ferramenta se recusa a iniciar em outros sistemas — não há versão para Linux ou Windows |
| Shell | bash **3.2+** — a versão que a Apple inclui, então não há nada para instalar |
| Node.js | Só para os métodos 1 e 2. O checkout do git não precisa |
| Arquitetura | Apple silicon (arm64) e Intel (x64) |
| Disco | O script é um só arquivo, de cerca de 150 KB |

## Método 1 — Sem instalar nada, com `npx` (recomendado) {#method-1--zero-install-via-npx-recommended}

```bash
npx macleanup
```

O npm baixa o pacote para o cache dele, executa o menu interativo e depois recupera o cache. Nada é instalado de forma permanente.

```bash
npx macleanup --dry-run --all   # prévia do lote seguro, sem excluir nada
npx macleanup --list            # mostra todas as seções e termina
npx macleanup --version         # mostra a versão
```

Para forçar a versão publicada mais recente, sem usar um cache antigo do npx:

```bash
npx macleanup@latest --version
```

:::tip[Seus registros e relatórios nunca ficam dentro do cache do npx]
Eles são gravados em `~/.macleanup/{logs,reports}/`, na sua pasta pessoal, então continuam lá depois de cada execução com `npx` e da limpeza de cache que vem em seguida. Veja [Registros e relatórios](/reference/reports-and-logs).
:::

## Método 2 — Instalação global, com `npm` {#method-2--global-install-via-npm}

Melhor se você faz limpezas regulares ou pelo cron, quando baixar pelo npx a cada execução é trabalho desperdiçado.

```bash
npm install -g macleanup
```

Isso coloca **dois comandos idênticos** no seu `PATH`:

```bash
macleanup --version
macleanup --version      # mesmo binário, mesmo comportamento
```

Em toda esta documentação, os exemplos usam `macleanup`. Troque por `npx macleanup` ou `./macleanup.sh` à vontade — os argumentos são interpretados da mesma forma.

Atualizar e remover:

```bash
npm update -g macleanup     # atualizar
npm uninstall -g macleanup  # remover o comando
```

Desinstalar o pacote **não** remove `~/.macleanup/`. Para excluir também essa pasta de dados, execute [`macleanup --uninstall-data`](/reference/cli#uninstall-data) antes de desinstalar, ou remova a pasta à mão depois.

## Método 3 — Checkout direto do git, sem Node {#method-3--direct-git-checkout-no-node-required}

A opção para quem quer ler o código antes de executar — algo razoável de se querer em uma ferramenta que exclui arquivos.

```bash
git clone https://github.com/aoneahsan/macleanup.git
cd macleanup
chmod +x macleanup.sh
./macleanup.sh
```

A ferramenta toda são dois arquivos:

| Arquivo | O que é |
|---|---|
| `macleanup.sh` | A ferramenta inteira — bash puro, sem dependências |
| `bin/macleanup.js` | Um pequeno iniciador em Node que só abre o `bash` com o script acima; existe para o `npx` funcionar |

Abra qualquer um dos dois em um editor. Não há etapa de compilação, minificação nem binário embutido.

## Verifique a instalação {#verify-the-install}

```bash
macleanup --version     # mostra a versão
macleanup --list        # mostra as 28 seções e termina
```

Nenhum dos dois comandos exclui nada, e `--list` é o jeito mais rápido de aprender o que os números das seções significam.

## Primeiro comando a executar {#first-command-to-run}

Não comece com uma limpeza real. Comece com uma prévia:

```bash
macleanup --dry-run --all
```

Depois, leia [Sua primeira execução](/getting-started/first-run) para um passo a passo completo.

## Opcional: um arquivo de configuração {#optional-a-config-file}

Se você se pegar repetindo os mesmos limites, coloque-os em `~/.macleanuprc`:

```ini
# ~/.macleanuprc
cache-age-days = 60
idle-days = 120
large-file-size-gb = 2
```

As opções passadas na CLI sempre valem mais que o arquivo. Veja [Configuração](/reference/configuration).

## Problemas na instalação {#troubleshooting-the-install}

| Sintoma | Causa e solução |
|---|---|
| `npx: command not found` | O Node não está instalado. Instale-o de [nodejs.org](https://nodejs.org) ou use o método 3, que não precisa de Node |
| `permission denied: ./macleanup.sh` | O arquivo perdeu a permissão de execução. `chmod +x macleanup.sh` |
| `this tool only runs on macOS. Detected platform: linux` | Não há versão para Linux — o script usa caminhos e comandos que só existem no macOS |
| `bash 3.2+ required` | Um bash muito antigo está sendo usado para chamar o script |

Mais sintomas e soluções: [Solução de problemas](/troubleshooting).

## A seguir {#next}

- [Sua primeira execução](/getting-started/first-run) — uma sessão guiada, com a prévia primeiro.
- [O que é excluído](/before-you-run/what-gets-deleted) — leia antes de qualquer execução real.
- [Referência da CLI](/reference/cli) — todas as opções.
