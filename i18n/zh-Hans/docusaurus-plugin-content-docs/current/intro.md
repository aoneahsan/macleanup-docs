---
title: "macleanup 使用手册：简介"
sidebar_label: "简介"
description: "macleanup 是一款 macOS 清理工具，用 28 个清理项清除缓存、日志、陈旧的构建产物和不用的 App，操作前先询问，并提供真正不删文件的试运行。"
topics: [macleanup, macos, cleanup, cli, overview]
sidebar_position: 1
slug: /intro
keywords: [macleanup, mac cleanup, macos disk space, clear cache mac, cleanup cli]
---

# 简介

**macleanup 是一款 macOS 命令行清理与维护工具，它从你的电脑上删除文件来腾出磁盘空间**。它是一个 bash 脚本，包含二十八个编号的清理项：开发缓存、浏览器缓存、系统和用户日志、临时文件、App 残留数据、陈旧的构建产物、长期未动的大文件、不用的 App，以及几份只读报告。运行哪些清理项由你选择；每个会删除内容的清理项默认先询问再动手，`--dry-run` 则显示计划中的清理而不删除文件。它仍会写入平常的运行日志，除非你另外指定日志位置。

它采用 MIT 许可，除了你主动开启的版本检查之外不发出任何网络请求，只需要 macOS 11+ 和 bash 3.2+。

随 5.2.0 发布的 [macleanup 桌面 App](/desktop-app/overview) 在窗口里运行同一个脚本。有没有它，命令行都能用。

:::danger[这个工具会删除文件]
删除正是这个工具的用途，而且大部分删除**不可撤销**。许多缓存可以重新生成，但日志可能在排查问题时用得上。删掉的 `node_modules`、清除的 Xcode 归档或清倒的废纸篓，可能要靠备份才能找回。

第一次正式运行之前：先读[会删除什么](/before-you-run/what-gets-deleted)，再用 [`--dry-run`](/before-you-run/dry-run) 预览。确认会删除内容的清理项之前，查看列出的路径和恢复方式。
:::

## 三十秒版本 {#the-thirty-second-version}

```bash
# 1. 看看安全组合会删除什么，这一步什么都不删。
npx macleanup --dry-run --all

# 2. 列出每个清理项，弄清编号的含义。
npx macleanup --list

# 3. 交互运行，一次选一个清理项。
npx macleanup
```

不需要单独的安装步骤，`npx` 会取回软件包并运行。npm 可能会保留它的下载缓存。你的日志和报告写到 `~/.macleanup/`，每次运行之后都还在。

## 它擅长什么 {#what-it-is-good-at}

| 工作 | macleanup 的做法 |
|---|---|
| 腾出开发工具占用的磁盘空间 | 清理项 1–4 涵盖 Xcode、Gradle/Android、包管理器和 Docker；清理项 23 清除陈旧的 `node_modules` 之类的文件夹 |
| 清空缓存而不丢设置 | 浏览器缓存按配置文件逐个清除；不碰书签、历史记录和密码 |
| 完整卸载一个 App | 清理项 21 把 App 移到废纸篓，并移除已知的关联数据，包括 Group Containers |
| 先检查再决定 | 清理项 0、15、18 和 26 只生成报告；清理项 25 在批量模式下只报告失效的启动项，除非两个删除参数都加上 |
| 可写进脚本、可重复的清理 | `--only`、`--profile`、`--yes`、`--quiet` 和 `--json` 让它适合 cron 和 CI |

## 它不是什么 {#what-it-is-not}

在这里，说实话比在大多数工具里更要紧，因为出错的后果是丢数据：

- **它不是备份工具，也不会创建还原点**。大范围运行之前，请留一份验证过的外部备份。Time Machine 本地快照能帮你找回一部分内容，但不能代替单独的备份。
- **它不能撤销**。没有 `macleanup --undo`。清理项 12、21 和 24 移走的项目，在清倒废纸篓之前可以从那里恢复；直接删除的项目需要你自己的备份。
- **它不是 Linux 工具**。它读取 macOS 特有的路径，并调用 `tmutil`、`xcrun`、`dscacheutil`、`launchctl` 和 `osascript`。它没有 Linux 版本，在非 Darwin 平台上会拒绝启动。
- **它不了解你的项目结构**。清理项 23 按时间戳判断，删除看起来陈旧的构建目录。如果某个目录对你很重要，而你已经几个月没打开过，请用 `--exclude-path` 保护它。
- **它不能保证 App 卸载得一干二净**。它移除一个 App 已知的关联位置；开发者若把文件散落在别处，它无从得知。

## 各部分怎样配合 {#how-the-pieces-fit-together}

```mermaid
flowchart LR
  A["你选择清理项<br/>菜单 · --only · --profile · --all"] --> B{"--dry-run？"}
  B -- yes --> C["打印将会删除的内容<br/>估算腾出的空间<br/>什么都不删"]
  B -- no --> D{"会删除内容的清理项？"}
  D -- no --> E["运行报告<br/>把 .txt 写到 ~/.macleanup/reports/"]
  D -- yes --> F{"已确认？<br/>提示 · --yes · --i-understand-deep"}
  F -- no --> G["跳过这个清理项"]
  F -- yes --> H["删除 · 或移到废纸篓<br/>日志写到 ~/.macleanup/logs/"]
```

## 接下来看什么 {#where-to-go-next}

| 你想 | 阅读 |
|---|---|
| 准确知道什么会消失 | [会删除什么](/before-you-run/what-gets-deleted) |
| 安全地预览一次运行 | [用 `--dry-run` 预览](/before-you-run/dry-run) |
| 了解有哪些保证 | [安全模型](/before-you-run/safety-model) |
| 安装它 | [安装](/getting-started/installation) |
| 跟着走一遍第一次运行 | [第一次运行](/getting-started/first-run) |
| 查一个参数 | [命令行参考](/reference/cli) |
| 查一个清理项编号 | [28 个清理项](/reference/sections) |
| 复制一条能用的命令 | [常用命令](/recipes) |
| 使用桌面 App | [桌面 App](/desktop-app/overview) |
| 解决出了问题的地方 | [疑难解答](/troubleshooting) · [恢复](/recovery) |

## 项目资料 {#project-facts}

| | |
|---|---|
| 软件包 | [npm 上的 `macleanup`](https://www.npmjs.com/package/macleanup)，本文档当前对应版本 **5.3.3** |
| 安装的命令 | `macleanup` |
| 源代码 | [github.com/aoneahsan/macleanup](https://github.com/aoneahsan/macleanup) |
| 系统要求 | macOS 11+、bash 3.2+；只有使用 `npx` 或 npm 全局安装时才需要 Node |
| 许可 | MIT：可使用、修改、再分发、出售；不提供担保，不承担责任 |
| 维护者 | [macleanup 团队](/about-the-author) |
