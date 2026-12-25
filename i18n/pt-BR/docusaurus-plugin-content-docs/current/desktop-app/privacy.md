---
title: "Privacidade no app de desktop"
description: "O que o app do macleanup para Mac mantém no seu Mac e o que sincroniza: caminhos de arquivos nunca saem dele, e a conta sincroniza só números de seções, tamanhos e estados."
topics: [desktop-app, privacy, sync]
sidebar_position: 5
sidebar_label: "Privacidade no app"
keywords: [macleanup privacy, macleanup telemetry, macleanup sync, macleanup data, macleanup account]
---

# Privacidade no app de desktop

**Os caminhos dos arquivos nunca saem do seu Mac.** O app lê pastas no seu Mac para medi-las, mostra o resultado a você e não envia essas informações a lugar nenhum. Ele conta quais telas são abertas e quais ações são executadas, com o Google Analytics e o Amplitude; uma contagem nunca leva um caminho, um nome de arquivo ou o seu e-mail. Ele não grava a sua tela. A única promoção aqui é de outros produtos de quem faz o macleanup. Nenhuma rede de anúncios é usada. A linha de comando não conta nada.

## No seu Mac {#on-your-mac}

Registros, relatórios, recibos e arquivos compactados são gravados em `~/.macleanup/` e ficam lá, compartilhados com a linha de comando. Os ajustes ficam em `~/.macleanuprc` e no armazenamento local do app.

## O que é sincronizado quando você entra {#sync}

A conta é opcional. Com o Google conectado, o resumo de cada execução sincroniza **só**:

| Sincronizado | Nunca sincronizado |
|---|---|
| Números das seções | Caminhos de arquivos e pastas |
| Quantidades de bytes | Nomes ou conteúdo de arquivos |
| Estados — concluída, pulada, com falha | Relatórios, registros e recibos |
| Versão do macOS | Arquivos compactados |

A conta em si guarda seu e-mail e seu nome do Google, seu idioma, seu plano, sua contagem mensal de execuções e seus atalhos salvos. Ela fica armazenada no Supabase, o provedor de backend. Os pagamentos passam pela Polar, que informa ao app o seu plano e a situação do pagamento; o número do cartão nunca chega ao macleanup.

A mesma regra é uma garantia do [fluxo de eventos JSON](/reference/json-events#guarantees): `path` só aparece no fluxo, no registro e no relatório locais.

## Requisições de rede {#network}

- **Verificação de atualizações** — contata o GitHub Releases e pergunta ao Native Update, nosso serviço de atualização, qual é a versão mais antiga que ainda funciona. Ela envia a versão do app e um número aleatório criado para aquela instalação. Uma cópia que não consegue se atualizar envia também a versão do macOS e um registro das tentativas de atualização.
- **Conta e sincronização** — só quando você entra.
- **Pagamento** — abre no seu navegador.
- **Aviso de versão** — o app lê o aviso de versão mais novo no provedor de backend ao abrir e quando você volta, e mantém uma conexão aberta para que um aviso recém-publicado chegue na hora. A requisição diz qual produto está perguntando e nada sobre você.
- **Assistente** — só quando você pergunta. Envia a sua pergunta e os números, tamanhos e quantidades por seção, nunca caminhos. As respostas vêm dos modelos Claude, da Anthropic, pelo FilesHub ou, no Pro e no Team, de um modelo da OpenAI quando essa conta não está disponível; uma pergunta falada é transcrita pela Groq, e a gravação não é guardada. Veja [Assistente e backups](/desktop-app/assistant).
- **Backups de recibos** — só no Pro ou no Team, quando você faz ou restaura um backup. O resumo é guardado de forma privada no FilesHub e não contém caminhos.
- **Contagem de uso** — o nome de uma tela ou ação e números simples, como quantas seções uma prévia cobriu, enviados ao Google Analytics e ao Amplitude com um identificador aleatório de contagem da instalação (e o identificador aleatório da sua conta, quando você entra).
- **E-mails de lançamento** — só quando você ativa **Conta → E-mails** (app 5.3.2 ou mais recente). Seu endereço do Google entra na lista opcional de lançamentos no FilesHub; a chave ou o link de cancelamento em qualquer e-mail o retira de novo.

Cada serviço recebe os dados comuns de uma requisição, como um endereço IP.

## E-mails {#emails}

Os e-mails da conta (recibos, convites, o resultado de uma execução agendada) e raras atualizações importantes do produto, como uma atualização obrigatória ou uma mudança nos planos ou nos termos, vão para todas as contas. Notícias de lançamento e outras novidades opcionais só vão para quem as pede, na tela Conta ou na [página de download](https://macleanup.aoneahsan.com/download#updates) do site. O texto completo está na [Política de Privacidade](https://macleanup.aoneahsan.com/privacy#p-email).

## Baixar ou excluir seus dados {#your-data}

Você pode baixar os dados da sua conta ou excluí-la na tela Conta. A exclusão remove dos servidores a conta, o registro do plano, os números de execução sincronizados e os backups de recibos; tudo o que está no seu Mac fica até você remover. A política completa é a [Política de Privacidade](https://macleanup.aoneahsan.com/privacy).

## A seguir {#next}

- [Planos e cota](/desktop-app/plans)
- [Perguntas frequentes](/faq) — perguntas de privacidade sobre a linha de comando.
