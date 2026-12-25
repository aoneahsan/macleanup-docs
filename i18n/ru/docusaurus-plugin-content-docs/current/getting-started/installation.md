---
title: "Установка macleanup через npx, npm или git"
description: "Три способа запустить macleanup на macOS 11 или новее: через npx без установки, глобальной установкой через npm или из копии репозитория, где Node не нужен."
topics: [installation, npx, npm, macos, setup]
sidebar_position: 1
sidebar_label: "Установка"
keywords: [install macleanup, npx macleanup, macleanup npm, macos cleanup install]
---

# Установка

**macleanup запускается тремя способами, и все три выполняют один и тот же скрипт с одними и теми же параметрами.** Выбирайте по тому, как часто он вам нужен: `npx` для редкой очистки, глобальная установка для регулярной, копия репозитория git, если сначала хочется прочитать каждую строку или Node у вас нет вовсе.

## Требования {#requirements}

| | |
|---|---|
| Операционная система | **macOS 11 или новее.** В других системах инструмент отказывается запускаться: версий для Linux и Windows нет |
| Оболочка | bash **3.2+** — версия, которую поставляет Apple, устанавливать ничего не нужно |
| Node.js | Только для способов 1 и 2. Копии репозитория он не нужен |
| Архитектура | Apple silicon (arm64) и Intel (x64) |
| Диск | Скрипт — один файл, примерно 150 КБ |

## Способ 1 — Без установки, через `npx` (рекомендуется) {#method-1--zero-install-via-npx-recommended}

```bash
npx macleanup
```

npm скачивает пакет в свой кэш, запускает интерактивное меню, а потом освобождает кэш. Навсегда ничего не устанавливается.

```bash
npx macleanup --dry-run --all   # просмотреть безопасный набор, ничего не удалять
npx macleanup --list            # напечатать все секции и выйти
npx macleanup --version         # напечатать версию
```

Чтобы взять самую новую опубликованную версию в обход устаревшего кэша npx:

```bash
npx macleanup@latest --version
```

:::tip[Журналы и отчёты никогда не лежат в кэше npx]
Они пишутся в `~/.macleanup/{logs,reports}/` в вашем домашнем каталоге, поэтому сохраняются после каждого запуска `npx` и последующей очистки его кэша. См. [Отчёты и журналы](/reference/reports-and-logs).
:::

## Способ 2 — Глобальная установка, через `npm` {#method-2--global-install-via-npm}

Лучший вариант, если вы запускаете очистку регулярно или из cron: скачивать пакет через npx каждый раз незачем.

```bash
npm install -g macleanup
```

В вашем `PATH` появятся **две одинаковые команды**:

```bash
macleanup --version
macleanup --version      # тот же файл, то же поведение
```

Во всех примерах этой документации стоит `macleanup`. Можно смело заменять его на `npx macleanup` или `./macleanup.sh`: аргументы разбираются одинаково.

Обновление и удаление:

```bash
npm update -g macleanup     # обновить
npm uninstall -g macleanup  # удалить команду
```

Удаление пакета **не** удаляет `~/.macleanup/`. Чтобы убрать и эту папку с данными, выполните [`macleanup --uninstall-data`](/reference/cli#uninstall-data) до удаления пакета или удалите папку вручную после.

## Способ 3 — Копия репозитория git, Node не нужен {#method-3--direct-git-checkout-no-node-required}

Выбирайте этот способ, если хотите прочитать исходный код до запуска. От инструмента, который удаляет файлы, вполне разумно этого хотеть.

```bash
git clone https://github.com/aoneahsan/macleanup.git
cd macleanup
chmod +x macleanup.sh
./macleanup.sh
```

Весь инструмент — это два файла:

| Файл | Что это |
|---|---|
| `macleanup.sh` | Весь инструмент: обычный bash, без зависимостей |
| `bin/macleanup.js` | Небольшой загрузчик на Node, который только запускает `bash` со скриптом выше; он нужен, чтобы работал `npx` |

Откройте любой из них в редакторе. Нет ни сборки, ни минификации, ни вложенных двоичных файлов.

## Проверьте установку {#verify-the-install}

```bash
macleanup --version     # печатает версию
macleanup --list        # печатает все 28 секций и завершается
```

Ни одна из команд ничего не удаляет, а `--list` — самый быстрый способ узнать, что значат номера секций.

## Первая команда {#first-command-to-run}

Не начинайте с настоящей очистки. Начните с предпросмотра:

```bash
macleanup --dry-run --all
```

Затем прочитайте [Первый запуск](/getting-started/first-run), там всё по шагам.

## По желанию: файл настроек {#optional-a-config-file}

Если вы каждый раз указываете одни и те же пороги, перенесите их в `~/.macleanuprc`:

```ini
# ~/.macleanuprc
cache-age-days = 60
idle-days = 120
large-file-size-gb = 2
```

Явно указанные параметры командной строки всегда важнее файла. См. [Настройка](/reference/configuration).

## Проблемы при установке {#troubleshooting-the-install}

| Симптом | Причина и решение |
|---|---|
| `npx: command not found` | Node не установлен. Установите его с [nodejs.org](https://nodejs.org) или выберите способ 3, где Node не нужен |
| `permission denied: ./macleanup.sh` | Файл потерял право на выполнение. `chmod +x macleanup.sh` |
| `this tool only runs on macOS. Detected platform: linux` | Версии для Linux нет: скрипт использует пути и команды, которые есть только в macOS |
| `bash 3.2+ required` | Скрипт запускается необычно старой версией bash |

Другие симптомы и решения: [Решение проблем](/troubleshooting).

## Дальше {#next}

- [Первый запуск](/getting-started/first-run) — сеанс по шагам, сначала предпросмотр.
- [Что удаляется](/before-you-run/what-gets-deleted) — прочитайте до любого реального запуска.
- [Справочник CLI](/reference/cli) — все параметры.
