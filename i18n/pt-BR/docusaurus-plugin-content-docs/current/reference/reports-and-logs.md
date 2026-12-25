---
title: "Onde o macleanup grava relatórios e registros"
description: "Onde o macleanup grava os registros de sessão com data e os relatórios de cada seção, o que cada um contém e como movê-los, dispensá-los ou apagar os antigos."
topics: [reference, logs, artefacts, output]
sidebar_position: 5
sidebar_label: "Registros e relatórios"
keywords: [macleanup logs, macleanup report files, dot macleanup directory, prune-history]
---

# Registros e relatórios

**Toda execução do macleanup grava um registro com data, e as seções que produzem listas também gravam um arquivo `.txt` com data.** Os dois ficam na sua pasta pessoal — nunca dentro do cache do npx — então continuam lá depois de cada execução e da limpeza de cache que vem em seguida.

## Onde ficam os arquivos {#where-the-files-live}

```
~/.macleanup/
├── archives/          (5.1.0+, only with --archive-path)
│   └── <date>-<name>.tar.gz
├── logs/
│   └── macleanup-YYYY-MM-DD.log
└── reports/
    ├── orphans-YYYY-MM-DD.txt
    ├── unused-apps-YYYY-MM-DD.txt
    ├── large-files-YYYY-MM-DD.txt
    ├── stale-build-YYYY-MM-DD.txt
    ├── large-stale-YYYY-MM-DD.txt
    ├── launch-audit-YYYY-MM-DD.txt
    └── disk-usage-YYYY-MM-DD.txt
```

```bash
open ~/.macleanup/reports/
```

## O que cada arquivo contém {#what-each-file-holds}

| Arquivo | Gravado por | Contém |
|---|---|---|
| `orphans-*.txt` | Seção 12 | Dados de aplicativos sem um app instalado correspondente; a partir da 5.1.0, também as entradas com cara de resto que ela pulou por terem sido tocadas há pouco, para você conferir |
| `unused-apps-*.txt` | Seção 21 | Aplicativos parados além de `--threshold` dias |
| `large-files-*.txt` | Seção 18 | Tudo com ≥ 500 MB em `$HOME`, sem filtro de idade |
| `stale-build-*.txt` | Seção 23 | Pastas de compilação sem uso além de `--stale-build-days` |
| `large-stale-*.txt` | Seção 24 | Arquivos com ≥ `--large-file-size-gb` GB, parados além de `--large-file-days` |
| `launch-audit-*.txt` | Seção 25 | LaunchAgents e LaunchDaemons órfãos; a partir da 5.1.0, também os serviços carregados do Homebrew e de terceiros nos dois domínios do launchd, o do seu usuário e o do sistema |
| `disk-usage-*.txt` | Seção 26 | Uso por pasta de `$HOME` e `~/Library` |

Esses arquivos são gravados **também durante uma simulação**, o que os torna o jeito mais confortável de conferir uma lista longa de candidatos — muito melhor do que rolar o Terminal para cima:

```bash
macleanup --only 23 --stale-build-days 90 --dry-run
open ~/.macleanup/reports/
```

Uma entrada pulada no relatório da seção 12 não prova que não sobrou mais nada; confira a lista você mesmo. A seção 25 lê os dois domínios do launchd porque `brew services list` em um domínio pode dizer `none` enquanto um serviço root está em execução.

Os arquivos gravados por [`--archive-path`](/reference/cli#archive-path) podem conter ajustes, sessões ou chaves, então a pasta tem modo 700 e cada arquivo, modo 600.

## O resumo da sessão {#session-summary}

A partir da 5.1.0, o resumo no fim de uma execução conta as seções de quatro formas:

| Contagem | Significado |
|---|---|
| Tentadas | Todas as seções que a execução selecionou |
| Concluídas | Seções que terminaram o trabalho |
| Puladas | Seções que não rodaram, cada uma com um motivo, como uma seção profunda recusada sem `--i-understand-deep` |
| Com falha | Seções que pararam em um erro |

Uma seção pulada ou com falha nunca conta como concluída.

O resumo também mostra a quantidade de capturas APFS locais. **Arquivos excluídos podem não liberar espaço em disco até o macOS soltar essas capturas**, então o espaço livre pode subir menos do que a estimativa. É a seção 11 que cuida das capturas locais do Time Machine; leia [a descrição dela](/reference/sections#section-11--time-machine-local-snapshots) antes de selecioná-la.

## O cabeçalho de créditos {#the-credits-header}

Todo registro e todo `.txt` começa com um cabeçalho com a versão da ferramenta, o autor, a URL do repositório, a URL do npm, a data e hora da execução e o computador. Assim, cada arquivo diz de onde veio — útil quando um deles foi colado em um chamado meses antes e ninguém lembra o que o produziu.

## Controlar para onde vão {#controlling-where-they-go}

| Opção | Variável de ambiente | Padrão |
|---|---|---|
| `--logs-dir PATH` | `MACLEANUP_LOGS_DIR` | `~/.macleanup/logs` |
| `--reports-dir PATH` | `MACLEANUP_REPORTS_DIR` | `~/.macleanup/reports` |

```bash
macleanup --logs-dir /tmp/mc --reports-dir /tmp/mc-out --only 18
```

## Desligar os arquivos {#turning-them-off}

| Comportamento padrão | Como mudar |
|---|---|
| Registros mantidos para sempre, um por dia | `--cleanup-logs-on-finish` exclui o registro **desta execução** ao sair |
| Um `.txt` gravado para cada seção relevante | `--no-reports` dispensa todos; o registro da sessão ainda é gravado |

```bash
macleanup --only 18 --cleanup-logs-on-finish   # análise única, sem deixar nada para trás
macleanup --all --yes --no-reports             # execução no cron, só o registro
```

Um registro ocupa cerca de 50 KB por dia, então mantê-los não custa quase nada.

## Rever seu histórico {#reviewing-your-history}

```bash
macleanup --stats
```

Mostra o local da pasta de dados, a quantidade e o tamanho total dos registros, o mais antigo e o mais novo, a quantidade e o tamanho total dos `.txt` e os oito arquivos mais recentes.

## Apagar arquivos antigos {#pruning-old-artefacts}

```bash
macleanup --prune-history 30 --dry-run   # prévia da limpeza de 30 dias
macleanup --prune-history 30             # apaga de verdade
macleanup --prune-history                # padrão: com mais de 90 dias
```

Exclui registros **e** arquivos `.txt` com mais de N dias das duas subpastas. Respeita `--dry-run` e é um comando de saída rápida — nunca abre o menu nem executa uma seção de limpeza.

## Remover a pasta de dados {#removing-the-data-directory}

```bash
macleanup --uninstall-data --dry-run   # veja o que sairia
macleanup --uninstall-data             # remove, depois de uma confirmação digitada
```

Remove a pasta `~/.macleanup` inteira — registros, arquivos `.txt` e o marcador de primeira execução. Sem o marcador, a tela de boas-vindas volta a aparecer na próxima execução.

Desinstalar o pacote do npm **não** remove esta pasta. Execute `--uninstall-data` antes se quiser uma remoção completa.

## Saída legível por máquina {#machine-readable-output}

Para scripts, `--json` costuma ser melhor do que interpretar um `.txt`:

```bash
macleanup --all --yes --json | jq '{freed: .freed_kb, sections: .sections_done}'
```

A lista `reports` do objeto traz os arquivos gravados **por aquela execução**; antes da 4.6.1, trazia tudo o que havia na pasta, inclusive sobras de execuções anteriores do mesmo dia. Formato completo: [`--json`](/reference/cli#json-output).

Para acompanhar uma execução enquanto ela acontece — cada seção, item e resultado — use [`--json-events`](/reference/json-events). O evento `summary` traz os números das seções tentadas, concluídas, puladas e com falha, e os eventos `disk` trazem a quantidade de capturas.

## A seguir {#next}

- [Configuração](/reference/configuration) — defina essas pastas de forma permanente.
- [Referência da CLI](/reference/cli) — `--stats`, `--prune-history`, `--json`.
- [Receitas](/recipes) — guardar a saída para conferir.
