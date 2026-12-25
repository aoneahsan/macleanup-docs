---
title: "Solução de problemas do macleanup por sintoma"
description: "Sintoma, causa e solução dos problemas que as pessoas têm de verdade com o macleanup: instalação, seções que não encontram nada, permissões e análises lentas."
topics: [troubleshooting, errors, fixes, support]
sidebar_position: 1
sidebar_label: "Solução de problemas"
keywords: [macleanup not working, macleanup command not found, section 23 finds nothing, macleanup permission]
---

# Solução de problemas

**Sintoma, depois causa, depois solução.** Para perguntas do tipo “por que funciona assim”, leia as [perguntas frequentes](/faq). Para restaurar ferramentas removidas pelo bug da seção 23 na v4.3.0, vá para [Recuperação](/recovery).

Se nada aqui ajudar:

```bash
macleanup --report-issue
```

Isso abre uma issue pré-preenchida no GitHub com informações do ambiente coletadas **no seu Mac**. Nada é transmitido até você clicar em Submit.

## Instalação e execução {#install-and-invocation}

### `npx: command not found` {#npx-command-not-found}

O Node não está instalado. Instale-o de [nodejs.org](https://nodejs.org) ou use o [checkout do git](/getting-started/installation), que não precisa de Node.

### `permission denied: ./macleanup.sh` {#permission-denied-macleanupsh}

A permissão de execução se perdeu — em geral ao extrair um zip ou copiar entre volumes.

```bash
chmod +x macleanup.sh
./macleanup.sh
```

### `command not found: macleanup` depois de `npm install -g` {#command-not-found-macleanup-after-npm-install--g}

O `PATH` do seu shell não inclui a pasta global de binários do npm.

```bash
npm config get prefix          # ex.: /usr/local
echo $PATH | tr ':' '\n'       # <prefix>/bin está aí?
```

Acrescente-a ao `~/.zshrc` (ou `~/.bash_profile`) e recarregue:

```bash
export PATH="$(npm config get prefix)/bin:$PATH"
```

Depois disso, `which macleanup` deve encontrar o comando.

### `bundled script not found at …macleanup.sh` {#bundled-script-not-found-at-macleanupsh}

O pacote do npm está corrompido ou foi extraído pela metade.

```bash
npm uninstall -g macleanup
npm cache clean --force
npm install -g macleanup
```

Ou contorne o cache por completo: `npx --yes macleanup --version`.

### `this tool only runs on macOS. Detected platform: linux` {#this-tool-only-runs-on-macos-detected-platform-linux}

Não há solução nem versão para Linux. O macleanup lê caminhos específicos do macOS (`~/Library`, `/private/var/folders`, capturas APFS) e chama `tmutil`, `xcrun`, `dscacheutil`, `mDNSResponder`, `launchctl` e `osascript`. Nenhum deles tem equivalente no Linux.

### `bash 3.2+ required` {#bash-32-required}

Um bash muito antigo está sendo usado. Execute com o bash do sistema:

```bash
/bin/bash --version
/bin/bash macleanup.sh
```

### `Unknown option` em uma opção que existe {#unknown-option-on-a-flag-that-exists}

Antes da 4.5.1, a forma `--flag=value` era recusada com o código de saída 2. Atualize ou use a forma separada por espaço:

```bash
macleanup --cache-age-days 30    # sempre funciona
macleanup --cache-age-days=30    # 4.5.1 e mais recentes
```

## Uma seção não encontra nada {#a-section-finds-nothing}

### “No large stale files found” — mas o Finder mostra um arquivo de 5 GB {#no-large-stale-files-found--but-finder-shows-a-5-gb-file}

A seção 24 exige que **as duas** datas, `atime` e `mtime`, passem do limite. Se você abriu o arquivo há pouco, a data de acesso é recente e ele não é marcado. É a regra de segurança funcionando, não um bug.

```bash
macleanup --only 24 --large-file-days 30 --dry-run   # janela mais curta
macleanup --only 18                                  # só por tamanho, sem filtro de idade
```

### A seção 23 informa zero restos antigos, mas o `node_modules` antigo está bem ali {#section-23-reports-zero-stale-builds-but-the-old-node_modules-is-right-there}

Três causas possíveis:

**O seu editor mantém o atime recente.** Um servidor de linguagem que lê arquivos para o autocompletar conta como acesso. Reduza o limite:

```bash
macleanup --only 23 --stale-build-days 30 --dry-run
```

**A pasta está dentro de um caminho protegido de ferramentas.** A seção 23 nunca entra em `~/.bun`, `~/.pnpm-store`, `~/.local/share/pnpm`, `~/.npm-packages`, `~/.volta` e similares. Caches de ferramentas são trabalho da seção 3:

```bash
macleanup --only 3
```

**Suas pastas de análise não a cobrem.** Diga onde fica o seu código:

```bash
macleanup --only 23 --scan-roots "$HOME/repos:$HOME/work:$HOME/code" --dry-run
```

### A seção 23 dá erro: “no scan roots found, pass `--scan-roots`” {#section-23-errors-no-scan-roots-found-pass---scan-roots}

Funciona como deveria. A seção 23 se recusa a analisar em silêncio todo o `$HOME` — foi esse [o bug da v4.3.0](/recovery). Ela detecta sozinha as pastas de desenvolvimento comuns (`~/Projects`, `~/Code`, `~/Developer`, `~/dev`, `~/repos`, `~/work`, `~/Documents`, `~/Desktop`, `~/Downloads`) e, sem encontrar nenhuma, pede que você seja explícito:

```bash
macleanup --only 23 --scan-roots "$HOME/path/to/your/code"
```

### A seção 21 deixou passar um app que não uso há anos {#section-21-missed-an-app-i-have-not-used-in-years}

Nenhum dos cinco sinais de último uso deu uma data utilizável, então o app foi pulado — a ferramenta marca de menos de propósito, para não arriscar um falso positivo.

Motivos comuns: o Spotlight está reindexando depois de uma atualização do macOS ou de um `mdutil -E /`; o app foi instalado mas nunca aberto, então não há data de último uso em lugar nenhum; ou o app guarda o estado fora dos locais padrão.

Não há correção automática. Espere o Spotlight terminar ou arraste você mesmo o app para o Lixo.

### A seção do Docker diz que o daemon não está em execução {#docker-section-says-the-daemon-is-not-running}

Abra o Docker Desktop, espere o ícone da baleia parar e execute a seção 4 de novo. Ou pule-a:

```bash
macleanup --all --exclude 4 --yes
```

### `xcrun simctl delete unavailable failed` {#xcrun-simctl-delete-unavailable-failed}

O Xcode está aberto ou compilando e mantém um bloqueio no runtime do simulador. Encerre o Xcode por completo e execute a seção 1 de novo.

## Exclusões que não tiveram efeito {#deletions-that-did-not-take-effect}

### O Lixo não esvaziou de verdade {#the-trash-did-not-actually-empty}

Um arquivo nele está bloqueado, em uso por um app aberto ou pertence a outro usuário.

```bash
ls -la  ~/.Trash/       # o que ainda está lá
ls -laO ~/.Trash/       # a marca 'uchg' significa imutável pelo usuário
chflags -R nouchg ~/.Trash/
macleanup --only 10
```

### As capturas do Time Machine foram excluídas, mas o espaço livre não mudou {#time-machine-snapshots-were-deleted-but-free-space-did-not-change}

É esperado. O APFS recupera o espaço das capturas **aos poucos**, quando o disco precisa. Peça uma liberação ou simplesmente espere:

```bash
macleanup --only 22
```

### Uma seção foi pulada com uma mensagem sobre sudo {#a-section-was-skipped-with-a-sudo-message}

A seção precisa de root, e o sudo não estava disponível ou você passou `--no-sudo`. O macleanup pula essas seções em vez de executá-las pela metade. As seções com sudo são 6, 7 (registros do sistema), 9 (atualizações do sistema), 11, 13, 14, 20, 25 (LaunchAgents do sistema) e 27 (só a limpeza opcional de fontes).

### Uma seção profunda foi recusada no modo em lote {#a-deep-section-was-refused-in-batch-mode}

Também é esperado. As seções 6, 10, 11, 14, 21 e 24 precisam de `--i-understand-deep` **além de** `--yes` para rodar sem supervisão:

```bash
macleanup --only 21 --yes                       # recusado, avisa e pula
macleanup --only 21 --yes --i-understand-deep   # executa
macleanup --only 21 --yes --dry-run             # a prévia é sempre permitida
```

## Permissões {#permissions}

### `osascript` não para de pedir a permissão de Automação {#osascript-keeps-asking-for-automation-permission}

O macOS exige uma permissão explícita para um app controlar outro — neste caso, o Finder, para mover ao Lixo e para o aviso na tela.

Abra **Ajustes do Sistema → Privacidade e Segurança → Automação**, encontre o seu terminal (Terminal, iTerm, Warp…) e permita que ele controle o **Finder** e o **System Events**.

`--notify` controla o aviso de conclusão, não a operação do Finder com o Lixo. Se o acesso ao Finder for negado, as seções 12, 21 e 24 avisam e deixam os itens no lugar. Conceda a permissão antes de tentar essas seções de novo.

## Registros e relatórios {#logs-and-reports}

### `~/.macleanup/` não existe {#macleanup-does-not-exist}

Nada que grave rodou ainda — `--list` e `--version` não criam a pasta. Execute qualquer seção:

```bash
macleanup --only 0
```

### Os arquivos de relatório pararam de aparecer {#report-files-stopped-appearing}

Ou `--no-reports` está em uso, ou `MACLEANUP_REPORTS_DIR` aponta para um lugar em que você não pode gravar.

```bash
echo "$MACLEANUP_REPORTS_DIR"
macleanup --reports-dir ~/.macleanup/reports --only 23 --dry-run
ls -la ~/.macleanup/reports/
```

### Os registros estão se acumulando {#logs-are-piling-up}

Um arquivo por dia, mantido para sempre, de cerca de 50 KB cada. Em alguns anos, isso soma:

```bash
macleanup --prune-history 90            # limpeza embutida
macleanup --cleanup-logs-on-finish      # por execução: exclui o registro desta execução
macleanup --uninstall-data              # remove ~/.macleanup por inteiro
```

### Uma simulação informou `freed_kb: 0` {#a-dry-run-reported-freed_kb-0}

Corrigido na 4.6.1. As versões anteriores mostravam a nota “would clear” por pasta, mas nunca somavam um total, então uma prévia sempre mostrava `0 B`. Atualize:

```bash
npx macleanup@latest --version
```

## Desempenho {#performance}

### A seção 18 ou 24 demora muito {#section-18-or-24-takes-a-long-time}

As duas percorrem todo o `$HOME`, o que é lento em uma pasta pessoal grande.

A seção 18 é somente leitura — deixe terminar; cerca de um minuto é normal. A seção 24 pode ser restringida:

```bash
macleanup --only 24 --large-file-size-gb 5 --large-file-days 365 --dry-run
```

### A seção 23 é lenta {#section-23-is-slow}

Dê a ela pastas precisas em vez de deixá-la percorrer pastas amplas:

```bash
macleanup --only 23 --scan-roots "$HOME/Code" --dry-run
```

`~/Downloads` e `~/Documents` são detectadas automaticamente e costumam ser as maiores e as que menos têm restos de compilação.

## Ainda com problema {#still-stuck}

```bash
macleanup --stats          # o que rodou e onde estão os registros
macleanup --check-update   # existe uma versão mais nova?
macleanup --report-issue   # issue pré-preenchida no GitHub, com informações coletadas no seu Mac
```

As últimas 50 linhas do seu registro mais recente são copiadas para a área de transferência (quando `pbcopy` está disponível), para você colá-las direto na issue.

## A seguir {#next}

- [Recuperação](/recovery) — restaurar ferramentas removidas pelo bug da v4.3.0.
- [Perguntas frequentes](/faq) — as perguntas do tipo “por que funciona assim”.
- [Modelo de segurança](/before-you-run/safety-model) — o que as barreiras garantem.
