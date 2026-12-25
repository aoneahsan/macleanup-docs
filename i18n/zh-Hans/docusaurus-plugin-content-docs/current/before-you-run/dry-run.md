---
title: "用 --dry-run 预览"
description: "怎样准确看到 macleanup 会删除哪些文件，而什么都不删：每换一台电脑、每用一个新清理项、每写一个新脚本，都先用这个参数。"
topics: [safety, dry-run, preview, cli]
sidebar_position: 2
sidebar_label: "用 --dry-run 预览"
keywords: [macleanup dry run, preview mac cleanup, test cleanup without deleting]
---

# 用 `--dry-run` 预览

**`--dry-run` 让 macleanup 报告它将删除什么，但什么都不删**。脚本里每个执行删除的函数都会检查这个参数，只打印一行 `[dry-run] …`，不真的执行。它是这个工具里最有用的一个参数，代价只是多运行一次的时间。

```bash
npx macleanup --dry-run --all
```

## 这四种情况，每次都要用 {#use-it-in-these-four-situations-every-time}

1. **在一台新电脑上第一次运行**。目录结构各不相同，先看看你的。
2. **第一次运行任何一个清理项**。尤其是 12、21、23 和 24，它们靠推断来判断，而不是按固定的路径列表。
3. **把命令写进脚本、cron 任务或 CI 步骤之前**。清理项编号打错了，在预览里发现，代价要小得多。
4. **改动期限之后**。调低 `--cache-age-days` 或 `--idle-days` 会扩大符合条件的范围，有时远超预期。

## 预览实际显示什么 {#what-a-preview-actually-shows-you}

- 每个选中的清理项会涉及的路径。
- **将会腾出的空间估算**。在 4.6.1 之前，试运行在这里总是报告 `0`；现在它会测量将要删除的内容有多大。
- 对于交互式清理项，显示候选列表：App 残留数据、闲置 App、陈旧的构建目录、长期未动的大文件，让你在它们面临风险之前先看到实际的名称。
- 它会写入的报告文件。

`--dry-run` 可以和其他任何参数一起用，而且始终优先。参数怎么排列，都不会把试运行变成正式运行。

## 一次预览一个清理项 {#preview-one-section-at-a-time}

范围越小，预览越有用。清理项编号见 [28 个清理项](/reference/sections)或 `npx macleanup --list`。

```bash
# 期限为 90 天时，哪些陈旧的构建目录会被删除？
npx macleanup --only 23 --stale-build-days 90 --dry-run

# 60 天没用过，哪些 App 算闲置？
npx macleanup --only 21 --threshold 60 --dry-run

# 哪些文件既超过 2 GB，又 180 天没动过？
npx macleanup --only 24 --large-file-size-gb 2 --large-file-days 180 --dry-run

# 整个方案会做什么？
npx macleanup --profile deep --dry-run
```

## 深度清理项也能安全预览 {#deep-sections-preview-safely-too}

六个深度清理项（6、10、11、14、21 和 24）在无人值守的批量模式下会被拒绝，除非 `--yes` 和 `--i-understand-deep` 同时出现。**`--dry-run` 预览始终允许**，不会删除文件；它仍会写入平常的日志：

```bash
npx macleanup --only 21 --yes --dry-run   # 预览；什么都不删
npx macleanup --only 21 --yes             # 没有 --i-understand-deep，批量模式下会被拒绝
```

从 4.6.0 起，试运行也绝不会尝试提升权限，所以预览需要 sudo 的清理项时不会询问密码。

## 把预览保存下来，好好读一遍 {#capture-the-preview-so-you-can-read-it-properly}

几百条路径，靠终端回滚来检查很费力。有两个更好的办法：

```bash
# 保存到文件，在编辑器里阅读
npx macleanup --only 23 --dry-run --no-color > ~/Desktop/macleanup-preview.txt

# 或者获取机器可读的摘要
npx macleanup --only 3,5 --dry-run --json
```

`--no-color` 去掉 ANSI 转义字符，让文件保持可读。`--json` 在 stdout 上输出一行对象，其他内容都写到 stderr，其中包含 `freed_kb`、`sections_done` 和报告路径。完整结构见 [`--json`](/reference/cli#json-output)。

有几个清理项在试运行时也会把带日期的 `.txt` 报告写到 `~/.macleanup/reports/`，这往往是最方便查看的列表。见[报告和日志](/reference/reports-and-logs)。

## 预览的局限，如实说明 {#the-honest-limits-of-a-preview}

`--dry-run` 对 macleanup 自身的行为是很强的保证，但它不对你的文件系统作任何承诺：

- **它只反映那一刻**。预览显示的是当时的状态。如果你在预览之后打开了某个文件，它的访问时间会变，正式运行时可能就不再符合条件；反过来也一样。
- **正式运行可能找到更多**。两次运行之间，会有文件越过期限。隔了一段时间，就重新预览。
- **交互式清理项仍会询问**。预览显示候选列表；正式运行时由你从中选择。你选了什么，就删什么。
- **它不替你判断对错**。macleanup 能告诉你某个目录 200 天没动过，但不能告诉你是否还需要它。
- **它不是备份**。大范围运行之前，请另外留一份最新的备份。如果配置了 Time Machine，你还可以请求创建一个本地快照：

  ```bash
  tmutil snapshot
  ```

## 下一步 {#next}

- [安全模型](/before-you-run/safety-model)：确认步骤和关卡实际保证什么。
- [第一次运行](/getting-started/first-run)：一次完整的运行，先从预览开始。
- [命令行参考](/reference/cli)：可以和 `--dry-run` 一起用的每个参数。
