---
title: "macleanup 把报告和日志写到哪里"
description: "macleanup 把带日期的运行日志和各清理项的报告写到哪里、每份里有什么，以及怎样更改位置、不写或清理旧文件。"
topics: [reference, logs, artefacts, output]
sidebar_position: 5
sidebar_label: "报告和日志"
keywords: [macleanup logs, macleanup report files, dot macleanup directory, prune-history]
---

# 报告和日志

**每次运行 macleanup 都会写一份带日期的日志，会产生列表的清理项还会写一份带日期的 `.txt` 文件**。两者都在你的个人文件夹里，从不放在 npx 缓存中，所以每次运行以及随后回收缓存之后，它们都还在。

## 文件放在哪里 {#where-the-files-live}

```
~/.macleanup/
├── archives/          (5.1.0+, only with --archive-path)
│   └── <date>-<name>.tar.gz
├── logs/
│   └── macleanup-YYYY-MM-DD.log
└── reports/
    ├── orphans-YYYY-MM-DD.txt
    ├── unused-apps-YYYY-MM-DD.txt
    ├── large-files-YYYY-MM-DD.txt
    ├── stale-build-YYYY-MM-DD.txt
    ├── large-stale-YYYY-MM-DD.txt
    ├── launch-audit-YYYY-MM-DD.txt
    └── disk-usage-YYYY-MM-DD.txt
```

```bash
open ~/.macleanup/reports/
```

## 每个文件里有什么 {#what-each-file-holds}

| 文件 | 由谁写入 | 内容 |
|---|---|---|
| `orphans-*.txt` | 清理项 12 | 找不到已安装的所属 App 的应用程序数据；从 5.1.0 起，还包括看起来像残留、但因最近动过而跳过的条目，供你查看 |
| `unused-apps-*.txt` | 清理项 21 | 闲置超过 `--threshold` 天的应用程序 |
| `large-files-*.txt` | 清理项 18 | `$HOME` 下所有 ≥ 500 MB 的文件，不按时间过滤 |
| `stale-build-*.txt` | 清理项 23 | 超过 `--stale-build-days` 没动过的构建目录 |
| `large-stale-*.txt` | 清理项 24 | ≥ `--large-file-size-gb` GB、闲置超过 `--large-file-days` 的文件 |
| `launch-audit-*.txt` | 清理项 25 | 残留的 LaunchAgents 和 LaunchDaemons；从 5.1.0 起，还包括你的用户和系统这两个 launchd 域中已加载的 Homebrew 服务和第三方服务 |
| `disk-usage-*.txt` | 清理项 26 | `$HOME` 和 `~/Library` 中各目录的占用 |

这些文件**在试运行时也会写入**，所以用它们查看很长的候选列表最方便，比在终端里往回翻好得多：

```bash
macleanup --only 23 --stale-build-days 90 --dry-run
open ~/.macleanup/reports/
```

清理项 12 的报告里有条目被跳过，并不能证明没有残留；请自己查看列表。清理项 25 会读取两个 launchd 域，因为 `brew services list` 在一个域里可能显示 `none`，而 root 服务其实正在运行。

由 [`--archive-path`](/reference/cli#archive-path) 写入的归档可能含有设置、会话或密钥，所以文件夹的权限是 700，每个文件的权限是 600。

## 运行摘要 {#session-summary}

从 5.1.0 起，运行结束时的摘要按四种方式统计清理项：

| 计数 | 含义 |
|---|---|
| 尝试 | 本次运行选中的每个清理项 |
| 完成 | 完成了工作的清理项 |
| 跳过 | 没有运行的清理项，每个都附原因，例如没有 `--i-understand-deep` 而被拒绝的深度清理项 |
| 失败 | 因错误而停止的清理项 |

跳过或失败的清理项从不计为完成。

摘要还会显示本地 APFS 快照的数量。**在 macOS 释放这些快照之前，删掉的文件可能不会腾出磁盘空间**，所以可用空间的增加可能少于估算的腾出量。处理本地 Time Machine 快照的是清理项 11；选择它之前，请先读[它的说明](/reference/sections#section-11--time-machine-local-snapshots)。

## 署名文件头 {#the-credits-header}

每份日志和每个 `.txt` 都以文件头开始，写明工具版本、作者、仓库网址、npm 网址、运行时间和主机。因此每个文件都能说明自己的来历。几个月后有人把它贴进工单，而没人记得是什么生成的，这时就很有用。

## 控制它们写到哪里 {#controlling-where-they-go}

| 参数 | 环境变量 | 默认值 |
|---|---|---|
| `--logs-dir PATH` | `MACLEANUP_LOGS_DIR` | `~/.macleanup/logs` |
| `--reports-dir PATH` | `MACLEANUP_REPORTS_DIR` | `~/.macleanup/reports` |

```bash
macleanup --logs-dir /tmp/mc --reports-dir /tmp/mc-out --only 18
```

## 关闭它们 {#turning-them-off}

| 默认行为 | 怎样更改 |
|---|---|
| 日志永久保留，每天一份 | `--cleanup-logs-on-finish` 在退出时删除**本次运行**的日志 |
| 每个相关清理项写一份 `.txt` | `--no-reports` 全部不写；运行日志仍会写入 |

```bash
macleanup --only 18 --cleanup-logs-on-finish   # 只扫描一次，不留下任何文件
macleanup --all --yes --no-reports             # cron 运行，只写日志
```

一份日志每天约 50 KB，所以保留它们几乎不占空间。

## 查看你的历史记录 {#reviewing-your-history}

```bash
macleanup --stats
```

打印数据目录的位置、日志数量和总大小、最旧和最新的日志、`.txt` 数量和总大小，以及最近的八个文件。

## 清理旧文件 {#pruning-old-artefacts}

```bash
macleanup --prune-history 30 --dry-run   # 预览 30 天的清理
macleanup --prune-history 30             # 真的清理
macleanup --prune-history                # 默认：超过 90 天
```

从两个子目录中删除超过 N 天的日志**和** `.txt` 文件。它遵守 `--dry-run`，执行后立即退出，从不进入菜单，也不运行任何清理项。

## 移除数据目录 {#removing-the-data-directory}

```bash
macleanup --uninstall-data --dry-run   # 看看会移除什么
macleanup --uninstall-data             # 输入确认之后移除
```

移除整个 `~/.macleanup` 目录：日志、`.txt` 文件和首次运行标记。标记删除后，只显示一次的欢迎画面会在下次运行时再次出现。

卸载 npm 软件包**不会**移除这个目录。如果想清除干净，请先运行 `--uninstall-data`。

## 机器可读的输出 {#machine-readable-output}

写脚本时，用 `--json` 通常比解析 `.txt` 更好：

```bash
macleanup --all --yes --json | jq '{freed: .freed_kb, sections: .sections_done}'
```

对象中的 `reports` 数组列出**那次运行**写入的文件；在 4.6.1 之前，它会列出目录中的所有文件，包括同一天早先运行留下的。完整结构见 [`--json`](/reference/cli#json-output)。

想在运行过程中跟踪每个清理项、项目和结果，请改用 [`--json-events`](/reference/json-events)。它的 `summary` 事件带有尝试、完成、跳过和失败的清理项编号，`disk` 事件带有快照数量。

## 下一步 {#next}

- [配置](/reference/configuration)：永久设置这些目录。
- [命令行参考](/reference/cli)：`--stats`、`--prune-history`、`--json`。
- [常用命令](/recipes)：保存输出以便查看。
