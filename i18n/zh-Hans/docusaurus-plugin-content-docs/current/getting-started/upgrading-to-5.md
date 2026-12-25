---
title: "升级到 macleanup 5.0"
description: "macleanup 5.0.0 处处使用同一个名字：命令、数据文件夹、配置文件和变量改了什么，以及第一次运行 5.x 时会做什么。"
topics: [upgrade, migration, installation, configuration]
sidebar_position: 3
sidebar_label: "升级到 5.0"
keywords: [macleanup 5.0.0, upgrade macleanup, macleanup command renamed, macleanuprc, MACLEANUP_LOGS_DIR]
---

# 升级到 5.0

**macleanup 5.0.0 用同一个名字称呼一切：命令、脚本、数据文件夹、配置文件和环境变量**。用 `macleanup` 或 `npx macleanup` 运行。大多数升级不需要手动操作，因为第一次运行 5.x 时会复制你以前的日志和报告。

## 改了什么 {#what-changed}

| 5.0.0 之前 | 从 5.0.0 起 | 旧名称怎么处理 |
|---|---|---|
| `mac-cleanup` 命令 | `macleanup` 命令 | 已移除。请把脚本和 shell 别名改为调用 `macleanup`。 |
| `mac-cleanup.sh` | `macleanup.sh` | 在软件包和仓库中都已改名。 |
| `~/.mac-cleanup/` | `~/.macleanup/` | 第一次运行 5.x 时复制一次。原件留在原处。 |
| `~/.mac-cleanuprc` | `~/.macleanuprc` | 新文件不存在时仍会读取，并给出提示。 |
| `MAC_CLEANUP_LOGS_DIR`、`MAC_CLEANUP_REPORTS_DIR`、`MAC_CLEANUP_RC` | `MACLEANUP_LOGS_DIR`、`MACLEANUP_REPORTS_DIR`、`MACLEANUP_RC` | 在 5.x 中，新变量没有设置时仍会读取，并给出提示。 |
| 每日日志 `mac-cleanup-YYYY-MM-DD.log` | `macleanup-YYYY-MM-DD.log` | 新日志使用新名称。复制过来的日志保留原名。 |

## 第一次运行 5.x 时会做什么 {#what-the-first-5x-run-does}

如果 `~/.mac-cleanup/` 存在而 `~/.macleanup/` 不存在，macleanup 会把整个文件夹复制到 `~/.macleanup/`，并在里面写入 `.migrated-from-4x` 标记。它绝不移动或删除原件。之后 `--stats` 和 `--prune-history` 读取新文件夹。

```text
[NOTE] Copied /Users/you/.mac-cleanup to /Users/you/.macleanup. The old folder was left in place; remove it when you no longer need it.
```

如果复制失败，例如磁盘已满，macleanup 会告诉你，以前的日志和报告留在原来的位置。

## 完成升级 {#finish-the-upgrade}

1. 更新每个调用旧命令的脚本、别名或定时任务：

   ```bash
   macleanup --version   # macleanup 5.0.0
   ```

2. 如果你有配置文件，给它改名：

   ```bash
   mv ~/.mac-cleanuprc ~/.macleanuprc
   ```

3. 把 shell 配置文件中的 `MAC_CLEANUP_*` 变量都改名为 `MACLEANUP_*`。
4. 不再需要旧日志和报告时，自己移除旧文件夹。这是永久删除，所以请先检查副本：

   ```bash
   ls ~/.macleanup/reports
   rm -rf ~/.mac-cleanup
   ```

等到没有任何东西使用旧名称，`[NOTE]` 行就不再出现。
