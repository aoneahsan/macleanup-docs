---
title: "macleanup 的 JSON 事件流"
description: "macleanup --json-events 结构，版本 1：一次运行写到 stdout 的逐行 JSON 事件、它们的字段、顺序保证和退出码。"
topics: [reference, json, events, automation, scripting]
sidebar_position: 6
sidebar_label: "JSON 事件流"
keywords: [macleanup json-events, macleanup ndjson, macleanup event schema, macleanup automation, section_result]
---

# JSON 事件流

**`--json-events` 把一次运行变成 stdout 上逐行分隔的 JSON (NDJSON) 流，每行一个事件**。所有给人看的行、提示和日志行都写到 stderr。macleanup 桌面 App 读取这个事件流，脚本和 CI 也可以读取。结构版本为 **1**，从 macleanup 5.1.0 起提供。

```bash
npx macleanup --dry-run --all --json-events
npx macleanup --only 3,5,23 --yes --json-events 2>/dev/null | jq -c 'select(.type=="section_result")'
```

`--json-events` 隐含 `--quiet`。它不能与 [`--json`](/reference/cli#json-output) 一起用，后者仍在结束时打印一个摘要对象。两个都传入时，以退出码 `2` 退出。

`--json-events` 还需要非交互的选择方式：`--only`、`--profile` 或 `--all`。一个都没有时，以退出码 `2` 退出。

## 公共字段 {#envelope}

每个事件都带有同样的三个字段。

| 字段 | 类型 | 含义 |
|---|---|---|
| `v` | 整数 | 结构版本。对本页来说是 `1`。读取方应拒绝自己不认识的更高主版本。 |
| `type` | 字符串 | 下面列出的事件类型之一。 |
| `ts` | 整数 | 写入事件时的 Unix 时间，单位毫秒。 |

忽略你不认识的字段。新增字段不会提升 `v`。

## 事件类型，按在流中的顺序 {#event-types}

| `type` | 何时出现 | 字段 |
|---|---|---|
| `plan` | 一次，最先 | `version`（命令行版本）、`dry_run`（布尔）、`profile`（字符串或 null）、`sections`：由 `{id, title, stamp, sudo, deep}` 组成的数组 |
| `disk` | 在 `plan` 之后，以及 `summary` 之前再一次 | `phase`（`"before"` 或 `"after"`）、`total_kb`、`free_kb`、`purgeable_kb`（未知时为 null）、`snapshots`（本地 APFS 快照数量）、`snapshot_note`（布尔：快照可能仍占着已删内容的空间时为 true） |
| `section_start` | 每个清理项 | `id`、`title`、`stamp` |
| `item` | 清理项将会涉及（试运行）或已经涉及（正式运行）的每个路径 | `id`（清理项）、`path`、`kb`、`action`（`"delete"`、`"trash"`、`"archive"`、`"report"`、`"skip"`）、`unique`（布尔：没有其他副本的用户数据，需要选择保留、归档或删除） |
| `progress` | 清理项逐个处理项目时 | `id`、`done`、`total`（未知时为 null） |
| `section_result` | 每个清理项，在它最后一个 `item` 之后 | `id`、`status`（`"completed"`、`"skipped"`、`"failed"`）、`freed_kb`、`items`（数量）、`reason`（字符串或 null；`skipped` 和 `failed` 时必填） |
| `error` | 非致命问题 | `id`（清理项或 null）、`message` |
| `summary` | 一次，最后 | `attempted`、`completed`、`skipped`、`failed`（各为清理项编号的数组）、`freed_kb`、`disk_free_before_kb`、`disk_free_after_kb`、`elapsed_s`、`reports`（路径）、`log`（路径）、`dry_run`（布尔） |

### 清理项字段 {#section-fields}

| 字段 | 取值 |
|---|---|
| `id` | 0 到 27 的整数，即[清理项编号](/reference/sections)。 |
| `title` | 与 `--list` 打印的文字相同。 |
| `stamp` | 清理项的恢复级别：[会删除什么](/before-you-run/what-gets-deleted)中的三个级别，加上只读清理项。取值为 `"routine"`（系统或工具会重建的缓存和日志）、`"trash"`（移到废纸篓，清倒之前可以恢复）、`"permanent"`（永久删除，只有你自己的备份能找回）或 `"read"`（读取并报告，不改动文件）之一。 |
| `sudo` | 会询问管理员密码的清理项为 `true`：6、7、11、13、14、20、25。 |
| `deep` | 非交互运行在没有 `--i-understand-deep` 时会拒绝的清理项为 `true`：6、10、11、14、21、24。 |

## 事件流示例 {#example}

取自一个清理项的试运行，经过缩短和重新排版。数值只作示意，不是测量结果；实际的每个事件都是一行。

```json
{"v":1,"type":"plan","ts":1793318400000,"version":"5.1.0","dry_run":true,"profile":null,"sections":[{"id":3,"title":"Package-manager caches","stamp":"routine","sudo":false,"deep":false}]}
{"v":1,"type":"disk","ts":1793318400100,"phase":"before","total_kb":0,"free_kb":0,"purgeable_kb":null,"snapshots":0,"snapshot_note":false}
{"v":1,"type":"section_start","ts":1793318400200,"id":3,"title":"Package-manager caches","stamp":"routine"}
{"v":1,"type":"item","ts":1793318400300,"id":3,"path":"/Users/you/Library/Caches/Yarn","kb":0,"action":"delete","unique":false}
{"v":1,"type":"section_result","ts":1793318400400,"id":3,"status":"completed","freed_kb":0,"items":1,"reason":null}
{"v":1,"type":"disk","ts":1793318400500,"phase":"after","total_kb":0,"free_kb":0,"purgeable_kb":null,"snapshots":0,"snapshot_note":false}
{"v":1,"type":"summary","ts":1793318400600,"attempted":[3],"completed":[3],"skipped":[],"failed":[],"freed_kb":0,"disk_free_before_kb":0,"disk_free_after_kb":0,"elapsed_s":1,"reports":[],"log":"/Users/you/.macleanup/logs/macleanup-2026-10-30.log","dry_run":true}
```

非交互运行中，被跳过的深度清理项是这样的：

```json
{"v":1,"type":"section_result","ts":1793318400400,"id":10,"status":"skipped","freed_kb":0,"items":0,"reason":"needs --i-understand-deep"}
```

## 保证 {#guarantees}

- **`plan` 是第一行，`summary` 是最后一行**。没有 `summary` 就结束的事件流，说明进程被中断了。每个没有 `section_result` 的清理项都应视为 `failed`，原因为 `"interrupted"`。
- **试运行时，`item.action` 是将会发生的操作**。什么都没有改动，`freed_kb` 就是清理项当时打印的估算值。
- **路径留在 Mac 上**。它们只出现在这个本地事件流、本地日志和本地报告里。macleanup 不向任何地方发送内容。桌面 App 从不上传 `path`；同步的运行摘要只包含清理项编号、字节数、状态和 macOS 版本。
- **字符串按 JSON 规则转义**：反斜杠、双引号和控制字符。
- 非交互运行中，**深度清理项仍需要 `--i-understand-deep`**。没有它，清理项 6、10、11、14、21 和 24 会返回 `skipped`，原因为 `"needs --i-understand-deep"`。
- **需要密码的清理项要有 askpass 辅助程序**。非交互的读取方把 `MACLEANUP_ASKPASS` 设为一个可执行的 askpass 辅助程序（桌面 App 就是这样做的），脚本通过它来执行 `sudo`。没有的话，这些清理项会返回 `skipped`，原因为 `"needs administrator password"`。

## 退出码 {#exit-codes}

| 退出码 | 使用 `--json-events` 时 |
|---|---|
| `0` | 运行已结束，即使有些清理项被跳过 |
| `1` | 至少一个清理项失败 |
| `2` | 参数无效 |
| `130` | 已中断 |

不使用 `--json-events` 时，退出码与 5.0.0 相同，见[命令行退出码](/reference/cli#exit-codes)。

## 下一步 {#next}

- [命令行参考](/reference/cli)：每个参数，包括 `--json-events`。
- [报告和日志](/reference/reports-and-logs)：一次运行写入的文件。
- [桌面 App](/desktop-app/overview)：读取这个事件流的窗口。
