---
title: "方案：macleanup 的清理项组合"
description: "macleanup 的五个方案 dev、minimal、cache-only、deep 和 audit：各自运行什么、什么时候用，以及哪些会永久删除文件。"
topics: [reference, profiles, presets, cli]
sidebar_position: 3
sidebar_label: "方案"
keywords: [macleanup profiles, macleanup dev profile, macleanup audit profile, mac cleanup preset]
---

# 方案

**方案就是一组有名称的清理项编号**，常见的工作只用一个参数，不必写一长串列表。`--profile NAME` 选择方案，`--exclude` 从中减去清理项。

```bash
macleanup --profile dev --dry-run
macleanup --profile deep --exclude 14,17 --yes
```

## 五个方案 {#the-five-profiles}

| 方案 | 清理项 | 会永久删除吗？ | 什么时候用 |
|---|---|:-:|---|
| `audit` | `0, 12, 18, 21, 25, 26` | 经你确认，可以移到废纸篓或移除启动项 | 在决定任何事之前，先弄清磁盘空间去了哪里 |
| `dev` | `1, 2, 3, 4, 23` | ⚠️ 会：清理项 23 | 腾出开发工具缓存和陈旧 `node_modules` 占用的空间 |
| `minimal` | `5, 7, 8, 9` | 不会 | 每周快速清理一次，不碰废纸篓 |
| `cache-only` | `3, 5, 6, 7, 9, 19` | 直接删除日志和缓存 | 各层缓存和日志 |
| `deep` | `0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 17, 19, 23, 26` | ⚠️ 会：清理项 17 和 23 | 每月一次的大清理 |

:::warning[“方案”不等于“安全”]
五个方案中有两个含有会永久删除的清理项。用 `--yes` 运行任何方案之前，先用 `--dry-run` 运行它。
:::

## `audit`：只看，不动 {#audit--look-dont-touch}

```bash
macleanup --profile audit
```

清理项 `0, 12, 18, 21, 25, 26`：系统健康、App 残留数据、大文件、闲置 App、LaunchAgents 检查和磁盘使用报告。带日期的 `.txt` 文件写到 `~/.macleanup/reports/`。

清理项 0、18 和 26 是纯报告。清理项 **12 和 21 在你确认后可以把数据移到废纸篓**。清理项 25 可以永久删除选中的启动项。批量模式下，它只生成报告，除非同时提供 `--yes` 和 `--i-understand-deep`；这个组合会移除每一个候选。清理项 21 无人值守运行时也需要这两个参数。

想要一次保证只看不动的运行，就加上 `--dry-run`：

```bash
macleanup --profile audit --dry-run
```

安装之后，这是最好的第一条命令。

## `dev`：腾出开发占用的空间 {#dev--reclaim-developer-space}

```bash
macleanup --profile dev --dry-run
```

清理项 `1, 2, 3, 4, 23`：Xcode、Gradle/Android、包管理器、Docker 和陈旧的构建产物。

前三个针对开发缓存。清理项 4 还提供交互式的 Docker 卷清理，可能永久删除数据库数据；批量模式会跳过这一步。**清理项 23 会永久删除构建目录**，即 `--stale-build-days` 天没动过的 `node_modules`、`vendor`、`dist`、`.next`、`target`、`Pods`。可以配合更严格的期限和受保护的路径使用：

```bash
macleanup --profile dev --stale-build-days 120 \
  --exclude-path "$HOME/Code/active-client" --dry-run
```

也可以整个去掉清理项 23，只做开发维护而不删除构建目录。交互模式下，清理项 4 仍会提供可选的 Docker 卷清理；如果那些卷很重要，就拒绝它：

```bash
macleanup --profile dev --exclude 23 --yes
```

## `minimal`：每周的清理 {#minimal--the-weekly-sweep}

```bash
macleanup --profile minimal --dry-run
```

清理项 `5, 7, 8, 9`：用户缓存、日志、顶层的旧临时文件和更新缓存。这个方案不清倒废纸篓。清理项 10 需要明确选择，无人值守运行时同时需要 `--yes` 和 `--i-understand-deep`。

## `cache-only`：每一层缓存 {#cache-only--every-cache-layer}

```bash
macleanup --profile cache-only --dry-run
```

清理项 `3, 5, 6, 7, 9, 19`：包管理器、用户缓存、系统缓存 (sudo)、日志、更新缓存和浏览器缓存。

这个方案专注于缓存和日志，但删掉的日志和保存的窗口状态可能是独有的。清理项 6 需要 sudo，并设有深度清理项关卡，所以无人值守运行需要 `--i-understand-deep`，或者跳过它：

```bash
macleanup --profile cache-only --no-sudo --yes
```

之后浏览器缓存重建期间，第一次加载页面会变慢。

## `deep`：每月的清理 {#deep--the-monthly-clean}

```bash
macleanup --profile deep --dry-run
```

清理项 `0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 17, 19, 23, 26`，范围最广的组合。

其中两个会永久删除：

- **清理项 17**：Xcode 归档，里面有 dSYM，已发布构建的崩溃报告要靠它符号化。
- **清理项 23**：陈旧的构建目录。

常见的做法是运行 deep，去掉你想自己掌握的那两个：

```bash
macleanup --profile deep --exclude 17,23 --yes
```

注意，`deep` **不**包含清理项 14 (`/private/var/folders`)，虽然名称可能让人这样以为。清理项 14 只能从菜单或用 `--only` 运行，并且需要输入 `yes`。

## 把方案和其他参数一起用 {#combining-profiles-with-other-flags}

```bash
# 减去清理项
macleanup --profile deep --exclude 14,17

# 为方案中的清理项调整期限
macleanup --profile dev --cache-age-days 60 --yes

# 无人值守，包括设有深度清理项关卡的成员
macleanup --profile deep --yes --i-understand-deep

# 跳过所有需要 sudo 的内容
macleanup --profile cache-only --no-sudo --yes
```

`--exclude` 在方案之上生效。没有办法给方案*添加*清理项，请改用 `--only` 并写出明确的列表。

## 选择方案 {#choosing-a-profile}

```mermaid
flowchart TD
  A["你想做什么？"] --> B["只想弄清空间去了哪里"]
  A --> C["腾出空间，不冒险"]
  A --> D["腾出开发占用的磁盘"]
  A --> E["定期的大清理"]
  B --> B1["--profile audit --dry-run"]
  C --> C1["--profile cache-only"]
  D --> D1["--profile dev --dry-run<br/>再决定要不要清理项 23"]
  E --> E1["--profile deep --dry-run<br/>再用 --exclude 去掉要保留的"]
```

## 下一步 {#next}

- [28 个清理项](/reference/sections)：方案里每个编号做什么。
- [命令行参考](/reference/cli)：`--profile`、`--exclude` 和各种期限。
- [常用命令](/recipes)：按目标整理的命令，包含方案。
