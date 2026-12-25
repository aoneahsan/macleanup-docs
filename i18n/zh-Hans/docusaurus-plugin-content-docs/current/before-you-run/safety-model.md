---
title: "安全模型：macleanup 保证什么"
description: "让 macleanup 不会删得比你选的更多的六条规则：双条件规则、深度清理项关卡、sudo，以及这些规则到哪里为止。"
topics: [safety, design, sudo, confirmation, macos]
sidebar_position: 3
sidebar_label: "安全模型"
keywords: [macleanup safety, is macleanup safe, i-understand-deep, two condition rule]
---

# 安全模型

**macleanup 默认是安全的，但它仍是一个会在你的电脑上运行 `rm -rf` 和 `sudo` 的工具**。这句话的两半都成立，谁也不抵消谁。本页准确说明设计上保证什么，保证到哪里为止，从哪里开始要靠你自己判断。

## 六条规则 {#the-six-rules}

### 1. 会删除内容的操作在运行前先确认 {#1-destructive-operations-confirm-before-running}

每个会删除内容的清理项在动手前都会询问 `[y/N]`。`--yes` 自动确认这些提示；清理项 14 要求输入 `yes` 的关卡是独立的，不受 `--yes` 影响。

### 2. `--dry-run` 绝不删除任何东西 {#2---dry-run-never-deletes-anything}

每次删除调用都经过一个辅助函数，在试运行模式下它什么都不做。见[用 `--dry-run` 预览](/before-you-run/dry-run)。

### 3. App 数据和 App 会移到废纸篓 {#3-app-data-and-apps-are-moved-to-the-trash}

清理项 12 和 21 通过访达把残留数据和应用程序移到废纸篓，在清倒废纸篓之前都能恢复。清理项 24 对长期未动的大文件也是如此。如果访达移动失败，受影响的项目会留在原处。

### 4. 需要 sudo 的清理项会被跳过，绝不悄悄绕过 {#4-sudo-sections-are-skipped-never-silently-bypassed}

需要 root 的清理项会请求 `sudo`。如果 sudo 不可用，或你加了 `--no-sudo`，这个清理项会被**跳过并报告**，绝不会只做一半。需要 sudo 的清理项：6、7（系统日志）、9（系统更新）、11、13、14、20、25（系统 LaunchAgents）和 27（仅限可选的系统字体缓存清除）。

### 5. 最深的清理项绝不会意外地无人值守运行 {#5-the-deepest-sections-never-run-unattended-by-accident}

六个清理项设有关卡：**6**（以 root 身份清除系统缓存）、**10**（清倒废纸篓）、**11**（Time Machine 快照）、**14**（清除 `/private/var/folders`）、**21**（卸载 App）和 **24**（长期未动的大文件 → 废纸篓）。

- 它们**从不**属于 `--all`，`--all --yes` 也不例外。
- 要通过 `--only` 或 `--profile` 无人值守地运行其中一个，你需要**在 `--yes` 之外再加上 `--i-understand-deep`**。只有 `--yes` 会被拒绝，并给出警告，这个清理项会被跳过。
- `--dry-run` 预览始终允许：它什么都不删，不过可能会把平常的日志和报告写入磁盘。
- 清理项 14 还额外要求输入 `yes`。

设置这道关卡，是为了让清理项编号打错一个字符时，不会触发不可撤销的操作。

### 6. 每次运行都有日志 {#6-every-run-is-logged}

带日期的日志写到 `~/.macleanup/logs/`，会产生列表的清理项把带日期的 `.txt` 报告写到 `~/.macleanup/reports/`。两者都在你的个人文件夹里，不在任何 npx 缓存中，每次运行之后都还在。见[报告和日志](/reference/reports-and-logs)。

## 双条件规则 {#the-two-condition-rule}

这条规则在 4.3.3 引入，决定四个可能删除非缓存数据的清理项怎样挑选候选：**12**（App 残留数据）、**21**（闲置 App）、**23**（陈旧的构建产物）和 **24**（不用的大文件）。

只有**两个**条件都满足，一个项目才符合：

1. **没有任何已安装的软件或工具在用它**。由各清理项自己的检测来判断：残留数据是找不到对应的已安装 App；闲置 App 是没有最近使用的迹象，并且当前没有运行。
2. **它达到了该清理项的时间期限**：12 和 23 用 `--idle-days`，21 用 `--threshold`，24 用 `--large-file-days`。默认都是 100 天。清理项 12、23 和 24 检查 `atime` 和 `mtime`；清理项 21 使用能找到的 App 最近使用迹象，没有可用迹象的 App 会跳过。

让这条规则真正起作用的是条件 2。编辑器为自动补全而读取的 `node_modules`，访问时间一直很新，会保留下来。你每月调用一次的 Gradle 发行版也会保留。调低时间期限会扩大候选列表，确认删除之前请先查看它。

:::note[清理项 16 和 17 不一样]
对 iOS 备份 (16) 和 Xcode 归档 (17)，`--idle-days` 只用 `[idle ≥Nd]` 标记**突出显示**闲置的项目。这里没有自动删除的关卡：两者都只能交互运行，你确认的任何项目都会被删除，不管新旧。
:::

## 闲置 App 检测，以及它为什么宁可漏标 {#idle-app-detection-and-why-it-under-flags}

清理项 21 按优先顺序用五种迹象判断 App 是否闲置：Spotlight 的 `kMDItemLastUsedDate`、“保存的应用程序状态”的 mtime、容器的 mtime、偏好设置 plist 的 mtime，以及 Spotlight 的 `kMDItemUseCount`。

**没有可用迹象的 App 会被跳过**。这个工具有意宁可漏标：漏掉一个早已不用的 App 没什么损失，卸载一个还需要的就不一样了。

## 清理项 23 的保护名单 {#the-section-23-allowlist}

`CRITICAL_HOME_DIRS` 是一份硬性拒绝名单。清理项 23 不会进入 `~/.bun`、`~/.pnpm-store`、`~/.local/share/pnpm`、`~/.npm-packages` 和 `~/.volta` 这类工具链管理目录，不管里面的内容看起来有多旧。

清理项 23 还会**在没有扫描根目录时拒绝扫描**。如果标准的开发文件夹（`~/Projects`、`~/Code`、`~/Developer`、`~/dev`、`~/repos`、`~/work`、`~/Documents`、`~/Desktop`、`~/Downloads`）一个都不存在，你也没有传入 `--scan-roots`，它会报错并要求你指定一个，而不是退回去扫描整个个人文件夹。

有这两道护栏，是因为 v4.3.0 没有它们，弄坏了用户的全局工具。那次事故和恢复办法完整记录在[恢复](/recovery)里。整个网站上，没有什么比它更能说明为什么要先运行 `--dry-run`。

用可重复的 `--exclude-path` 加上你自己要保护的目录树：

```bash
npx macleanup --only 23 \
  --exclude-path "$HOME/Code/active-project" \
  --exclude-path "$HOME/Code/client-work" --dry-run
```

## 确认级别，从最弱到最强 {#confirmation-levels-from-weakest-to-strongest}

| 级别 | 用在哪里 | 用什么跳过 |
|---|---|---|
| 批量模式下的清理项提示 | 大多数会删除内容的清理项 | `--yes` |
| 逐项交互选择 | 清理项 12、16、17、21、23、24 | 以批量模式运行该清理项 |
| 深度清理项关卡 | 清理项 6、10、11、14、21、24 | `--yes` **和** `--i-understand-deep` 一起使用 |
| 输入 `yes` | 清理项 14 | 无法跳过，始终需要 |

## 隐私：没有遥测 {#privacy-no-telemetry}

脚本**默认不发出任何网络请求**。Node 启动器只负责启动 bash：没有统计分析，没有崩溃报告，不向外回传。日志和报告从不离开 `~/.macleanup/`。

唯一的例外要你主动开启：`--check-update` 向 `https://registry.npmjs.org/macleanup/latest` 发出一次不带身份验证的 `GET` 请求来比较版本。它不发送任何清理路径或报告。npm 仍会收到平常的请求信息，例如你的 IP 地址。检查在几秒内超时，绝不会阻塞运行。`--feedback` 和 `--report-issue` 打开你的邮件客户端或一份预先填好的 GitHub issue，由**你**检查并提交；没有任何内容会自动发送。

## 保证到哪里为止 {#where-the-guarantees-stop}

上面的规则约束的是 macleanup 做什么，约束不了你要求的清理会带来什么后果：

- **没有撤销**。没有还原点，没有事务日志，没有 `macleanup --undo`。废纸篓是唯一内置的第二次机会，而且只适用于清理项 12、21 和 24。
- **在错误的时间删对了文件，照样会有麻烦**。陈旧的 `node_modules`，只有在锁文件仍能解析、registry 上还有那些版本时，才能重新安装。
- **推断终究是推断**。“残留”“闲置”和“陈旧”都是对你意图的有根据的猜测。请查看交互列表。
- **`--yes` 把判断交给了你**。对已经用 `--dry-run` 验证过的 cron 任务，它是正确的参数；对第一次尝试的命令，它是错误的参数。
- **第三方 App 可以把数据藏在任何地方**。卸载移除的是已知的位置，不是每一个位置。

**运行任何清理工具之前都先备份**。固定的 Time Machine 快照或 `tmutil snapshot`，是真正管用的最后一道防线。

## 下一步 {#next}

- [会删除什么](/before-you-run/what-gets-deleted)：按级别列出的完整清单。
- [28 个清理项](/reference/sections)：每个清理项的确认步骤和 sudo 需求。
- [恢复](/recovery)：在 v4.3.0 清理项 23 的错误之后恢复工具。
