---
title: "Prévia com --dry-run"
description: "Como ver exatamente quais arquivos o macleanup excluiria, sem excluir nada — a opção a usar primeiro em cada máquina, seção e script novos."
topics: [safety, dry-run, preview, cli]
sidebar_position: 2
sidebar_label: "Prévia com --dry-run"
keywords: [macleanup dry run, preview mac cleanup, test cleanup without deleting]
---

# Prévia com `--dry-run`

**Com `--dry-run`, o macleanup informa o que removeria e não exclui nada.** Cada função destrutiva do script confere essa opção e mostra uma linha `[dry-run] …` em vez de executar. É a opção mais útil da ferramenta, e só custa o tempo de uma execução a mais.

```bash
npx macleanup --dry-run --all
```

## Use sempre nestas quatro situações {#use-it-in-these-four-situations-every-time}

1. **Na primeira execução em uma máquina nova.** A organização das pastas varia; veja a sua.
2. **Na primeira vez que você executa qualquer seção.** Sobretudo as seções 12, 21, 23 e 24, que julgam por heurística e não por uma lista fixa de caminhos.
3. **Antes de colocar um comando em um script, tarefa do cron ou etapa de CI.** Um número de seção digitado errado custa bem menos quando aparece em uma prévia.
4. **Depois de mudar um limite.** Reduzir `--cache-age-days` ou `--idle-days` amplia o que entra na lista, às vezes muito mais do que o esperado.

## O que uma prévia mostra de fato {#what-a-preview-actually-shows-you}

- Os caminhos que cada seção escolhida tocaria.
- Uma **estimativa do espaço que seria liberado**. Antes da 4.6.1, uma simulação sempre informava `0` aqui; agora ela mede o tamanho do que excluiria.
- Nas seções interativas, a lista de candidatos — restos de apps, apps parados, pastas de compilação antigas, arquivos grandes sem uso — para você ver os nomes reais antes que algum deles corra risco.
- Os arquivos de relatório que ela gravaria.

`--dry-run` combina com todas as outras opções e sempre prevalece. Nenhuma ordem de opções transforma uma simulação em execução real.

## Veja a prévia de uma seção por vez {#preview-one-section-at-a-time}

As prévias mais úteis são as mais específicas. Os números das seções estão em [As 28 seções](/reference/sections) ou em `npx macleanup --list`.

```bash
# Quais pastas de compilação antigas sairiam, com limite de 90 dias?
npx macleanup --only 23 --stale-build-days 90 --dry-run

# Quais apps contam como parados depois de 60 dias?
npx macleanup --only 21 --threshold 60 --dry-run

# Quais arquivos têm 2 GB+ e estão sem uso há 180 dias?
npx macleanup --only 24 --large-file-size-gb 2 --large-file-days 180 --dry-run

# O que um perfil inteiro faria?
npx macleanup --profile deep --dry-run
```

## As seções profundas também têm prévia segura {#deep-sections-preview-safely-too}

As seis seções profundas — 6, 10, 11, 14, 21 e 24 — são recusadas no modo em lote sem supervisão se `--yes` e `--i-understand-deep` não estiverem os dois presentes. **Uma prévia com `--dry-run` é sempre permitida** e não exclui arquivos; ela ainda grava o registro normal:

```bash
npx macleanup --only 21 --yes --dry-run   # mostra a prévia; não exclui nada
npx macleanup --only 21 --yes             # recusado no modo em lote sem --i-understand-deep
```

Desde a 4.6.0, uma simulação também nunca tenta elevar privilégios, então a prévia de uma seção com sudo não pede sua senha.

## Guarde a prévia para poder ler com calma {#capture-the-preview-so-you-can-read-it-properly}

O histórico de rolagem do Terminal é um lugar ruim para conferir algumas centenas de caminhos. Duas opções melhores:

```bash
# Salvar em um arquivo e ler em um editor
npx macleanup --only 23 --dry-run --no-color > ~/Desktop/macleanup-preview.txt

# Ou obter um resumo legível por máquina
npx macleanup --only 3,5 --dry-run --json
```

`--no-color` tira os códigos ANSI para o arquivo continuar legível. `--json` emite um objeto de uma só linha no stdout — todo o resto vai para o stderr — com `freed_kb`, `sections_done` e os caminhos dos relatórios. Veja [`--json`](/reference/cli#json-output) para o formato completo.

Várias seções também gravam um relatório `.txt` com data em `~/.macleanup/reports/` durante uma simulação, e essa costuma ser a lista mais fácil de usar. Veja [Registros e relatórios](/reference/reports-and-logs).

## Os limites honestos de uma prévia {#the-honest-limits-of-a-preview}

`--dry-run` é uma garantia forte sobre o comportamento do próprio macleanup. Não é uma promessa sobre o seu sistema de arquivos:

- **É um retrato do momento.** Uma prévia reflete o estado daquele instante. Se você abrir um arquivo depois da prévia, a data de acesso muda e ele pode não entrar mais na execução real — ou o contrário.
- **Uma execução real pode encontrar mais.** Entre as duas execuções, arquivos envelhecem e passam do limite. Veja a prévia de novo se já passou algum tempo.
- **As seções interativas ainda perguntam.** A prévia mostra a lista de candidatos; na execução real, você escolhe nela. O que você selecionar é o que sai.
- **Ela não valida o seu julgamento.** O macleanup pode dizer que uma pasta não é tocada há 200 dias. Não pode dizer se você precisa dela.
- **Não é um backup.** Mantenha um backup separado e atual antes de uma execução grande. Se o Time Machine estiver configurado, você também pode pedir uma captura local:

  ```bash
  tmutil snapshot
  ```

## A seguir {#next}

- [Modelo de segurança](/before-you-run/safety-model) — o que as confirmações e barreiras garantem de fato.
- [Sua primeira execução](/getting-started/first-run) — uma sessão completa, com a prévia primeiro.
- [Referência da CLI](/reference/cli) — todas as opções com que `--dry-run` combina.
