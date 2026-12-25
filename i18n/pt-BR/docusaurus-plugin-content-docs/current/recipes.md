---
title: "Receitas do macleanup: comandos por objetivo"
description: "Comandos do macleanup prontos para copiar, por objetivo: recuperar espaço de desenvolvimento, examinar antes de decidir, desinstalar apps e automatizar a semana."
topics: [recipes, examples, cookbook, cli]
sidebar_position: 4
sidebar_label: "Receitas"
keywords: [macleanup examples, free disk space mac command, delete old node_modules, mac cleanup cron]
---

# Receitas

**Comandos que funcionam, agrupados pelo que você quer conseguir.** Toda receita que pode excluir aparece primeiro com `--dry-run`. Tire `--dry-run` quando a prévia estiver certa — o resto do comando fica idêntico.

Troque `npx macleanup`, `macleanup` ou `./macleanup.sh` à vontade; as opções são as mesmas.

## Descobrir para onde o espaço foi {#find-out-where-the-space-went}

```bash
# Exame completo somente leitura — grava arquivos .txt para ler com calma
macleanup --profile audit --dry-run
open ~/.macleanup/reports/

# Uso por pasta de $HOME e ~/Library
macleanup --only 26

# Todos os arquivos ≥ 500 MB em $HOME, sem filtro de idade
macleanup --only 18

# Saúde do sistema e o que está em execução agora
macleanup --only 0
```

Comece por aqui. Saber qual pasta ocupa 40 GB costuma valer mais do que limpar às cegas.

## Recuperar espaço de desenvolvimento {#reclaim-developer-disk-space}

```bash
# Prévia do conjunto de desenvolvimento inteiro
macleanup --profile dev --dry-run

# Caches de desenvolvimento e limpeza do Docker; a exclusão de volumes do Docker tem uma pergunta à parte
macleanup --only "1,2,3,4" --dry-run

# Só o Xcode: DerivedData, DeviceSupport, restos de simuladores
macleanup --only 1 --dry-run

# Caches de gerenciadores de pacotes com um limite de idade mais rigoroso
macleanup --only 3 --cache-age-days 30 --dry-run

# Docker: contêineres, imagens e cache de compilação; os volumes exigem um yes interativo à parte
macleanup --only 4 --dry-run
```

## Varrer pastas de compilação antigas {#sweep-stale-build-directories}

A seção 23 exclui de forma permanente. Veja a prévia, proteja o que importa e só então execute.

```bash
# Toda pasta do tipo node_modules não tocada há 90+ dias
macleanup --only 23 --stale-build-days 90 --dry-run

# Aponte para as suas pastas de projetos reais
macleanup --only 23 --scan-roots "$HOME/repos:$HOME/code" --dry-run

# Proteja pastas específicas — a opção pode ser repetida
macleanup --only 23 \
  --exclude-path "$HOME/Code/active-client" \
  --exclude-path "$HOME/Code/side-project" \
  --stale-build-days 120 --dry-run
```

:::warning[Dar para reinstalar não é o mesmo que garantido]
Um `node_modules` excluído só volta enquanto o lockfile resolver e o registro ainda tiver aquelas versões. Se você está entregando um repositório agora, proteja-o com `--exclude-path`.
:::

## Encontrar arquivos grandes sem uso {#find-big-dormant-files}

```bash
# 2 GB+, não tocados há 180 dias
macleanup --only 24 --large-file-size-gb 2 --large-file-days 180 --dry-run

# 5 GB+, não tocados há um ano
macleanup --only 24 --large-file-size-gb 5 --large-file-days 365 --dry-run
```

A seção 24 exige que **as duas** datas, atime e mtime, passem do limite. Um arquivo que você abriu há pouco não é marcado, mesmo que não o edite há anos. Se um arquivo esperado não está na lista, reduza o limite ou use a seção 18, que não tem filtro de idade.

Os arquivos selecionados vão para o **Lixo**, então dá para recuperá-los até você esvaziá-lo.

## Desinstalar apps que você não usa mais {#uninstall-apps-you-no-longer-use}

```bash
# Quais apps estão parados há 60+ dias?
macleanup --only 21 --threshold 60 --dry-run

# Um ano ou mais
macleanup --only 21 --threshold 365 --dry-run

# Revisar e escolher de forma interativa (recomendado)
macleanup --only 21 --threshold 180
```

A execução interativa aceita seleção múltipla — `all`, `1,3,5-7,12` ou `none`. Os apps e os dados associados vão para o Lixo.

:::danger[Desinstalação sem supervisão]
`macleanup --only 21 --yes --i-understand-deep` move para o Lixo **todos** os apps parados, sem nenhuma outra pergunta. Veja a prévia antes, sempre.
:::

## Limpar caches sem perder ajustes {#clear-caches-without-losing-settings}

```bash
# Todas as camadas de cache
macleanup --profile cache-only --dry-run

# Só caches de navegadores — histórico, logins e favoritos não são tocados
macleanup --only 19

# Caches do usuário, pulando tudo que precisa de sudo
macleanup --only 5 --no-sudo
```

## Preparar o terreno antes de reinstalar o Xcode {#pre-flight-before-reinstalling-xcode}

```bash
macleanup --only "1,17" --dry-run
```

A seção 1 limpa DerivedData e restos de simuladores; a seção 17 apresenta os arquivamentos do Xcode para revisão.

:::note[Os arquivamentos guardam seus dSYMs]
Excluir o arquivamento de uma versão que você já distribuiu significa que os relatórios de falhas dela não podem mais ser simbolizados. Mantenha os arquivamentos das versões em uso.
:::

## Examinar itens de inicialização {#audit-login-items}

```bash
macleanup --only 25
```

Encontra LaunchAgents e LaunchDaemons cujo destino não existe mais — uma causa comum de início de sessão lento e de processos misteriosos em segundo plano. O sudo só é necessário se você escolher remover algo em `/Library/`. No modo em lote, o comando acima informa os candidatos sem removê-los. Removê-los sem supervisão exige `--yes` e `--i-understand-deep` e seleciona todos os candidatos, então veja antes a prévia com `--dry-run`.

## Automatizar uma varredura de rotina {#automate-a-routine-sweep}

Valide o comando exato com `--dry-run` antes que ele rode sem supervisão.

```bash
# Passo 1 — verificar
macleanup --all --dry-run

# Passo 2 — automatizar o comando verificado
macleanup --all --yes --quiet --notify
```

Uma tarefa semanal do `launchd`, usando a instalação global:

```bash
# ~/Library/LaunchAgents/com.aoneahsan.macleanup.plist executa isto:
/usr/local/bin/macleanup --all --yes --quiet --no-reports
```

`--all` é só o lote seguro e nunca inclui as seções profundas — exatamente o que você quer de uma tarefa sem supervisão.

## Scripts com JSON {#scripting-with-json}

```bash
# Só a quantidade de KB liberados
macleanup --all --yes --json | jq .freed_kb

# Espaço liberado e quais seções rodaram
macleanup --only 3,5 --yes --json | jq '{freed: .freed_kb, sections: .sections_done}'

# Faz uma etapa de CI falhar se nada foi recuperado
test "$(macleanup --all --yes --json | jq .freed_kb)" -gt 0
```

`--json` implica `--quiet` e põe tudo, menos o único objeto JSON, no stderr, então o stdout fica limpo para um pipe.

## Salvar uma prévia para conferir {#save-a-preview-for-review}

```bash
macleanup --profile deep --dry-run --no-color > ~/Desktop/macleanup-preview.txt
```

`--no-color` tira os códigos ANSI, para o arquivo ficar legível em qualquer editor.

## Arrumação {#housekeeping}

```bash
macleanup --stats                        # o que há em ~/.macleanup
macleanup --prune-history 30 --dry-run   # prévia da limpeza de 30 dias
macleanup --prune-history 30             # apaga os antigos
macleanup --uninstall-data               # remove ~/.macleanup por inteiro
macleanup --check-update                 # existe uma versão mais nova?
```

## A limpeza pesada do mês {#the-heavy-monthly-clean}

```bash
# 1. Primeiro, uma captura
tmutil snapshot

# 2. Prévia
macleanup --profile deep --dry-run

# 3. Execute, menos as seções que você quer manter sob controle
macleanup --profile deep --exclude 17,23 --yes
```

## A seguir {#next}

- [Referência da CLI](/reference/cli) — todas as opções usadas acima.
- [As 28 seções](/reference/sections) — o que cada número faz.
- [Perfis](/reference/profiles) — os conjuntos por trás de `--profile`.
