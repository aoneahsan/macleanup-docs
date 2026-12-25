---
title: "Referência da CLI: todas as opções do macleanup"
description: "Todas as opções do macleanup, da seleção e confirmação aos limites, saída e histórico, com o valor padrão, um exemplo e os códigos de saída."
topics: [reference, cli, flags, options]
sidebar_position: 1
sidebar_label: "Referência da CLI"
keywords: [macleanup flags, macleanup options, macleanup cli reference, dry-run, only, profile]
---

# Referência da CLI

**Todas as opções que o macleanup aceita, o que fazem e quando usar.** O conjunto é idêntico seja qual for a forma de chamar a ferramenta — `npx macleanup`, o binário global `macleanup` e um `./macleanup.sh` direto interpretam os mesmos argumentos.

```
macleanup [options]
```

Sem opções, o macleanup mostra uma mensagem de boas-vindas uma única vez (na primeira execução em uma máquina) e abre o menu interativo, onde você escolhe uma seção por vez, com uma confirmação antes de cada operação destrutiva.

As formas `--flag value` e `--flag=value` são aceitas (a forma com `=` desde a 4.5.1).

## Visão geral {#at-a-glance}

| Opção | Tipo | Padrão | Para que serve |
|---|---|---|---|
| `--all` | chave | desligada | Executa todas as seções seguras em lote |
| `--only "L"` | texto | — | Executa só as seções listadas |
| `--exclude "L"` | texto | — | Pula as seções listadas |
| `--profile NAME` | texto | — | Executa um conjunto com nome |
| `--yes`, `-y` | chave | desligada | Confirma automaticamente as perguntas `[y/N]` |
| `--i-understand-deep` | chave | desligada | Com `--yes`, permite as seções profundas (6, 10, 11, 14, 21, 24) e a remoção da seção 25 no modo em lote |
| `--dry-run` | chave | desligada | Mostra a prévia sem excluir |
| `--no-sudo` | chave | desligada | Pula todas as seções com sudo |
| `--quiet` | chave | desligada | Omite as mensagens informativas |
| `--json` | chave | desligada | Resumo da execução em uma linha de JSON no stdout (implica `--quiet`) |
| `--json-events` | chave | desligada | Fluxo de eventos NDJSON no stdout (implica `--quiet`; 5.1.0+) |
| `--no-color` | chave | automática | Desliga as cores ANSI |
| `--notify` | chave | desligada | Notificação do macOS ao terminar |
| `--check-update` | chave | desligada | Pergunta ao npm se existe uma versão mais nova |
| `--brew-autoremove` | chave | desligada | Permite `brew autoremove` na seção 3 |
| `--threshold N` | inteiro | 100 | Dias parado para contar como “app sem uso” (seção 21) |
| `--cache-age-days N` | inteiro | 100 | Limite de idade do cache (seções 1, 2, 3) |
| `--idle-days N` | inteiro | 100 | Limite de inatividade — barreira de exclusão (12, 23), destaque (16, 17) |
| `--stale-build-days N` | inteiro | 100 | Idade dos restos de compilação (seção 23) |
| `--large-file-days N` | inteiro | 100 | Idade dos arquivos grandes sem uso (seção 24) |
| `--large-file-size-gb N` | inteiro | 1 | Tamanho mínimo de um arquivo grande, em GB (seção 24) |
| `--scan-roots "P1:P2"` | texto | automático | Pastas de análise das seções 23 e 24 |
| `--exclude-path PATH` | texto, repetível | — | Nunca toca em PATH nem no que está dentro, em nenhuma seção (5.1.0+; antes, só nas seções 23 / 24) |
| `--archive-path PATH` | texto, repetível | — | Arquiva PATH em `~/.macleanup/archives/` antes de removê-lo (5.1.0+) |
| `--logs-dir PATH` | texto | `~/.macleanup/logs` | Pasta permanente dos registros |
| `--reports-dir PATH` | texto | `~/.macleanup/reports` | Pasta permanente dos relatórios |
| `--no-reports` | chave | desligada | Não grava os relatórios de cada seção |
| `--cleanup-logs-on-finish` | chave | desligada | Exclui o registro desta execução ao sair |
| `--list` | chave | desligada | Lista as seções e termina |
| `--version`, `-V` | chave | desligada | Mostra a versão e termina |
| `--contact` | chave | desligada | Mostra o cartão de contato do autor |
| `--feedback` | chave | desligada | Abre o programa de e-mail com uma mensagem pré-preenchida |
| `--report-issue`, `--report-bug` | chave | desligada | Abre uma issue pré-preenchida no GitHub |
| `--stats` | chave | desligada | Mostra o histórico de execuções em `~/.macleanup` |
| `--prune-history [N]` | inteiro | 90 | Exclui registros e relatórios com mais de N dias |
| `--uninstall-data` | chave | desligada | Remove a pasta `~/.macleanup` inteira |
| `-h`, `--help` | chave | desligada | Mostra a ajuda e termina |

## Seleção — o que roda {#selection--what-runs}

### `--all` {#all}

Executa o **lote seguro** sem uma pergunta por seção. O lote seguro é exatamente:

```
0  3  5  7  8  9  15  18  22  26
```

Caches, registros, arquivos temporários e relatórios somente leitura. Nada mais.

**`--all` nunca seleciona as seções profundas — nem mesmo `--all --yes`.** Para executar as seções 6, 10, 11, 14, 21 ou 24 sem supervisão, selecione-as explicitamente e passe `--yes` e [`--i-understand-deep`](#i-understand-deep).

```bash
macleanup --all             # lote seguro, modo em lote
macleanup --all --yes       # lote seguro sem supervisão
macleanup --all --dry-run   # prévia dele
```

:::note[A seção 13 saiu do lote seguro na 4.5.0]
Ela executava `sudo periodic` sem supervisão, o que é manutenção do sistema com privilégios, e não limpeza de cache. Execute-a pelo menu ou com `--only 13`.
:::

### `--only "L"` {#only}

Executa **só** as seções listadas. `L` é uma lista de números de 0 a 27 separados por vírgulas. Espaços são aceitos; números fora do intervalo são ignorados.

```bash
macleanup --only 5                        # uma seção
macleanup --only "1,2,3,4"                # as quatro de caches de desenvolvimento
macleanup --only 23 --stale-build-days 90 --dry-run
```

### `--exclude "L"` {#exclude}

Pula as seções listadas. Aplicada **por cima de** `--all`, `--only` ou `--profile`.

```bash
macleanup --profile deep --exclude 14      # perfil deep, menos a seção que exige reiniciar
macleanup --all --exclude "10,11"
```

### `--profile NAME` {#profile}

Executa um conjunto com nome: `dev`, `minimal`, `cache-only`, `deep` ou `audit`. Combine com `--exclude` para tirar seções. Detalhes completos: [Perfis](/reference/profiles).

```bash
macleanup --profile dev --dry-run
macleanup --profile deep --exclude 14,17 --yes
```

## Confirmação e comportamento {#confirmation-and-behaviour}

### `--yes`, `-y` {#yes}

Confirma automaticamente as perguntas `[y/N]`. Combine com `--all` para uma limpeza segura totalmente sem supervisão. A confirmação com `yes` digitado da seção 14 **não** é afetada — essa barreira é independente.

`--yes` sozinho **nunca** libera as seções profundas. `--only 21 --yes` é recusado no modo em lote; a ferramenta avisa e pula.

```bash
macleanup --all --yes                          # lote seguro sem supervisão
macleanup --only 21 --yes --dry-run            # só a prévia
macleanup --only 21 --yes --i-understand-deep  # desinstala de verdade os apps parados
```

### `--i-understand-deep` {#i-understand-deep}

Exigida **além de `--yes`** para que as seções mais profundas rodem sem supervisão com `--only` ou com um perfil que as inclua. `--all` nunca as seleciona. O conjunto com barreira:

| Seção | O que faz |
|---|---|
| 6 | Caches do sistema apagados como root |
| 10 | Esvazia o Lixo, inclusive o de volumes externos |
| 11 | Capturas locais do Time Machine excluídas |
| 14 | Limpeza profunda de `/private/var/folders` |
| 21 | Desinstalação de apps e dos dados associados |
| 24 | Arquivos grandes e antigos movidos para o Lixo |

Sem ela, essas seções são recusadas no modo em lote, então um número de seção digitado errado não dispara uma operação irreversível. As prévias com `--dry-run` são sempre permitidas.

A seção 25 ainda roda como relatório no modo em lote sem esta opção. Para remover sem supervisão os itens de inicialização antigos que ela encontrou, passe `--yes` e `--i-understand-deep`; isso seleciona todos os candidatos.

```bash
macleanup --only 14 --yes --i-understand-deep
macleanup --profile deep --yes --i-understand-deep
```

:::danger[`--only 21 --yes --i-understand-deep` desinstala sem perguntar]
Essa combinação move para o Lixo **todos** os apps parados além de `--threshold`, sem nenhuma outra pergunta. Leia [Seção 21](/reference/sections#section-21) antes de executá-la em uma máquina de que você depende.
:::

### `--dry-run` {#dry-run}

Mostra o que **seria** limpo, sem excluir nada. Cada função destrutiva confere a opção e mostra `[dry-run] …` em vez de executar. Combina com todas as outras opções e sempre prevalece.

Desde a 4.6.1, uma simulação também estima o espaço que seria liberado. Desde a 4.6.0, ela nunca tenta elevar privilégios, então a prévia de uma seção com sudo não pede senha.

```bash
macleanup --dry-run --all
macleanup --only 23 --dry-run
```

Veja [Prévia com `--dry-run`](/before-you-run/dry-run).

### `--no-sudo` {#no-sudo}

Pula todas as seções que precisam de sudo — útil sem direitos de administrador ou para ver o que as seções sem privilégios conseguem sozinhas.

Seções com sudo: 6, 7 (registros do sistema), 9 (atualizações do sistema), 11, 13, 14, 20, 25 (LaunchAgents do sistema), 27 (só a limpeza opcional do cache de fontes do sistema).

```bash
macleanup --all --no-sudo
```

### `--quiet` {#quiet}

Omite as linhas `info` e `note`; erros e avisos continuam aparecendo. Melhor com `--all --yes` para a saída do cron.

### `--json` {#json-output}

Emite um **resumo da execução em uma linha de JSON** no stdout. Toda a outra saída — o resumo para pessoas, registros, avisos — vai para o stderr, então o stdout não traz nada além do objeto. Implica `--quiet`.

```json
{
  "tool": "macleanup",
  "version": "5.0.0",
  "dry_run": false,
  "freed_kb": 1048576,
  "disk_free_delta_kb": 1310720,
  "elapsed_s": 42,
  "sections_done": [3, 5, 7],
  "reports": ["/Users/you/.macleanup/reports/orphans-2026-06-08.txt"],
  "log_file": "/Users/you/.macleanup/logs/macleanup-2026-06-08.log"
}
```

| Campo | Significado |
|---|---|
| `freed_kb` | Total de KB liberados e contabilizados nesta execução (uma estimativa com `--dry-run`) |
| `disk_free_delta_kb` | Variação do espaço livre em `/`, limitada a ≥ 0 |
| `sections_done` | Números das seções concluídas |
| `reports` | Arquivos de relatório gravados **por esta execução** (desde a 4.6.1, não lista mais arquivos antigos da mesma pasta) |

```bash
macleanup --all --yes --json | jq .freed_kb
```

### `--json-events` {#json-events}

Transmite um objeto JSON por linha no stdout enquanto a execução acontece: `plan`, `disk`, `section_start`, `item`, `progress`, `section_result`, `error` e, por último, `summary`. A saída para pessoas vai para o stderr. Precisa de `--only`, `--profile` ou `--all` e não pode ser combinada com `--json`. Implica `--quiet`. Desde a 5.1.0. O esquema completo e os códigos de saída: [Fluxo de eventos JSON](/reference/json-events).

```bash
macleanup --dry-run --all --json-events | jq -c 'select(.type=="section_result")'
```

### `--no-color` {#no-color}

Desliga as cores ANSI. Já fica desligada fora de um TTY, então você só precisa dela ao encaminhar para `less -R` ou gravar a saída em um arquivo.

### `--notify` {#notify}

Mostra uma notificação do macOS quando a execução termina, via `osascript`. Não faz nada, em silêncio, se o `osascript` não estiver disponível.

### `--check-update` {#check-update}

Consulta no registro público do npm a versão publicada mais recente. Mostra uma linha marcada: `[ OK ]` quando está em dia, `[WARN]` com a dica de atualização quando existe uma versão mais nova, e fica em silêncio se a rede falhar (4 segundos para conectar, 6 segundos no total; a execução nunca é bloqueada).

Esta é a **única** chamada de rede que o script pode fazer, é estritamente opcional, e **nenhum dado do usuário é enviado** — um só `GET` sem autenticação para `https://registry.npmjs.org/macleanup/latest`.

### `--brew-autoremove` {#brew-autoremove}

Executa `brew autoremove` como parte da seção 3. **Desligado por padrão desde a 4.3.1**, porque pode desinstalar fórmulas instaladas como dependências e agora consideradas sem uso — na prática, `node`, `python` ou `openssl` — e quebrar em silêncio todas as ferramentas globais que dependiam delas. Só ative com um Homebrew bem cuidado. Veja [Recuperação](/recovery).

## Limites — o que conta como “antigo” {#thresholds--what-counts-as-old}

Os valores padrão são conservadores de propósito: 100 dias. Todas as verificações de idade olham `atime` **e** `mtime`, então um arquivo que você só abriu há pouco sobrevive.

### `--threshold N` {#threshold}

Dias que um app precisa ficar parado para ser marcado na seção 21. Padrão: `100`. A detecção usa cinco sinais, em ordem de prioridade — `kMDItemLastUsedDate` do Spotlight, mtime do Saved Application State, mtime do Container, mtime do plist de preferências, `kMDItemUseCount` do Spotlight. Apps **sem um sinal utilizável são pulados**: a ferramenta marca de menos de propósito, para evitar falsos positivos.

### `--cache-age-days N` {#cache-age-days}

Idade para a limpeza de caches nas seções 1, 2 e 3. Padrão: `100`. Um arquivo só é excluído quando **as duas** datas, atime e mtime, têm pelo menos N dias. `0` desliga o filtro — uma limpeza total.

```bash
macleanup --only 3 --cache-age-days 30
macleanup --only 3 --cache-age-days 0     # limpeza total
```

### `--idle-days N` {#idle-days}

O limite geral de inatividade para o que não é cache, com dois papéis distintos:

- **Barreira de exclusão** nas seções 12 e 23 — um item só é excluído quando não é usado por nenhuma ferramenta instalada **e** não é tocado há ≥ N dias. É a [regra das duas condições](/before-you-run/safety-model#the-two-condition-rule).
- **Só destaque** nas seções 16 e 17 — os itens parados há ≥ N dias são marcados com `[idle ≥Nd]`, e os recentes com `(recent)`. Não há barreira de exclusão; as duas seções são interativas e excluem o que você confirmar.

Padrão: `100`. Nas seções com barreira, `0` desliga a segunda condição.

### `--stale-build-days N` {#stale-build-days}

Limite de idade dos restos antigos de compilação na seção 23 — `node_modules`, `vendor`, `dist`, `.next`, `target`, `Pods` e similares. Na falta dela, vale `--idle-days`. Padrão: `100`.

### `--large-file-days N` {#large-file-days}

Limite de idade dos arquivos grandes sem uso na seção 24. Padrão: `100`. As duas datas, atime e mtime, precisam ter pelo menos N dias.

### `--large-file-size-gb N` {#large-file-size-gb}

Tamanho mínimo em GB para a análise da seção 24. Padrão: `1`. Valores menores trazem mais candidatos e deixam a análise mais lenta.

### `--scan-roots "P1:P2:…"` {#scan-roots}

Substitui as pastas de análise detectadas automaticamente para as seções 23 e 24. Caminhos absolutos separados por dois-pontos.

Ordem da detecção automática: `~/Projects`, `~/projects`, `~/Code`, `~/code`, `~/Developer`, `~/dev`, `~/repos`, `~/work`, `~/Work`, `~/Documents`, `~/Desktop`, `~/Downloads`.

Se nenhuma existir e `--scan-roots` não for passada, a seção 23 **termina com erro e pede uma pasta**. Ela não passa em silêncio a analisar todo o `$HOME` — foi esse o [bug da v4.3.0](/recovery).

```bash
macleanup --only 23 --scan-roots "$HOME/repos:$HOME/code" --dry-run
```

### `--exclude-path PATH` {#exclude-path}

Nunca toca em `PATH` **nem em nada dentro dele**. A partir da 5.1.0, toda exclusão e todo envio para o Lixo, em qualquer seção, respeitam esta opção; antes da 5.1.0, só as seções de análise 23 e 24. Repetível — passe uma vez para cada pasta que quer proteger. Funciona como proteção do caminho literal e de tudo abaixo dele, além da proteção sempre ativa de `CRITICAL_HOME_DIRS`.

```bash
macleanup --only 23 \
  --exclude-path "$HOME/Code/active-project" \
  --exclude-path "$HOME/Code/client-work" --dry-run
```

### `--archive-path PATH` {#archive-path}

Antes que `PATH` (ou algo dentro dele) seja excluído ou movido para o Lixo, o macleanup o grava em um arquivo gzip em `~/.macleanup/archives/`, com o nome `<date>-<name>.tar.gz`. A pasta tem modo 700 e cada arquivo tem modo 600, porque pode conter ajustes, sessões ou chaves. Se não for possível gravar o arquivo, `PATH` fica no lugar. Repetível. Em uma simulação, só informa o que arquivaria. Desde a 5.1.0.

```bash
macleanup --only 12 \
  --archive-path "$HOME/Library/Application Support/SomeApp" --dry-run
```

## Saída e persistência {#output-and-persistence}

### `--logs-dir PATH` {#logs-dir}

Pasta permanente dos registros. Padrão: `$HOME/.macleanup/logs`. O registro de hoje é `macleanup-YYYY-MM-DD.log`. Variável de ambiente: `MACLEANUP_LOGS_DIR`.

### `--reports-dir PATH` {#reports-dir}

Pasta permanente dos relatórios. Padrão: `$HOME/.macleanup/reports`. Variável de ambiente: `MACLEANUP_REPORTS_DIR`. Veja [Registros e relatórios](/reference/reports-and-logs).

### `--no-reports` {#no-reports}

Não grava os relatórios `.txt` de cada seção. O registro da sessão ainda é gravado.

### `--cleanup-logs-on-finish` {#cleanup-logs-on-finish}

Exclui o registro desta execução ao sair. O padrão é manter todos os registros — um por dia, de cerca de 50 KB cada.

## Comandos informativos {#informational-commands}

Cada um deles mostra algo e termina, sem abrir o menu.

### `--list` {#list}

Mostra o número e o nome de todas as seções. O catálogo vai de 0 a 27 (28 seções). A seção 27 só existe no menu / `--only` e não está no lote seguro de `--all`.

### `--version`, `-V` {#version}

Mostra a versão e termina.

### `--contact` {#contact}

Mostra o cartão de contato do autor — e-mail, site, LinkedIn, GitHub, repositório, npm.

### `--feedback` {#feedback}

Abre seu programa de e-mail com uma mensagem pré-preenchida para o autor. O assunto já vem escrito; o corpo inclui a sua versão do macOS. **Nada é enviado automaticamente** — você revisa e envia. Se `open` não estiver disponível, mostra o endereço.

### `--report-issue` {#report-issue}

Também `--report-bug`. Abre uma issue pré-preenchida no GitHub com a versão do macleanup, a versão do macOS e o chip, a RAM, as versões do bash e do Node e o caminho do registro mais recente. As informações do ambiente são coletadas **inteiramente no seu Mac**; nada é transmitido até você clicar em Submit em github.com. Se `pbcopy` estiver disponível, as últimas 50 linhas do registro são copiadas para a área de transferência.

### `--stats` {#stats}

Um resumo somente leitura de `~/.macleanup/`: local da pasta, quantidade e tamanho dos registros, registro mais antigo e mais novo, quantidade e tamanho dos relatórios, os 8 relatórios mais recentes.

### `--prune-history [N]` {#prune-history}

Exclui registros e relatórios com mais de N dias das duas subpastas de `~/.macleanup`. O padrão de `N` é `90`. Respeita `--dry-run`.

```bash
macleanup --prune-history 30 --dry-run
macleanup --prune-history
```

### `--uninstall-data` {#uninstall-data}

Remove a pasta `~/.macleanup` inteira — registros, relatórios e o marcador de primeira execução — depois de uma confirmação em que você digita `yes`. Respeita `--dry-run`.

### `-h`, `--help` {#help}

Mostra a ajuda, já com os valores padrão da sua configuração atual.

## Códigos de saída {#exit-codes}

| Código | Significado |
|---|---|
| `0` | Execução concluída, ou um comando informativo terminou sem erro |
| `1` | Falha na verificação da plataforma — não é macOS, ou o bash é antigo demais |
| `2` | Erro ao interpretar a linha de comando — opção inválida, argumento ausente, perfil desconhecido |
| `127` | O iniciador em Node não conseguiu abrir o `bash` |
| sinal | O mesmo sinal recebido, repassado (Ctrl+C, SIGTERM, …) |

`--json-events` usa códigos próprios — `0`, `1` quando uma seção falhou, `2`, e `130` quando interrompido. Veja [Fluxo de eventos JSON](/reference/json-events#exit-codes).

`SIGINT`, `SIGTERM`, `SIGHUP` e `SIGQUIT` passam do iniciador em Node para o processo do bash, então Ctrl+C dentro do `npx` encerra o script corretamente.

## Combinações comuns {#common-compounds}

| Objetivo | Opções |
|---|---|
| Prévia do lote seguro | `--dry-run --all` |
| cron / launchd sem supervisão | `--all --yes --quiet --notify` |
| Exame somente leitura | `--profile audit --dry-run` |
| Só caches de desenvolvimento | `--profile dev --cache-age-days 60 --yes` |
| Só `node_modules` antigos | `--only 23 --stale-build-days 90 --dry-run` |
| Só arquivos grandes sem uso | `--only 24 --large-file-size-gb 5 --large-file-days 180 --dry-run` |
| Pular tudo que precisa de sudo | `--all --no-sudo` |
| Varredura pesada, sem a que exige reiniciar | `--profile deep --exclude 14 --yes` |

## A seguir {#next}

- [As 28 seções](/reference/sections) — o que cada número faz.
- [Perfis](/reference/profiles) — os cinco conjuntos em detalhe.
- [Configuração](/reference/configuration) — o arquivo de configuração e as variáveis de ambiente.
- [Fluxo de eventos JSON](/reference/json-events) — o esquema de `--json-events`.
- [Receitas](/recipes) — comandos prontos por objetivo.
