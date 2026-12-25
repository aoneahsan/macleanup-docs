---
title: "用 npx、npm 或 git 安装 macleanup"
description: "在 macOS 11 或更高版本上运行 macleanup 的三种方式：用 npx，无需安装；用 npm 全局安装；或用 git 检出，不需要 Node。"
topics: [installation, npx, npm, macos, setup]
sidebar_position: 1
sidebar_label: "安装"
keywords: [install macleanup, npx macleanup, macleanup npm, macos cleanup install]
---

# 安装

**macleanup 有三种运行方式，三种都用同样的参数执行同一个脚本**。按使用频率来选：偶尔清理用 `npx`，经常清理就全局安装；想先读完每一行代码，或者根本没有 Node，就用 git 检出。

## 系统要求 {#requirements}

| | |
|---|---|
| 操作系统 | **macOS 11 或更高版本**。在其他系统上会拒绝启动，没有 Linux 或 Windows 版本 |
| Shell | bash **3.2+**，就是 Apple 自带的版本，所以不用安装什么 |
| Node.js | 只有方式 1 和 2 需要。git 检出不需要 |
| 架构 | Apple 芯片 (arm64) 和 Intel (x64) |
| 磁盘 | 脚本是单个文件，约 150 KB |

## 方式 1：无需安装，用 `npx`（推荐） {#method-1--zero-install-via-npx-recommended}

```bash
npx macleanup
```

npm 把软件包取到它的缓存里，运行交互菜单，之后回收缓存。不会永久安装任何东西。

```bash
npx macleanup --dry-run --all   # 预览安全组合，什么都不删
npx macleanup --list            # 打印每个清理项，然后退出
npx macleanup --version         # 打印版本
```

要强制使用最新发布的版本，避开过时的 npx 缓存：

```bash
npx macleanup@latest --version
```

:::tip[你的日志和报告从不放在 npx 缓存里]
它们写到个人文件夹中的 `~/.macleanup/{logs,reports}/`，所以每次用 `npx` 运行、以及随后回收缓存之后，它们都还在。见[报告和日志](/reference/reports-and-logs)。
:::

## 方式 2：全局安装，用 `npm` {#method-2--global-install-via-npm}

适合经常清理或用 cron 运行的情况，省得每次都让 npx 重新取一遍。

```bash
npm install -g macleanup
```

这会把**两条完全相同的命令**放进你的 `PATH`：

```bash
macleanup --version
macleanup --version      # 同一个程序，同样的行为
```

本文档的示例都用 `macleanup`。换成 `npx macleanup` 或 `./macleanup.sh` 都可以，参数的解析完全一样。

更新和移除：

```bash
npm update -g macleanup     # 更新
npm uninstall -g macleanup  # 移除命令
```

卸载软件包**不会**移除 `~/.macleanup/`。如果那个数据目录也要删除，请在卸载之前运行 [`macleanup --uninstall-data`](/reference/cli#uninstall-data)，或之后手动移除这个文件夹。

## 方式 3：直接用 git 检出，不需要 Node {#method-3--direct-git-checkout-no-node-required}

想在运行之前先读源代码，就选这种方式。对一个会删除文件的工具，有这样的要求很合理。

```bash
git clone https://github.com/aoneahsan/macleanup.git
cd macleanup
chmod +x macleanup.sh
./macleanup.sh
```

整个工具只有两个文件：

| 文件 | 是什么 |
|---|---|
| `macleanup.sh` | 整个工具，纯 bash，没有依赖 |
| `bin/macleanup.js` | 一个小的 Node 启动器，只负责用 `bash` 启动上面的脚本；有它 `npx` 才能用 |

用任何编辑器打开都行。没有构建步骤，没有压缩代码，也没有附带的二进制文件。

## 检查安装 {#verify-the-install}

```bash
macleanup --version     # 打印版本
macleanup --list        # 打印全部 28 个清理项，然后退出
```

这两条命令都不删除任何东西。想知道清理项编号的含义，`--list` 是最快的办法。

## 运行的第一条命令 {#first-command-to-run}

不要一上来就正式清理。先预览：

```bash
macleanup --dry-run --all
```

然后阅读[第一次运行](/getting-started/first-run)，跟着完整走一遍。

## 可选：配置文件 {#optional-a-config-file}

如果你发现自己总在重复同样的期限设置，就把它们写进 `~/.macleanuprc`：

```ini
# ~/.macleanuprc
cache-age-days = 60
idle-days = 120
large-file-size-gb = 2
```

命令行上明确写出的参数始终优先于这个文件。见[配置](/reference/configuration)。

## 解决安装问题 {#troubleshooting-the-install}

| 症状 | 原因和解决办法 |
|---|---|
| `npx: command not found` | 没有安装 Node。从 [nodejs.org](https://nodejs.org) 安装，或用不需要 Node 的方式 3 |
| `permission denied: ./macleanup.sh` | 可执行权限丢了。`chmod +x macleanup.sh` |
| `this tool only runs on macOS. Detected platform: linux` | 没有 Linux 版本，脚本使用 macOS 独有的路径和命令 |
| `bash 3.2+ required` | 正在用一个异常旧的 bash 运行脚本 |

更多症状和解决办法：[疑难解答](/troubleshooting)。

## 下一步 {#next}

- [第一次运行](/getting-started/first-run)：分步指南，先从预览开始。
- [会删除什么](/before-you-run/what-gets-deleted)：任何正式运行之前都先读这一页。
- [命令行参考](/reference/cli)：每个参数。
