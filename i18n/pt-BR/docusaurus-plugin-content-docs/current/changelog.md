---
title: "Histórico de versões do macleanup"
description: "O que mudou em cada versão do macleanup — as correções de segurança, a regra das duas condições, a limpeza de caches por idade e as seções acrescentadas."
topics: [changelog, releases, versions, history]
sidebar_position: 6
sidebar_label: "Histórico de versões"
keywords: [macleanup changelog, macleanup versions, macleanup 5.2.2, macleanup 5.2.1, macleanup 5.2.0, macleanup 5.1.0, macleanup 5.0.0, macleanup 4.7.1, macleanup 4.3.1 safety fix]
---

# Histórico de versões

**Destaques de cada versão, da mais nova para a mais antiga.** O histórico completo e oficial fica junto do código: [CHANGELOG.md](https://github.com/aoneahsan/macleanup/blob/main/CHANGELOG.md). As versões seguem o [versionamento semântico](https://semver.org).

Esta documentação descreve a **5.3.3**. Confira a versão publicada com `macleanup --check-update` antes de instalar ou atualizar.

```bash
macleanup --version        # o que você tem
macleanup --check-update   # o que está publicado
```

As entradas anteriores à 5.0.0 usam os nomes que valiam na época.

## 5.3.3 — a prévia mostra tudo o que a execução exclui {#533--a-preview-lists-everything-the-run-deletes}

*Lançada em 2026-12-25.*

- Com `--only` ou `--profile`, o `--dry-run` deixava de fora as etapas que fazem uma pergunta antes, embora a mesma execução com `--yes` as realizasse. Agora ele as mostra: caches de navegadores (19), todos os dados dos simuladores (1), distribuições antigas do Gradle (2), Docker (4), snapshots locais (11), o cache profundo (14) e o cache de fontes do sistema (27).

## 5.3.2 — a tabela de seções do README corrigida {#532--the-readmes-section-table-corrected}

*Lançada em 2026-12-24.*

- O [README do código-fonte](https://github.com/aoneahsan/macleanup#readme) agora dá às seções 4, 13, 14, 20 e 23 o mesmo nível de recuperação que o script usa. As seções 14 e 23 excluem de forma permanente. O script de limpeza não mudou.

## 5.3.1 — onde obter o macleanup {#531--where-to-get-macleanup}

*Lançada em 2026-11-21.*

- O [README do código-fonte](https://github.com/aoneahsan/macleanup#available-on) lista os lugares publicados onde obter o macleanup. O script de limpeza não mudou.

## 5.3.0 — um assistente, backups de recibos e atualizações obrigatórias {#530--an-assistant-receipt-backups-and-required-updates}

*Lançada em 2026-10-30.*

- A seção 26 (relatório de uso do disco) não mede mais `~/Music`, `~/Movies` nem `~/Pictures`, então o app de desktop não pede mais acesso ao Apple Music, à mídia ou às Fotos na primeira prévia. O relatório diz que essas pastas não foram medidas.
- No app de desktop: um [assistente](/desktop-app/assistant) que explica uma prévia, por texto ou voz; backups de recibos no Pro e no Team; e [atualizações obrigatórias](/desktop-app/install#required-updates). As atualizações automáticas agora reabrem o app em um momento tranquilo, nunca durante uma execução.

## 5.2.2 — manter é manter, e uma análise mais rápida de arquivos grandes {#522--keep-means-keep-a-faster-large-file-scan}

*Lançada em 2026-10-30.*

- `--exclude-path` agora mantém um caminho em toda limpeza em massa e por idade, não só nas exclusões por item; uma pasta que contém um caminho mantido fica inteira.
- A seção 18 pula fototecas, pastas do iCloud, Movies, Music, máquinas virtuais e o Lixo em vez de percorrê-los, então a análise leva segundos.
- O script foi dividido em um arquivo de entrada e módulos curtos em `lib/`; o que ele faz não mudou. A saída cita a equipe do macleanup em vez de uma pessoa.
- No app de desktop, as execuções agendadas agora voltam com um recibo.

## 5.2.1 — página do pacote renovada {#521--package-page-refresh}

*Lançada em 2026-10-30.*

- Só README e metadados do pacote: a página do npm mostra a versão e o tamanho atuais e aponta para o site como página inicial. O script não mudou.

## 5.2.0 — o app de desktop e um inventário de ferramentas {#520--the-desktop-app-and-a-toolchain-inventory}

*Lançada em 2026-10-30.*

- O [app de desktop do macleanup](/desktop-app/overview) para macOS sai com esta versão: uma imagem de disco para Macs com Apple silicon e Intel, que executa este mesmo script com um medidor de disco, a lista da simulação e um recibo para cada execução.
- A seção 0 (saúde do sistema, somente leitura) lista as ferramentas de desenvolvimento instaladas — versões do Node no nvm, Pythons do pyenv, Rubies do rbenv, ferramentas do rustup, máquinas virtuais Java, Xcode, o SDK e o Studio do Android, Docker Desktop, Flutter e Homebrew — com o espaço que cada uma ocupa. Não muda nada.
- No [fluxo de eventos JSON](./reference/json-events.md), cada `item` traz `age_days`, os itens de ferramentas trazem `tool` e `version`, e a seção 5 dá o nome de cada pasta de cache que limparia. O esquema continua na versão 1.

## 5.1.0 — fluxo de eventos, arquivos compactados e contagem das execuções {#510--event-stream-archives-and-run-accounting}

*Lançada em 2026-10-30.*

- `--json-events` mostra no stdout, durante a execução, um fluxo de eventos JSON com um evento por linha: `plan`, `disk`, `section_start`, `item`, `progress`, `section_result`, `error` e `summary`. A versão 1 do esquema está na página [Fluxo de eventos JSON](./reference/json-events.md). O app de desktop do macleanup lê este fluxo.
- `--archive-path PATH` (repetível) grava PATH em um arquivo gzip em `~/.macleanup/archives/` antes de ele ser excluído ou movido para o Lixo. A pasta tem modo 700 e cada arquivo, modo 600. Se não for possível gravar o arquivo, PATH fica no lugar.
- `--exclude-path` agora protege um caminho em toda exclusão e todo envio para o Lixo, em qualquer seção, não só nas seções 23 e 24.
- `--all` executa as seções do lote seguro pelo mesmo caminho de `--only`, então toda execução usa uma só forma de contagem.
- O resumo da sessão conta as seções tentadas, puladas e com falha ao lado das concluídas. Mostra também a quantidade de capturas locais, com uma nota de que arquivos excluídos podem não liberar espaço até o macOS soltar essas capturas.
- A seção 12 lista no relatório, para você conferir, as entradas com cara de resto que pulou por terem sido tocadas há pouco. Uma entrada pulada não prova que não sobrou mais nada.
- A seção 25 lista os serviços carregados do Homebrew e de terceiros nos dois domínios do launchd, o do seu usuário e o do sistema. `brew services list` em um domínio pode dizer `none` enquanto um serviço root está em execução.
- O iniciador foi verificado no Node 14.21.3, então o mínimo declarado em `engines.node`, `>=14`, é válido.

O [app de desktop do macleanup](./desktop-app/overview.md) está sendo lançado junto com a 5.1.0. Ele executa este mesmo script.

## 5.0.0 — um só nome: macleanup {#500--one-name-macleanup}

*Lançada em 2026-10-29.*

- O comando, o script, a pasta de dados, o arquivo de configuração e as variáveis de ambiente usam um só nome: `macleanup`, `macleanup.sh`, `~/.macleanup/`, `~/.macleanuprc` e `MACLEANUP_*`. Execute como `macleanup` ou `npx macleanup`.
- O segundo nome de comando que as versões anteriores instalavam deixou de existir. Scripts e aliases do shell que o chamavam precisam chamar `macleanup`.
- A primeira execução 5.x copia uma pasta de dados 4.x existente para `~/.macleanup/` e deixa a original no lugar. O arquivo de configuração e os nomes de variáveis da 4.x ainda são lidos na 5.x, com uma nota que pede para renomeá-los.
- O pacote não declara mais uma entrada `main`, então importar `macleanup` no Node falha em vez de iniciar a ferramenta de limpeza.

Veja a tabela completa em [Atualização para a 5.0](./getting-started/upgrading-to-5.md).

## 4.7.1 — correção no exame de itens de inicialização {#471--launch-item-audit-correction}

*Lançada em 2026-10-26.*

- A seção 25 preserva os espaços nos caminhos estruturados de programas de LaunchAgents. Ela não informa mais como ausente um destino que existe, como um em `Application Support`. Textos ambíguos de plist são pulados; destinos que de fato faltam continuam aparecendo no exame.
- A seção 25 só relata no modo em lote, a menos que `--yes` e `--i-understand-deep` sejam passadas juntas. O menu interativo sempre pergunta quais candidatos remover. Antes, `--yes` sozinho selecionava e removia todos os itens de inicialização antigos do relatório.

## 4.7.0 — versão de segurança {#470--safety-release}

*Lançada em 2026-10-23.*

- O perfil `minimal` não seleciona mais Esvaziar o Lixo. A seção 10 agora precisa de `--yes` e `--i-understand-deep` para rodar sem supervisão.
- Uma seção profunda recusada não aparece mais como concluída no resumo da execução.
- A seção 8 não toca em `~/tmp` nem em entradas temporárias dentro de subpastas. Remove só arquivos comuns antigos, do primeiro nível, dos locais temporários do sistema.
- As seções 12 e 21 deixam os dados no lugar quando o Finder não consegue movê-los para o Lixo. Não passam mais para a exclusão permanente.

## 4.6.3 — correção {#463--patch}

*Lançada em 2026-07-25.*

- Corrigida a linha de versão do README, para bater com a versão publicada do pacote.

## 4.6.2 — licença e documentação {#462--licensing-and-documentation}

*Lançada em 2026-07-25.*

- A licença do pacote mudou para MIT.
- O README foi reescrito para deixar mais claros o comportamento destrutivo, os limites de recuperação e a interface pública do pacote.

## 4.6.1 — correção {#461--patch}

*Lançada em 2026-06-08.*

- **Uma simulação agora estima o espaço que liberaria.** Antes, `--dry-run` informava `freed_kb: 0`: mostrava a nota “would clear …” por pasta, mas nunca somava um total, então as prévias mostravam `0 B`. As funções de limpeza e a seção 5 agora medem o que excluiriam e informam a estimativa.
- **`--json` lista só os arquivos de relatório desta execução.** Antes incluía todos os arquivos da pasta de relatórios, até sobras de execuções anteriores do mesmo dia; agora filtra os gravados durante a execução atual.

## 4.6.0 — operações com privilégios no app e experiência de uso {#460--gui-privileged-operations-and-ux}

*Lançada em 2026-06-08.*

- **Uma só senha de administrador por execução no app de desktop.** Quando aberta pelo app para macOS, a CLI passa o `sudo` por um askpass gráfico, então as seções com privilégios (6, 7, 9, 11, 13, 14, 20) rodam mesmo pelo app e pedem a senha uma vez. Antes, eram puladas em silêncio, sem um terminal em que perguntar. **Quem usa o terminal não é afetado.**
- **`--dry-run` não tenta mais elevar privilégios** — uma prévia nunca pede senha; só uma execução real pede.

## 4.5.1 — correção {#451--patch}

*Lançada em 2026-06-08.*

- **`--flag=value` é aceita**, ao lado de `--flag value`. Um argumento como `--cache-age-days=30` antes era recusado com o código de saída 2.
- **Erros mais claros para opções desconhecidas** — a opção com problema e uma dica de uma linha, em vez de despejar o texto de ajuda inteiro.

## 4.5.0 — segurança, correção, recursos {#450--safety-correctness-features}

*Lançada em 2026-06-08.*

Uma versão ampla, nascida de uma auditoria, com duas mudanças de comportamento que importam para quem roda sem supervisão.

- **Ctrl-C agora interrompe de verdade.** A captura combinada de saída e interrupção retornava sem sair, então em `SIGINT`/`SIGTERM` o bash rodava a limpeza final e depois **retomava** a operação interrompida — inclusive uma destrutiva.
- **Chegou `--i-understand-deep`.** As seções profundas (6, 11, 14, 21, 24) agora precisam desta opção *além de* `--yes` para rodar sem supervisão. `--yes` sozinho não as libera mais, e `--all` nunca libera.
- **A seção 13 saiu do lote seguro de `--all`.** Rodar `sudo periodic` sem supervisão é manutenção do sistema com privilégios, não limpeza de cache.
- **Chegou a seção 27** — QuickLook e caches de fontes. Só pelo menu / `--only`.
- **`--json`** — resumo da execução em uma linha, para scripts e CI.
- **`--exclude-path PATH`** — repetível, protege uma pasta das seções 23 e 24.
- **`--prune-history [N]`** e **`--uninstall-data`** para a arrumação.
- **Arquivo de configuração `~/.mac-cleanuprc`** — valores padrão na forma `key = value`, que qualquer opção explícita da CLI substitui.

## 4.4.2 — correção de segurança {#442--safety-patch}

*Lançada em 2026-05-13.*

Reforço preventivo da lista `CRITICAL_HOME_DIRS`, com as proteções do pnpm e do corepack escritas de forma explícita, para que uma mudança futura não as desfaça em silêncio. Nada muda para quem já tinha a seção 23 funcionando bem.

## 4.4.1 — versão de documentação {#441--documentation-release}

*Lançada em 2026-05-10.*

Um conjunto completo de documentação para usuários em `docs/`, no repositório do código. Nenhum comportamento do script mudou.

## 4.4.0 — acabamento para quem usa {#440--user-facing-polish}

*Lançada em 2026-05-10.*

Os canais de contato ganharam lugar próprio, com a promessa de não ter telemetria intacta — nada é enviado automaticamente, nunca.

- **`--contact`** — o cartão de contato do autor.
- **`--feedback`** — abre seu programa de e-mail com uma mensagem pré-preenchida.
- **`--report-issue`** (também `--report-bug`) — reúne informações do ambiente **inteiramente no seu Mac**, abre uma issue pré-preenchida no GitHub e copia as últimas 50 linhas do registro para a área de transferência. Nada é transmitido até você clicar em Submit.
- **`--stats`** — um resumo somente leitura de `~/.mac-cleanup/`.

## 4.3.3 — a regra das duas condições {#433--the-two-condition-rule}

*Lançada em 2026-05-10.*

Tudo que não é puro cache agora precisa cumprir **as duas** condições antes de ser excluído automaticamente: não estar em uso por nenhum software instalado **e** não ser tocado (atime *e* mtime) há pelo menos `--idle-days` dias, 100 por padrão.

Isso fechou a falha em que a primeira condição valia, mas a segunda nunca era conferida — uma pasta de contêiner cujo app dono não era reconhecido pelo bundle id, mas em que algo ainda mexia. Vale para as seções 12, 21, 23 e 24.

## 4.3.2 — limpeza de caches por idade {#432--age-aware-cache-pruning}

*Lançada em 2026-05-10.*

**As seções 1, 2 e 3 deixaram de apagar caches inteiros.** Antes, excluíam todos os arquivos sem olhar o uso recente, e daí vinham relatos como “minha distribuição do Gradle sumiu”. Agora mantêm tudo cujo atime ou mtime esteja dentro de `--cache-age-days`.

## 4.3.1 — correção de segurança {#431--safety-fix}

*Lançada em 2026-05-10.*

**Quem ainda está na 4.3.0 deve atualizar.**

- **A seção 23 não entra mais em pastas de ferramentas nem de configuração.** A 4.3.0 podia reconhecer pastas do tipo `node_modules` dentro de `~/.bun`, `~/.pnpm-store`, `~/.local/share/pnpm`, `~/.npm-packages`, `~/.volta`, `~/.asdf` e similares, e escolher “all” quebrava ferramentas instaladas globalmente. Corrigido com uma lista fixa, `CRITICAL_HOME_DIRS`, de 35+ entradas.
- **Nada de passar em silêncio para `$HOME`.** A seção 23 agora termina com erro e pede `--scan-roots` quando não encontra uma pasta de desenvolvimento comum.
- **`brew autoremove` passou a ser opcional**, com `--brew-autoremove`.

Instruções para máquinas afetadas pelo comportamento da 4.3.0: [Recuperação](/recovery).

## 4.3.0 {#430}

*Lançada em 2026-05-10.*

A versão que trouxe o bug da seção 23 corrigido na 4.3.1. Acrescentou os perfis e várias opções. **Não use esta versão.**

## 4.2.0 — distribuição sem instalação {#420--zero-install-distribution}

*Lançada em 2026-05-09.*

- **Publicado no npm como [`macleanup`](https://www.npmjs.com/package/macleanup)**, então `npx macleanup` funciona sem instalar nada. Um iniciador sem dependências, `bin/mac-cleanup.js`, confere se é Darwin e abre o bash. `macleanup` e `mac-cleanup` são registrados como nomes de comando.
- **Registros e relatórios permanentes passaram para `~/.mac-cleanup/{logs,reports}/`**, fora da pasta do repositório que o cache do npm recupera depois de uma execução com `npx`.
- Um cabeçalho de créditos passou a constar em cada registro e relatório.
- Novas: `--logs-dir`, `--reports-dir`, `--no-reports`, `--cleanup-logs-on-finish`.

## 4.1.0 — quatro seções novas {#410--four-new-sections}

*Lançada em 2026-05-09.*

- **Seção 23** — restos antigos de compilação (`node_modules`, `vendor`, `dist`, `build`, `.next`, `.nuxt`, `.turbo`, `.vite`, `.parcel-cache`, `.svelte-kit`, `.astro`, `.cache`, `target`, `Pods`, `coverage`, `.nyc_output`), ordenados por tamanho, com seleção múltipla para excluir em lote.
- **Seção 24** — arquivos grandes e antigos, movidos para o Lixo por segurança.
- **Seção 25** — exame de LaunchAgents / LaunchDaemons.
- **Seção 26** — relatório de uso do disco.
- Novas: `--scan-roots`, `--list`, `--version`, `--no-color`; seleção múltipla na seção 21; caminhos com aspas mais robustas e uma verificação prévia da versão do bash e do macOS.

## 4.0.0 — reescrito em um só arquivo {#400--single-file-rewrite}

*Lançada em 2026-04-17.*

Reescrito por completo em um só arquivo independente, `mac-cleanup.sh`, no lugar da divisão anterior em módulos e de quatro scripts antigos avulsos. Os mesmos recursos, com um só modelo de estado, registros e perguntas — e uma só função `safe_rm_rf`, uma `clean_dir_contents` e uma `confirm`, usadas por todas as seções.

**`--all` deixou de executar seções destrutivas automaticamente** e se limita às varreduras somente leitura e de caches. Chegaram `--threshold N` e os registros diários.

## Licença {#licence}

O macleanup tem **licença MIT**: use, copie, modifique, mescle, publique, distribua, sublicencie e venda, desde que o aviso de direitos autorais e de licença seja mantido. É oferecido **como está, sem garantia**, e o autor **não é responsável** por perda de dados decorrente do uso.

## A seguir {#next}

- [Introdução](/intro) — o que a versão atual faz.
- [Referência da CLI](/reference/cli) — todas as opções, com o valor padrão.
- [Recuperação](/recovery) — o incidente da 4.3.0 por inteiro.
