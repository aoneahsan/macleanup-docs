---
title: "Поток событий JSON в macleanup"
description: "Схема --json-events в macleanup, версия 1: события JSON, которые запуск пишет в stdout по одному на строку, их поля, гарантии порядка и коды завершения."
topics: [reference, json, events, automation, scripting]
sidebar_position: 6
sidebar_label: "Поток событий JSON"
keywords: [macleanup json-events, macleanup ndjson, macleanup event schema, macleanup automation, section_result]
---

# Поток событий JSON

**`--json-events` превращает запуск в поток JSON с разделением по строкам (NDJSON) в stdout, по одному событию на строку.** Все строки для человека, вопросы и строки журнала уходят в stderr. Этот поток читает приложение macleanup; читать его могут и скрипты, и CI. Версия схемы **1**, начиная с macleanup 5.1.0.

```bash
npx macleanup --dry-run --all --json-events
npx macleanup --only 3,5,23 --yes --json-events 2>/dev/null | jq -c 'select(.type=="section_result")'
```

`--json-events` включает `--quiet`. С [`--json`](/reference/cli#json-output), который по-прежнему печатает один объект с итогом в конце, он не сочетается. Если указать оба, работа завершится с кодом `2`.

`--json-events` также требует неинтерактивного выбора: `--only`, `--profile` или `--all`. Без него работа завершается с кодом `2`.

## Общие поля {#envelope}

В каждом событии есть три одинаковых поля.

| Поле | Тип | Значение |
|---|---|---|
| `v` | целое | Версия схемы. На этой странице это `1`. Программа, которая читает поток, отвергает более высокую основную версию, если её не знает. |
| `type` | строка | Один из типов событий ниже. |
| `ts` | целое | Время Unix в миллисекундах, когда событие было записано. |

Пропускайте поля, которых не знаете. Новые поля не меняют `v`.

## Типы событий в порядке потока {#event-types}

| `type` | Когда | Поля |
|---|---|---|
| `plan` | один раз, первым | `version` (версия CLI), `dry_run` (bool), `profile` (строка или null), `sections` — массив `{id, title, stamp, sudo, deep}` |
| `disk` | после `plan` и ещё раз перед `summary` | `phase` (`"before"` или `"after"`), `total_kb`, `free_kb`, `purgeable_kb` (null, если неизвестно), `snapshots` (число локальных снимков APFS), `snapshot_note` (bool: true, если освобождённое место могут удерживать снимки) |
| `section_start` | для каждой секции | `id`, `title`, `stamp` |
| `item` | для каждого пути, которого секция коснулась бы (пробный запуск) или коснулась (реальный запуск) | `id` (секция), `path`, `kb`, `action` (`"delete"`, `"trash"`, `"archive"`, `"report"`, `"skip"`), `unique` (bool: данные пользователя без другой копии, для которых нужно выбрать: оставить, архивировать или удалить) |
| `progress` | пока секция обрабатывает объекты | `id`, `done`, `total` (null, если неизвестно) |
| `section_result` | для каждой секции, после её последнего `item` | `id`, `status` (`"completed"`, `"skipped"`, `"failed"`), `freed_kb`, `items` (количество), `reason` (строка или null; обязательно для `skipped` и `failed`) |
| `error` | при некритичной проблеме | `id` (секция или null), `message` |
| `summary` | один раз, последним | `attempted`, `completed`, `skipped`, `failed` (каждое — массив номеров секций), `freed_kb`, `disk_free_before_kb`, `disk_free_after_kb`, `elapsed_s`, `reports` (пути), `log` (путь), `dry_run` (bool) |

### Поля секции {#section-fields}

| Поле | Значения |
|---|---|
| `id` | Целое от 0 до 27: [номер секции](/reference/sections). |
| `title` | Тот же текст, что печатает `--list`. |
| `stamp` | Тип восстановления секции: три типа со страницы [Что удаляется](/before-you-run/what-gets-deleted) и секции, которые только читают. Одно из значений: `"routine"` (кэши и журналы, которые система или инструмент создаёт заново), `"trash"` (перемещено в Корзину, можно вернуть, пока вы её не очистили), `"permanent"` (удалено навсегда; вернуть можно только из вашей резервной копии) или `"read"` (читает и сообщает, файлов не меняет). |
| `sudo` | `true` для секций, которые просят пароль администратора: 6, 7, 11, 13, 14, 20, 25. |
| `deep` | `true` для секций, которые неинтерактивный запуск отклоняет без `--i-understand-deep`: 6, 10, 11, 14, 21, 24. |

## Пример потока {#example}

Сокращён и переформатирован, взят из пробного запуска одной секции. Значения приведены для примера, это не измерения; каждое настоящее событие занимает одну строку.

```json
{"v":1,"type":"plan","ts":1793318400000,"version":"5.1.0","dry_run":true,"profile":null,"sections":[{"id":3,"title":"Package-manager caches","stamp":"routine","sudo":false,"deep":false}]}
{"v":1,"type":"disk","ts":1793318400100,"phase":"before","total_kb":0,"free_kb":0,"purgeable_kb":null,"snapshots":0,"snapshot_note":false}
{"v":1,"type":"section_start","ts":1793318400200,"id":3,"title":"Package-manager caches","stamp":"routine"}
{"v":1,"type":"item","ts":1793318400300,"id":3,"path":"/Users/you/Library/Caches/Yarn","kb":0,"action":"delete","unique":false}
{"v":1,"type":"section_result","ts":1793318400400,"id":3,"status":"completed","freed_kb":0,"items":1,"reason":null}
{"v":1,"type":"disk","ts":1793318400500,"phase":"after","total_kb":0,"free_kb":0,"purgeable_kb":null,"snapshots":0,"snapshot_note":false}
{"v":1,"type":"summary","ts":1793318400600,"attempted":[3],"completed":[3],"skipped":[],"failed":[],"freed_kb":0,"disk_free_before_kb":0,"disk_free_after_kb":0,"elapsed_s":1,"reports":[],"log":"/Users/you/.macleanup/logs/macleanup-2026-10-30.log","dry_run":true}
```

Пропущенная глубокая секция в неинтерактивном запуске выглядит так:

```json
{"v":1,"type":"section_result","ts":1793318400400,"id":10,"status":"skipped","freed_kb":0,"items":0,"reason":"needs --i-understand-deep"}
```

## Гарантии {#guarantees}

- **`plan` — первая строка, `summary` — последняя.** Если поток закончился без `summary`, процесс был прерван. Считайте каждую секцию без `section_result` как `failed` с причиной `"interrupted"`.
- **В пробном запуске `item.action` — это то, что произошло бы.** Ничего не меняется, а `freed_kb` — та же оценка, которую секция печатает сегодня.
- **Пути остаются на Mac.** Они появляются только в этом локальном потоке, в локальном журнале и в локальном отчёте. macleanup никуда ничего не отправляет. Приложение никогда не передаёт `path`; в синхронизированном итоге запуска есть только номера секций, байты, состояния и версия macOS.
- **Строки экранированы по правилам JSON**: обратная косая черта, двойная кавычка и управляющие символы.
- **Глубоким секциям по-прежнему нужен `--i-understand-deep`** в неинтерактивном запуске. Без него секции 6, 10, 11, 14, 21 и 24 возвращаются со значением `skipped` и причиной `"needs --i-understand-deep"`.
- **Секциям с паролем нужна программа askpass.** Неинтерактивная программа записывает в `MACLEANUP_ASKPASS` путь к исполняемому файлу askpass (так делает приложение для Mac), и скрипт проводит `sudo` через него. Без него эти секции возвращаются со значением `skipped` и причиной `"needs administrator password"`.

## Коды завершения {#exit-codes}

| Код | С `--json-events` |
|---|---|
| `0` | Запуск завершён, даже если некоторые секции пропущены |
| `1` | Хотя бы одна секция завершилась ошибкой |
| `2` | Неверные аргументы |
| `130` | Прервано |

Без `--json-events` коды завершения те же, что в 5.0.0; см. [коды завершения CLI](/reference/cli#exit-codes).

## Дальше {#next}

- [Справочник CLI](/reference/cli) — все параметры, включая `--json-events`.
- [Отчёты и журналы](/reference/reports-and-logs) — файлы, которые пишет запуск.
- [Приложение](/desktop-app/overview) — окно, которое читает этот поток.
