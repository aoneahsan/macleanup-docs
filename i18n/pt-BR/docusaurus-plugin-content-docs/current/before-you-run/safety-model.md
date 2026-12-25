---
title: "Modelo de segurança: o que o macleanup garante"
description: "As seis regras que impedem o macleanup de excluir mais do que você escolheu: as duas condições, a barreira das seções profundas, o sudo e onde elas param."
topics: [safety, design, sudo, confirmation, macos]
sidebar_position: 3
sidebar_label: "Modelo de segurança"
keywords: [macleanup safety, is macleanup safe, i-understand-deep, two condition rule]
---

# Modelo de segurança

**O macleanup é seguro por padrão e, ainda assim, é uma ferramenta que executa `rm -rf` e `sudo` na sua máquina.** As duas metades dessa frase são verdadeiras e nenhuma anula a outra. Esta página diz exatamente o que o projeto garante, onde a garantia termina e onde começa o seu julgamento.

## As seis regras {#the-six-rules}

### 1. Operações destrutivas confirmam antes de rodar {#1-destructive-operations-confirm-before-running}

Toda seção destrutiva pergunta `[y/N]` antes de agir. `--yes` confirma essas perguntas automaticamente; o `yes` digitado da seção 14 é independente e não é afetado por `--yes`.

### 2. `--dry-run` nunca exclui nada {#2---dry-run-never-deletes-anything}

Toda chamada destrutiva passa por uma função que não faz nada no modo de simulação. Veja [Prévia com `--dry-run`](/before-you-run/dry-run).

### 3. Dados de apps e apps são movidos para o Lixo {#3-app-data-and-apps-are-moved-to-the-trash}

As seções 12 e 21 usam o Finder para mover restos de apps e aplicativos para o Lixo, então dá para recuperá-los até ele ser esvaziado. A seção 24 faz o mesmo com arquivos grandes e antigos. Se o Finder falhar, o item afetado fica no lugar.

### 4. Seções com sudo são puladas, nunca contornadas em silêncio {#4-sudo-sections-are-skipped-never-silently-bypassed}

As seções que precisam de root pedem `sudo`. Se o sudo não estiver disponível — ou se você passou `--no-sudo` — a seção é **pulada e informada**, nunca executada pela metade. Seções que exigem sudo: 6, 7 (registros do sistema), 9 (atualizações do sistema), 11, 13, 14, 20, 25 (LaunchAgents do sistema) e 27 (só a limpeza opcional do cache de fontes do sistema).

### 5. As seções mais profundas nunca rodam sem supervisão por acidente {#5-the-deepest-sections-never-run-unattended-by-accident}

Seis seções têm barreira: **6** (caches do sistema como root), **10** (esvaziar o Lixo), **11** (capturas do Time Machine), **14** (limpeza de `/private/var/folders`), **21** (desinstalação de apps) e **24** (arquivos grandes e antigos → Lixo).

- Elas **nunca** fazem parte de `--all` — nem mesmo de `--all --yes`.
- Para executar uma delas sem supervisão com `--only` ou `--profile`, você precisa de **`--i-understand-deep` além de `--yes`**. `--yes` sozinho é recusado, com um aviso, e a seção é pulada.
- As prévias com `--dry-run` são sempre permitidas: não excluem nada, embora os registros e relatórios normais possam ser gravados em disco.
- A seção 14 exige também um `yes` digitado.

A barreira existe para que um caractere errado no número de uma seção não dispare uma operação irreversível.

### 6. Toda execução é registrada {#6-every-run-is-logged}

Um registro com data fica em `~/.macleanup/logs/`, e as seções que produzem listas gravam relatórios `.txt` com data em `~/.macleanup/reports/`. Os dois ficam na sua pasta pessoal, fora de qualquer cache do npx, e continuam lá depois de cada execução. Veja [Registros e relatórios](/reference/reports-and-logs).

## A regra das duas condições {#the-two-condition-rule}

Introduzida na 4.3.3, ela rege a escolha de candidatos em quatro seções que podem remover dados que não são cache: **12** (restos de apps), **21** (apps parados), **23** (restos antigos de compilação) e **24** (arquivos grandes sem uso).

Um item só entra quando **as duas** valem:

1. **Não está em uso por nenhum software ou ferramenta instalada.** Quem decide isso é a detecção de cada seção — nenhum app instalado correspondente, no caso de restos; nenhum sinal de último uso e sem estar em execução, no caso de um app parado.
2. **Atinge o limite de idade da seção** — `--idle-days` para a 12 e a 23, `--threshold` para a 21 ou `--large-file-days` para a 24. O padrão de todas é 100 dias. As seções 12, 23 e 24 conferem `atime` e `mtime`; a seção 21 usa os sinais disponíveis de último uso do app e pula apps sem um sinal utilizável.

É a condição 2 que faz a regra funcionar na prática. Um `node_modules` que o seu editor lê para o autocompletar mantém uma data de acesso recente e sobrevive. Uma distribuição do Gradle que você usa todo mês sobrevive. Reduzir um limite de idade amplia a lista de candidatos; confira a lista antes de confirmar uma exclusão.

:::note[As seções 16 e 17 são diferentes]
Para backups do iOS (16) e arquivamentos do Xcode (17), `--idle-days` só **destaca** os itens parados com uma marca `[idle ≥Nd]`. Não há barreira automática de exclusão — as duas são apenas interativas e excluem qualquer item que você confirmar, recente ou não.
:::

## Detecção de apps parados, e por que ela marca de menos {#idle-app-detection-and-why-it-under-flags}

A seção 21 decide que um app está parado com cinco sinais, nesta ordem de prioridade: `kMDItemLastUsedDate` do Spotlight, mtime do Saved Application State, mtime do Container, mtime do plist de preferências e `kMDItemUseCount` do Spotlight.

**Um app sem nenhum sinal utilizável é pulado.** A ferramenta marca de menos de propósito: deixar passar um app antigo custa pouco, desinstalar um app necessário não.

## A lista de proteção da seção 23 {#the-section-23-allowlist}

`CRITICAL_HOME_DIRS` é uma lista fixa de recusa. A seção 23 não entra em pastas de gerenciadores de ferramentas como `~/.bun`, `~/.pnpm-store`, `~/.local/share/pnpm`, `~/.npm-packages` e `~/.volta`, por mais antigo que o conteúdo pareça.

A seção 23 também **se recusa a analisar sem pastas definidas**. Se nenhuma das pastas de desenvolvimento comuns existir (`~/Projects`, `~/Code`, `~/Developer`, `~/dev`, `~/repos`, `~/work`, `~/Documents`, `~/Desktop`, `~/Downloads`) e você não passou `--scan-roots`, ela termina com erro e pede uma pasta, em vez de analisar toda a sua pasta pessoal.

As duas proteções existem porque a v4.3.0 não as tinha e quebrou ferramentas globais das pessoas. Esse incidente, e como se recuperar dele, está documentado por inteiro em [Recuperação](/recovery). É o argumento mais forte deste site para rodar `--dry-run` primeiro.

Acrescente suas próprias pastas protegidas com `--exclude-path`, que pode ser repetida:

```bash
npx macleanup --only 23 \
  --exclude-path "$HOME/Code/active-project" \
  --exclude-path "$HOME/Code/client-work" --dry-run
```

## Níveis de confirmação, do mais fraco ao mais forte {#confirmation-levels-from-weakest-to-strongest}

| Nível | Onde | O que dispensa |
|---|---|---|
| Pergunta da seção no modo em lote | A maioria das seções destrutivas | `--yes` |
| Seleção interativa por item | Seções 12, 16, 17, 21, 23, 24 | Executar a seção no modo em lote |
| Barreira das seções profundas | Seções 6, 10, 11, 14, 21, 24 | `--yes` **e** `--i-understand-deep` juntos |
| `yes` digitado | Seção 14 | Nada — é sempre exigido |

## Privacidade: sem telemetria {#privacy-no-telemetry}

O script **não faz chamadas de rede por padrão**. O iniciador em Node só abre o bash — sem análise de uso, sem relatório de falhas, sem contato com a origem. Registros e relatórios nunca saem de `~/.macleanup/`.

A única exceção é opcional: `--check-update` faz um só `GET` sem autenticação para `https://registry.npmjs.org/macleanup/latest` para comparar versões. Não envia caminhos nem relatórios da limpeza. O npm ainda recebe os dados comuns de uma requisição, como o seu endereço IP. A verificação expira em segundos e nunca bloqueia a execução. `--feedback` e `--report-issue` abrem seu programa de e-mail ou uma issue pré-preenchida no GitHub para **você** revisar e enviar — nada é enviado automaticamente.

## Onde as garantias param {#where-the-guarantees-stop}

As regras acima limitam o que o macleanup faz. Elas não limitam as consequências de uma limpeza que você pediu:

- **Não há como desfazer.** Nenhum ponto de restauração, nenhum registro de transações, nenhum `macleanup --undo`. O Lixo é a única segunda chance embutida, e só para as seções 12, 21 e 24.
- **Excluir o arquivo certo na hora errada ainda dói.** Um `node_modules` antigo só pode ser reinstalado enquanto o lockfile resolver e o registro do npm ainda tiver aquelas versões.
- **Heurística é heurística.** “Resto”, “parado” e “antigo” são palpites informados sobre a sua intenção. Confira as listas interativas.
- **`--yes` passa o julgamento para você.** É a opção certa para uma tarefa do cron que você já validou com `--dry-run`, e a errada para um comando que está testando pela primeira vez.
- **Apps de terceiros podem esconder dados em qualquer lugar.** Uma desinstalação remove os locais conhecidos, não todos os locais.

**Faça backup antes de rodar qualquer ferramenta de limpeza.** Uma captura fixada do Time Machine ou um `tmutil snapshot` é a última linha de defesa que funciona de verdade.

## A seguir {#next}

- [O que é excluído](/before-you-run/what-gets-deleted) — o inventário completo, por nível.
- [As 28 seções](/reference/sections) — confirmações e uso de sudo em cada seção.
- [Recuperação](/recovery) — como restaurar ferramentas depois do bug da seção 23 na v4.3.0.
