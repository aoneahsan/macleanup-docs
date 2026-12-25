---
title: "macleanup 常见问题：安全、隐私和使用"
description: "关于 macleanup 的直白回答：它安全吗、可能弄坏什么、为什么是一个 Bash 文件、会不会收集数据，以及它不会做什么。"
topics: [faq, questions, safety, licence, privacy]
sidebar_position: 5
sidebar_label: "常见问题"
keywords: [is macleanup safe, does macleanup collect data, macleanup license, macleanup vs cleanmymac]
---

# 常见问题

## 安全 {#safety}

### 它会弄坏我的 Mac 吗？ {#will-this-brick-my-mac}

没有哪个清理工具能作这种保证。尤其要小心清理项 **14**（`/private/var/folders`）：它之后需要重新启动，要输入 `yes` 才会运行，从不属于 `--all`，无人值守运行时需要 `--i-understand-deep`。运行之前请留好最新的备份。

另一个风险是**删掉你想保留的东西**。选择清理项之前，先读[会删除什么](/before-you-run/what-gets-deleted)，并用 [`--dry-run`](/before-you-run/dry-run) 预览。

### 清理可以撤销吗？ {#can-i-undo-a-cleanup}

不能。没有 `macleanup --undo`，没有还原点，也没有事务日志。

有三个部分例外：清理项 12、21 和 24 把项目移到**废纸篓**，所以在你清倒之前都能恢复。直接删除的内容需要备份。如果配置了 Time Machine，本地快照可能有帮助，但它不是单独的备份：

```bash
tmutil snapshot
```

### 无人值守运行 `--all --yes` 安全吗？ {#is-it-safe-to-run---all---yes-unattended}

安全组合不包含深度清理项，但任何自动删除都不是零风险。用 `--dry-run` 预览同一条命令，并留好最新的备份。`--all` 选择清理项 `0, 3, 5, 7, 8, 9, 15, 18, 22, 26`，**从不**运行深度清理项，加上 `--yes` 也一样。

使用 `--profile … --yes` 要更小心。`dev` 和 `deep` 方案包含可能永久删除的清理项。`minimal` 不碰废纸篓。见[方案](/reference/profiles)。

### 它会删除我的文稿或照片吗？ {#will-it-delete-my-documents-or-photos}

这不是它的目的，也没有任何针对文稿的固定路径列表。这些清理项可能碰到个人数据：

- **清理项 24** 会标出达到或超过大小限制、并且 atime 和 mtime 都早于时间期限的文件。默认是 1 GB 和 100 天，匹配的文件移到**废纸篓**，不会直接删除。
- **清理项 23** 删除扫描根目录里的构建目录。如果你有一个文件夹就叫 `dist` 或 `vendor`，里面放满了文稿，请用 `--exclude-path` 保护它。
- **清理项 12** 可能把某个 App 的支持数据认作残留。把任何内容移到废纸篓之前，先查看它的列表。
- **清理项 21** 把 App 和已知的关联数据移到废纸篓。请先导出保存在 App 容器里的文稿。
- **清理项 4** 可以清理含有数据库的 Docker 卷，但只在交互模式下另外输入 `yes` 之后。

其他清理项按文档写明的路径和提示工作，见[完整清单](/before-you-run/what-gets-deleted)。

### 它会删除浏览器里的密码或历史记录吗？ {#does-it-delete-my-browser-passwords-or-history}

不会。清理项 19 **只清除缓存子目录**：`Cache`、`Code Cache`、`GPUCache` 和 service worker 缓存。配置文件数据、历史记录、保存的登录信息、书签和扩展都原样保留。密码管理器的缓存（1Password、Bitwarden、KeePassXC）在清理项 5 的保留名单上。

第一次加载页面会变慢，某些网站还可能让你退出登录，因为会话数据可能就存在缓存里。

### 什么是双条件规则？ {#what-is-the-two-condition-rule}

在清理项 12、21、23 和 24 中，只有**两个**条件都成立，项目才符合：清理项的检查没有发现它正在被使用，**并且**它达到了该清理项的时间期限。清理项 12 和 23 用 `--idle-days`，21 用 `--threshold`，24 用 `--large-file-days`。默认都是 100 天。清理项 12、23 和 24 检查访问时间和修改时间，21 使用 App 最近使用的迹象。

因为访问时间也算数，编辑器为自动补全而读取的 `node_modules` 会保留，你每月调用一次的 Gradle 发行版也会保留。细节见[安全模型](/before-you-run/safety-model#the-two-condition-rule)。

## 行为 {#behaviour}

### 为什么清理项什么都没找到？ {#why-did-a-section-find-nothing}

通常是时间过滤在起作用。`atime` 也算数，所以你最近只是打开过的文件不符合条件。三种常见原因和解决办法见[疑难解答](/troubleshooting#a-section-finds-nothing)。

### 为什么 `--all` 跳过这么多？ {#why-does---all-skip-so-much}

因为这里的“全部”是指“全部安全的”。这个组合包括缓存、日志、临时文件和报告。清倒废纸篓、删除快照、卸载 App 或清除 `/private/var/folders` 的清理项被有意排除，这样习惯性地输入 `--all --yes` 也绝不会酿成事故。

### 为什么 `brew autoremove` 默认关闭？ {#why-is-brew-autoremove-off-by-default}

它可能卸载那些作为依赖安装、现在被认为不再使用的 formula，实际中常是 `node`、`python` 或 `openssl`，从而悄悄弄坏依赖它们的每个全局工具。从 4.3.1 起，必须用 `--brew-autoremove` 主动开启。见[恢复](/recovery)。

### 我可以添加自己的清理项吗？ {#can-i-add-my-own-section}

可以。MIT 许可允许你 fork、修改并再分发你的改动。如果希望某个功能进入主线，请提交 issue 或 PR，说明使用场景。

### 能在 Linux 或 Windows 上用吗？ {#does-it-work-on-linux-or-windows}

不能，也没有移植的计划。脚本读取 macOS 特有的路径，并调用 `tmutil`、`xcrun`、`dscacheutil`、`mDNSResponder`、`launchctl` 和 `osascript`。在非 Darwin 平台上，它会拒绝启动，而不是做出无法预料的事。

## 隐私和信任 {#privacy-and-trust}

### 你们会收集遥测数据吗？ {#do-you-collect-any-telemetry}

不收集。脚本**默认不发出任何网络请求**。Node 启动器只负责启动 bash：没有统计分析，没有崩溃报告，不向外回传。日志和报告留在你电脑上的 `~/.macleanup/` 中。

唯一的例外要你主动开启：`--check-update` 向 `https://registry.npmjs.org/macleanup/latest` 发出一次不带身份验证的 `GET` 请求来比较版本号。它不发送任何清理路径或报告；npm 仍会看到平常的请求信息，例如你的 IP 地址。

`--feedback` 和 `--report-issue` 打开你的邮件客户端或一份预先填好的 GitHub issue，由**你**检查并提交。没有任何内容会自动发送。

### `npx macleanup` 实际上运行了什么？ {#what-does-npx-macleanup-actually-run}

npm 把已发布的软件包下载到它的缓存，运行 `bin/macleanup.js`。这是一个小的 Node 启动器，通过 `bash` 启动附带的 `macleanup.sh`。之后 npm 会回收缓存。

你的日志和报告写到 `~/.macleanup/`，**从不放在缓存里**，所以会保留下来。

### 运行之前可以先读源代码吗？ {#can-i-read-the-source-before-running-it}

可以，而且应该读。整个工具只有两个文件：`macleanup.sh`（纯 bash）和 `bin/macleanup.js`（一个简短的 Node 启动器）。没有构建步骤，没有压缩代码，没有附带的二进制文件。

```bash
git clone https://github.com/aoneahsan/macleanup.git
cd macleanup && less macleanup.sh
```

### 为什么是一个文件，而不是 `brew install`？ {#why-one-file-instead-of-brew-install}

单个文件意味着不用把 curl 直接接到 bash，没有签名密钥这一层风险，不必信任某个 Homebrew tap，而且运行之前每一行你都能读到。把它放进 `~/bin/` 就行了。

### 它是开源的吗？ {#is-it-open-source}

是的，采用 **MIT 许可**。你可以使用、复制、修改、合并、发布、分发、再许可和出售它，前提是保留版权声明和许可声明。它**按原样提供，不作任何担保**，对因使用它而造成的数据丢失，作者**不承担责任**。

### 在哪里报告安全问题？ {#where-do-i-report-a-security-issue}

请私下发邮件到 **aoneahsan@gmail.com**，不要提交公开的 issue。路径穿越、意外的 `rm -rf` 或数据泄露的情形都算。

## 实际使用 {#practical}

### 能腾出多少空间？ {#how-much-space-will-it-free}

事先无法知道，在这里写任何具体数字都是编造。在你自己的电脑上查一查：

```bash
macleanup --dry-run --all          # 估算能腾出的空间
macleanup --profile audit          # 报告空间实际去了哪里
```

积攒了多年 Xcode DerivedData 或几十个旧 `node_modules` 的电脑，往往腾出最多；新电脑可能几乎没什么可腾。

### 应该多久运行一次？ {#how-often-should-i-run-it}

这个工具不需要固定的频率。一种可行的做法：

| 频率 | 命令 |
|---|---|
| 每周 | `macleanup --profile minimal --yes` |
| 每月 | `macleanup --profile dev --dry-run`，然后运行看起来没问题的 |
| 空间不足时 | `macleanup --profile audit`，阅读报告，再决定 |

运行得越频繁，默认的 100 天就越少有匹配。可以在 `~/.macleanuprc` 里调低，见[配置](/reference/configuration)。

### 可以用 cron 或 launchd 运行吗？ {#can-i-run-it-from-cron-or-launchd}

可以。先用 `--dry-run` 验证命令，再把验证过的形式设为自动运行：

```bash
macleanup --all --yes --quiet --notify
```

`--json` 为 CI 提供机器可读的摘要。见[常用命令](/recipes)。

### 怎样彻底移除 macleanup？ {#how-do-i-remove-macleanup-completely}

```bash
macleanup --uninstall-data      # 移除 ~/.macleanup（会先询问）
npm uninstall -g macleanup        # 移除命令
```

顺序很重要：先卸载软件包会留下数据目录，你就得手动删除它。

### 应该用哪个命令名？ {#which-command-name-should-i-use}

`macleanup`。npm 软件包安装一条命令 `macleanup`；`npx macleanup` 和 `./macleanup.sh` 用同样的参数运行同一个脚本。在 5.0.0 之前，软件包还会安装第二个命令名，5.0.0 把它移除了。见[升级到 5.0](./getting-started/upgrading-to-5.md)。

### 怎样知道我用的是最新版本？ {#how-do-i-know-i-am-on-the-latest-version}

```bash
macleanup --version
macleanup --check-update
```

## 下一步 {#next}

- [会删除什么](/before-you-run/what-gets-deleted)：完整的清单。
- [疑难解答](/troubleshooting)：从症状到解决办法。
- [命令行参考](/reference/cli)：每个参数。
