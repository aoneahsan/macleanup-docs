---
title: "配置 macleanup：文件和变量"
description: "在 ~/.macleanuprc 里一次设好 macleanup 的默认值，用环境变量把日志和报告放到别处，并弄清它们之间的优先顺序。"
topics: [reference, configuration, config-file, environment]
sidebar_position: 4
sidebar_label: "配置"
keywords: [macleanuprc, macleanup config file, MACLEANUP_LOGS_DIR, macleanup defaults]
---

# 配置

**macleanup 从一个配置文件和两个环境变量读取默认值，命令行上明确写出的参数始终优先**。这里的任何设置都不会改变清理项做什么，只改变清理项据以判断的数字，以及产出文件写到哪里。

## 优先顺序 {#precedence}

```
CLI flag  >  environment variable  >  ~/.macleanuprc  >  built-in default
```

配置文件在命令行**之前**读取，所以你输入的参数始终优先于它。

## 配置文件 {#the-config-file}

默认位置是 `~/.macleanuprc`，或 `$MACLEANUP_RC` 指向的位置。

```ini
# ~/.macleanuprc
# 以 # 开头的行是注释。空行会被忽略。

cache-age-days = 60
idle-days = 120
large-file-size-gb = 2
notify = true
```

### 可识别的键 {#recognised-keys}

| 键 | 类型 | 对应参数 |
|---|---|---|
| `cache-age-days` | 整数 | [`--cache-age-days`](/reference/cli#cache-age-days) |
| `idle-days` | 整数 | [`--idle-days`](/reference/cli#idle-days) |
| `threshold` | 整数 | [`--threshold`](/reference/cli#threshold) |
| `stale-build-days` | 整数 | [`--stale-build-days`](/reference/cli#stale-build-days) |
| `large-file-days` | 整数 | [`--large-file-days`](/reference/cli#large-file-days) |
| `large-file-size-gb` | 整数 | [`--large-file-size-gb`](/reference/cli#large-file-size-gb) |
| `scan-roots` | 字符串 | [`--scan-roots`](/reference/cli#scan-roots) |
| `quiet` | `1` / `true` | [`--quiet`](/reference/cli#quiet) |
| `notify` | `1` / `true` | [`--notify`](/reference/cli#notify) |
| `brew-autoremove` | `1` / `true` | [`--brew-autoremove`](/reference/cli#brew-autoremove) |

其他键一律忽略。

### 文件怎样解析 {#how-the-file-is-parsed}

这一点值得了解，因为这个文件会影响一个执行删除的工具：

- 它用 `read` 读取，**从不被 source，也从不经过 `eval`**。文件里的 shell 命令不会执行。
- 只接受上面白名单中的键。
- 格式错误的行会给出警告并跳过。多出来的一行不会让工具无法使用。

### 这个文件做不到什么 {#what-the-file-cannot-do}

没有对应 `--dry-run`、`--yes`、`--i-understand-deep`、`--only`、`--all` 或 `--profile` 的键。**运行哪些清理项、要不要确认，始终要在命令行上明确决定**。这是有意的：配置文件绝不应该能把预览变成删除。

## 环境变量 {#environment-variables}

| 变量 | 对应参数 |
|---|---|
| `MACLEANUP_LOGS_DIR` | [`--logs-dir`](/reference/cli#logs-dir) |
| `MACLEANUP_REPORTS_DIR` | [`--reports-dir`](/reference/cli#reports-dir) |
| `MACLEANUP_RC` | 配置文件的路径（默认 `~/.macleanuprc`） |

```bash
export MACLEANUP_LOGS_DIR=/var/log/macleanup
export MACLEANUP_REPORTS_DIR=/var/log/macleanup/reports
```

两者都设置时，命令行参数优先。

## 实用的配置 {#useful-configurations}

### 谨慎的默认值 {#a-cautious-default}

调高期限，让真正很久没用的内容才符合条件，并让一个项目目录树不参与扫描类清理项：

```ini
# ~/.macleanuprc
cache-age-days = 180
idle-days = 365
large-file-size-gb = 5
scan-roots = /Users/you/Code:/Users/you/Projects
```

### 经常清理时的默认值 {#a-frequent-cleaner-default}

如果你每周清理，默认的 100 天很少有匹配：

```ini
# ~/.macleanuprc
cache-age-days = 30
idle-days = 60
stale-build-days = 45
notify = true
```

### 按项目单独配置 {#a-per-project-config}

`MACLEANUP_RC` 让一个仓库带着自己的设置，而不动你的个人文件夹：

```bash
MACLEANUP_RC=./tools/macleanup.rc macleanup --only 23 --dry-run
```

## 检查当前生效的设置 {#verify-what-is-in-effect}

`--help` 打印内置帮助，**其中的默认值来自你当前的运行配置**，所以它是确认文件已被读取的最快办法：

```bash
macleanup --help
```

如果某个值看起来不对，检查 shell 环境里是否有 `MACLEANUP_RC` 指向了意外的位置：

```bash
echo "${MACLEANUP_RC:-~/.macleanuprc}"
```

## 下一步 {#next}

- [命令行参考](/reference/cli)：这些键对应的每个参数。
- [报告和日志](/reference/reports-and-logs)：这些目录里有什么。
- [常用命令](/recipes)：把配置和参数结合起来的命令。
