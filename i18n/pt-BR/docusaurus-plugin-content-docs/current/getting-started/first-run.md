---
title: "Sua primeira execução do macleanup, passo a passo"
description: "Uma primeira sessão com o macleanup, passo a passo: veja a prévia, leia o relatório, rode uma seção e depois amplie. Nada é excluído antes de você decidir."
topics: [getting-started, tutorial, dry-run, walkthrough]
sidebar_position: 2
sidebar_label: "Sua primeira execução"
keywords: [macleanup tutorial, first cleanup mac, how to use macleanup]
---

# Sua primeira execução

**Este passo a passo não exclui nada até o passo 5.** Confira a prévia e os [limites dela](/before-you-run/dry-run#the-honest-limits-of-a-preview) antes de escolher a primeira limpeza.

## Passo 0 — Confira seu backup {#step-0--check-your-backup}

Tenha um backup atual antes da primeira limpeza, principalmente antes de uma seção que exclui direto. Se o Time Machine estiver configurado, você também pode pedir uma captura local:

```bash
tmutil snapshot
```

Uma captura local não substitui um backup separado e pode não estar disponível quando o Time Machine não está configurado. O macleanup não tem como desfazer.

## Passo 1 — Veja o catálogo de seções {#step-1--see-the-section-catalogue}

```bash
npx macleanup --list
```

Isto mostra as 28 seções e termina. Os números das seções são o vocabulário de todo o resto — `--only 23` e `--profile dev` querem dizer “estes números”. Detalhes completos: [As 28 seções](/reference/sections).

## Passo 2 — Veja a prévia do lote seguro {#step-2--preview-the-safe-batch}

```bash
npx macleanup --dry-run --all
```

`--all` executa o **lote seguro** — seções `0, 3, 5, 7, 8, 9, 15, 18, 22, 26`: caches de gerenciadores de pacotes, caches do usuário, registros antigos, arquivos temporários, caches de atualização e vários relatórios somente leitura. Com `--dry-run`, não exclui nada e informa o que removeria, com uma estimativa do espaço liberado.

Leia a saída. Se algo na lista incomodar você, pare e consulte essa seção antes de continuar.

Salve se a rolagem for longa:

```bash
npx macleanup --dry-run --all --no-color > ~/Desktop/macleanup-preview.txt
```

## Passo 3 — Faça um exame que não exclui nada {#step-3--run-an-audit-that-deletes-nothing}

```bash
npx macleanup --profile audit --dry-run
```

O perfil `audit` são as seções `0, 12, 18, 21, 25, 26`: saúde do sistema, restos de apps, arquivos grandes, apps parados, exame dos LaunchAgents e um relatório de uso do disco. `--dry-run` garante que esta primeira passada não exclua nada. Ela ainda pode gravar arquivos `.txt` com data em `~/.macleanup/reports/`.

```bash
open ~/.macleanup/reports/
```

Esses relatórios dizem para onde o seu disco foi de verdade, o que costuma ser mais útil do que qualquer limpeza isolada.

## Passo 4 — Escolha uma seção e veja a prévia {#step-4--pick-one-section-and-preview-it}

Comece pequeno. A seção 3 cobre caches de gerenciadores de pacotes. Os pacotes removidos podem precisar ser baixados de novo, e um pacote pode não estar mais disponível no registro dele.

```bash
npx macleanup --only 3 --dry-run
```

Se falta espaço por causa de compilações antigas de projetos, veja a prévia da seção 23 — mas leia antes [o que a seção 23 faz](/before-you-run/what-gets-deleted), porque um `node_modules` excluído só pode ser reinstalado enquanto o lockfile ainda resolver:

```bash
npx macleanup --only 23 --stale-build-days 90 --dry-run
```

## Passo 5 — Execute para valer {#step-5--run-it-for-real}

Tire `--dry-run` e mantenha todo o resto igual:

```bash
npx macleanup --only 3
```

A seção pergunta antes de agir. Responda, acompanhe e confira o espaço:

```bash
df -h /
```

## Passo 6 — Use o menu interativo {#step-6--use-the-interactive-menu}

```bash
npx macleanup
```

Sem nenhuma opção, você vê o menu: escolha uma seção por vez, com uma confirmação para cada passo destrutivo. É o melhor modo enquanto você ainda aprende o que cada seção faz na *sua* máquina — e o único jeito de chegar às seções profundas sem a opção `--i-understand-deep`.

Quando uma seção pergunta **“Select items (1..N)”**:

| Você digita | Significa |
|---|---|
| `all` ou `a` | Todos os itens |
| `none` ou nada | Nada |
| `1,3,5-7,12` | Itens 1, 3, 5, 6, 7 e 12 |
| `7-3` | Um intervalo invertido — corrigido para 3..7 |

O que estiver fora do intervalo ou não fizer sentido é ignorado.

## Passo 7 — Adote uma rotina {#step-7--settle-into-a-routine}

Quando souber quais seções servem para a sua máquina, escolha um ritmo:

```bash
# Toda semana, quase sempre seguro. Veja a prévia uma vez antes de acrescentar --yes.
macleanup --profile minimal --dry-run

# Caches de desenvolvimento mais pastas de compilação antigas
macleanup --profile dev --dry-run

# Sem supervisão, depois de validar o comando exato
macleanup --all --yes --quiet --notify
```

:::warning[Confira um perfil antes de automatizar]
`--profile minimal` agora deixa o Lixo em paz. Outros perfis ainda podem remover dados de que você precisa. Rode sempre um perfil com `--dry-run` antes de acrescentar `--yes`.
:::

Mais comandos prontos: [Receitas](/recipes).

## O que você tem no disco agora {#what-you-now-have-on-disk}

```
~/.macleanup/
├── logs/
│   └── macleanup-YYYY-MM-DD.log
└── reports/
    ├── orphans-YYYY-MM-DD.txt
    ├── unused-apps-YYYY-MM-DD.txt
    ├── large-files-YYYY-MM-DD.txt
    └── …
```

Os registros são mantidos por tempo indeterminado e são pequenos. Apague quando quiser:

```bash
macleanup --prune-history 30 --dry-run   # prévia
macleanup --prune-history 30             # exclui registros e relatórios com mais de 30 dias
```

## Se algo deu errado {#if-something-went-wrong}

- Uma ferramenta parou de funcionar depois de uma limpeza → [Recuperação](/recovery)
- Um comando deu erro ou se comportou de forma inesperada → [Solução de problemas](/troubleshooting)
- Uma seção não encontrou algo que você esperava → [Perguntas frequentes](/faq)

`macleanup --report-issue` abre uma issue pré-preenchida no GitHub com informações do ambiente coletadas no seu Mac. Nada é transmitido até você clicar em Submit.

## A seguir {#next}

- [As 28 seções](/reference/sections) — o que cada número faz.
- [Perfis](/reference/profiles) — os cinco conjuntos com nome.
- [Referência da CLI](/reference/cli) — todas as opções em uma página.
