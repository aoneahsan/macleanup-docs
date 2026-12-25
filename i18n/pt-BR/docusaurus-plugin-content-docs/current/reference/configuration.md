---
title: "Configurar o macleanup: arquivo e variáveis"
description: "Defina os padrões do macleanup uma vez em ~/.macleanuprc, mude registros e relatórios de lugar com variáveis de ambiente e entenda a ordem de precedência."
topics: [reference, configuration, config-file, environment]
sidebar_position: 4
sidebar_label: "Configuração"
keywords: [macleanuprc, macleanup config file, MACLEANUP_LOGS_DIR, macleanup defaults]
---

# Configuração

**O macleanup lê os valores padrão de um arquivo de configuração e de duas variáveis de ambiente, e as opções explícitas da linha de comando sempre valem mais.** Nada aqui muda o que uma seção faz — muda os números com que ela julga e onde os arquivos são gravados.

## Precedência {#precedence}

```
CLI flag  >  environment variable  >  ~/.macleanuprc  >  built-in default
```

O arquivo de configuração é lido **antes** da linha de comando, então uma opção que você digita sempre vale mais que ele.

## O arquivo de configuração {#the-config-file}

Local padrão: `~/.macleanuprc`, ou o lugar para onde `$MACLEANUP_RC` aponta.

```ini
# ~/.macleanuprc
# Linhas que começam com # são comentários. Linhas em branco são ignoradas.

cache-age-days = 60
idle-days = 120
large-file-size-gb = 2
notify = true
```

### Chaves reconhecidas {#recognised-keys}

| Chave | Tipo | Opção equivalente |
|---|---|---|
| `cache-age-days` | inteiro | [`--cache-age-days`](/reference/cli#cache-age-days) |
| `idle-days` | inteiro | [`--idle-days`](/reference/cli#idle-days) |
| `threshold` | inteiro | [`--threshold`](/reference/cli#threshold) |
| `stale-build-days` | inteiro | [`--stale-build-days`](/reference/cli#stale-build-days) |
| `large-file-days` | inteiro | [`--large-file-days`](/reference/cli#large-file-days) |
| `large-file-size-gb` | inteiro | [`--large-file-size-gb`](/reference/cli#large-file-size-gb) |
| `scan-roots` | texto | [`--scan-roots`](/reference/cli#scan-roots) |
| `quiet` | `1` / `true` | [`--quiet`](/reference/cli#quiet) |
| `notify` | `1` / `true` | [`--notify`](/reference/cli#notify) |
| `brew-autoremove` | `1` / `true` | [`--brew-autoremove`](/reference/cli#brew-autoremove) |

Qualquer outra chave é ignorada.

### Como o arquivo é interpretado {#how-the-file-is-parsed}

Vale saber, porque é um arquivo que influencia uma ferramenta que exclui coisas:

- É lido com `read` — **nunca é carregado com source nem passa por `eval`**. Um comando de shell no arquivo não é executado.
- Só as chaves da lista acima são aceitas.
- Uma linha malformada gera um aviso e é pulada. Uma linha perdida não inutiliza a ferramenta.

### O que o arquivo não pode fazer {#what-the-file-cannot-do}

Não há chave para `--dry-run`, `--yes`, `--i-understand-deep`, `--only`, `--all` ou `--profile`. **Quais seções rodam, e se são confirmadas, é sempre uma decisão explícita na linha de comando.** Isso é de propósito: um arquivo de configuração nunca deve poder transformar uma prévia em exclusão.

## Variáveis de ambiente {#environment-variables}

| Variável | Opção equivalente |
|---|---|
| `MACLEANUP_LOGS_DIR` | [`--logs-dir`](/reference/cli#logs-dir) |
| `MACLEANUP_REPORTS_DIR` | [`--reports-dir`](/reference/cli#reports-dir) |
| `MACLEANUP_RC` | Caminho do arquivo de configuração (padrão: `~/.macleanuprc`) |

```bash
export MACLEANUP_LOGS_DIR=/var/log/macleanup
export MACLEANUP_REPORTS_DIR=/var/log/macleanup/reports
```

Quando as duas estão definidas, a opção da CLI vale mais.

## Configurações úteis {#useful-configurations}

### Um padrão cauteloso {#a-cautious-default}

Aumente os limites para que só entre o que é realmente muito antigo e deixe uma pasta de projetos fora das seções de análise:

```ini
# ~/.macleanuprc
cache-age-days = 180
idle-days = 365
large-file-size-gb = 5
scan-roots = /Users/you/Code:/Users/you/Projects
```

### Um padrão para quem limpa com frequência {#a-frequent-cleaner-default}

Se você limpa toda semana, os 100 dias padrão quase nunca encontram algo:

```ini
# ~/.macleanuprc
cache-age-days = 30
idle-days = 60
stale-build-days = 45
notify = true
```

### Uma configuração por projeto {#a-per-project-config}

`MACLEANUP_RC` permite que um repositório leve seus próprios ajustes sem tocar na sua pasta pessoal:

```bash
MACLEANUP_RC=./tools/macleanup.rc macleanup --only 23 --dry-run
```

## Confira o que está valendo {#verify-what-is-in-effect}

`--help` mostra a ajuda **já com os valores padrão da sua configuração atual**, então é o jeito mais rápido de confirmar que o arquivo foi lido:

```bash
macleanup --help
```

Se um valor parecer errado, veja se há um `MACLEANUP_RC` no ambiente do seu shell apontando para um lugar inesperado:

```bash
echo "${MACLEANUP_RC:-~/.macleanuprc}"
```

## A seguir {#next}

- [Referência da CLI](/reference/cli) — todas as opções que essas chaves espelham.
- [Registros e relatórios](/reference/reports-and-logs) — o que há nas pastas.
- [Receitas](/recipes) — comandos que combinam configuração e opções.
