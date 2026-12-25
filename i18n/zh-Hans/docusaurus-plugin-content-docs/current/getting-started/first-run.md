---
title: "第一次运行 macleanup，一步一步来"
description: "第一次使用 macleanup 的分步指南：预览，阅读报告，运行一个清理项，再逐步扩大。在你选择运行清理之前，什么都不会删除。"
topics: [getting-started, tutorial, dry-run, walkthrough]
sidebar_position: 2
sidebar_label: "第一次运行"
keywords: [macleanup tutorial, first cleanup mac, how to use macleanup]
---

# 第一次运行

**在第 5 步之前，这份指南什么都不删**。选择第一次清理之前，请先看预览和[它的局限](/before-you-run/dry-run#the-honest-limits-of-a-preview)。

## 第 0 步：检查你的备份 {#step-0--check-your-backup}

第一次清理之前要有一份最新的备份，尤其是在运行直接删除的清理项之前。如果配置了 Time Machine，你还可以请求创建一个本地快照：

```bash
tmutil snapshot
```

本地快照不能代替单独的备份，而且没有配置 Time Machine 时可能无法使用。macleanup 没有内置的撤销功能。

## 第 1 步：查看清理项目录 {#step-1--see-the-section-catalogue}

```bash
npx macleanup --list
```

这会打印全部 28 个清理项，然后退出。其他一切都用清理项编号来表达：`--only 23` 和 `--profile dev` 说的都是“这些编号”。完整说明见 [28 个清理项](/reference/sections)。

## 第 2 步：预览安全组合 {#step-2--preview-the-safe-batch}

```bash
npx macleanup --dry-run --all
```

`--all` 运行**安全组合**，即清理项 `0, 3, 5, 7, 8, 9, 15, 18, 22, 26`：包管理器缓存、用户缓存、旧日志、临时文件、更新缓存，以及几份只读报告。加上 `--dry-run`，它什么都不删，只报告将会删除什么，并估算能腾出的空间。

阅读输出。如果列出的内容让你不放心，就停下来，先查清那个清理项再继续。

如果回滚内容很长，就保存下来：

```bash
npx macleanup --dry-run --all --no-color > ~/Desktop/macleanup-preview.txt
```

## 第 3 步：运行一次什么都不删的检查 {#step-3--run-an-audit-that-deletes-nothing}

```bash
npx macleanup --profile audit --dry-run
```

`audit` 方案是清理项 `0, 12, 18, 21, 25, 26`：系统健康、App 残留数据、大文件、闲置 App、LaunchAgents 检查和磁盘使用报告。`--dry-run` 保证这第一遍什么都不删。它仍可能把带日期的 `.txt` 文件写到 `~/.macleanup/reports/`。

```bash
open ~/.macleanup/reports/
```

这些报告会告诉你磁盘空间到底去了哪里，这通常比任何一次清理都更有用。

## 第 4 步：选一个清理项，预览它 {#step-4--pick-one-section-and-preview-it}

从小处开始。清理项 3 针对包管理器缓存。移除的软件包可能需要重新下载，某个软件包也可能已经无法从它的 registry 获取。

```bash
npx macleanup --only 3 --dry-run
```

如果空间不足是因为旧项目的构建，就改为预览清理项 23，但请先读[清理项 23 会做什么](/before-you-run/what-gets-deleted)，因为删掉的 `node_modules` 只有在锁文件仍能解析时才能重新安装：

```bash
npx macleanup --only 23 --stale-build-days 90 --dry-run
```

## 第 5 步：正式运行 {#step-5--run-it-for-real}

去掉 `--dry-run`，其他部分原样不动：

```bash
npx macleanup --only 3
```

清理项动手前会询问。回答它，看着它运行，再查看空间：

```bash
df -h /
```

## 第 6 步：使用交互菜单 {#step-6--use-the-interactive-menu}

```bash
npx macleanup
```

不带参数运行就会打开菜单：一次选一个清理项，每个删除步骤都要确认。在你还不清楚每个清理项在*你的*电脑上会做什么时，这是最好的模式，也是不用 `--i-understand-deep` 参数就能运行深度清理项的唯一途径。

当清理项询问 **“Select items (1..N)”** 时：

| 你输入 | 意思是 |
|---|---|
| `all` 或 `a` | 每一项 |
| `none` 或什么都不输入 | 一项都不选 |
| `1,3,5-7,12` | 第 1、3、5、6、7 和 12 项 |
| `7-3` | 颠倒的范围，自动更正为 3..7 |

超出范围或无法识别的输入会被忽略。

## 第 7 步：养成习惯 {#step-7--settle-into-a-routine}

知道哪些清理项适合你的电脑之后，选一个频率：

```bash
# 每周一次，大体安全。加上 --yes 之前先预览一次。
macleanup --profile minimal --dry-run

# 开发缓存，加上陈旧的构建目录
macleanup --profile dev --dry-run

# 无人值守，在你验证过这条命令之后
macleanup --all --yes --quiet --notify
```

:::warning[设为自动运行之前，先检查方案]
`--profile minimal` 现在不碰废纸篓。其他方案仍可能删除你需要的数据。加上 `--yes` 之前，始终先用 `--dry-run` 运行方案。
:::

更多现成的命令：[常用命令](/recipes)。

## 现在你的磁盘上有什么 {#what-you-now-have-on-disk}

```
~/.macleanup/
├── logs/
│   └── macleanup-YYYY-MM-DD.log
└── reports/
    ├── orphans-YYYY-MM-DD.txt
    ├── unused-apps-YYYY-MM-DD.txt
    ├── large-files-YYYY-MM-DD.txt
    └── …
```

日志会一直保留，而且很小。想清理的时候再清理：

```bash
macleanup --prune-history 30 --dry-run   # 预览
macleanup --prune-history 30             # 删除超过 30 天的日志和报告
```

## 如果出了问题 {#if-something-went-wrong}

- 清理之后某个工具不能用了 → [恢复](/recovery)
- 命令报错或表现异常 → [疑难解答](/troubleshooting)
- 清理项没有找到你以为会找到的东西 → [常见问题](/faq)

`macleanup --report-issue` 打开一份预先填好的 GitHub issue，附上在本地收集的环境信息。在你点击 Submit 之前，不会传送任何内容。

## 下一步 {#next}

- [28 个清理项](/reference/sections)：每个编号做什么。
- [方案](/reference/profiles)：五个有名称的组合。
- [命令行参考](/reference/cli)：一页看全每个参数。
