---
title: "macleanup 常用命令：按目标查找"
description: "可以直接复制的 macleanup 命令，按目标整理：腾出开发占用的空间、先检查再决定、完整卸载 App、让每周清理自动运行。"
topics: [recipes, examples, cookbook, cli]
sidebar_position: 4
sidebar_label: "常用命令"
keywords: [macleanup examples, free disk space mac command, delete old node_modules, mac cleanup cron]
---

# 常用命令

**能直接用的命令，按你想做的事分组**。每条可能删除内容的命令，都先给出 `--dry-run` 形式。预览看起来没问题之后，再去掉 `--dry-run`，命令的其余部分不变。

换成 `npx macleanup`、`macleanup` 或 `./macleanup.sh` 都可以，参数相同。

## 弄清空间去了哪里 {#find-out-where-the-space-went}

```bash
# 完整的只读检查：写出 .txt 文件，方便慢慢阅读
macleanup --profile audit --dry-run
open ~/.macleanup/reports/

# $HOME 和 ~/Library 中各目录的占用
macleanup --only 26

# $HOME 下每个 ≥ 500 MB 的文件，不按时间过滤
macleanup --only 18

# 系统健康和当前正在运行的内容
macleanup --only 0
```

从这里开始。知道哪个目录占了 40 GB，通常比盲目运行清理更有用。

## 腾出开发占用的磁盘空间 {#reclaim-developer-disk-space}

```bash
# 预览整个开发组合
macleanup --profile dev --dry-run

# 开发缓存和 Docker 清理；删除 Docker 卷另有单独提示
macleanup --only "1,2,3,4" --dry-run

# 只针对 Xcode：DerivedData、DeviceSupport、模拟器残留
macleanup --only 1 --dry-run

# 包管理器缓存，时间期限更严格
macleanup --only 3 --cache-age-days 30 --dry-run

# Docker：容器、镜像和构建缓存；卷需要另外交互输入 yes
macleanup --only 4 --dry-run
```

## 清理陈旧的构建目录 {#sweep-stale-build-directories}

清理项 23 会永久删除。先预览，保护重要的内容，然后再运行。

```bash
# 每个 90 天以上没动过的 node_modules 类目录
macleanup --only 23 --stale-build-days 90 --dry-run

# 指向你真正的项目根目录
macleanup --only 23 --scan-roots "$HOME/repos:$HOME/code" --dry-run

# 保护指定的目录树：这个参数可以重复
macleanup --only 23 \
  --exclude-path "$HOME/Code/active-client" \
  --exclude-path "$HOME/Code/side-project" \
  --stale-build-days 120 --dry-run
```

:::warning[可以重新安装，不等于一定装得回来]
删掉的 `node_modules`，只有在锁文件仍能解析、registry 仍提供那些版本时才能装回来。对正在发布的仓库，用 `--exclude-path` 保护它。
:::

## 查找长期未动的大文件 {#find-big-dormant-files}

```bash
# 2 GB 以上，180 天没动过
macleanup --only 24 --large-file-size-gb 2 --large-file-days 180 --dry-run

# 5 GB 以上，一年没动过
macleanup --only 24 --large-file-size-gb 5 --large-file-days 365 --dry-run
```

清理项 24 要求 atime 和 mtime **都**早于期限。你最近打开过的文件不会被标出，哪怕你已经几年没编辑过它。如果你以为会有的文件不在列表里，就调低期限，或使用不按时间过滤的清理项 18。

选中的文件会移到**废纸篓**，所以在你清倒之前都能恢复。

## 卸载不再使用的 App {#uninstall-apps-you-no-longer-use}

```bash
# 哪些 App 已经闲置 60 天以上？
macleanup --only 21 --threshold 60 --dry-run

# 一年以上
macleanup --only 21 --threshold 365 --dry-run

# 交互查看并选择（推荐）
macleanup --only 21 --threshold 180
```

交互运行支持多选：`all`、`1,3,5-7,12` 或 `none`。App 和它们的关联数据会移到废纸篓。

:::danger[无人值守的卸载]
`macleanup --only 21 --yes --i-understand-deep` 会把**每一个**闲置 App 移到废纸篓，不再有任何提示。始终先预览。
:::

## 清除缓存而不丢设置 {#clear-caches-without-losing-settings}

```bash
# 每一层缓存
macleanup --profile cache-only --dry-run

# 只清浏览器缓存：不碰历史记录、登录状态和书签
macleanup --only 19

# 用户缓存，跳过所有需要 sudo 的内容
macleanup --only 5 --no-sudo
```

## 重新安装 Xcode 之前 {#pre-flight-before-reinstalling-xcode}

```bash
macleanup --only "1,17" --dry-run
```

清理项 1 清除 DerivedData 和模拟器残留；清理项 17 列出 Xcode 归档供你查看。

:::note[归档里有你的 dSYM]
删除某个已发布构建的归档，就意味着它的崩溃报告再也无法符号化。请保留仍在使用的发布版本的归档。
:::

## 检查登录项 {#audit-login-items}

```bash
macleanup --only 25
```

查找目标已不存在的 LaunchAgents 和 LaunchDaemons，它们是登录缓慢和不明后台进程的常见原因。只有当你选择移除 `/Library/` 下的内容时才需要 sudo。批量模式下，上面的命令只报告候选，不移除它们。要无人值守地移除，需要同时使用 `--yes` 和 `--i-understand-deep`，并且会选中每一个候选，所以请先用 `--dry-run` 预览。

## 让例行清理自动运行 {#automate-a-routine-sweep}

无人值守运行之前，先用 `--dry-run` 验证同一条命令。

```bash
# 第 1 步：验证
macleanup --all --dry-run

# 第 2 步：把验证过的命令设为自动运行
macleanup --all --yes --quiet --notify
```

每周一次的 `launchd` 任务，使用全局安装：

```bash
# ~/Library/LaunchAgents/com.aoneahsan.macleanup.plist 运行这条命令：
/usr/local/bin/macleanup --all --yes --quiet --no-reports
```

`--all` 只是安全组合，从不包含深度清理项，这正是无人值守任务需要的。

## 用 JSON 写脚本 {#scripting-with-json}

```bash
# 只要腾出的 KB 数
macleanup --all --yes --json | jq .freed_kb

# 腾出的空间，加上运行了哪些清理项
macleanup --only 3,5 --yes --json | jq '{freed: .freed_kb, sections: .sections_done}'

# 如果什么都没腾出，就让 CI 步骤失败
test "$(macleanup --all --yes --json | jq .freed_kb)" -gt 0
```

`--json` 隐含 `--quiet`，除了那一个 JSON 对象，其他内容都写到 stderr，所以 stdout 可以干净地接到管道。

## 保存预览以便查看 {#save-a-preview-for-review}

```bash
macleanup --profile deep --dry-run --no-color > ~/Desktop/macleanup-preview.txt
```

`--no-color` 去掉 ANSI 转义字符，用任何编辑器都能读。

## 日常整理 {#housekeeping}

```bash
macleanup --stats                        # ~/.macleanup 里有什么
macleanup --prune-history 30 --dry-run   # 预览 30 天的清理
macleanup --prune-history 30             # 清理旧文件
macleanup --uninstall-data               # 移除整个 ~/.macleanup
macleanup --check-update                 # 有没有发布新版本？
```

## 每月的大清理 {#the-heavy-monthly-clean}

```bash
# 1. 先创建快照
tmutil snapshot

# 2. 预览
macleanup --profile deep --dry-run

# 3. 运行它，去掉你想自己掌握的清理项
macleanup --profile deep --exclude 17,23 --yes
```

## 下一步 {#next}

- [命令行参考](/reference/cli)：上面用到的每个参数。
- [28 个清理项](/reference/sections)：每个编号做什么。
- [方案](/reference/profiles)：`--profile` 背后的组合。
