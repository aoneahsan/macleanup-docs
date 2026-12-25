---
title: "Introdução ao manual do macleanup"
sidebar_label: "Introdução"
description: "O macleanup é uma ferramenta de limpeza para macOS que remove caches, registros, compilações antigas e apps sem uso em 28 seções, com simulação de verdade."
topics: [macleanup, macos, cleanup, cli, overview]
sidebar_position: 1
slug: /intro
keywords: [macleanup, mac cleanup, macos disk space, clear cache mac, cleanup cli]
---

# Introdução

**O macleanup é uma ferramenta de linha de comando para limpeza e manutenção do macOS que exclui arquivos da sua máquina para recuperar espaço em disco.** Ele vem como um só script bash com vinte e oito seções numeradas — caches de desenvolvimento, caches de navegadores, registros do sistema e do usuário, arquivos temporários, restos de apps, restos antigos de compilação, arquivos grandes sem uso, apps parados e vários relatórios somente leitura. Você escolhe quais seções rodam; cada seção destrutiva pergunta antes de agir, por padrão, e `--dry-run` mostra a limpeza planejada sem excluir arquivos. Ela ainda grava o registro normal da execução, a menos que você escolha outro local para os registros.

Tem licença MIT, não faz chamadas de rede além de uma verificação de versão opcional e só precisa do macOS 11+ e do bash 3.2+.

O [app de desktop do macleanup](/desktop-app/overview), lançado com a versão 5.2.0, executa o mesmo script em uma janela. A linha de comando funciona com ou sem ele.

:::danger[Esta ferramenta exclui arquivos]
Excluir é o propósito da ferramenta, e a maior parte **não tem volta**. Muitos caches se refazem, mas os registros podem fazer falta em um diagnóstico. Um `node_modules` excluído, um arquivamento do Xcode apagado ou um Lixo esvaziado podem exigir um backup para serem recuperados.

Antes da sua primeira execução real: leia [O que é excluído](/before-you-run/what-gets-deleted) e depois veja a prévia com [`--dry-run`](/before-you-run/dry-run). Confira os caminhos listados e a forma de recuperação antes de confirmar uma seção destrutiva.
:::

## A versão de trinta segundos {#the-thirty-second-version}

```bash
# 1. Veja o que uma limpeza do lote seguro removeria — não exclui nada.
npx macleanup --dry-run --all

# 2. Liste todas as seções para saber o que os números significam.
npx macleanup --list

# 3. Execute no modo interativo e escolha uma seção por vez.
npx macleanup
```

Não é preciso instalar nada à parte — o `npx` baixa e executa o pacote. O npm pode manter o cache do download. Seus registros e relatórios são gravados em `~/.macleanup/` e continuam lá depois de cada execução.

## No que ele é bom {#what-it-is-good-at}

| Tarefa | Como o macleanup faz |
|---|---|
| Recuperar espaço usado pelo desenvolvimento | As seções 1–4 cobrem Xcode, Gradle/Android, gerenciadores de pacotes e Docker; a seção 23 varre os `node_modules` antigos e similares |
| Esvaziar caches sem perder ajustes | Os caches dos navegadores são limpos por perfil; favoritos, histórico e senhas não são tocados |
| Desinstalar um app por completo | A seção 21 move o app para o Lixo e remove os dados associados conhecidos, inclusive os Group Containers |
| Examinar antes de decidir | As seções 0, 15, 18 e 26 só produzem relatórios; a seção 25 relata itens de inicialização antigos no modo em lote, a menos que as duas opções de remoção estejam presentes |
| Limpezas repetíveis por script | `--only`, `--profile`, `--yes`, `--quiet` e `--json` o deixam pronto para cron e CI |

## O que ele não é {#what-it-is-not}

Aqui a honestidade importa mais do que na maioria das ferramentas, porque o erro custa dados perdidos:

- **Não é uma ferramenta de backup e não cria pontos de restauração.** Tenha um backup externo verificado antes de uma execução grande. Uma captura local do Time Machine pode ajudar em algumas recuperações, mas não substitui um backup separado.
- **Não dá para desfazer.** Não existe `macleanup --undo`. Os itens movidos pelas seções 12, 21 e 24 podem ser restaurados do Lixo até ele ser esvaziado; os itens excluídos direto precisam do seu próprio backup.
- **Não é uma ferramenta para Linux.** Ele lê caminhos específicos do macOS e chama `tmutil`, `xcrun`, `dscacheutil`, `launchctl` e `osascript`. Não há versão para Linux, e ele se recusa a iniciar em uma plataforma que não seja Darwin.
- **Ele não conhece a estrutura dos seus projetos.** A seção 23 exclui pastas de compilação que parecem antigas pela data. Se uma pasta importa para você e faz meses que não a abre, proteja-a com `--exclude-path`.
- **Ele não garante que a desinstalação de um app seja completa.** Remove os locais associados conhecidos de um app; se o desenvolvedor espalhou arquivos em outros lugares, o macleanup não tem como saber.

## Como as peças se encaixam {#how-the-pieces-fit-together}

```mermaid
flowchart LR
  A["Você escolhe as seções<br/>menu · --only · --profile · --all"] --> B{"--dry-run?"}
  B -- yes --> C["Mostra o que seria removido<br/>estima o espaço liberado<br/>não exclui nada"]
  B -- no --> D{"Seção destrutiva?"}
  D -- no --> E["Executa o relatório<br/>grava .txt em ~/.macleanup/reports/"]
  D -- yes --> F{"Confirmado?<br/>pergunta · --yes · --i-understand-deep"}
  F -- no --> G["Pula a seção"]
  F -- yes --> H["Exclui · ou move para o Lixo<br/>registra em ~/.macleanup/logs/"]
```

## Para onde ir agora {#where-to-go-next}

| Você quer | Leia |
|---|---|
| Saber exatamente o que desaparece | [O que é excluído](/before-you-run/what-gets-deleted) |
| Ver a prévia de uma execução com segurança | [Prévia com `--dry-run`](/before-you-run/dry-run) |
| Entender as garantias | [Modelo de segurança](/before-you-run/safety-model) |
| Instalar | [Instalação](/getting-started/installation) |
| Fazer uma primeira sessão passo a passo | [Sua primeira execução](/getting-started/first-run) |
| Consultar uma opção | [Referência da CLI](/reference/cli) |
| Consultar o número de uma seção | [As 28 seções](/reference/sections) |
| Copiar um comando pronto | [Receitas](/recipes) |
| Usar o app de desktop | [App de desktop](/desktop-app/overview) |
| Consertar algo que deu errado | [Solução de problemas](/troubleshooting) · [Recuperação](/recovery) |

## Dados do projeto {#project-facts}

| | |
|---|---|
| Pacote | [`macleanup` no npm](https://www.npmjs.com/package/macleanup) — versão documentada atual: **5.3.2** |
| Comando instalado | `macleanup` |
| Código-fonte | [github.com/aoneahsan/macleanup](https://github.com/aoneahsan/macleanup) |
| Requisitos | macOS 11+, bash 3.2+; Node só se você usar `npx` ou uma instalação global pelo npm |
| Licença | MIT — use, modifique, redistribua, venda; sem garantia, sem responsabilidade |
| Mantido por | [A equipe do macleanup](/about-the-author) |
