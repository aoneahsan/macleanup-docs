---
title: "macleanup 运行之后怎样恢复文件"
description: "清理移除了你需要的东西时该怎么办，包括恢复被 v4.3.0 清理项 23 的错误弄坏的全局开发工具所需的准确命令。"
topics: [recovery, incident, restore, 4.3.0, safety]
sidebar_position: 2
sidebar_label: "恢复"
keywords: [macleanup broke my tools, restore bun pnpm after cleanup, macleanup 4.3.0 bug, brew autoremove undo]
---

# 恢复

**macleanup 没有撤销功能**。废纸篓是唯一内置的第二次机会，而且只涵盖清理项 12、21 和 24。其他的都要靠备份恢复，或重新安装。

本页先说明一般的恢复途径，再说明 v4.3.0 的那次事故，清理项 23 的安全护栏就由此而来。

## 第一步：查看废纸篓 {#first-check-the-trash}

清理项 12（App 残留数据）、21（卸载 App）和 24（长期未动的大文件）是**移动**项目，而不是删除。如果你还没有清倒废纸篓（包括在同一次会话中通过清理项 10 清倒），就打开它，把项目放回去：

```bash
open ~/.Trash
```

在访达中，右键点按项目，选择**放回原处**，把它恢复到原来的位置。

:::warning[访达权限很重要]
清倒废纸篓后就无法再恢复。如果 macOS 拒绝了访达的自动化权限，清理项 12、21 和 24 会把受影响的项目留在原处并给出警告，不会退回去直接删除。见[疑难解答](/troubleshooting)。
:::

## 第二步：查看你的快照 {#then-check-your-snapshots}

如果你在运行之前创建过快照（文档一再建议这样做，原因就在这里），就可以浏览它：

```bash
tmutil listlocalsnapshots /
```

通过 Time Machine 的界面恢复，或装载快照，把单个文件复制出来。

如果你运行过清理项 11，本地快照已被删除，这条路就走不通了。

## 什么是真的无法恢复的 {#what-is-genuinely-unrecoverable}

如实说明，因为早点知道，就不必费时间去找一个并不存在的办法：

| 由谁移除 | 能恢复吗？ |
|---|---|
| 清理项 10：清倒的废纸篓 | 不能。只能靠备份 |
| 清理项 11：Time Machine 本地快照 | 不能 |
| 清理项 14：`/private/var/folders` | 不能，它本来就是临时的。请重新启动 |
| 清理项 16：iOS 设备备份 | 不能。如果设备还在，请重新备份 |
| 清理项 17：Xcode 归档 | 不能。已发布构建的崩溃报告再也无法符号化 |
| 清理项 23：构建目录 | 只能重新安装，而且只有在锁文件仍能解析时才行 |
| 清理项 1–9、19、27：缓存和日志 | 没有需要恢复的；它们会重新生成 |

## v4.3.0 清理项 23 事故 {#the-430-incident}

**v4.3.0 有一个错误，弄坏了全局安装的开发工具**。清理项 23 会进入工具链管理目录（`~/.bun`、`~/.pnpm-store`、`~/.local/share/pnpm`、`~/.npm-packages`、`~/.volta`），并移除其中 `node_modules` 类的文件夹。

**已在 4.3.1 中修复**：加入 `CRITICAL_HOME_DIRS` 保护名单，不管时间戳如何，清理项 23 都拒绝进入这些路径；同时取消了悄悄退回 `$HOME` 的做法，清理项会报错并要求提供 `--scan-roots`，而不是扫描整个个人文件夹。

如果你用 `--scan-roots $HOME` 运行过 4.3.0，或 4.3.0 自己退回到了 `$HOME`，之后你的全局工具不能用了，那就是受到了影响。

### 恢复常见的工具链 {#restoring-the-common-toolchains}

```bash
# bun：一行 curl 就能干净地重新安装
curl -fsSL https://bun.sh/install | bash

# pnpm：corepack 随 Node 16+ 提供，不需要另外安装
corepack enable
corepack prepare pnpm@latest --activate
# 然后重新安装你的全局 pnpm 软件包，例如：
pnpm add -g typescript ts-node prettier eslint

# yarn：同样通过 corepack
corepack prepare yarn@stable --activate

# nvm + Node：如果 ~/.nvm 还在，重新 source 即可
source "$HOME/.nvm/nvm.sh"
nvm use --lts

# 全局 npm 软件包：从最近的 npm-shrinkwrap 重新安装，如果你有
# 的话；否则手动列出它们
npm install -g typescript prettier serve

# Volta、asdf、fnm、Deno、rbenv、pyenv、rustup：重新运行它们的安装程序
curl https://get.volta.sh | bash
curl https://raw.githubusercontent.com/asdf-vm/asdf/master/bin/install | sh
curl -fsSL https://fnm.vercel.app/install | bash
curl -fsSL https://deno.land/install.sh | sh
```

### 如果 `brew autoremove` 卸载了某个 formula {#if-brew-autoremove-uninstalled-a-formula}

这发生在 4.3.0 以 `--all` 模式运行、而你某个工具的依赖被判断为“不再需要”的时候。实际中常是 `node`、`python` 或 `openssl`，会悄悄弄坏依赖它们的一切。

```bash
brew log                                    # 最近卸载的 formula
brew install node python openssl            # 重新安装你还需要的
```

**从 4.3.1 起，`brew autoremove` 必须主动开启**，通过 [`--brew-autoremove`](/reference/cli#brew-autoremove)。它不在默认流程中。

### 为什么这件事不只关系到 4.3.0 {#why-this-matters-beyond-430}

这次事故是最有力的实际例证，说明本文档一再强调的习惯为什么重要：

- **任何正式运行之前，先用 `--dry-run` 预览**。那些不该碰的路径，在预览里就能看到。
- **给清理项 23 明确的 `--scan-roots`**。绝不要让扫描类清理项去猜你的代码放在哪里。
- **用 `--exclude-path` 保护正在进行的工作**。它可以重复，代价只是一个参数。

## 如果某个项目的依赖被移除了 {#if-a-projects-dependencies-were-removed}

清理项 23 删除的是构建目录，不是源代码。你的代码和锁文件都完好，重新安装即可：

```bash
cd ~/path/to/project
npm ci            # 或：yarn install --immutable / pnpm install --frozen-lockfile
```

只有在锁文件仍能解析、registry 仍提供那些版本时才行。你已无法访问的私有 registry，或已撤回的版本，是找不回来的。正因如此，清理项 23 在[会删除什么](/before-you-run/what-gets-deleted)中归为永久删除。

## 避免下一次 {#preventing-the-next-one}

```bash
# 大范围运行之前先创建快照
tmutil snapshot

# 始终先预览一切
macleanup --profile deep --dry-run

# 明确指定扫描根目录，保护还在用的内容
macleanup --only 23 \
  --scan-roots "$HOME/Code:$HOME/repos" \
  --exclude-path "$HOME/Code/active-client" --dry-run

# 在 ~/.macleanuprc 里保持保守的期限
```

## 报告数据丢失的错误 {#reporting-a-data-loss-bug}

如果 macleanup 移除了不该移除的东西，那值得报告。`CRITICAL_HOME_DIRS` 保护名单之所以存在，就是因为有人报告了这样的问题。

```bash
macleanup --report-issue
```

凡是涉及安全的问题，例如路径穿越、意外的 `rm -rf`、数据泄露的情形，请私下发邮件到 **aoneahsan@gmail.com**，不要提交公开的 issue。

## 下一步 {#next}

- [疑难解答](/troubleshooting)：不涉及数据丢失的问题，从症状到解决办法。
- [安全模型](/before-you-run/safety-model)：这次事故之后加上的护栏。
- [会删除什么](/before-you-run/what-gets-deleted)：哪些可以恢复，哪些不能。
