---
title: "O que o macleanup exclui, seção por seção"
description: "A forma de excluir, o caminho de volta e os limites de cada seção do macleanup, por nível: remoção direta de rotina, movido para o Lixo ou permanente."
topics: [safety, deletion, macos, cleanup, reference]
sidebar_position: 1
sidebar_label: "O que é excluído"
keywords: [what does macleanup delete, is macleanup safe, mac cleanup irreversible, macleanup trash]
---

# O que é excluído

**O macleanup remove arquivos de formas diferentes, e o caminho de volta depende da seção.** Alguns caches se refazem. Registros, arquivos temporários e o estado de apps podem conter dados únicos. Itens movidos para o Lixo podem ser restaurados até ele ser esvaziado. Uma exclusão direta precisa de um backup para ser recuperada.

Esta página é o inventário completo. Leia os três níveis abaixo e depois consulte cada seção que você pretende executar em [As 28 seções](/reference/sections).

:::tip[Nada nesta página roda sozinho]
O macleanup só toca em uma seção que você selecionou — pelo menu interativo, pelo número com `--only` ou por `--all` / `--profile`. As seções que você nunca escolhe nunca são executadas.
:::

## Os três níveis {#the-three-tiers}

| Nível | O que acontece | Recuperação |
|---|---|---|
| **1 — Remoção direta de rotina** | Caches, registros, arquivos temporários e parte do estado de apps são excluídos | Alguns caches se refazem; registros, temporários e estados de apps únicos precisam de um backup |
| **2 — Movido para o Lixo** | Restos de apps (seção 12), apps (seção 21) e arquivos grandes e antigos (seção 24) vão para o Lixo | Coloque de volta, até você esvaziar o Lixo |
| **3 — Excluído de forma permanente** | Removido direto. Capturas, arquivamentos, backups, pastas de compilação, conteúdo do Lixo | **Só o seu backup.** Não há como desfazer |

## Nível 1 — Remoção direta de rotina {#tier-1--routine-direct-removal}

Estas entradas incluem caches, registros, estados salvos ou arquivos temporários. Nem todos se refazem. A seção 4 também oferece, no modo interativo, uma limpeza separada e irreversível de volumes do Docker; veja o Nível 3. A seção 5 pode apagar o estado salvo das janelas.

| Seção | O que remove | Proteção a destacar |
|---|---|---|
| 1 | `DerivedData` do Xcode, `iOS`/`tvOS`/`watchOS DeviceSupport`, `Logs` do Xcode, `DocumentationCache`, cache `com.apple.dt.Xcode`; simuladores indisponíveis | Considera a idade — projetos compilados há pouco sobrevivem. Apagar o `CoreSimulator` inteiro é uma confirmação opcional à parte |
| 2 | Caches de compilação do Gradle, caches de compilação do Android SDK | Considera a idade |
| 3 | Caches de gerenciadores de pacotes: npm, yarn, pnpm, Homebrew, pip, CocoaPods, cargo, go, Ruby, Flutter | Considera a idade. `brew autoremove` vem **desligado por padrão** — veja [a nota da 4.3.0](/recovery) |
| 4 | Contêineres, imagens, redes e cache de compilação do Docker sem uso | Exige o daemon do Docker; volumes nomeados são preservados por padrão |
| 5 | Entradas de `~/Library/Caches`, `~/Library/Saved Application State`, `~/Library/Logs/DiagnosticReports` | Apple (`com.apple.*`), todos os navegadores compatíveis, gerenciadores de senhas (1Password, Bitwarden, KeePassXC) e `Caches/node` são **sempre preservados** |
| 6 | Entradas que não são da Apple em `/Library/Caches` (sudo) | Caches da Apple preservados. Pulada por inteiro sem sudo |
| 7 | Arquivos de registro antigos do usuário e do sistema (sudo para os do sistema) | Limite de idade por local — registros recentes são mantidos |
| 8 | Arquivos comuns antigos do primeiro nível em `$TMPDIR` e `/private/tmp` | Só arquivos seus com pelo menos dois dias; não toca em entradas dentro de subpastas nem em `~/tmp` |
| 9 | Caches de atualizações baixadas (sudo) | — |
| 19 | Caches HTTP e de código do Chrome, Chrome Canary, Brave, Edge, Vivaldi, Chromium, Opera, Opera GX, DuckDuckGo, Arc e da família Firefox (Firefox, Dev Edition, Nightly, LibreWolf, Floorp, Zen), em **todos os perfis** | Só subpastas de cache (`Cache`, `Code Cache`, `GPUCache`, caches de service workers). **Dados do perfil, histórico, logins, favoritos e extensões ficam intactos.** O Safari é só orientação — o macleanup diz para você mesmo limpar |
| 27 | Cache de miniaturas do QuickLook e caches de fontes (sudo só para a limpeza opcional das fontes do sistema) | Só pelo menu ou com `--only` — nunca em `--all` |

**Nota honesta sobre a seção 5.** Apagar o Saved Application State faz os apps deixarem de reabrir as janelas que você tinha abertas. É uma mudança real de comportamento, não um bug, e é uma confirmação opcional à parte.

**Nota honesta sobre a seção 19.** Limpar os caches dos navegadores pode desconectar você de alguns sites e deixa a próxima página mais lenta até o cache se refazer. Não exclui suas senhas, favoritos ou histórico.

## Nível 2 — Movido para o Lixo {#tier-2--moved-to-the-trash}

Recuperável — mas só até o Lixo ser esvaziado, inclusive pela seção 10 na mesma sessão.

| Seção | O que vai para o Lixo |
|---|---|
| 12 | Restos de dados de suporte e de contêineres sem um app instalado correspondente |
| 21 | Aplicativos parados há pelo menos `--threshold` dias, **mais os dados associados conhecidos** — suporte do app, caches, preferências, contêineres e Group Containers |
| 24 | Arquivos com pelo menos `--large-file-size-gb` GB e sem uso há pelo menos `--large-file-days` dias |

:::warning[A seção 21 também remove os dados associados]
Desinstalar não é só o `.app`. A seção 21 também remove as pastas conhecidas de suporte e de contêiner do app. É isso que a torna uma desinstalação de verdade — e também significa que os dados locais do app vão junto. Se um app guarda documentos importantes dentro do contêiner dele, exporte-os antes.

Se o Finder não consegue mover um item para o Lixo, o macleanup o deixa no lugar e informa a falha. Ele não exclui esse item direto.

O macleanup remove os locais que conhece. Um aplicativo que guardou dados em um lugar incomum pode deixar arquivos para trás — nenhum desinstalador pode prometer o contrário.
:::

## Nível 3 — Excluído de forma permanente {#tier-3--permanently-deleted}

Nada daqui vai para o Lixo. Quando uma seção deste nível roda, os dados são removidos direto, e só um backup os traz de volta.

| Seção | O que é excluído de forma permanente | Por que está aqui |
|---|---|---|
| 4 (opcional) | Volumes do Docker sem uso, só depois de um `yes` digitado à parte no modo interativo | Um volume nomeado pode ter a única cópia de um banco de dados; o modo em lote pula a limpeza de volumes |
| 10 | Tudo em `~/.Trash` e o lixo do usuário em cada volume **externo** montado | Esvaziar o Lixo é definitivo — inclusive para o que as seções 12, 21 e 24 puseram lá antes, na mesma sessão |
| 11 | Capturas locais do Time Machine em APFS | São os seus pontos locais de retorno. Excluí-las tira a possibilidade de restaurar mudanças locais recentes |
| 14 | O cache profundo `/private/var/folders` (sudo) | **Exige reiniciar depois.** Precisa de um `yes` digitado, não só `y` |
| 16 | Backups de dispositivos iOS / iPadOS que você selecionar | O backup de um dispositivo pode ser a única cópia dos dados de um telefone. Revisão interativa, por dispositivo |
| 17 | Arquivamentos do Xcode que você selecionar | Os arquivamentos contêm os dSYMs necessários para simbolizar relatórios de falhas de versões já distribuídas |
| 23 | Pastas de compilação antigas dentro das suas pastas de análise — `node_modules`, `vendor`, `dist`, `.next`, `target`, `Pods` e similares | Em princípio dá para reinstalar, mas só se o lockfile e a rede colaborarem. Uma dependência privada ou retirada pode não voltar |
| 25 (opcional) | Arquivos `.plist` antigos de LaunchAgent ou LaunchDaemon que você selecionar | São descarregados e removidos de forma permanente. No modo em lote, `--yes` e `--i-understand-deep` são exigidos juntos; essa combinação seleciona todos os candidatos |
| 13 | Executa `sudo periodic` — a rotação de registros e a manutenção do próprio macOS | Não é uma exclusão do macleanup em si; o macOS decide o que rotaciona |
| 20 | Limpa os caches de DNS/mDNS e renova o DHCP em `en0` (sudo) | Não envolve dados do usuário; listada para a lista ficar completa |
| 22 | Faz o macOS recuperar espaço purgável | O macOS decide o que purgar |

:::danger[A seção 14 exige reiniciar]
A limpeza de `/private/var/folders` remove o estado temporário por usuário que processos em execução mantêm aberto. O macOS se comporta de forma estranha até você reiniciar. Esta seção pede um `yes` digitado, nunca faz parte de `--all` e precisa de `--i-understand-deep` para rodar sem supervisão.
:::

## Seções que não excluem nada {#sections-that-delete-nothing}

Estas só leem e gravam um relatório em `~/.macleanup/reports/`. É seguro executá-las a qualquer momento, e `--profile audit` as reúne.

| Seção | Produz |
|---|---|
| 0 | Panorama da saúde do sistema e dos processos em execução |
| 15 | Relatório de restos de instaladores — só orientação |
| 18 | Relatório de arquivos grandes — tudo com ≥ 500 MB em `$HOME` |
| 26 | Relatório de uso do disco de `$HOME` e `~/Library` |

## Caminhos protegidos nas seções de cache de rotina {#paths-protected-in-routine-cache-sections}

- **Documentos, fotos, músicas e código fora dos caminhos de limpeza selecionados.** A seção 23 pode remover arquivos dentro de uma pasta de compilação encontrada; a seção 24 pode selecionar um arquivo pessoal grande e antigo; a seção 21 pode mover dados do contêiner de um app para o Lixo; a seção 10 esvazia o que já estiver no Lixo. Confira cada uma à parte.
- **Favoritos, histórico, logins salvos, cookies como dados de perfil e extensões dos navegadores** — a seção 19 limpa só subpastas de cache.
- **Dados de gerenciadores de senhas** — os caches do 1Password, Bitwarden e KeePassXC estão na lista de preservação da seção 5.
- **Caches do sistema da Apple** nas seções 5 e 6.
- **Pastas de gerenciadores de ferramentas** — `~/.bun`, `~/.pnpm-store`, `~/.local/share/pnpm`, `~/.npm-packages`, `~/.volta` e similares estão em uma lista fixa em que a seção 23 se recusa a entrar. Veja em [Recuperação](/recovery) o incidente que deu origem a ela.
- **Qualquer coisa em uma montagem somente leitura, ou o lixo do volume de inicialização em `/Volumes`.**

## Os dois limites que decidem a maioria das exclusões {#the-two-thresholds-that-decide-most-deletions}

Dois números definem se algo antigo o bastante para excluir é de fato excluído. O padrão dos dois é **100 dias** e os dois olham `atime` **e** `mtime`.

| Limite | Vale para | Opção |
|---|---|---|
| Idade do cache | Seções 1, 2, 3 | `--cache-age-days N` |
| Inatividade | Seções 12 e 23 (barreira de exclusão); 16 e 17 (só destaque) | `--idle-days N` |

Como o `atime` conta, um arquivo que você só *abriu* há pouco sobrevive. Uma distribuição do Gradle usada uma vez por mês mantém uma data de acesso recente e é preservada, mesmo que tenha sido baixada há um ano. Passar `0` desliga o filtro e transforma a seção em uma limpeza total.

## Duas coisas que surpreendem {#two-things-that-surprise-people}

**`--all` não é “tudo”.** Ele executa só o lote seguro — seções `0, 3, 5, 7, 8, 9, 15, 18, 22, 26`. Não seleciona nenhuma das seis seções profundas (6, 10, 11, 14, 21, 24).

**`--profile minimal --yes` mantém o seu Lixo.** O perfil `minimal` é `5, 7, 8, 9`. Para esvaziar o Lixo sem supervisão com a seção 10, selecione-a explicitamente e passe `--yes` e `--i-understand-deep`. Veja a prévia de qualquer perfil com `--dry-run` antes de acrescentar `--yes`.

## A seguir {#next}

- [Prévia com `--dry-run`](/before-you-run/dry-run) — veja os caminhos exatos antes que algo seja removido.
- [Modelo de segurança](/before-you-run/safety-model) — as garantias e os limites delas.
- [As 28 seções](/reference/sections) — detalhes, uso de sudo e opções de cada seção.
