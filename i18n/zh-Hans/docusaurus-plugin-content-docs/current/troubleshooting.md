---
title: "macleanup 疑难解答：按症状查找"
description: "用户实际遇到的 macleanup 问题，附症状、原因和解决办法：安装失败、清理项什么都没找到、权限提示和扫描缓慢。"
topics: [troubleshooting, errors, fixes, support]
sidebar_position: 1
sidebar_label: "疑难解答"
keywords: [macleanup not working, macleanup command not found, section 23 finds nothing, macleanup permission]
---

# 疑难解答

**先看症状，再看原因，然后是解决办法**。想知道“为什么是这样设计的”，请看[常见问题](/faq)。要恢复被 v4.3.0 清理项 23 的错误移除的工具，请看[恢复](/recovery)。

如果这里的内容都帮不上忙：

```bash
macleanup --report-issue
```

这会打开一份预先填好的 GitHub issue，附上**在本地**收集的环境信息。在你点击 Submit 之前，不会传送任何内容。

## 安装和运行 {#install-and-invocation}

### `npx: command not found` {#npx-command-not-found}

没有安装 Node。从 [nodejs.org](https://nodejs.org) 安装，或用不需要 Node 的 [git 检出方式](/getting-started/installation)。

### `permission denied: ./macleanup.sh` {#permission-denied-macleanupsh}

可执行权限丢了，通常是因为解压 zip，或在宗卷之间复制。

```bash
chmod +x macleanup.sh
./macleanup.sh
```

### `npm install -g` 之后出现 `command not found: macleanup` {#command-not-found-macleanup-after-npm-install--g}

你的 shell 的 `PATH` 里没有 npm 的全局 bin 目录。

```bash
npm config get prefix          # 例如 /usr/local
echo $PATH | tr ':' '\n'       # 里面有没有 <prefix>/bin？
```

把它加到 `~/.zshrc`（或 `~/.bash_profile`），然后重新 source：

```bash
export PATH="$(npm config get prefix)/bin:$PATH"
```

之后 `which macleanup` 应该就能找到它。

### `bundled script not found at …macleanup.sh` {#bundled-script-not-found-at-macleanupsh}

npm 软件包损坏，或没有完整解压。

```bash
npm uninstall -g macleanup
npm cache clean --force
npm install -g macleanup
```

或者完全绕过缓存：`npx --yes macleanup --version`。

### `this tool only runs on macOS. Detected platform: linux` {#this-tool-only-runs-on-macos-detected-platform-linux}

这没有解决办法，也没有 Linux 版本。macleanup 读取 macOS 特有的路径（`~/Library`、`/private/var/folders`、APFS 快照），并调用 `tmutil`、`xcrun`、`dscacheutil`、`mDNSResponder`、`launchctl` 和 `osascript`。它们在 Linux 上都没有对应的东西。

### `bash 3.2+ required` {#bash-32-required}

正在使用一个异常旧的 bash。请用系统自带的 bash 运行：

```bash
/bin/bash --version
/bin/bash macleanup.sh
```

### 明明存在的参数却提示 `Unknown option` {#unknown-option-on-a-flag-that-exists}

在 4.5.1 之前，`--flag=value` 写法会被拒绝，退出码为 2。请升级，或使用以空格分隔的写法：

```bash
macleanup --cache-age-days 30    # 始终可用
macleanup --cache-age-days=30    # 4.5.1 及更高版本
```

## 清理项什么都没找到 {#a-section-finds-nothing}

### “No large stale files found”，但访达里明明有一个 5 GB 的文件 {#no-large-stale-files-found--but-finder-shows-a-5-gb-file}

清理项 24 要求 `atime` 和 `mtime` **都**早于期限。如果你最近打开过这个文件，它的访问时间就是新的，不会被标出。这是安全规则在起作用，不是错误。

```bash
macleanup --only 24 --large-file-days 30 --dry-run   # 缩短期限
macleanup --only 18                                  # 只按大小，不按时间过滤
```

### 清理项 23 报告没有陈旧的构建，但旧的 `node_modules` 明明就在那里 {#section-23-reports-zero-stale-builds-but-the-old-node_modules-is-right-there}

有三种可能：

**你的编辑器让 atime 一直保持最新**。语言服务器为自动补全读取文件，也算访问。调低期限：

```bash
macleanup --only 23 --stale-build-days 30 --dry-run
```

**目录在受保护的工具链路径里**。清理项 23 绝不会进入 `~/.bun`、`~/.pnpm-store`、`~/.local/share/pnpm`、`~/.npm-packages`、`~/.volta` 或同类目录。工具链缓存由清理项 3 负责：

```bash
macleanup --only 3
```

**你的扫描根目录没有涵盖它**。告诉它你的代码放在哪里：

```bash
macleanup --only 23 --scan-roots "$HOME/repos:$HOME/work:$HOME/code" --dry-run
```

### 清理项 23 报错：“no scan roots found, pass `--scan-roots`” {#section-23-errors-no-scan-roots-found-pass---scan-roots}

这是预期的行为。清理项 23 拒绝悄悄扫描整个 `$HOME`，那正是 [v4.3.0 的错误](/recovery)。它会自动检测标准的开发文件夹（`~/Projects`、`~/Code`、`~/Developer`、`~/dev`、`~/repos`、`~/work`、`~/Documents`、`~/Desktop`、`~/Downloads`），一个都没找到时，就要求你明确指定：

```bash
macleanup --only 23 --scan-roots "$HOME/path/to/your/code"
```

### 清理项 21 漏掉了一个我几年没用过的 App {#section-21-missed-an-app-i-have-not-used-in-years}

五种最近使用迹象都没有给出可用的日期，所以跳过了这个 App。这个工具有意宁可漏标，也不冒误判的风险。

常见原因：macOS 更新或 `mdutil -E /` 之后 Spotlight 正在重建索引；App 安装后从未打开过，所以哪里都没有“最近使用”的数据；或者 App 把状态保存在标准位置之外。

没有自动的解决办法。等 Spotlight 完成，或自己把 App 拖到废纸篓。

### Docker 清理项说守护进程没有运行 {#docker-section-says-the-daemon-is-not-running}

启动 Docker Desktop，等鲸鱼图标稳定下来，再重新运行清理项 4。或者跳过它：

```bash
macleanup --all --exclude 4 --yes
```

### `xcrun simctl delete unavailable failed` {#xcrun-simctl-delete-unavailable-failed}

Xcode 正开着或正在构建，占用了模拟器运行时的锁。请完全退出 Xcode，再重新运行清理项 1。

## 删除了却没有生效 {#deletions-that-did-not-take-effect}

### 废纸篓实际上没有清空 {#the-trash-did-not-actually-empty}

其中有文件被锁定、正被运行中的 App 使用，或属于另一个用户。

```bash
ls -la  ~/.Trash/       # 里面还剩什么
ls -laO ~/.Trash/       # “uchg” 标志表示用户不可更改
chflags -R nouchg ~/.Trash/
macleanup --only 10
```

### Time Machine 快照已删除，但可用空间没有变化 {#time-machine-snapshots-were-deleted-but-free-space-did-not-change}

这是正常的。APFS 会**延后**回收快照空间，等到磁盘真正需要时才做。可以主动触发清除，或者等一等：

```bash
macleanup --only 22
```

### 清理项被跳过，并提示 sudo {#a-section-was-skipped-with-a-sudo-message}

这个清理项需要 root，而 sudo 不可用，或你加了 `--no-sudo`。macleanup 会跳过这类清理项，而不是只做一半。需要 sudo 的清理项是 6、7（系统日志）、9（系统更新）、11、13、14、20、25（系统 LaunchAgents）和 27（仅限可选的字体清除）。

### 深度清理项在批量模式下被拒绝 {#a-deep-section-was-refused-in-batch-mode}

这也是正常的。清理项 6、10、11、14、21 和 24 要无人值守运行，**除了** `--yes` 还需要 `--i-understand-deep`：

```bash
macleanup --only 21 --yes                       # 被拒绝，给出警告并跳过
macleanup --only 21 --yes --i-understand-deep   # 运行
macleanup --only 21 --yes --dry-run             # 预览始终允许
```

## 权限 {#permissions}

### `osascript` 一直询问自动化权限 {#osascript-keeps-asking-for-automation-permission}

一个 App 要控制另一个 App，macOS 要求明确授权。这里要控制的是访达，用于移到废纸篓和显示通知横幅。

打开 **“系统设置”→“隐私与安全性”→“自动化”**，找到你的终端（“终端”、iTerm、Warp……），允许它控制**访达**和 **System Events**。

`--notify` 控制的是完成通知，不是访达移到废纸篓的操作。如果访达权限被拒绝，清理项 12、21 和 24 会给出警告，并把受影响的项目留在原处。重试这些清理项之前，请先授权。

## 日志和报告 {#logs-and-reports}

### `~/.macleanup/` 不存在 {#macleanup-does-not-exist}

还没有运行过会写入文件的内容。`--list` 和 `--version` 不会创建它。运行任意一个清理项：

```bash
macleanup --only 0
```

### 报告文件不再出现 {#report-files-stopped-appearing}

要么用了 `--no-reports`，要么 `MACLEANUP_REPORTS_DIR` 指向了你无法写入的位置。

```bash
echo "$MACLEANUP_REPORTS_DIR"
macleanup --reports-dir ~/.macleanup/reports --only 23 --dry-run
ls -la ~/.macleanup/reports/
```

### 日志越积越多 {#logs-are-piling-up}

每天一个文件，永久保留，每个约 50 KB。几年下来就多了：

```bash
macleanup --prune-history 90            # 内置的清理命令
macleanup --cleanup-logs-on-finish      # 单次运行：删除本次运行的日志
macleanup --uninstall-data              # 移除整个 ~/.macleanup
```

### 试运行报告 `freed_kb: 0` {#a-dry-run-reported-freed_kb-0}

已在 4.6.1 中修复。更早的版本会逐个文件夹打印 “would clear” 提示，却从不累计总数，所以预览总是显示 `0 B`。请升级：

```bash
npx macleanup@latest --version
```

## 性能 {#performance}

### 清理项 18 或 24 耗时很长 {#section-18-or-24-takes-a-long-time}

两者都会遍历整个 `$HOME`，个人文件夹很大时会很慢。

清理项 18 是只读的，让它跑完就好，通常一分钟左右。清理项 24 可以缩小范围：

```bash
macleanup --only 24 --large-file-size-gb 5 --large-file-days 365 --dry-run
```

### 清理项 23 很慢 {#section-23-is-slow}

给它准确的根目录，不要让它遍历范围很广的目录：

```bash
macleanup --only 23 --scan-roots "$HOME/Code" --dry-run
```

`~/Downloads` 和 `~/Documents` 是自动检测的根目录，往往最大，也最不可能有构建产物。

## 还是没解决 {#still-stuck}

```bash
macleanup --stats          # 运行过什么，日志在哪里
macleanup --check-update   # 有没有发布新版本？
macleanup --report-issue   # 预先填好的 GitHub issue，信息在本地收集
```

最近一份日志的最后 50 行会复制到剪贴板（`pbcopy` 可用时），可以直接粘贴到 issue 里。

## 下一步 {#next}

- [恢复](/recovery)：恢复被 v4.3.0 的错误移除的工具。
- [常见问题](/faq)：“为什么是这样设计的”一类的问题。
- [安全模型](/before-you-run/safety-model)：各道关卡保证什么。
