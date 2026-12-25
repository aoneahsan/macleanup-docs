---
title: "Обновление до macleanup 5.0"
description: "macleanup 5.0.0 везде использует одно имя: что изменилось для команды, папки с данными, файла настроек и переменных и что делает первый запуск 5.x."
topics: [upgrade, migration, installation, configuration]
sidebar_position: 3
sidebar_label: "Обновление до 5.0"
keywords: [macleanup 5.0.0, upgrade macleanup, macleanup command renamed, macleanuprc, MACLEANUP_LOGS_DIR]
---

# Обновление до 5.0

**В macleanup 5.0.0 у всего одно имя: у команды, скрипта, папки с данными, файла настроек и переменных среды.** Запускайте `macleanup` или `npx macleanup`. В большинстве случаев делать вручную ничего не нужно: первый запуск 5.x копирует прежние журналы и отчёты.

## Что изменилось {#what-changed}

| До 5.0.0 | Начиная с 5.0.0 | Что происходит со старым именем |
|---|---|---|
| Команда `mac-cleanup` | Команда `macleanup` | Удалена. Замените вызов на `macleanup` в скриптах и псевдонимах оболочки. |
| `mac-cleanup.sh` | `macleanup.sh` | Переименован в пакете и репозитории. |
| `~/.mac-cleanup/` | `~/.macleanup/` | Копируется один раз при первом запуске 5.x. Оригинал остаётся на месте. |
| `~/.mac-cleanuprc` | `~/.macleanuprc` | По-прежнему читается, если нового файла нет, с примечанием. |
| `MAC_CLEANUP_LOGS_DIR`, `MAC_CLEANUP_REPORTS_DIR`, `MAC_CLEANUP_RC` | `MACLEANUP_LOGS_DIR`, `MACLEANUP_REPORTS_DIR`, `MACLEANUP_RC` | В 5.x по-прежнему читаются, если новая переменная не задана, с примечанием. |
| Журнал за день `mac-cleanup-YYYY-MM-DD.log` | `macleanup-YYYY-MM-DD.log` | Новые журналы получают новое имя. Скопированные сохраняют своё. |

## Что делает первый запуск 5.x {#what-the-first-5x-run-does}

Если `~/.mac-cleanup/` существует, а `~/.macleanup/` нет, macleanup копирует всю папку в `~/.macleanup/` и создаёт внутри файл-метку `.migrated-from-4x`. Оригинал он никогда не перемещает и не удаляет. После этого `--stats` и `--prune-history` читают новую папку.

```text
[NOTE] Copied /Users/you/.mac-cleanup to /Users/you/.macleanup. The old folder was left in place; remove it when you no longer need it.
```

Если скопировать не удалось, например диск заполнен, macleanup сообщает об этом, а старые журналы и отчёты остаются там, где были.

## Завершите обновление {#finish-the-upgrade}

1. Исправьте скрипты, псевдонимы и задания по расписанию, которые вызывают старую команду:

   ```bash
   macleanup --version   # macleanup 5.0.0
   ```

2. Переименуйте файл настроек, если он у вас есть:

   ```bash
   mv ~/.mac-cleanuprc ~/.macleanuprc
   ```

3. Переименуйте переменные `MAC_CLEANUP_*` в профиле оболочки в `MACLEANUP_*`.
4. Когда старые журналы и отчёты больше не нужны, удалите старую папку сами. Это безвозвратное удаление, поэтому сначала проверьте копию:

   ```bash
   ls ~/.macleanup/reports
   rm -rf ~/.mac-cleanup
   ```

Строки `[NOTE]` исчезнут, когда старые имена больше нигде не используются.
