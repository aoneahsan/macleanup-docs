---
title: "Instale o app de desktop"
description: "Instale o app do macleanup para Mac no macOS 11 ou mais recente: uma imagem de disco para Apple silicon e Intel, Abrir Mesmo Assim uma vez, Acesso Total ao Disco e atualizações."
topics: [desktop-app, installation, gatekeeper, full-disk-access]
sidebar_position: 2
sidebar_label: "Instalação e primeira abertura"
keywords: [install macleanup app, macleanup gatekeeper, open anyway macos, macleanup full disk access, macleanup dmg]
---

# Instale o app de desktop

**O app de desktop é uma só imagem de disco para Macs com Apple silicon e Intel, no macOS 11 ou mais recente.** Foi lançado com o macleanup 5.2.0, em 30 de outubro de 2026. Baixe na [página de download](https://macleanup.aoneahsan.com/download) ou na [versão do GitHub](https://github.com/aoneahsan/macleanup/releases/latest).

| | |
|---|---|
| Exige | macOS 11 ou mais recente |
| Chips | Apple silicon e Intel |
| Atualizações | Verificadas no app; os pacotes de atualização são assinados e conferidos pelo app |
| Linha de comando | Não é necessária. `npx macleanup` continua funcionando ao lado do app |

## Instalar {#install}

1. Abra a imagem de disco.
2. Arraste o macleanup para Aplicativos.
3. Abra o macleanup em Aplicativos.

## Na primeira vez, o macOS se recusa a abrir {#gatekeeper}

O macleanup ainda não é assinado com um certificado de desenvolvedor da Apple, então a primeira abertura pode ser recusada. Você a permite **uma vez**:

1. Abra **Ajustes do Sistema → Privacidade e Segurança**.
2. Role até **Segurança**.
3. Escolha **Abrir Mesmo Assim** ao lado do macleanup.

Depois disso, ele abre normalmente.

## Acesso Total ao Disco antes de uma análise {#full-disk-access}

O Acesso Total ao Disco permite que o macleanup analise pastas protegidas sem perguntar sobre cada uma. O app o verifica antes de uma prévia ou execução.

Para conceder:

1. Abra **Ajustes do Sistema → Privacidade e Segurança → Acesso Total ao Disco**.
2. Ative o macleanup.
3. Volte ao app.

Se uma execução move itens para o Lixo na seção 12, 21 ou 24, o app explica o acesso ao Finder e o verifica antes de começar. O macOS pergunta uma vez se o acesso ainda não estiver ativo. O acesso de Acessibilidade não é necessário.

## Atualizações {#updates}

O app verifica atualizações sozinho quando abre, quando você volta a ele e no momento em que uma versão nova é publicada. Com **Instalar atualizações automaticamente** ativado, ele baixa a atualização assinada e reabre em um momento tranquilo — nunca durante uma execução. A verificação contata o GitHub Releases, que recebe os dados comuns de uma requisição, como um endereço IP. Veja [Privacidade no app](/desktop-app/privacy).

### Atualizações obrigatórias {#required-updates}

Às vezes uma atualização precisa ser instalada antes de você continuar, por exemplo quando corrige uma regra de segurança. O app lê o aviso de versão quando abre, quando você volta a ele e no momento em que um aviso é publicado:

- **Urgente:** o app para e mostra o motivo com um só botão, **Atualizar agora**. Ele instala a atualização e reabre; seus recibos e ajustes ficam.
- **Normal:** o app avisa que há uma versão nova e que ela será obrigatória a partir da próxima abertura. Dali em diante, pede que você atualize primeiro.

Se não for possível ler o aviso, por exemplo offline, o app continua funcionando. Este site e a documentação usam os mesmos avisos; neles, **Atualizar agora** recarrega a página.

## A seguir {#next}

- [Planos e cota](/desktop-app/plans) — as prévias são sempre grátis.
- [Prévia com `--dry-run`](/before-you-run/dry-run) — o que uma prévia prova e o que não prova.
