---
title: "Recuperar arquivos depois de usar o macleanup"
description: "O que fazer quando uma limpeza removeu algo de que você precisava, com os comandos exatos para restaurar ferramentas globais quebradas pelo bug da seção 23 na v4.3.0."
topics: [recovery, incident, restore, 4.3.0, safety]
sidebar_position: 2
sidebar_label: "Recuperação"
keywords: [macleanup broke my tools, restore bun pnpm after cleanup, macleanup 4.3.0 bug, brew autoremove undo]
---

# Recuperação

**O macleanup não tem como desfazer.** O Lixo é a única segunda chance embutida e só cobre as seções 12, 21 e 24. Todo o resto volta de um backup ou de uma reinstalação.

Esta página cobre os caminhos gerais de recuperação e, depois, o incidente específico da v4.3.0 que deu à seção 23 as proteções dela.

## Primeiro: confira o Lixo {#first-check-the-trash}

As seções 12 (restos de apps), 21 (desinstalação de apps) e 24 (arquivos grandes e antigos) **movem** os itens em vez de excluí-los. Se você não esvaziou o Lixo — nem pela seção 10, na mesma sessão —, abra-o e coloque-os de volta:

```bash
open ~/.Trash
```

No Finder, clique com o botão direito em um item e escolha **Colocar de Volta** para restaurá-lo ao local original.

:::warning[A permissão do Finder importa]
Esvaziar o Lixo acaba com a recuperação. Se o macOS negar o acesso de Automação ao Finder, as seções 12, 21 e 24 deixam os itens no lugar e avisam; não passam para a exclusão direta. Veja [Solução de problemas](/troubleshooting).
:::

## Depois: confira suas capturas {#then-check-your-snapshots}

Se você criou uma captura antes de executar — é por isso que a documentação insiste nisso —, pode navegar nela:

```bash
tmutil listlocalsnapshots /
```

Restaure pela interface do Time Machine ou monte a captura para copiar arquivos individuais.

Se você executou a seção 11, as capturas locais foram excluídas, e este caminho está fechado.

## O que é mesmo irrecuperável {#what-is-genuinely-unrecoverable}

Dito com honestidade, porque saber cedo poupa o tempo de procurar uma opção que não existe:

| Removido por | Recuperável? |
|---|---|
| Seção 10 — Lixo esvaziado | Não. Só com backup |
| Seção 11 — capturas locais do Time Machine | Não |
| Seção 14 — `/private/var/folders` | Não, e é temporário por natureza. Reinicie |
| Seção 16 — backups de dispositivos iOS | Não. Faça outro backup do dispositivo, se ainda o tiver |
| Seção 17 — arquivamentos do Xcode | Não. As falhas de uma versão distribuída não podem mais ser simbolizadas |
| Seção 23 — pastas de compilação | Só reinstalando, e só enquanto o lockfile resolver |
| Seções 1–9, 19, 27 — caches e registros | Nada a recuperar; eles se refazem |

## O incidente da seção 23 na v4.3.0 {#the-430-incident}

**A v4.3.0 tinha um bug que quebrou ferramentas de desenvolvimento instaladas globalmente.** A seção 23 podia entrar nas pastas de gerenciadores de ferramentas — `~/.bun`, `~/.pnpm-store`, `~/.local/share/pnpm`, `~/.npm-packages`, `~/.volta` — e remover pastas do tipo `node_modules` dentro delas.

**Corrigido na 4.3.1** pela lista `CRITICAL_HOME_DIRS`, que faz a seção 23 se recusar a entrar nesses caminhos quaisquer que sejam as datas, e pela remoção da passagem silenciosa para `$HOME`: agora a seção termina com erro e pede `--scan-roots` em vez de analisar toda a sua pasta pessoal.

Você foi afetado se executou a 4.3.0 com `--scan-roots $HOME`, ou uma 4.3.0 que passou sozinha para `$HOME`, e suas ferramentas globais pararam de funcionar depois.

### Restaurar as ferramentas mais comuns {#restoring-the-common-toolchains}

```bash
# bun — uma linha de curl o reinstala sem deixar restos
curl -fsSL https://bun.sh/install | bash

# pnpm — o corepack vem com o Node 16+, nada mais a instalar
corepack enable
corepack prepare pnpm@latest --activate
# depois reinstale seus pacotes globais do pnpm, por exemplo:
pnpm add -g typescript ts-node prettier eslint

# yarn — o mesmo caminho pelo corepack
corepack prepare yarn@stable --activate

# nvm + Node — se ~/.nvm sobreviveu, basta recarregá-lo
source "$HOME/.nvm/nvm.sh"
nvm use --lts

# pacotes globais do npm — reinstale a partir de um npm-shrinkwrap recente, se tiver
# um; senão, liste-os à mão
npm install -g typescript prettier serve

# Volta, asdf, fnm, Deno, rbenv, pyenv, rustup — execute de novo os instaladores deles
curl https://get.volta.sh | bash
curl https://raw.githubusercontent.com/asdf-vm/asdf/master/bin/install | sh
curl -fsSL https://fnm.vercel.app/install | bash
curl -fsSL https://deno.land/install.sh | sh
```

### Se `brew autoremove` desinstalou uma fórmula {#if-brew-autoremove-uninstalled-a-formula}

Isso aconteceu quando a 4.3.0 rodou no modo `--all` e uma dependência de alguma ferramenta sua foi considerada “não mais necessária” — na prática, `node`, `python` ou `openssl`, o que quebra em silêncio tudo o que foi construído sobre elas.

```bash
brew log                                    # fórmulas desinstaladas há pouco
brew install node python openssl            # reinstale o que você ainda quer
```

**`brew autoremove` é opcional desde a 4.3.1**, com [`--brew-autoremove`](/reference/cli#brew-autoremove). Não faz parte do fluxo padrão.

### Por que isso importa além da 4.3.0 {#why-this-matters-beyond-430}

O incidente é o argumento prático mais forte para os hábitos que esta documentação repete sempre:

- **Veja a prévia com `--dry-run` antes de qualquer execução real.** Os caminhos errados teriam aparecido em uma prévia.
- **Dê à seção 23 um `--scan-roots` explícito.** Nunca deixe uma seção de análise adivinhar onde fica o seu código.
- **Proteja o trabalho em andamento com `--exclude-path`.** Pode ser repetida e custa uma só opção.

## Se as dependências de um projeto foram removidas {#if-a-projects-dependencies-were-removed}

A seção 23 exclui pastas de compilação, não código-fonte. Seu código e o lockfile estão intactos, então reinstale:

```bash
cd ~/path/to/project
npm ci            # ou: yarn install --immutable / pnpm install --frozen-lockfile
```

Isso funciona enquanto o lockfile resolver e o registro ainda tiver aquelas versões. Um registro privado a que você perdeu o acesso ou uma versão retirada não voltam — é por isso que a seção 23 é classificada como exclusão permanente em [O que é excluído](/before-you-run/what-gets-deleted).

## Evitar a próxima {#preventing-the-next-one}

```bash
# Crie uma captura antes de uma execução grande
tmutil snapshot

# Veja a prévia de tudo, sempre
macleanup --profile deep --dry-run

# Seja explícito com as pastas de análise e proteja o que está em uso
macleanup --only 23 \
  --scan-roots "$HOME/Code:$HOME/repos" \
  --exclude-path "$HOME/Code/active-client" --dry-run

# Mantenha limites conservadores em ~/.macleanuprc
```

## Relatar um bug de perda de dados {#reporting-a-data-loss-bug}

Se o macleanup removeu algo que não deveria, vale a pena relatar — a lista `CRITICAL_HOME_DIRS` existe porque alguém relatou exatamente isso.

```bash
macleanup --report-issue
```

Para qualquer coisa ligada à segurança — acesso a caminhos indevidos, um `rm -rf` não intencional, uma situação de vazamento de dados —, escreva em particular para **aoneahsan@gmail.com** em vez de abrir uma issue pública.

## A seguir {#next}

- [Solução de problemas](/troubleshooting) — do sintoma à solução, para o que não é perda de dados.
- [Modelo de segurança](/before-you-run/safety-model) — as proteções criadas depois deste incidente.
- [O que é excluído](/before-you-run/what-gets-deleted) — o que tem volta e o que não tem.
