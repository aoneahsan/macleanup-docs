---
title: "Решение проблем с macleanup по симптомам"
description: "Симптом, причина и решение для проблем, с которыми сталкиваются на деле: ошибки установки, секции, которые ничего не находят, запросы разрешений и медленный поиск."
topics: [troubleshooting, errors, fixes, support]
sidebar_position: 1
sidebar_label: "Решение проблем"
keywords: [macleanup not working, macleanup command not found, section 23 finds nothing, macleanup permission]
---

# Решение проблем

**Сначала симптом, затем причина, затем решение.** Вопросы вида «почему это устроено именно так» — в [Частых вопросах](/faq). Чтобы вернуть инструменты, удалённые из-за ошибки секции 23 в v4.3.0, откройте [Восстановление](/recovery).

Если ничего здесь не помогло:

```bash
macleanup --report-issue
```

Откроется заполненное обращение на GitHub с данными о среде, собранными **локально**. Пока вы не нажмёте Submit, ничего не передаётся.

## Установка и запуск {#install-and-invocation}

### `npx: command not found` {#npx-command-not-found}

Node не установлен. Установите его с [nodejs.org](https://nodejs.org) или возьмите [копию репозитория](/getting-started/installation), где Node не нужен.

### `permission denied: ./macleanup.sh` {#permission-denied-macleanupsh}

Файл потерял право на выполнение, обычно после распаковки zip или копирования между томами.

```bash
chmod +x macleanup.sh
./macleanup.sh
```

### `command not found: macleanup` после `npm install -g` {#command-not-found-macleanup-after-npm-install--g}

В `PATH` вашей оболочки нет глобальной папки программ npm.

```bash
npm config get prefix          # например, /usr/local
echo $PATH | tr ':' '\n'       # есть ли там <prefix>/bin?
```

Добавьте её в `~/.zshrc` (или `~/.bash_profile`) и перечитайте файл:

```bash
export PATH="$(npm config get prefix)/bin:$PATH"
```

После этого `which macleanup` должна найти команду.

### `bundled script not found at …macleanup.sh` {#bundled-script-not-found-at-macleanupsh}

Пакет npm повреждён или распакован не полностью.

```bash
npm uninstall -g macleanup
npm cache clean --force
npm install -g macleanup
```

Или обойдите кэш совсем: `npx --yes macleanup --version`.

### `this tool only runs on macOS. Detected platform: linux` {#this-tool-only-runs-on-macos-detected-platform-linux}

Исправить это нельзя, версии для Linux нет. macleanup читает пути, которые есть только в macOS (`~/Library`, `/private/var/folders`, снимки APFS), и вызывает `tmutil`, `xcrun`, `dscacheutil`, `mDNSResponder`, `launchctl` и `osascript`. Аналогов в Linux у них нет.

### `bash 3.2+ required` {#bash-32-required}

Используется необычно старая версия bash. Запустите скрипт системным bash:

```bash
/bin/bash --version
/bin/bash macleanup.sh
```

### `Unknown option` для параметра, который существует {#unknown-option-on-a-flag-that-exists}

До 4.5.1 форма `--flag=value` отклонялась с кодом завершения 2. Обновитесь или пишите через пробел:

```bash
macleanup --cache-age-days 30    # работает всегда
macleanup --cache-age-days=30    # 4.5.1 и новее
```

## Секция ничего не находит {#a-section-finds-nothing}

### «No large stale files found», а Finder показывает файл на 5 ГБ {#no-large-stale-files-found--but-finder-shows-a-5-gb-file}

Секция 24 требует, чтобы **и** `atime`, и `mtime` были старше порога. Если вы недавно открывали файл, время доступа свежее и файл не отмечается. Это работает правило безопасности, а не ошибка.

```bash
macleanup --only 24 --large-file-days 30 --dry-run   # меньший срок
macleanup --only 18                                  # только по размеру, без фильтра по возрасту
```

### Секция 23 не находит старых сборок, хотя старый `node_modules` лежит на месте {#section-23-reports-zero-stale-builds-but-the-old-node_modules-is-right-there}

Возможны три причины:

**Редактор обновляет atime.** Языковой сервер, который читает файлы для автодополнения, считается доступом. Уменьшите порог:

```bash
macleanup --only 23 --stale-build-days 30 --dry-run
```

**Папка находится внутри защищённого пути инструментов.** Секция 23 никогда не заходит в `~/.bun`, `~/.pnpm-store`, `~/.local/share/pnpm`, `~/.npm-packages`, `~/.volta` и им подобные. Кэши инструментов — работа секции 3:

```bash
macleanup --only 3
```

**Ваши папки поиска её не охватывают.** Укажите, где лежит ваш код:

```bash
macleanup --only 23 --scan-roots "$HOME/repos:$HOME/work:$HOME/code" --dry-run
```

### Секция 23 выдаёт ошибку: «no scan roots found, pass `--scan-roots`» {#section-23-errors-no-scan-roots-found-pass---scan-roots}

Так и задумано. Секция 23 отказывается молча просматривать весь `$HOME`: именно это и было [ошибкой v4.3.0](/recovery). Она сама ищет обычные папки разработки (`~/Projects`, `~/Code`, `~/Developer`, `~/dev`, `~/repos`, `~/work`, `~/Documents`, `~/Desktop`, `~/Downloads`), а если их нет, просит указать папку явно:

```bash
macleanup --only 23 --scan-roots "$HOME/path/to/your/code"
```

### Секция 21 пропустила приложение, которым не пользовались годами {#section-21-missed-an-app-i-have-not-used-in-years}

Ни один из пяти признаков последнего использования не дал пригодной даты, поэтому приложение пропущено: инструмент намеренно отмечает меньше, чтобы не ошибиться.

Обычные причины: Spotlight заново строит индекс после обновления macOS или `mdutil -E /`; приложение установили, но ни разу не открыли, и данных о последнем использовании нет нигде; приложение хранит своё состояние в нестандартном месте.

Автоматического решения нет. Дождитесь, пока Spotlight закончит, или перетащите приложение в Корзину сами.

### Секция Docker сообщает, что демон не работает {#docker-section-says-the-daemon-is-not-running}

Запустите Docker Desktop, дождитесь, пока значок кита перестанет двигаться, и снова запустите секцию 4. Или пропустите её:

```bash
macleanup --all --exclude 4 --yes
```

### `xcrun simctl delete unavailable failed` {#xcrun-simctl-delete-unavailable-failed}

Xcode открыт или выполняет сборку и держит блокировку среды симуляторов. Полностью закройте Xcode и снова запустите секцию 1.

## Удаление не подействовало {#deletions-that-did-not-take-effect}

### Корзина на самом деле не очистилась {#the-trash-did-not-actually-empty}

Какой-то файл в ней защищён, занят работающим приложением или принадлежит другому пользователю.

```bash
ls -la  ~/.Trash/       # что там ещё осталось
ls -laO ~/.Trash/       # флаг 'uchg' значит, что пользователь запретил менять файл
chflags -R nouchg ~/.Trash/
macleanup --only 10
```

### Снимки Time Machine удалены, а свободного места не прибавилось {#time-machine-snapshots-were-deleted-but-free-space-did-not-change}

Это нормально. APFS возвращает место снимков **постепенно**, когда оно действительно нужно диску. Запросите освобождение или просто подождите:

```bash
macleanup --only 22
```

### Секция пропущена с сообщением о sudo {#a-section-was-skipped-with-a-sudo-message}

Секции нужны права root, а sudo был недоступен или вы указали `--no-sudo`. macleanup пропускает такие секции, а не выполняет их наполовину. sudo требуют секции 6, 7 (системные журналы), 9 (обновления системы), 11, 13, 14, 20, 25 (системные LaunchAgents) и 27 (только необязательная очистка шрифтов).

### Глубокая секция отклонена в пакетном режиме {#a-deep-section-was-refused-in-batch-mode}

Это тоже нормально. Секциям 6, 10, 11, 14, 21 и 24 для запуска без присмотра нужен `--i-understand-deep` **вдобавок к** `--yes`:

```bash
macleanup --only 21 --yes                       # отклоняется, предупреждает и пропускает
macleanup --only 21 --yes --i-understand-deep   # выполняется
macleanup --only 21 --yes --dry-run             # предпросмотр разрешён всегда
```

## Разрешения {#permissions}

### `osascript` снова и снова просит разрешение на автоматизацию {#osascript-keeps-asking-for-automation-permission}

macOS требует явного разрешения, чтобы одно приложение управляло другим. Здесь это Finder: он перемещает объекты в Корзину, и через него же идёт уведомление.

Откройте **Системные настройки → Конфиденциальность и безопасность → Автоматизация**, найдите свой терминал (Терминал, iTerm, Warp…) и разрешите ему управлять **Finder** и **System Events**.

`--notify` отвечает за уведомление о завершении, а не за перемещение в Корзину через Finder. Если доступ к Finder запрещён, секции 12, 21 и 24 предупреждают и оставляют объекты на месте. Дайте разрешение, прежде чем повторять эти секции.

## Журналы и отчёты {#logs-and-reports}

### Папки `~/.macleanup/` нет {#macleanup-does-not-exist}

Ещё не запускалось ничего, что пишет файлы: `--list` и `--version` её не создают. Запустите любую секцию:

```bash
macleanup --only 0
```

### Файлы отчётов перестали появляться {#report-files-stopped-appearing}

Либо действует `--no-reports`, либо `MACLEANUP_REPORTS_DIR` указывает туда, куда у вас нет права писать.

```bash
echo "$MACLEANUP_REPORTS_DIR"
macleanup --reports-dir ~/.macleanup/reports --only 23 --dry-run
ls -la ~/.macleanup/reports/
```

### Журналы накапливаются {#logs-are-piling-up}

По одному файлу в день, хранятся всегда, примерно по 50 КБ каждый. За несколько лет набирается заметно:

```bash
macleanup --prune-history 90            # встроенное удаление старых
macleanup --cleanup-logs-on-finish      # для одного запуска: удалить его журнал
macleanup --uninstall-data              # полностью удалить ~/.macleanup
```

### Пробный запуск показал `freed_kb: 0` {#a-dry-run-reported-freed_kb-0}

Исправлено в 4.6.1. Прежние версии печатали заметки «would clear» по папкам, но не считали итог, поэтому предпросмотр всегда показывал `0 B`. Обновитесь:

```bash
npx macleanup@latest --version
```

## Быстродействие {#performance}

### Секция 18 или 24 работает долго {#section-18-or-24-takes-a-long-time}

Обе просматривают весь `$HOME`, а это медленно, если домашний каталог большой.

Секция 18 только читает; дайте ей закончить, обычно это около минуты. Секцию 24 можно сузить:

```bash
macleanup --only 24 --large-file-size-gb 5 --large-file-days 365 --dry-run
```

### Секция 23 работает медленно {#section-23-is-slow}

Дайте ей точные папки поиска, чтобы она не обходила широкие:

```bash
macleanup --only 23 --scan-roots "$HOME/Code" --dry-run
```

`~/Downloads` и `~/Documents` находятся автоматически; часто это самые большие папки, где файлов сборки меньше всего.

## Всё ещё не получается {#still-stuck}

```bash
macleanup --stats          # что запускалось и где лежат журналы
macleanup --check-update   # вышла ли новая версия?
macleanup --report-issue   # заполненное обращение на GitHub, данные собраны локально
```

Последние 50 строк самого нового журнала копируются в буфер обмена (если доступен `pbcopy`), чтобы вы сразу вставили их в обращение.

## Дальше {#next}

- [Восстановление](/recovery) — как вернуть инструменты, удалённые ошибкой v4.3.0.
- [Частые вопросы](/faq) — вопросы вида «почему это устроено именно так».
- [Модель безопасности](/before-you-run/safety-model) — что гарантируют ограничения.
