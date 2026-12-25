---
title: "O app de desktop do macleanup"
description: "O que o app do macleanup para Mac soma à linha de comando: o mesmo script, um medidor de disco, a lista da simulação, recibos, apps e os dois domínios do launchd."
topics: [desktop-app, macos, overview]
sidebar_position: 1
sidebar_label: "Visão geral"
keywords: [macleanup app, macleanup desktop app, macleanup mac app, macos cleanup app, dry-run ledger]
---

# O app de desktop do macleanup

**O app de desktop do macleanup executa o mesmo script do macleanup no seu Mac, em uma janela.** Cada seção, perfil e regra de segurança é o mesmo da linha de comando. O app torna cada passo visível: o que uma execução tocaria antes de começar e o que ela fez depois de terminar.

:::info[Situação do lançamento]
O app de desktop foi lançado com o macleanup 5.2.0, em 30 de outubro de 2026. Baixe na [página de download](https://macleanup.aoneahsan.com/download). A linha de comando funciona com ou sem ele.
:::

## O que a janela acrescenta {#what-it-adds}

| Tela | O que mostra |
|---|---|
| Medidor de disco | Espaço usado, purgável, retido por capturas e livre, para você ver por que excluir arquivos nem sempre libera espaço |
| Lista da simulação | Cada caminho e tamanho antes de uma execução. As linhas que podem ser a única cópia de algum dado pedem uma escolha: manter, arquivar ou excluir |
| Recibo | Seções tentadas, concluídas, puladas e com falha, contadas separadamente, com o espaço livre antes e depois |
| Apps e restos | Pacotes de apps, pastas de suporte, contêineres e auxiliares, com os itens protegidos explicados |
| Itens de inicialização | Os agentes da sua conta ao lado dos daemons do sistema e dos serviços root do Homebrew — os dois domínios do launchd |

A lista e o recibo vêm do [fluxo de eventos JSON](/reference/json-events) que o script grava. Uma linha marcada como possivelmente única é um evento `item` com `unique: true`. Os arquivos compactados são gravados em `~/.macleanup/archives/`, a mesma pasta que [`--archive-path`](/reference/cli#archive-path) usa.

## Mesmo script, mesma segurança {#same-script}

- **Primeiro a prévia.** Uma prévia não muda nenhum arquivo. Leia a lista e depois decida.
- **Os mesmos limites de recuperação.** O que foi movido para o Lixo pode voltar até você esvaziá-lo; as seções permanentes precisam do seu próprio backup. O inventário completo está em [O que é excluído](/before-you-run/what-gets-deleted).
- **O mesmo cuidado com a senha.** As seções que precisam da senha de administrador a pedem por `MACLEANUP_ASKPASS`, o auxiliar que o app fornece.
- **Um só histórico.** O app e `npx macleanup` compartilham `~/.macleanup/`, então registros, relatórios e recibos dos dois ficam no mesmo lugar.

Prefere a linha de comando? Nada muda para `npx macleanup`. Ele continua com licença MIT e sem limite de execuções.

## Nesta parte {#in-this-section}

- [Instalação e primeira abertura](/desktop-app/install) — Gatekeeper, Acesso Total ao Disco, atualizações.
- [Planos e cota](/desktop-app/plans) — o que Free, Pro e Team incluem.
- [Privacidade no app](/desktop-app/privacy) — o que fica no seu Mac e o que é sincronizado.
- [Atalhos de teclado](/desktop-app/keyboard-shortcuts) — os seis que você pode mudar e os do menu do Mac.
