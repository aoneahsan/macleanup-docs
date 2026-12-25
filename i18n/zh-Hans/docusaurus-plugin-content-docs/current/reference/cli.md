---
title: "命令行参考：macleanup 的每个参数"
description: "macleanup 的每个参数，从选择、确认到期限、输出和历史记录命令，附默认值、示例和退出码。"
topics: [reference, cli, flags, options]
sidebar_position: 1
sidebar_label: "命令行参考"
keywords: [macleanup flags, macleanup options, macleanup cli reference, dry-run, only, profile]
---

# 命令行参考

**macleanup 接受的每个参数、它做什么、什么时候用**。不管用哪种方式运行，参数都一样：`npx macleanup`、全局命令 `macleanup` 和直接运行 `./macleanup.sh` 解析的是同一套参数。

```
macleanup [options]
```

不带选项时，macleanup 会显示一次欢迎信息（在这台电脑上第一次运行时），然后进入交互菜单。你在菜单里一次选一个清理项，每个会删除内容的操作之前都要确认。

`--flag value` 和 `--flag=value` 两种写法都接受（`=` 写法从 4.5.1 起支持）。

## 一览 {#at-a-glance}

| 参数 | 类型 | 默认值 | 用途 |
|---|---|---|---|
| `--all` | 开关 | 关 | 批量运行每个安全的清理项 |
| `--only "L"` | 字符串 | — | 只运行列出的清理项 |
| `--exclude "L"` | 字符串 | — | 跳过列出的清理项 |
| `--profile NAME` | 字符串 | — | 运行一个有名称的组合 |
| `--yes`、`-y` | 开关 | 关 | 自动确认 `[y/N]` 提示 |
| `--i-understand-deep` | 开关 | 关 | 与 `--yes` 一起使用，允许在批量模式下运行深度清理项（6、10、11、14、21、24）和清理项 25 的删除 |
| `--dry-run` | 开关 | 关 | 预览而不删除 |
| `--no-sudo` | 开关 | 关 | 跳过每个需要 sudo 的清理项 |
| `--quiet` | 开关 | 关 | 不显示一般信息 |
| `--json` | 开关 | 关 | 在 stdout 上输出一行 JSON 运行摘要（隐含 `--quiet`） |
| `--json-events` | 开关 | 关 | 在 stdout 上输出 NDJSON 事件流（隐含 `--quiet`；5.1.0+） |
| `--no-color` | 开关 | 自动 | 关闭 ANSI 颜色 |
| `--notify` | 开关 | 关 | 完成时显示 macOS 通知 |
| `--check-update` | 开关 | 关 | 向 npm 查询是否有新版本 |
| `--brew-autoremove` | 开关 | 关 | 允许在清理项 3 中运行 `brew autoremove` |
| `--threshold N` | 整数 | 100 | “不用的 App”的闲置天数（清理项 21） |
| `--cache-age-days N` | 整数 | 100 | 缓存时间期限（清理项 1、2、3） |
| `--idle-days N` | 整数 | 100 | 闲置期限：删除关卡（12、23），突出显示（16、17） |
| `--stale-build-days N` | 整数 | 100 | 陈旧构建产物的时间（清理项 23） |
| `--large-file-days N` | 整数 | 100 | 不用的大文件的时间（清理项 24） |
| `--large-file-size-gb N` | 整数 | 1 | 大文件的最小大小，单位 GB（清理项 24） |
| `--scan-roots "P1:P2"` | 字符串 | 自动 | 清理项 23 和 24 的根目录 |
| `--exclude-path PATH` | 字符串，可重复 | — | 在任何清理项中都不碰 PATH 及其子目录（5.1.0+；之前只限清理项 23 / 24） |
| `--archive-path PATH` | 字符串，可重复 | — | 移除 PATH 之前先归档到 `~/.macleanup/archives/`（5.1.0+） |
| `--logs-dir PATH` | 字符串 | `~/.macleanup/logs` | 持久的日志目录 |
| `--reports-dir PATH` | 字符串 | `~/.macleanup/reports` | 持久的报告目录 |
| `--no-reports` | 开关 | 关 | 不写各清理项的报告 |
| `--cleanup-logs-on-finish` | 开关 | 关 | 退出时删除本次运行的日志 |
| `--list` | 开关 | 关 | 列出清理项并退出 |
| `--version`、`-V` | 开关 | 关 | 打印版本并退出 |
| `--contact` | 开关 | 关 | 打印作者联系卡 |
| `--feedback` | 开关 | 关 | 打开邮件客户端，附上预先填好的邮件 |
| `--report-issue`、`--report-bug` | 开关 | 关 | 打开一份预先填好的 GitHub issue |
| `--stats` | 开关 | 关 | 显示 `~/.macleanup` 中的运行历史 |
| `--prune-history [N]` | 整数 | 90 | 删除超过 N 天的日志和报告 |
| `--uninstall-data` | 开关 | 关 | 移除整个 `~/.macleanup` 目录 |
| `-h`、`--help` | 开关 | 关 | 显示帮助并退出 |

## 选择：运行什么 {#selection--what-runs}

### `--all` {#all}

运行**安全组合**，不逐个清理项询问。安全组合正是这些：

```
0  3  5  7  8  9  15  18  22  26
```

缓存、日志、临时文件和只读报告。没有别的。

**`--all` 从不选择深度清理项，`--all --yes` 也不例外**。要无人值守地运行清理项 6、10、11、14、21 或 24，请明确选择它们，并同时传入 `--yes` 和 [`--i-understand-deep`](#i-understand-deep)。

```bash
macleanup --all             # 安全组合，批量模式
macleanup --all --yes       # 无人值守的安全组合
macleanup --all --dry-run   # 预览它
```

:::note[清理项 13 从 4.5.0 起不在安全组合中]
它会无人值守地运行 `sudo periodic`，那是需要特权的系统维护，而不是缓存清理。请从菜单运行，或用 `--only 13`。
:::

### `--only "L"` {#only}

**只**运行列出的清理项。`L` 是用逗号分隔的编号列表，编号为 0–27。可以有空格；超出范围的编号会被忽略。

```bash
macleanup --only 5                        # 一个清理项
macleanup --only "1,2,3,4"                # 四个开发缓存清理项
macleanup --only 23 --stale-build-days 90 --dry-run
```

### `--exclude "L"` {#exclude}

跳过列出的清理项。**叠加在** `--all`、`--only` 或 `--profile` 之上。

```bash
macleanup --profile deep --exclude 14      # deep 方案，去掉需要重新启动的那个
macleanup --all --exclude "10,11"
```

### `--profile NAME` {#profile}

运行一个有名称的组合：`dev`、`minimal`、`cache-only`、`deep` 或 `audit`。与 `--exclude` 一起用可以减去清理项。完整说明见[方案](/reference/profiles)。

```bash
macleanup --profile dev --dry-run
macleanup --profile deep --exclude 14,17 --yes
```

## 确认和行为 {#confirmation-and-behaviour}

### `--yes`, `-y` {#yes}

自动确认 `[y/N]` 提示。与 `--all` 一起用，就是完全无人值守的安全清理。清理项 14 要求输入 `yes` 的确认**不受**影响，那道关卡是独立的。

只有 `--yes` **绝不会**启用深度清理项。`--only 21 --yes` 在批量模式下会被拒绝，工具会给出警告并跳过。

```bash
macleanup --all --yes                          # 无人值守的安全组合
macleanup --only 21 --yes --dry-run            # 只预览
macleanup --only 21 --yes --i-understand-deep  # 真的会卸载闲置 App
```

### `--i-understand-deep` {#i-understand-deep}

要让最深的清理项通过 `--only` 或包含它们的方案无人值守运行，**除了 `--yes` 之外还必须加上**这个参数。`--all` 从不选择它们。受限的清理项：

| 清理项 | 做什么 |
|---|---|
| 6 | 以 root 身份清除系统缓存 |
| 10 | 清倒废纸篓，包括外置宗卷的废纸篓 |
| 11 | 删除 Time Machine 本地快照 |
| 14 | 深度清除 `/private/var/folders` |
| 21 | 卸载 App 并移除关联数据 |
| 24 | 把长期未动的大文件移到废纸篓 |

没有这个参数，这些清理项在批量模式下会被拒绝，所以打错清理项编号不会触发不可撤销的操作。`--dry-run` 预览始终允许。

没有这个参数，清理项 25 在批量模式下仍会以报告形式运行。要无人值守地移除它找到的失效启动项候选，请同时提供 `--yes` 和 `--i-understand-deep`；这会选中每一个候选。

```bash
macleanup --only 14 --yes --i-understand-deep
macleanup --profile deep --yes --i-understand-deep
```

:::danger[`--only 21 --yes --i-understand-deep` 不经询问就卸载]
这个组合会把闲置超过 `--threshold` 的**每一个** App 移到废纸篓，不再有任何提示。在你依赖的电脑上运行之前，请先读[清理项 21](/reference/sections#section-21)。
:::

### `--dry-run` {#dry-run}

显示**将会**清理什么，什么都不删。每个执行删除的函数都会检查这个参数，只打印 `[dry-run] …` 而不执行。可以和其他任何参数一起用，而且始终优先。

从 4.6.1 起，试运行还会估算能腾出的空间。从 4.6.0 起，它绝不会尝试提升权限，所以预览需要 sudo 的清理项时不会询问密码。

```bash
macleanup --dry-run --all
macleanup --only 23 --dry-run
```

见[用 `--dry-run` 预览](/before-you-run/dry-run)。

### `--no-sudo` {#no-sudo}

跳过每个需要 sudo 的清理项。没有管理员权限时，或想看看不需要特权的清理项单独能做到什么时，会用得上。

需要 sudo 的清理项：6、7（系统日志）、9（系统更新）、11、13、14、20、25（系统 LaunchAgents）、27（仅限可选的系统字体缓存清除）。

```bash
macleanup --all --no-sudo
```

### `--quiet` {#quiet}

不显示 `info` 和 `note` 行；错误和警告仍会打印。最适合与 `--all --yes` 一起用于 cron 输出。

### `--json` {#json-output}

在 stdout 上输出**一行 JSON 运行摘要**。其他所有输出（给人看的摘要、日志、警告）都写到 stderr，所以 stdout 上只有这个对象。隐含 `--quiet`。

```json
{
  "tool": "macleanup",
  "version": "5.0.0",
  "dry_run": false,
  "freed_kb": 1048576,
  "disk_free_delta_kb": 1310720,
  "elapsed_s": 42,
  "sections_done": [3, 5, 7],
  "reports": ["/Users/you/.macleanup/reports/orphans-2026-06-08.txt"],
  "log_file": "/Users/you/.macleanup/logs/macleanup-2026-06-08.log"
}
```

| 字段 | 含义 |
|---|---|
| `freed_kb` | 本次运行统计到的腾出总量，单位 KB（使用 `--dry-run` 时为估算值） |
| `disk_free_delta_kb` | `/` 上可用空间的变化，限制为 ≥ 0 |
| `sections_done` | 已完成的清理项编号 |
| `reports` | **本次运行**写入的报告文件（从 4.6.1 起，不再列出同一目录中的旧文件） |

```bash
macleanup --all --yes --json | jq .freed_kb
```

### `--json-events` {#json-events}

运行过程中在 stdout 上每行输出一个 JSON 对象：`plan`、`disk`、`section_start`、`item`、`progress`、`section_result`、`error`，最后是 `summary`。给人看的输出写到 stderr。它需要 `--only`、`--profile` 或 `--all`，不能与 `--json` 一起用。隐含 `--quiet`。从 5.1.0 起提供。完整结构和退出码见 [JSON 事件流](/reference/json-events)。

```bash
macleanup --dry-run --all --json-events | jq -c 'select(.type=="section_result")'
```

### `--no-color` {#no-color}

关闭 ANSI 颜色。在非 TTY 上会自动关闭，所以主要在通过管道传给 `less -R` 或把输出保存到文件时才需要。

### `--notify` {#notify}

运行结束时通过 `osascript` 显示 macOS 通知。如果 `osascript` 不可用，就什么都不做，也不提示。

### `--check-update` {#check-update}

向公开的 npm registry 查询最新发布的版本。打印一行带标签的结果：已是最新时为 `[ OK ]`；有新版本时为 `[WARN]` 并附升级提示；网络失败时不输出任何内容（连接超时 4 秒，总计 6 秒；绝不会阻塞运行）。

这是脚本**唯一**可能发出的对外网络请求，必须由你主动开启，并且**不发送任何用户数据**：只是向 `https://registry.npmjs.org/macleanup/latest` 发出一次不带身份验证的 `GET` 请求。

### `--brew-autoremove` {#brew-autoremove}

在清理项 3 中一并运行 `brew autoremove`。**从 4.3.1 起默认关闭**，因为它可能卸载那些作为依赖安装、现在被认为不再使用的 formula，实际中常是 `node`、`python` 或 `openssl`，从而悄悄弄坏依赖它们的每个全局工具。只有在你的 brew 环境打理得很清楚时才开启。见[恢复](/recovery)。

## 期限：多久算“旧” {#thresholds--what-counts-as-old}

默认值有意保守，设为 100 天。所有时间检查都同时查看 `atime` **和** `mtime`，所以你最近只是打开过的文件会保留下来。

### `--threshold N` {#threshold}

App 要闲置多少天，才会在清理项 21 中被标出。默认 `100`。检测按优先顺序使用五种迹象：Spotlight 的 `kMDItemLastUsedDate`、“保存的应用程序状态”的 mtime、容器的 mtime、偏好设置 plist 的 mtime、Spotlight 的 `kMDItemUseCount`。**没有可用迹象的 App 会跳过**，有意宁可漏标，以避免误判。

### `--cache-age-days N` {#cache-age-days}

清理项 1、2 和 3 的缓存清理时间。默认 `100`。只有 atime 和 mtime **都**至少是 N 天前，文件才会被删除。`0` 关闭这个过滤，即全部清除。

```bash
macleanup --only 3 --cache-age-days 30
macleanup --only 3 --cache-age-days 0     # 全部清除
```

### `--idle-days N` {#idle-days}

非缓存内容通用的闲置期限，有两种不同的作用：

- 清理项 12 和 23 中的**删除关卡**：只有当没有任何已安装的工具在用某个项目，**并且**它 ≥ N 天没动过，才会删除。这就是[双条件规则](/before-you-run/safety-model#the-two-condition-rule)。
- 清理项 16 和 17 中**仅突出显示**：闲置 ≥ N 天的项目标为 `[idle ≥Nd]`，最近的标为 `(recent)`。没有删除关卡；这两个清理项都是交互式的，你确认什么就删除什么。

默认 `100`。在设有关卡的清理项中，`0` 会关闭第二个条件。

### `--stale-build-days N` {#stale-build-days}

清理项 23 中陈旧构建产物的时间期限，涉及 `node_modules`、`vendor`、`dist`、`.next`、`target`、`Pods` 之类。未设置时使用 `--idle-days`。默认 `100`。

### `--large-file-days N` {#large-file-days}

清理项 24 中不用的大文件的时间期限。默认 `100`。atime 和 mtime 都必须至少是 N 天前。

### `--large-file-size-gb N` {#large-file-size-gb}

清理项 24 扫描的最小文件大小，单位 GB。默认 `1`。值越小，候选越多，扫描越慢。

### `--scan-roots "P1:P2:…"` {#scan-roots}

覆盖清理项 23 和 24 自动检测到的扫描根目录。用冒号分隔的绝对路径。

自动检测的顺序：`~/Projects`、`~/projects`、`~/Code`、`~/code`、`~/Developer`、`~/dev`、`~/repos`、`~/work`、`~/Work`、`~/Documents`、`~/Desktop`、`~/Downloads`。

如果一个都不存在，也没有给出 `--scan-roots`，清理项 23 会**报错并要求你指定一个**。它不会悄悄退回去扫描整个 `$HOME`，那正是 [v4.3.0 的错误](/recovery)。

```bash
macleanup --only 23 --scan-roots "$HOME/repos:$HOME/code" --dry-run
```

### `--exclude-path PATH` {#exclude-path}

绝不碰 `PATH` **或它下面的任何内容**。从 5.1.0 起，每个清理项的删除和移到废纸篓都遵守它；在 5.1.0 之前，只有负责扫描的清理项 23 和 24 遵守。可重复使用，每个要保护的目录树传一次。它按字面路径及其子目录来保护，叠加在始终开启的 `CRITICAL_HOME_DIRS` 保护之上。

```bash
macleanup --only 23 \
  --exclude-path "$HOME/Code/active-project" \
  --exclude-path "$HOME/Code/client-work" --dry-run
```

### `--archive-path PATH` {#archive-path}

在 `PATH`（或它下面的任何内容）被删除或移到废纸篓之前，macleanup 会把它写入 `~/.macleanup/archives/` 中的 gzip 归档，命名为 `<date>-<name>.tar.gz`。这个文件夹的权限是 700，每个归档的权限是 600，因为归档可能含有设置、会话或密钥。如果归档无法写入，`PATH` 会留在原处。可重复使用。试运行时只报告将会归档什么。从 5.1.0 起提供。

```bash
macleanup --only 12 \
  --archive-path "$HOME/Library/Application Support/SomeApp" --dry-run
```

## 输出和保存 {#output-and-persistence}

### `--logs-dir PATH` {#logs-dir}

持久的日志目录。默认 `$HOME/.macleanup/logs`。今天的日志是 `macleanup-YYYY-MM-DD.log`。环境变量：`MACLEANUP_LOGS_DIR`。

### `--reports-dir PATH` {#reports-dir}

持久的报告目录。默认 `$HOME/.macleanup/reports`。环境变量：`MACLEANUP_REPORTS_DIR`。见[报告和日志](/reference/reports-and-logs)。

### `--no-reports` {#no-reports}

不写各清理项的 `.txt` 报告。运行日志仍会写入。

### `--cleanup-logs-on-finish` {#cleanup-logs-on-finish}

退出时删除本次运行的日志。默认保留每份日志，每天一份，每份约 50 KB。

## 查询类命令 {#informational-commands}

这些命令都只打印内容然后退出，不进入菜单。

### `--list` {#list}

打印每个清理项的编号和名称。目录为 0–27，共 28 个清理项。清理项 27 只能从菜单或 `--only` 运行，不在 `--all` 安全组合中。

### `--version`, `-V` {#version}

打印版本并退出。

### `--contact` {#contact}

打印作者联系卡：电子邮件、网站、LinkedIn、GitHub、仓库、npm。

### `--feedback` {#feedback}

打开你的邮件客户端，附上一封预先填好、写给作者的邮件。主题自动填写；正文包含你的 macOS 版本。**没有任何内容会自动发送**，由你检查并点击发送。如果 `open` 不可用，就改为打印邮箱地址。

### `--report-issue` {#report-issue}

别名 `--report-bug`。打开一份预先填好的 GitHub issue，包含 macleanup 版本、macOS 版本和芯片、内存、bash 和 Node 版本，以及最新日志的路径。环境信息**完全在本地**收集；在你于 github.com 上点击 Submit 之前，不会传送任何内容。如果 `pbcopy` 可用，日志的最后 50 行会复制到你的剪贴板。

### `--stats` {#stats}

`~/.macleanup/` 的只读摘要：目录位置、日志数量和大小、最旧和最新的日志、报告数量和大小、最近的 8 份报告。

### `--prune-history [N]` {#prune-history}

从 `~/.macleanup` 的两个子目录中删除超过 N 天的日志和报告。`N` 默认为 `90`。遵守 `--dry-run`。

```bash
macleanup --prune-history 30 --dry-run
macleanup --prune-history
```

### `--uninstall-data` {#uninstall-data}

在你原样输入 `yes` 确认之后，移除整个 `~/.macleanup` 目录，包括日志、报告和首次运行标记。遵守 `--dry-run`。

### `-h`, `--help` {#help}

打印内置帮助，其中的默认值来自你当前的运行配置。

## 退出码 {#exit-codes}

| 退出码 | 含义 |
|---|---|
| `0` | 运行完成，或查询类命令正常退出 |
| `1` | 平台检查失败：不是 macOS，或 bash 太旧 |
| `2` | 命令行解析错误：参数有误、缺少参数值、未知的方案 |
| `127` | Node 启动器无法启动 `bash` |
| 信号 | 收到的同一个信号，重新发出（Ctrl+C、SIGTERM……） |

`--json-events` 使用自己的退出码：`0`；有清理项失败时为 `1`；`2`；中断时为 `130`。见 [JSON 事件流](/reference/json-events#exit-codes)。

`SIGINT`、`SIGTERM`、`SIGHUP` 和 `SIGQUIT` 会从 Node 启动器传给 bash 子进程，所以在 `npx` 中按 Ctrl+C 会干净地结束底层脚本。

## 常见组合 {#common-compounds}

| 目标 | 参数 |
|---|---|
| 预览安全组合 | `--dry-run --all` |
| 无人值守的 cron / launchd | `--all --yes --quiet --notify` |
| 只读检查 | `--profile audit --dry-run` |
| 只清理开发缓存 | `--profile dev --cache-age-days 60 --yes` |
| 只针对陈旧的 `node_modules` | `--only 23 --stale-build-days 90 --dry-run` |
| 只针对长期未动的大文件 | `--only 24 --large-file-size-gb 5 --large-file-days 180 --dry-run` |
| 跳过所有需要 sudo 的内容 | `--all --no-sudo` |
| 大范围清理，跳过需要重新启动的那个 | `--profile deep --exclude 14 --yes` |

## 下一步 {#next}

- [28 个清理项](/reference/sections)：每个编号做什么。
- [方案](/reference/profiles)：五个组合的详细说明。
- [配置](/reference/configuration)：配置文件和环境变量。
- [JSON 事件流](/reference/json-events)：`--json-events` 的结构。
- [常用命令](/recipes)：按目标整理的现成命令。
