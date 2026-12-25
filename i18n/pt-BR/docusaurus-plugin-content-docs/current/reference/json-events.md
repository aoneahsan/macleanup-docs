---
title: "O fluxo de eventos JSON do macleanup"
description: "O esquema de --json-events do macleanup, versão 1 — os eventos JSON, um por linha, que uma execução grava no stdout, com campos, ordem e códigos de saída."
topics: [reference, json, events, automation, scripting]
sidebar_position: 6
sidebar_label: "Fluxo de eventos JSON"
keywords: [macleanup json-events, macleanup ndjson, macleanup event schema, macleanup automation, section_result]
---

# Fluxo de eventos JSON

**`--json-events` transforma uma execução em um fluxo de JSON com um evento por linha (NDJSON) no stdout.** Toda linha para pessoas, pergunta e linha de registro vai para o stderr. O app de desktop do macleanup lê este fluxo; scripts e CI também podem lê-lo. Versão **1** do esquema, desde o macleanup 5.1.0.

```bash
npx macleanup --dry-run --all --json-events
npx macleanup --only 3,5,23 --yes --json-events 2>/dev/null | jq -c 'select(.type=="section_result")'
```

`--json-events` implica `--quiet`. Não pode ser combinada com [`--json`](/reference/cli#json-output), que continua mostrando um só objeto de resumo no fim. Passar as duas termina com o código `2`.

`--json-events` também precisa de uma seleção não interativa: `--only`, `--profile` ou `--all`. Sem nenhuma, termina com o código `2`.

## Envelope {#envelope}

Todo evento traz os mesmos três campos.

| Campo | Tipo | Significado |
|---|---|---|
| `v` | inteiro | Versão do esquema. É `1` nesta página. Quem consome o fluxo recusa uma versão principal mais alta que não conhece. |
| `type` | texto | Um dos tipos de evento abaixo. |
| `ts` | inteiro | Hora Unix, em milissegundos, em que o evento foi gravado. |

Ignore os campos que você não conhece. Campos acrescentados não mudam `v`.

## Tipos de evento, na ordem do fluxo {#event-types}

| `type` | Quando | Campos |
|---|---|---|
| `plan` | uma vez, o primeiro | `version` (versão da CLI), `dry_run` (bool), `profile` (texto ou null), `sections` — lista de `{id, title, stamp, sudo, deep}` |
| `disk` | depois de `plan` e de novo antes de `summary` | `phase` (`"before"` ou `"after"`), `total_kb`, `free_kb`, `purgeable_kb` (null quando desconhecido), `snapshots` (quantidade de capturas APFS locais), `snapshot_note` (bool: true quando capturas podem estar retendo espaço liberado) |
| `section_start` | em cada seção | `id`, `title`, `stamp` |
| `item` | em cada caminho que uma seção tocaria (simulação) ou tocou (execução real) | `id` (seção), `path`, `kb`, `action` (`"delete"`, `"trash"`, `"archive"`, `"report"`, `"skip"`), `unique` (bool: dados do usuário sem outra cópia, que pedem a escolha entre manter, arquivar ou excluir) |
| `progress` | enquanto uma seção percorre os itens | `id`, `done`, `total` (null quando desconhecido) |
| `section_result` | em cada seção, depois do último `item` | `id`, `status` (`"completed"`, `"skipped"`, `"failed"`), `freed_kb`, `items` (quantidade), `reason` (texto ou null; obrigatório para `skipped` e `failed`) |
| `error` | um problema não fatal | `id` (seção ou null), `message` |
| `summary` | uma vez, o último | `attempted`, `completed`, `skipped`, `failed` (cada um, uma lista de números de seção), `freed_kb`, `disk_free_before_kb`, `disk_free_after_kb`, `elapsed_s`, `reports` (caminhos), `log` (caminho), `dry_run` (bool) |

### Campos da seção {#section-fields}

| Campo | Valores |
|---|---|
| `id` | Um inteiro de 0 a 27 — o [número da seção](/reference/sections). |
| `title` | O mesmo texto que `--list` mostra. |
| `stamp` | O nível de recuperação da seção: os três níveis de [O que é excluído](/before-you-run/what-gets-deleted), mais as seções somente leitura. Um destes: `"routine"` (caches e registros que o sistema ou a ferramenta refaz), `"trash"` (movido para o Lixo, recuperável até você esvaziá-lo), `"permanent"` (removido de vez; só o seu próprio backup traz de volta) ou `"read"` (lê e informa, não muda nenhum arquivo). |
| `sudo` | `true` nas seções que pedem a senha de administrador: 6, 7, 11, 13, 14, 20, 25. |
| `deep` | `true` nas seções que uma execução não interativa recusa sem `--i-understand-deep`: 6, 10, 11, 14, 21, 24. |

## Exemplo do fluxo {#example}

Encurtado e reformatado a partir da simulação de uma seção. Os valores são ilustrativos, não uma medição; cada evento real ocupa uma linha.

```json
{"v":1,"type":"plan","ts":1793318400000,"version":"5.1.0","dry_run":true,"profile":null,"sections":[{"id":3,"title":"Package-manager caches","stamp":"routine","sudo":false,"deep":false}]}
{"v":1,"type":"disk","ts":1793318400100,"phase":"before","total_kb":0,"free_kb":0,"purgeable_kb":null,"snapshots":0,"snapshot_note":false}
{"v":1,"type":"section_start","ts":1793318400200,"id":3,"title":"Package-manager caches","stamp":"routine"}
{"v":1,"type":"item","ts":1793318400300,"id":3,"path":"/Users/you/Library/Caches/Yarn","kb":0,"action":"delete","unique":false}
{"v":1,"type":"section_result","ts":1793318400400,"id":3,"status":"completed","freed_kb":0,"items":1,"reason":null}
{"v":1,"type":"disk","ts":1793318400500,"phase":"after","total_kb":0,"free_kb":0,"purgeable_kb":null,"snapshots":0,"snapshot_note":false}
{"v":1,"type":"summary","ts":1793318400600,"attempted":[3],"completed":[3],"skipped":[],"failed":[],"freed_kb":0,"disk_free_before_kb":0,"disk_free_after_kb":0,"elapsed_s":1,"reports":[],"log":"/Users/you/.macleanup/logs/macleanup-2026-10-30.log","dry_run":true}
```

Uma seção profunda pulada em uma execução não interativa fica assim:

```json
{"v":1,"type":"section_result","ts":1793318400400,"id":10,"status":"skipped","freed_kb":0,"items":0,"reason":"needs --i-understand-deep"}
```

## Garantias {#guarantees}

- **`plan` é a primeira linha e `summary` é a última.** Um fluxo que termina sem `summary` significa que o processo foi interrompido. Trate toda seção sem um `section_result` como `failed`, com o motivo `"interrupted"`.
- **Em uma simulação, `item.action` é o que aconteceria.** Nada é alterado, e `freed_kb` é a estimativa que a seção mostra hoje.
- **Os caminhos ficam no Mac.** Eles só aparecem neste fluxo local, no registro local e no relatório local. O macleanup não envia nada a lugar nenhum. O app de desktop nunca envia `path`; um resumo de execução sincronizado leva só números de seções, quantidades de bytes, estados e a versão do macOS.
- **Os textos são escapados em JSON** — barra invertida, aspas duplas e caracteres de controle.
- **As seções profundas ainda precisam de `--i-understand-deep`** em uma execução não interativa. Sem ela, as seções 6, 10, 11, 14, 21 e 24 voltam como `skipped`, com o motivo `"needs --i-understand-deep"`.
- **As seções com senha precisam de um auxiliar askpass.** Quem consome o fluxo sem interação define `MACLEANUP_ASKPASS` com um auxiliar askpass executável (o app de desktop faz isso), e o script passa o `sudo` por ele. Sem um auxiliar, essas seções voltam como `skipped`, com o motivo `"needs administrator password"`.

## Códigos de saída {#exit-codes}

| Código | Com `--json-events` |
|---|---|
| `0` | A execução terminou, mesmo que algumas seções tenham sido puladas |
| `1` | Pelo menos uma seção falhou |
| `2` | Argumentos inválidos |
| `130` | Interrompida |

Sem `--json-events`, os códigos de saída são os mesmos da 5.0.0 — veja [Códigos de saída da CLI](/reference/cli#exit-codes).

## A seguir {#next}

- [Referência da CLI](/reference/cli) — todas as opções, inclusive `--json-events`.
- [Registros e relatórios](/reference/reports-and-logs) — os arquivos que uma execução grava.
- [App de desktop](/desktop-app/overview) — a janela que lê este fluxo.
