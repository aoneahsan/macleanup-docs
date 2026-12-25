---
title: "Рецепты macleanup: команды по целям"
description: "Готовые команды macleanup по целям: вернуть место от разработки, проверить перед решением, правильно удалить приложение, автоматизировать еженедельную очистку."
topics: [recipes, examples, cookbook, cli]
sidebar_position: 4
sidebar_label: "Рецепты"
keywords: [macleanup examples, free disk space mac command, delete old node_modules, mac cleanup cron]
---

# Рецепты

**Рабочие команды, сгруппированные по тому, чего вы хотите добиться.** Каждый рецепт, который может удалять, сначала показан с `--dry-run`. Уберите `--dry-run`, когда предпросмотр выглядит правильно; остальная команда не меняется.

Можно смело использовать `npx macleanup`, `macleanup` или `./macleanup.sh`: параметры одни и те же.

## Узнать, куда ушло место {#find-out-where-the-space-went}

```bash
# Полный аудит, который только читает; пишет файлы .txt, их можно прочитать не спеша
macleanup --profile audit --dry-run
open ~/.macleanup/reports/

# Занятое место по папкам для $HOME и ~/Library
macleanup --only 26

# Все файлы ≥ 500 МБ в $HOME, без фильтра по возрасту
macleanup --only 18

# Состояние системы и что сейчас работает
macleanup --only 0
```

Начните отсюда. Знать, в какой папке лежат 40 ГБ, обычно полезнее, чем запускать очистку вслепую.

## Вернуть место, занятое разработкой {#reclaim-developer-disk-space}

```bash
# Просмотреть весь набор для разработки
macleanup --profile dev --dry-run

# Кэши разработки и очистка Docker; об удалении томов Docker спрашивают отдельно
macleanup --only "1,2,3,4" --dry-run

# Только Xcode: DerivedData, DeviceSupport, остатки симуляторов
macleanup --only 1 --dry-run

# Кэши менеджеров пакетов с меньшим порогом возраста
macleanup --only 3 --cache-age-days 30 --dry-run

# Docker: контейнеры, образы и кэш сборки; для томов нужно отдельное yes в интерактивном режиме
macleanup --only 4 --dry-run
```

## Убрать старые папки сборки {#sweep-stale-build-directories}

Секция 23 удаляет безвозвратно. Просмотрите, защитите важное, затем запускайте.

```bash
# Все папки вида node_modules, которые не трогали 90+ дней
macleanup --only 23 --stale-build-days 90 --dry-run

# Укажите настоящие папки своих проектов
macleanup --only 23 --scan-roots "$HOME/repos:$HOME/code" --dry-run

# Защитить отдельные папки: параметр можно повторять
macleanup --only 23 \
  --exclude-path "$HOME/Code/active-client" \
  --exclude-path "$HOME/Code/side-project" \
  --stale-build-days 120 --dry-run
```

:::warning[«Можно установить заново» не значит «гарантировано»]
Удалённый `node_modules` вернётся, только пока lockfile разрешается, а реестр ещё отдаёт эти версии. Репозиторий, над которым вы сейчас работаете, защитите через `--exclude-path`.
:::

## Найти большие давно нетронутые файлы {#find-big-dormant-files}

```bash
# От 2 ГБ, не тронуты 180 дней
macleanup --only 24 --large-file-size-gb 2 --large-file-days 180 --dry-run

# От 5 ГБ, не тронуты год
macleanup --only 24 --large-file-size-gb 5 --large-file-days 365 --dry-run
```

Секция 24 требует, чтобы **и** atime, и mtime были старше порога. Файл, который вы недавно открывали, не отмечается, даже если вы не меняли его годами. Если ожидаемого файла нет в списке, уменьшите порог или возьмите секцию 18, где фильтра по возрасту нет.

Выбранные файлы попадают в **Корзину**, поэтому их можно вернуть, пока вы её не очистили.

## Удалить приложения, которыми вы больше не пользуетесь {#uninstall-apps-you-no-longer-use}

```bash
# Какими приложениями не пользовались 60+ дней?
macleanup --only 21 --threshold 60 --dry-run

# Год и больше
macleanup --only 21 --threshold 365 --dry-run

# Просмотреть и выбрать интерактивно (рекомендуется)
macleanup --only 21 --threshold 180
```

В интерактивном запуске можно выбрать несколько объектов: `all`, `1,3,5-7,12` или `none`. Приложения и их сопутствующие данные перемещаются в Корзину.

:::danger[Удаление без присмотра]
`macleanup --only 21 --yes --i-understand-deep` перемещает в Корзину **каждое** неиспользуемое приложение и больше ничего не спрашивает. Всегда сначала делайте предпросмотр.
:::

## Очистить кэши, не потеряв настройки {#clear-caches-without-losing-settings}

```bash
# Все слои кэшей
macleanup --profile cache-only --dry-run

# Только кэши браузеров; история, сохранённые входы и закладки не затрагиваются
macleanup --only 19

# Кэши пользователя, без всего, что требует sudo
macleanup --only 5 --no-sudo
```

## Подготовка к переустановке Xcode {#pre-flight-before-reinstalling-xcode}

```bash
macleanup --only "1,17" --dry-run
```

Секция 1 убирает DerivedData и остатки симуляторов; секция 17 предлагает просмотреть архивы Xcode.

:::note[В архивах лежат ваши dSYM]
Если удалить архив уже выпущенной сборки, её отчёты о сбоях больше не расшифровать. Сохраните архивы действующих выпусков.
:::

## Проверить автозапуск {#audit-login-items}

```bash
macleanup --only 25
```

Находит LaunchAgents и LaunchDaemons, цель которых больше не существует: частая причина медленного входа в систему и загадочных фоновых процессов. sudo нужен, только если вы решите удалить что-то в `/Library/`. В пакетном режиме команда выше сообщает о кандидатах и не удаляет их. Для удаления без присмотра нужны и `--yes`, и `--i-understand-deep`, и тогда выбираются все кандидаты, поэтому сначала сделайте предпросмотр с `--dry-run`.

## Автоматизировать регулярную очистку {#automate-a-routine-sweep}

Проверьте именно эту команду с `--dry-run`, прежде чем она впервые запустится без присмотра.

```bash
# Шаг 1 — проверить
macleanup --all --dry-run

# Шаг 2 — автоматизировать проверенную команду
macleanup --all --yes --quiet --notify
```

Еженедельное задание `launchd`, с глобальной установкой:

```bash
# ~/Library/LaunchAgents/com.aoneahsan.macleanup.plist запускает это:
/usr/local/bin/macleanup --all --yes --quiet --no-reports
```

`--all` — это только безопасный набор, глубоких секций в нём не бывает никогда, а именно это и нужно от задания без присмотра.

## Скрипты и JSON {#scripting-with-json}

```bash
# Только число освобождённых КБ
macleanup --all --yes --json | jq .freed_kb

# Освобождённое место и какие секции выполнились
macleanup --only 3,5 --yes --json | jq '{freed: .freed_kb, sections: .sections_done}'

# Завершить шаг CI ошибкой, если ничего не освобождено
test "$(macleanup --all --yes --json | jq .freed_kb)" -gt 0
```

`--json` включает `--quiet` и отправляет в stderr всё, кроме единственного объекта JSON, поэтому stdout остаётся чистым для конвейера.

## Сохранить предпросмотр для проверки {#save-a-preview-for-review}

```bash
macleanup --profile deep --dry-run --no-color > ~/Desktop/macleanup-preview.txt
```

`--no-color` убирает управляющие последовательности ANSI, и файл читается в любом редакторе.

## Уход за историей {#housekeeping}

```bash
macleanup --stats                        # что лежит в ~/.macleanup
macleanup --prune-history 30 --dry-run   # предпросмотр удаления старше 30 дней
macleanup --prune-history 30             # убрать старое
macleanup --uninstall-data               # полностью удалить ~/.macleanup
macleanup --check-update                 # вышла ли новая версия?
```

## Большая ежемесячная очистка {#the-heavy-monthly-clean}

```bash
# 1. Сначала снимок
tmutil snapshot

# 2. Предпросмотр
macleanup --profile deep --dry-run

# 3. Запуск без секций, которые хочется держать под контролем
macleanup --profile deep --exclude 17,23 --yes
```

## Дальше {#next}

- [Справочник CLI](/reference/cli) — все параметры, которые встретились выше.
- [28 секций](/reference/sections) — что делает каждый номер.
- [Профили](/reference/profiles) — наборы, которые стоят за `--profile`.
