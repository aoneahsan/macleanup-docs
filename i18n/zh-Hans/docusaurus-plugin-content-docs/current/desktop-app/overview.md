---
title: "macleanup 桌面 App"
description: "macleanup Mac App 在命令行之外多了什么：同一个脚本、磁盘用量表、试运行清单、运行回执、App，以及两个 launchd 域。"
topics: [desktop-app, macos, overview]
sidebar_position: 1
sidebar_label: "概览"
keywords: [macleanup app, macleanup desktop app, macleanup mac app, macos cleanup app, dry-run ledger]
---

# macleanup 桌面 App

**macleanup 桌面 App 在你的 Mac 上运行同一个 macleanup 脚本，只是放进了窗口**。每个清理项、方案和安全规则都和命令行用的一样。App 让每一步都看得见：运行开始之前会碰什么，结束之后做了什么。

:::info[发布状态]
桌面 App 随 macleanup 5.2.0 于 2026 年 10 月 30 日发布。从[下载页](https://macleanup.aoneahsan.com/download)获取。有没有它，命令行都能用。
:::

## 窗口多了什么 {#what-it-adds}

| 界面 | 显示什么 |
|---|---|
| 磁盘用量表 | 已用、可清除、快照占用和可用空间，让你明白为什么删了文件不一定能腾出空间 |
| 试运行清单 | 运行之前的每个路径和大小。可能是某些数据唯一副本的条目，可以选择保留、归档或删除 |
| 运行回执 | 尝试、完成、跳过和失败的清理项分别计数，并列出前后的可用空间 |
| App 和残留 | App 包、支持文件夹、容器和辅助程序，受保护的项目会说明原因 |
| 启动项 | 你账户中的代理，与系统守护进程和 Homebrew 的 root 服务并排显示，两个 launchd 域都在这里 |

清单和回执来自脚本写出的 [JSON 事件流](/reference/json-events)。标为可能唯一的条目，就是带 `unique: true` 的 `item` 事件。归档写到 `~/.macleanup/archives/`，与 [`--archive-path`](/reference/cli#archive-path) 使用的是同一个文件夹。

## 同一个脚本，同样的安全规则 {#same-script}

- **先预览**。预览不改动任何文件。阅读清单，再决定。
- **同样的恢复限制**。移到废纸篓的内容在清倒之前可以恢复；永久删除的清理项需要你自己的备份。完整清单见[会删除什么](/before-you-run/what-gets-deleted)。
- **同样的密码处理**。需要管理员密码的清理项通过 `MACLEANUP_ASKPASS` 询问，也就是 App 提供的辅助程序。
- **同一份历史记录**。App 和 `npx macleanup` 共用 `~/.macleanup/`，所以两者的日志、报告和回执都在一个地方。

更喜欢命令行？`npx macleanup` 一切不变。它仍采用 MIT 许可，没有运行次数限制。

## 这一部分的内容 {#in-this-section}

- [安装和第一次打开](/desktop-app/install)：Gatekeeper、完全磁盘访问权限、更新。
- [套餐和额度](/desktop-app/plans)：Free、Pro 和 Team 包含什么。
- [App 中的隐私](/desktop-app/privacy)：什么留在你的 Mac 上，什么会同步。
- [键盘快捷键](/desktop-app/keyboard-shortcuts)：可以更改的六个，以及 Mac 菜单自己的。
