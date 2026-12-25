---
title: "Perfis: conjuntos de seções do macleanup"
description: "Os cinco perfis do macleanup, dev, minimal, cache-only, deep e audit: o que cada um executa, quando usar e quais excluem arquivos de forma permanente."
topics: [reference, profiles, presets, cli]
sidebar_position: 3
sidebar_label: "Perfis"
keywords: [macleanup profiles, macleanup dev profile, macleanup audit profile, mac cleanup preset]
---

# Perfis

**Um perfil é um conjunto de números de seções com nome**, para que uma rotina comum seja uma opção em vez de uma lista. `--profile NAME` escolhe um; `--exclude` tira seções dele.

```bash
macleanup --profile dev --dry-run
macleanup --profile deep --exclude 14,17 --yes
```

## Os cinco perfis {#the-five-profiles}

| Perfil | Seções | Exclui de forma permanente? | Quando usar |
|---|---|:-:|---|
| `audit` | `0, 12, 18, 21, 25, 26` | envio opcional ao Lixo e remoção de itens de inicialização, se confirmados | Descobrir para onde o disco foi, antes de decidir qualquer coisa |
| `dev` | `1, 2, 3, 4, 23` | ⚠️ sim — seção 23 | Recuperar caches de ferramentas de desenvolvimento e `node_modules` antigos |
| `minimal` | `5, 7, 8, 9` | não | Uma varredura semanal rápida que não toca no Lixo |
| `cache-only` | `3, 5, 6, 7, 9, 19` | remoção direta de registros e caches | Camadas de cache e de registros |
| `deep` | `0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 17, 19, 23, 26` | ⚠️ sim — seções 17 e 23 | Uma grande limpeza mensal |

:::warning[“Perfil” não quer dizer “seguro”]
Dois dos cinco incluem uma seção que exclui de forma permanente. Rode qualquer perfil com `--dry-run` antes de rodá-lo com `--yes`.
:::

## `audit` — olhar sem tocar {#audit--look-dont-touch}

```bash
macleanup --profile audit
```

Seções `0, 12, 18, 21, 25, 26`: saúde do sistema, restos de apps, arquivos grandes, apps parados, exame dos LaunchAgents e um relatório de uso do disco. Grava arquivos `.txt` com data em `~/.macleanup/reports/`.

As seções 0, 18 e 26 são só relatórios. As seções **12 e 21 podem mover dados para o Lixo** quando você confirma. A seção 25 pode remover de forma permanente os itens de inicialização selecionados. No modo em lote, ela só relata, a menos que `--yes` e `--i-understand-deep` sejam passadas juntas; essa combinação remove todos os candidatos. A seção 21 também precisa das duas opções para rodar sem supervisão.

Acrescente `--dry-run` se quiser a garantia de uma passada só de olhar:

```bash
macleanup --profile audit --dry-run
```

É o melhor primeiro comando depois de instalar.

## `dev` — recuperar o espaço do desenvolvimento {#dev--reclaim-developer-space}

```bash
macleanup --profile dev --dry-run
```

Seções `1, 2, 3, 4, 23`: Xcode, Gradle/Android, gerenciadores de pacotes, Docker e restos antigos de compilação.

As três primeiras cobrem caches de desenvolvimento. A seção 4 também oferece uma limpeza interativa de volumes do Docker, que pode excluir de forma permanente dados de bancos; o modo em lote pula essa oferta. **A seção 23 exclui de forma permanente pastas de compilação** — `node_modules`, `vendor`, `dist`, `.next`, `target`, `Pods` — que não são tocadas há `--stale-build-days` dias. Combine com um limite mais rigoroso e caminhos protegidos:

```bash
macleanup --profile dev --stale-build-days 120 \
  --exclude-path "$HOME/Code/active-client" --dry-run
```

Ou tire a seção 23 inteira para uma manutenção de desenvolvimento sem excluir pastas de compilação. No modo interativo, a seção 4 ainda oferece uma limpeza opcional de volumes do Docker; recuse se os volumes importam:

```bash
macleanup --profile dev --exclude 23 --yes
```

## `minimal` — a varredura semanal {#minimal--the-weekly-sweep}

```bash
macleanup --profile minimal --dry-run
```

Seções `5, 7, 8, 9`: caches do usuário, registros, temporários antigos do primeiro nível e caches de atualização. Este perfil não esvazia o Lixo. A seção 10 exige uma seleção explícita e, sem supervisão, `--yes` e `--i-understand-deep` juntas.

## `cache-only` — todas as camadas de cache {#cache-only--every-cache-layer}

```bash
macleanup --profile cache-only --dry-run
```

Seções `3, 5, 6, 7, 9, 19`: gerenciadores de pacotes, caches do usuário, caches do sistema (sudo), registros, caches de atualização e caches de navegadores.

Este perfil se concentra em caches e registros, mas registros excluídos e o estado salvo das janelas podem ser únicos. A seção 6 precisa de sudo e tem a barreira das profundas, então execuções sem supervisão precisam de `--i-understand-deep`, ou de pulá-la:

```bash
macleanup --profile cache-only --no-sudo --yes
```

Depois, espere uma primeira abertura de páginas mais lenta enquanto os caches dos navegadores se refazem.

## `deep` — a limpeza mensal {#deep--the-monthly-clean}

```bash
macleanup --profile deep --dry-run
```

Seções `0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 17, 19, 23, 26` — o conjunto mais amplo.

Duas delas excluem de forma permanente:

- **Seção 17** — arquivamentos do Xcode, que guardam os dSYMs para simbolizar falhas de versões já distribuídas.
- **Seção 23** — pastas de compilação antigas.

Uma forma comum é a varredura profunda menos as duas que você quer manter sob controle:

```bash
macleanup --profile deep --exclude 17,23 --yes
```

Note que `deep` **não** inclui a seção 14 (`/private/var/folders`), embora o nome sugira que sim. Só se chega à seção 14 pelo menu ou com `--only`, e ela precisa de um `yes` digitado.

## Combinar perfis com outras opções {#combining-profiles-with-other-flags}

```bash
# Tirar seções
macleanup --profile deep --exclude 14,17

# Ajustar um limite para as seções do perfil
macleanup --profile dev --cache-age-days 60 --yes

# Sem supervisão, inclusive as seções com barreira
macleanup --profile deep --yes --i-understand-deep

# Pular tudo que precisa de sudo
macleanup --profile cache-only --no-sudo --yes
```

`--exclude` se aplica por cima do perfil. Não há como *acrescentar* uma seção a um perfil — use `--only` com uma lista explícita.

## Escolher um perfil {#choosing-a-profile}

```mermaid
flowchart TD
  A["O que você quer?"] --> B["Só descobrir para onde o espaço foi"]
  A --> C["Liberar espaço, sem nada arriscado"]
  A --> D["Recuperar disco do desenvolvimento"]
  A --> E["Grande limpeza periódica"]
  B --> B1["--profile audit --dry-run"]
  C --> C1["--profile cache-only"]
  D --> D1["--profile dev --dry-run<br/>e então decida sobre a seção 23"]
  E --> E1["--profile deep --dry-run<br/>e então --exclude no que quiser manter"]
```

## A seguir {#next}

- [As 28 seções](/reference/sections) — o que faz cada número de um perfil.
- [Referência da CLI](/reference/cli) — `--profile`, `--exclude` e os limites.
- [Receitas](/recipes) — comandos por objetivo, com perfis.
