---
title: "As 28 seções do macleanup, uma por uma"
description: "Todas as seções do macleanup, de 0 a 27: o que cada uma remove, se precisa de sudo, se tem volta e quais opções mudam o que ela seleciona."
topics: [reference, sections, macos, cleanup, sudo]
sidebar_position: 2
sidebar_label: "As 28 seções"
keywords: [macleanup sections, macleanup section 23, section 21 uninstall, macleanup section list]
---

# As 28 seções

**O macleanup é organizado em vinte e oito seções numeradas, e nada roda se você não selecionar** — no menu interativo, pelo número com `--only` ou como parte de `--all` / `--profile`.

Mostre o catálogo atual quando quiser:

```bash
macleanup --list
```

## Legenda {#legend}

| Coluna | Significado |
|---|---|
| **Sudo** | Precisa de root. Pulada, nunca executada pela metade, quando o sudo não está disponível ou com `--no-sudo` |
| **Risco** | 🟢 remoção direta de rotina (nem sempre se refaz) · 🟡 vai para o Lixo · 🔴 exclusão permanente de maior impacto · ⚪️ só relatório |
| **Em `--all`** | Faz parte do lote seguro `0, 3, 5, 7, 8, 9, 15, 18, 22, 26` |
| **Profunda** | Exige `--i-understand-deep` além de `--yes` para rodar sem supervisão |

## O catálogo completo {#the-full-catalogue}

| # | Seção | Sudo | Risco | Em `--all` | Profunda |
|---|---|:-:|:-:|:-:|:-:|
| 0 | Saúde do sistema e monitor de processos | — | ⚪️ | ✅ | — |
| 1 | Caches do Xcode, DerivedData, simuladores | — | 🟢 | — | — |
| 2 | Caches do Android / Gradle | — | 🟢 | — | — |
| 3 | Caches de gerenciadores de pacotes | — | 🟢 | ✅ | — |
| 4 | Limpeza do Docker; limpeza interativa opcional de volumes | — | 🔴* | — | — |
| 5 | Caches do usuário | — | 🟢 | ✅ | — |
| 6 | Caches do sistema (`/Library/Caches`) | ✅ | 🟢 | — | ✅ |
| 7 | Registros do usuário e do sistema | ✅ | 🟢 | ✅ | — |
| 8 | Arquivos temporários | — | 🟢 | ✅ | — |
| 9 | Caches de atualização | ✅ | 🟢 | ✅ | — |
| 10 | Esvaziar o Lixo | — | 🔴 | — | ✅ |
| 11 | Capturas locais do Time Machine | ✅ | 🔴 | — | ✅ |
| 12 | Busca de restos de apps | — | 🟡 | — | — |
| 13 | Manutenção do sistema (`periodic`) | ✅ | 🟢 | — | — |
| 14 | Cache profundo `/private/var/folders` — **exige reiniciar** | ✅ | 🔴 | — | ✅ |
| 15 | Relatório de restos de instaladores | — | ⚪️ | ✅ | — |
| 16 | Backups de dispositivos iOS / iPadOS | — | 🔴 | — | — |
| 17 | Arquivamentos do Xcode | — | 🔴 | — | — |
| 18 | Relatório de arquivos grandes (≥ 500 MB em `$HOME`) | — | ⚪️ | ✅ | — |
| 19 | Caches de navegadores | — | 🟢 | — | — |
| 20 | Redefinição de DNS / mDNS | ✅ | 🟢 | — | — |
| 21 | Apps sem uso há N+ dias — revisão ou desinstalação em lote | — | 🟡 | — | ✅ |
| 22 | Liberação de espaço purgável | — | 🟢 | ✅ | — |
| 23 | Restos antigos de compilação, N+ dias | — | 🔴 | — | — |
| 24 | Arquivos grandes e antigos ≥ N GB, sem uso há N+ dias | — | 🟡 | — | ✅ |
| 25 | Exame de LaunchAgents / LaunchDaemons e remoção opcional | ✅* | 🔴 | — | Remoção* |
| 26 | Relatório de uso do disco | — | ⚪️ | ✅ | — |
| 27 | Manutenção da interface do macOS — QuickLook + caches de fontes | ✅† | 🟢 | — | — |

\* A seção 4 preserva os volumes por padrão. A limpeza de volumes, separada e só interativa, exclui os dados deles de forma permanente. A seção 25 só precisa de sudo ao remover itens em `/Library/`; a remoção em lote exige `--yes` e `--i-understand-deep`. † Sudo só para a limpeza opcional do cache de fontes de todo o sistema. Só pelo menu / `--only`.

## Seções somente leitura {#read-only-sections}

Elas gravam um `.txt` com data em `~/.macleanup/reports/` e não excluem nada. `--profile audit` inclui estas e as seções 12 e 21, que podem mover itens para o Lixo quando você confirma, e a seção 25, que pode remover itens de inicialização.

### Seção 0 — Saúde do sistema e monitor de processos {#section-0--system-health-and-process-monitor}

Um panorama do estado do sistema e dos processos em execução. Só diagnóstico.

### Seção 15 — Relatório de restos de instaladores {#section-15--installer-leftovers-report}

Lista os restos de instaladores que consegue identificar. Só orientação — não remove nada.

### Seção 18 — Relatório de arquivos grandes {#section-18--large-files-report}

Tudo com ≥ 500 MB em `$HOME`. Ao contrário da seção 24, ela **não aplica filtro de idade**, então é a seção certa quando você quer ver arquivos grandes, não importa quando os abriu pela última vez.

### Seção 26 — Relatório de uso do disco {#section-26--disk-usage-report}

Uso por pasta de `$HOME` e `~/Library`. Costuma ser a resposta mais rápida para “para onde foi o meu disco”.

## Exame com remoção opcional {#audit-with-optional-removal}

### Seção 25 — Exame de LaunchAgents / LaunchDaemons {#section-25--launchagents--launchdaemons-audit}

Encontra itens de inicialização órfãos — entradas cujo destino não existe mais. No modo interativo, você escolhe quais plists descarregar e remover de forma permanente. No modo em lote, ela só relata, a menos que **as duas** opções `--yes` e `--i-understand-deep` estejam presentes; essa combinação seleciona todos os itens antigos do relatório. Remover um item em `/Library/` precisa de sudo. Use `--dry-run` para examinar os candidatos antes.

A versão 4.7.1 preserva os espaços no caminho estruturado do programa em um plist, então um destino existente em `Application Support` não é confundido com um órfão. O exame pula um texto ambíguo em vez de adivinhar o caminho.

## Seções de cache {#cache-sections}

### Seção 1 — Caches do Xcode, DerivedData, simuladores {#section-1--xcode-caches-deriveddata-simulators}

Limpeza por idade de `~/Library/Developer/Xcode/DerivedData`, das pastas `iOS`, `tvOS` e `watchOS DeviceSupport`, de `Logs` do Xcode, de `DocumentationCache` e de `~/Library/Caches/com.apple.dt.Xcode`. Também executa `xcrun simctl delete unavailable`.

Uma **confirmação opcional à parte** oferece apagar `~/Library/Developer/CoreSimulator` por inteiro — isso perde o estado salvo de todos os simuladores e deixa os apps instalados como na primeira abertura.

Ajustada por `--cache-age-days`. Projetos compilados há pouco sobrevivem mesmo quando a pasta de cima é enorme, porque a verificação de idade lê o atime além do mtime.

### Seção 2 — Caches do Android / Gradle {#section-2--android--gradle-caches}

Limpeza por idade dos caches de compilação do Gradle e do Android SDK. Ajustada por `--cache-age-days`.

### Seção 3 — Caches de gerenciadores de pacotes {#section-3--package-manager-caches}

Caches de npm, yarn, pnpm, Homebrew, pip, CocoaPods, cargo, go, Ruby e Flutter. Os caches de pacotes selecionados, em geral, podem ser baixados de novo. Refazê-los pode levar tempo ou exigir conexão com a rede.

`brew autoremove` vem **desligado por padrão** e só roda com `--brew-autoremove` — ele pode desinstalar fórmulas agora consideradas dependências sem uso e quebrar ferramentas instaladas globalmente. Veja [Recuperação](/recovery).

### Seção 4 — Limpeza do Docker {#section-4--docker-prune}

Limpa contêineres, imagens, redes e cache de compilação sem uso. Os volumes são preservados por padrão. Uma pergunta à parte, só no modo interativo e com `yes` digitado, oferece limpar os volumes sem uso; eles podem conter a única cópia de um banco de dados. O modo em lote pula a limpeza de volumes. O daemon do Docker precisa estar em execução.

### Seção 5 — Caches do usuário {#section-5--user-caches}

Varre `~/Library/Caches`, opcionalmente `~/Library/Saved Application State` (sim por padrão, com confirmação à parte) e `~/Library/Logs/DiagnosticReports`.

**Sempre preservados:** entradas da Apple (`com.apple.*`), todos os navegadores compatíveis, gerenciadores de senhas (1Password, Bitwarden, KeePassXC) e `Caches/node` — excluir este último quebraria todo yarn ou pnpm fixado pelo corepack.

Limpar o Saved Application State faz os apps deixarem de reabrir as janelas que você tinha abertas. É o comportamento esperado, não uma falha.

### Seção 6 — Caches do sistema {#section-6}

Varre as entradas que não são da Apple em `/Library/Caches`. Os caches da Apple são preservados. **Exige sudo** — o pedido de sudo é a confirmação. Com a barreira das seções profundas.

### Seção 7 — Registros {#section-7--logs}

Limpa arquivos de registro do usuário e do sistema, com limites de idade diferentes por local. Só saem arquivos antigos. O sudo é necessário para a parte do sistema.

### Seção 8 — Arquivos temporários {#section-8--temp-files}

Só arquivos comuns seus, do primeiro nível, com pelo menos dois dias, em `$TMPDIR` e `/private/tmp`. Entradas dentro de subpastas e `~/tmp` ficam em paz.

### Seção 9 — Caches de atualização {#section-9--update-caches}

Caches de atualizações baixadas do macOS. Exige sudo.

### Seção 19 — Caches de navegadores {#section-19--browser-caches}

Limpa os caches HTTP e de código em **todos os perfis**, não só em `Default`.

**Família Chromium:** Chrome, Chrome Canary, Brave, Edge, Vivaldi, Chromium, Opera, Opera GX, DuckDuckGo, Arc. Só estas subpastas são tocadas: `Cache`, `Code Cache`, `GPUCache`, `DawnGraphiteCache`, `DawnWebGPUCache`, `Service Worker/CacheStorage`, `Service Worker/ScriptCache`.

**Família Firefox:** Firefox, Developer Edition, Nightly, LibreWolf, Floorp, Zen — a entrada de cache do primeiro nível e o `cache2` de cada perfil.

**Dados do perfil, histórico, logins, favoritos e extensões ficam intactos.** O Safari é só orientação: o macleanup diz para você limpá-lo pelo menu do próprio Safari.

Espere páginas mais lentas até os caches se refazerem e, talvez, ter de entrar de novo em alguns sites.

### Seção 20 — Redefinição de DNS / mDNS {#section-20--dns--mdns-reset}

`dscacheutil -flushcache`, `killall -HUP mDNSResponder` e `ipconfig set en0 DHCP` quando `en0` existe. Tudo com sudo. Não envolve dados do usuário.

### Seção 22 — Liberação de espaço purgável {#section-22--purgeable-space-trigger}

Pede ao macOS que recupere espaço purgável. É o macOS que decide o que purgar de fato.

### Seção 27 — Manutenção da interface do macOS {#section-27--macos-ui-maintenance}

Limpa o cache de miniaturas do QuickLook e os caches de fontes. Sudo só para a limpeza opcional das fontes de todo o sistema. Só pelo menu / `--only` — nunca em `--all`.

## Seções destrutivas {#destructive-sections}

### Seção 10 — Esvaziar o Lixo {#section-10--empty-trash}

Conta e depois esvazia `~/.Trash` após uma confirmação explícita, e em seguida o lixo do usuário em cada volume **externo** montado — cada um com sua própria confirmação e seu tamanho. O volume de inicialização e as montagens somente leitura são pulados.

:::danger[Isto é irreversível]
Esvaziar o Lixo também elimina a chance de recuperar o que as seções 12, 21 e 24 puseram lá antes, na mesma sessão.

A seção 10 não está em `--all` nem em `minimal`. Para uma execução sem supervisão, selecione-a explicitamente e passe `--yes` e `--i-understand-deep`.
:::

### Seção 11 — Capturas locais do Time Machine {#section-11--time-machine-local-snapshots}

Lista as capturas APFS locais com `tmutil listlocalsnapshots /` e exclui as que você confirmar. Exige sudo. Com a barreira das seções profundas.

Essas capturas são os seus pontos locais de retorno; excluí-las tira a possibilidade de restaurar mudanças locais recentes. O APFS pode não informar o espaço liberado na hora — ele recupera aos poucos, então um `df -h /` sem mudança é esperado.

### Seção 12 — Restos de apps {#section-12--orphaned-app-data}

Procura em `~/Library` dados de aplicativos cujo app não está mais instalado e oferece movê-los para o Lixo. Interativa. Se o Finder não consegue mover, os dados ficam no lugar.

Sujeita à [regra das duas condições](/before-you-run/safety-model#the-two-condition-rule): um item só é oferecido quando não corresponde a nenhum app instalado **e** não é tocado há pelo menos `--idle-days` dias. Ainda assim, é você quem seleciona.

“Resto” é uma heurística. Confira a lista em vez de confirmar às cegas.

### Seção 13 — Manutenção do sistema (`periodic`) {#section-13--system-maintenance-periodic}

Executa a manutenção `periodic` do próprio macOS — principalmente a rotação de registros. Exige sudo. Saiu do lote seguro de `--all` na 4.5.0, porque rodar manutenção do sistema com privilégios e sem supervisão é diferente de limpar um cache.

### Seção 14 — Cache profundo `/private/var/folders` {#section-14}

Apaga o cache profundo por usuário. **Exige reiniciar depois** — o macOS se comporta de forma estranha até você reiniciar, porque processos em execução mantêm esse estado aberto.

A barreira mais forte da ferramenta: sudo, um **`yes` digitado** (não só `y`), nunca em `--all`, e `--i-understand-deep` para rodar sem supervisão.

### Seção 16 — Backups de dispositivos iOS / iPadOS {#section-16--ios--ipados-device-backups}

Lista os backups de dispositivos para você revisar um a um e exclui os que confirmar.

Aqui, `--idle-days` só **destaca** com a marca `[idle ≥Nd]` — não há barreira de exclusão, e a seção exclui qualquer backup que você confirmar, recente ou não. O backup de um dispositivo pode ser a única cópia dos dados de um telefone.

### Seção 17 — Arquivamentos do Xcode {#section-17--xcode-archives}

Revisão e exclusão por arquivamento. `--idle-days` só destaca, como na seção 16.

Os arquivamentos guardam os dSYMs necessários para simbolizar relatórios de falhas de versões que você já distribuiu. Excluir o arquivamento de uma versão lançada significa não conseguir mais simbolizar as falhas dela.

### Seção 21 — Apps sem uso há N+ dias {#section-21}

Encontra aplicativos parados há pelo menos `--threshold` dias (padrão: 100) e oferece revisão ou desinstalação em lote, com seleção múltipla.

Uma desinstalação move o app para o **Lixo** e remove os dados associados conhecidos — suporte do app, caches, preferências, contêineres e Group Containers. É isso que a torna uma desinstalação de verdade, e também significa que os dados locais do app vão junto. Exporte antes o que você precisar do contêiner de um app.

A detecção usa cinco sinais e **pula qualquer app sem um sinal utilizável**: marca de menos de propósito.

Com a barreira das seções profundas. `--only 21 --yes --i-understand-deep` desinstala todos os apps parados sem nenhuma outra pergunta.

### Seção 23 — Restos antigos de compilação {#section-23}

Varre suas pastas de análise em busca de pastas de compilação — `node_modules`, `vendor`, `dist`, `.next`, `target`, `Pods` e similares — não tocadas há pelo menos `--stale-build-days` dias (na falta dela, `--idle-days`; padrão: 100).

**Excluídas de forma permanente, não movidas para o Lixo.** Em princípio dá para reinstalar, mas só enquanto o lockfile resolver e o registro ainda tiver aquelas versões.

Duas proteções, ambas criadas depois do incidente da v4.3.0:

- Uma lista fixa, `CRITICAL_HOME_DIRS`. A seção 23 se recusa a entrar em `~/.bun`, `~/.pnpm-store`, `~/.local/share/pnpm`, `~/.npm-packages`, `~/.volta` e similares, quaisquer que sejam as datas.
- **Nada de passar em silêncio para `$HOME`.** Se nenhuma pasta de desenvolvimento comum existe e `--scan-roots` não foi passada, ela termina com erro e pede as pastas.

Proteja outras pastas com `--exclude-path`, que pode ser repetida.

### Seção 24 — Arquivos grandes e antigos {#section-24--large-stale-files}

Encontra arquivos com pelo menos `--large-file-size-gb` GB (padrão: 1) cujos atime **e** mtime têm pelo menos `--large-file-days` dias (padrão: 100) e move os que você confirmar para o **Lixo**. Com a barreira das seções profundas.

Como as duas datas contam, um arquivo grande que você só abriu há pouco não é marcado. Se você esperava ver um arquivo e ele não apareceu, é por isso — reduza o limite ou use a seção 18, que não tem filtro de idade.

## Seleção múltipla interativa {#interactive-multi-select}

Quando uma seção pergunta **“Select items (1..N)”**:

| Você digita | Significa |
|---|---|
| `all` ou `a` | Todos os itens |
| `none` ou nada | Nada |
| `1,3,5-7,12` | Itens 1, 3, 5, 6, 7, 12 |
| `7-3` | Intervalo invertido — corrigido para 3..7 |

O que estiver fora do intervalo ou não fizer sentido é ignorado em silêncio.

## A seguir {#next}

- [Referência da CLI](/reference/cli) — as opções que ajustam estas seções.
- [Perfis](/reference/profiles) — quais seções cada conjunto executa.
- [Modelo de segurança](/before-you-run/safety-model) — as barreiras em detalhe.
