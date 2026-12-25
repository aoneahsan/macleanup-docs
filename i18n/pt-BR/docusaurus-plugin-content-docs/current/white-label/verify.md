---
title: "Verifique uma licença do macleanup"
description: "Como verificar uma licença white-label do macleanup pela chave ou pelo site, o arquivo de licença que cada instalação com marca própria serve e o que aparece."
topics: [white-label, licensing, verification]
sidebar_position: 4
sidebar_label: "Verificar uma licença"
keywords: [verify macleanup licence, macleanup licence key, macleanup white-label license file]
---

# Verificar uma licença

Qualquer pessoa pode verificar uma licença na [página de verificação](https://macleanup.aoneahsan.com/verify-license), pela chave de licença ou pelo site de onde uma versão com marca própria é baixada. A verificação é feita pelo nosso serviço de licenças.

## O arquivo de licença {#file}

Toda instalação licenciada serve:

```text
/.well-known/macleanup-white-label-license.json
```

A verificação de um site lê esse arquivo e confirma a chave que ele informa. A resposta mostra o titular da licença, o que ela cobre e as datas; nunca um endereço de e-mail ou um preço.

## Dentro de uma versão de desktop com marca própria {#in-app}

Uma versão de desktop com marca própria verifica a chave dela uma vez ao abrir e quando a janela volta. Se a chave foi revogada ou é desconhecida, o app para em uma tela “This licence is not active”. Nada no Mac é alterado ou excluído. Sem conexão de rede, o app continua funcionando e verifica de novo na próxima abertura.
