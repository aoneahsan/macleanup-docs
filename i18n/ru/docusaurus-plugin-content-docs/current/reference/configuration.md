---
title: "Настройка macleanup: файл и переменные"
description: "Задайте значения macleanup один раз в ~/.macleanuprc, укажите другое место для журналов и отчётов через переменные среды и разберитесь, что важнее."
topics: [reference, configuration, config-file, environment]
sidebar_position: 4
sidebar_label: "Настройка"
keywords: [macleanuprc, macleanup config file, MACLEANUP_LOGS_DIR, macleanup defaults]
---

# Настройка

**macleanup берёт значения по умолчанию из файла настроек и двух переменных среды, а явные параметры командной строки всегда важнее.** Ничто здесь не меняет того, что делает секция. Меняются числа, по которым она судит, и место, куда пишутся файлы.

## Что важнее {#precedence}

```
CLI flag  >  environment variable  >  ~/.macleanuprc  >  built-in default
```

Файл настроек читается **до** командной строки, поэтому набранный вами параметр всегда важнее.

## Файл настроек {#the-config-file}

По умолчанию он лежит в `~/.macleanuprc` или там, куда указывает `$MACLEANUP_RC`.

```ini
# ~/.macleanuprc
# Строки, которые начинаются с #, — комментарии. Пустые строки пропускаются.

cache-age-days = 60
idle-days = 120
large-file-size-gb = 2
notify = true
```

### Поддерживаемые ключи {#recognised-keys}

| Ключ | Тип | Соответствующий параметр |
|---|---|---|
| `cache-age-days` | целое | [`--cache-age-days`](/reference/cli#cache-age-days) |
| `idle-days` | целое | [`--idle-days`](/reference/cli#idle-days) |
| `threshold` | целое | [`--threshold`](/reference/cli#threshold) |
| `stale-build-days` | целое | [`--stale-build-days`](/reference/cli#stale-build-days) |
| `large-file-days` | целое | [`--large-file-days`](/reference/cli#large-file-days) |
| `large-file-size-gb` | целое | [`--large-file-size-gb`](/reference/cli#large-file-size-gb) |
| `scan-roots` | строка | [`--scan-roots`](/reference/cli#scan-roots) |
| `quiet` | `1` / `true` | [`--quiet`](/reference/cli#quiet) |
| `notify` | `1` / `true` | [`--notify`](/reference/cli#notify) |
| `brew-autoremove` | `1` / `true` | [`--brew-autoremove`](/reference/cli#brew-autoremove) |

Любой другой ключ пропускается.

### Как разбирается файл {#how-the-file-is-parsed}

Это стоит знать, потому что файл влияет на инструмент, который удаляет данные:

- Он читается командой `read` и **никогда не выполняется через source или `eval`**. Команда оболочки, записанная в файле, не запустится.
- Учитываются только разрешённые ключи из списка выше.
- Строка с ошибкой вызывает предупреждение и пропускается. Случайная строка не выведет инструмент из строя.

### Чего файл не может {#what-the-file-cannot-do}

Ключей для `--dry-run`, `--yes`, `--i-understand-deep`, `--only`, `--all` и `--profile` нет. **Какие секции запускать и подтверждать ли их, всегда решают явно, в командной строке.** Это сделано намеренно: файл настроек никогда не должен превращать предпросмотр в удаление.

## Переменные среды {#environment-variables}

| Переменная | Соответствующий параметр |
|---|---|
| `MACLEANUP_LOGS_DIR` | [`--logs-dir`](/reference/cli#logs-dir) |
| `MACLEANUP_REPORTS_DIR` | [`--reports-dir`](/reference/cli#reports-dir) |
| `MACLEANUP_RC` | Путь к файлу настроек (по умолчанию `~/.macleanuprc`) |

```bash
export MACLEANUP_LOGS_DIR=/var/log/macleanup
export MACLEANUP_REPORTS_DIR=/var/log/macleanup/reports
```

Если задано и то и другое, важнее параметр командной строки.

## Полезные настройки {#useful-configurations}

### Осторожный вариант {#a-cautious-default}

Поднимите пороги, чтобы подходило только по-настоящему давнее, и держите папку проекта вне секций, которые ищут по папкам:

```ini
# ~/.macleanuprc
cache-age-days = 180
idle-days = 365
large-file-size-gb = 5
scan-roots = /Users/you/Code:/Users/you/Projects
```

### Вариант для частой очистки {#a-frequent-cleaner-default}

Если вы чистите каждую неделю, пороги по умолчанию в 100 дней редко что-то находят:

```ini
# ~/.macleanuprc
cache-age-days = 30
idle-days = 60
stale-build-days = 45
notify = true
```

### Настройки для отдельного проекта {#a-per-project-config}

С `MACLEANUP_RC` у репозитория могут быть свои настройки, а домашний каталог остаётся нетронутым:

```bash
MACLEANUP_RC=./tools/macleanup.rc macleanup --only 23 --dry-run
```

## Проверьте, что действует {#verify-what-is-in-effect}

`--help` печатает встроенную справку, **где уже подставлены значения из ваших настроек**, поэтому так быстрее всего убедиться, что файл прочитан:

```bash
macleanup --help
```

Если значение кажется неверным, проверьте, не указывает ли `MACLEANUP_RC` в вашей оболочке куда-нибудь не туда:

```bash
echo "${MACLEANUP_RC:-~/.macleanuprc}"
```

## Дальше {#next}

- [Справочник CLI](/reference/cli) — параметры, которым соответствуют эти ключи.
- [Отчёты и журналы](/reference/reports-and-logs) — что лежит в этих папках.
- [Рецепты](/recipes) — команды, где настройки сочетаются с параметрами.
