---
title: "macleanup 会删除什么，逐个清理项说明"
description: "每个 macleanup 清理项的删除方式、恢复途径和限制，按级别分组：常规直接删除、移到废纸篓，或永久删除。"
topics: [safety, deletion, macos, cleanup, reference]
sidebar_position: 1
sidebar_label: "会删除什么"
keywords: [what does macleanup delete, is macleanup safe, mac cleanup irreversible, macleanup trash]
---

# 会删除什么

**macleanup 用不同的方式移除文件，恢复途径取决于清理项**。有些缓存可以重新生成。日志、临时文件和 App 状态可能含有独有的数据。移到废纸篓的项目在清倒之前可以恢复。直接删除的内容需要备份才能找回。

本页是完整的清单。先读下面的三个级别，再到 [28 个清理项](/reference/sections)里查你打算运行的那几个。

:::tip[本页的任何内容都不会自己运行]
macleanup 只碰你选中的清理项：从交互菜单里选、用 `--only` 按编号选，或通过 `--all` / `--profile` 选。你没有选的清理项绝不会执行。
:::

## 三个级别 {#the-three-tiers}

| 级别 | 会发生什么 | 恢复 |
|---|---|---|
| **1：常规直接删除** | 删除缓存、日志、临时文件和部分 App 状态 | 有些缓存会重建；独有的日志、临时数据和 App 状态需要备份 |
| **2：移到废纸篓** | App 残留数据（清理项 12）、App（清理项 21）和长期未动的大文件（清理项 24）移到废纸篓 | 放回原处，直到你清倒废纸篓 |
| **3：永久删除** | 直接删除。快照、归档、备份、构建目录、废纸篓里的内容 | **只能靠你的备份**。没有撤销 |

## 级别 1：常规直接删除 {#tier-1--routine-direct-removal}

这些内容包括缓存、日志、保存的状态或临时文件，并非全部都会重新生成。清理项 4 在交互模式下还另外提供不可撤销的 Docker 卷清理，见级别 3。清理项 5 可以清除保存的窗口状态。

| 清理项 | 移除什么 | 重要保护 |
|---|---|---|
| 1 | Xcode 的 `DerivedData`、`iOS`/`tvOS`/`watchOS DeviceSupport`、Xcode 的 `Logs`、`DocumentationCache`、`com.apple.dt.Xcode` 缓存；不可用的模拟器 | 按时间判断，最近构建过的项目会保留。整个清除 `CoreSimulator` 是另外一个需要你主动确认的步骤 |
| 2 | Gradle 构建缓存、Android SDK 构建缓存 | 按时间判断 |
| 3 | 包管理器缓存：npm、yarn、pnpm、Homebrew、pip、CocoaPods、cargo、go、Ruby、Flutter | 按时间判断。`brew autoremove` **默认关闭**，见 [4.3.0 的说明](/recovery) |
| 4 | 未使用的 Docker 容器、镜像、网络和构建缓存 | 需要 Docker 守护进程；命名卷默认保留 |
| 5 | `~/Library/Caches` 中的内容、`~/Library/Saved Application State`、`~/Library/Logs/DiagnosticReports` | Apple（`com.apple.*`）、每个受支持的浏览器、密码管理器（1Password、Bitwarden、KeePassXC）和 `Caches/node` **始终保留** |
| 6 | `/Library/Caches` 中非 Apple 的内容 (sudo) | 保留 Apple 缓存。没有 sudo 时整个跳过 |
| 7 | 旧的用户和系统日志文件（系统日志需要 sudo） | 每个位置各有时间期限，最近的日志会保留 |
| 8 | `$TMPDIR` 和 `/private/tmp` 中顶层的旧普通文件 | 只限属于你的用户、至少两天前的文件；不碰嵌套的内容和 `~/tmp` |
| 9 | 已下载的更新缓存 (sudo) | — |
| 19 | Chrome、Chrome Canary、Brave、Edge、Vivaldi、Chromium、Opera、Opera GX、DuckDuckGo、Arc 以及 Firefox 系列（Firefox、Dev Edition、Nightly、LibreWolf、Floorp、Zen）的 HTTP 和代码缓存，涵盖**每个配置文件** | 只限缓存子目录（`Cache`、`Code Cache`、`GPUCache`、service worker 缓存）。**配置文件数据、历史记录、登录状态、书签和扩展都原样保留**。Safari 只给建议，macleanup 会告诉你自己去清除 |
| 27 | QuickLook 缩略图缓存和字体缓存（只有可选的全系统字体清除需要 sudo） | 只能从菜单或 `--only` 运行，从不在 `--all` 中 |

**关于清理项 5 的实话**。清除“保存的应用程序状态”，意味着 App 不再重新打开你留着没关的窗口。这是行为上的真实改变，不是错误，它有单独的可选确认。

**关于清理项 19 的实话**。清除浏览器缓存可能让你在某些网站上退出登录，并让下次加载页面变慢，直到重新缓存。它不会删除你的密码、书签或历史记录。

## 级别 2：移到废纸篓 {#tier-2--moved-to-the-trash}

可以恢复，但只到废纸篓清倒为止，包括在同一次会话中由清理项 10 清倒。

| 清理项 | 什么会移到废纸篓 |
|---|---|
| 12 | 找不到已安装的所属 App 的应用程序支持数据和容器数据 |
| 21 | 闲置至少 `--threshold` 天的应用程序，**加上已知的关联数据**：应用程序支持文件、缓存、偏好设置、容器和 Group Containers |
| 24 | 大小至少 `--large-file-size-gb` GB，并且至少 `--large-file-days` 天没动过的文件 |

:::warning[清理项 21 也会移除关联数据]
卸载不只是移除那个 `.app`。清理项 21 还会移除 App 已知的支持目录和容器目录。这才算真正的卸载，同时也意味着 App 的本地数据会一起移除。如果某个 App 的容器里存着你在意的文稿，请先导出。

如果访达无法把某个项目移到废纸篓，macleanup 会把它留在原处并报告失败，不会直接删除它。

macleanup 移除它知道的位置。把数据存在非常规位置的应用程序可能会留下文件，没有哪个卸载工具能保证不会。
:::

## 级别 3：永久删除 {#tier-3--permanently-deleted}

这里的内容都不进废纸篓。这个级别的清理项一运行，数据就直接删除，只有备份能找回。

| 清理项 | 永久删除什么 | 为什么在这一级 |
|---|---|---|
| 4（可选） | 未使用的 Docker 卷，只在交互模式下另外输入 `yes` 之后 | 命名卷里可能有数据库的唯一副本；批量模式会跳过卷清理 |
| 10 | `~/.Trash` 中的所有内容，以及每个已装载的**外置**宗卷上属于该用户的废纸篓 | 清倒废纸篓无法挽回，包括清理项 12、21 和 24 在同一次会话中先前放进去的内容 |
| 11 | APFS 本地 Time Machine 快照 | 它们是你本地的回退点。删除之后，就无法恢复最近的本地改动 |
| 14 | `/private/var/folders` 深层缓存 (sudo) | **之后需要重新启动**。需要输入 `yes`，只输入 `y` 不行 |
| 16 | 你选中的 iOS / iPadOS 设备备份 | 设备备份可能是手机数据的唯一副本。按设备逐个交互查看 |
| 17 | 你选中的 Xcode 归档 | 归档含有 dSYM，已发布构建的崩溃报告要靠它符号化 |
| 23 | 扫描根目录里陈旧的构建目录：`node_modules`、`vendor`、`dist`、`.next`、`target`、`Pods` 之类 | 原则上可以重新安装，但前提是锁文件和网络都没问题。私有的或已撤回的依赖可能找不回来 |
| 25（可选） | 选中的失效 LaunchAgent 或 LaunchDaemon `.plist` 文件 | 它们会被卸载并永久删除。批量模式下同时需要 `--yes` 和 `--i-understand-deep`；这个组合会选中每一个候选 |
| 13 | 运行 `sudo periodic`，即 macOS 自己的日志轮换和维护 | 严格说不是 macleanup 的删除；轮换什么由 macOS 决定 |
| 20 | 清空 DNS/mDNS 缓存，并在 `en0` 上续租 DHCP (sudo) | 不涉及用户数据；为完整起见列在这里 |
| 22 | 触发 macOS 回收可清除空间 | 清除什么由 macOS 决定 |

:::danger[清理项 14 需要重新启动]
清除 `/private/var/folders` 会移除正在运行的进程所占用的各用户临时状态。在你重新启动之前，macOS 会表现异常。这个清理项要求输入 `yes`，从不属于 `--all`，无人值守运行时需要 `--i-understand-deep`。
:::

## 什么都不删的清理项 {#sections-that-delete-nothing}

它们只读取信息，并把报告写到 `~/.macleanup/reports/`。随时可以安全运行，`--profile audit` 把它们包含在内。

| 清理项 | 生成 |
|---|---|
| 0 | 系统健康和运行中进程的概览 |
| 15 | 安装程序残留报告，仅供参考 |
| 18 | 大文件报告：`$HOME` 下所有 ≥ 500 MB 的文件 |
| 26 | `$HOME` 和 `~/Library` 的磁盘使用报告 |

## 常规缓存清理项中受保护的路径 {#paths-protected-in-routine-cache-sections}

- **所选清理路径之外的文稿、照片、音乐和代码**。清理项 23 可能删除匹配到的构建目录里的文件；清理项 24 可能选中长期未动的大个人文件；清理项 21 可能把 App 容器数据移到废纸篓；清理项 10 会清倒废纸篓里已有的一切。这几个请分别查看。
- **浏览器书签、历史记录、保存的登录信息、作为配置文件数据的 cookie 和扩展**：清理项 19 只清除缓存子目录。
- **密码管理器数据**：1Password、Bitwarden 和 KeePassXC 的缓存在清理项 5 的保留名单上。
- 清理项 5 和 6 中的 **Apple 系统缓存**。
- **工具链管理目录**：`~/.bun`、`~/.pnpm-store`、`~/.local/share/pnpm`、`~/.npm-packages`、`~/.volta` 和同类目录都在一份硬性保护名单上，清理项 23 拒绝进入。这份名单的由来见[恢复](/recovery)里的那次事故。
- **只读装载上的任何内容，以及 `/Volumes` 下启动宗卷的废纸篓**。

## 决定大部分删除的两个期限 {#the-two-thresholds-that-decide-most-deletions}

够旧、可以删除的内容会不会真的被删，由两个数字决定。两者默认都是 **100 天**，都同时查看 `atime` **和** `mtime`。

| 期限 | 适用于 | 参数 |
|---|---|---|
| 缓存时间 | 清理项 1、2、3 | `--cache-age-days N` |
| 闲置时间 | 清理项 12 和 23（删除关卡）；16 和 17（仅突出显示） | `--idle-days N` |

因为 `atime` 也算数，你最近只是*打开过*的文件会保留下来。每月调用一次的 Gradle 发行版访问时间一直很新，所以会保留，哪怕它是一年前下载的。传入 `0` 会关闭这个过滤，把清理项变成全部清除。

## 两件让人意外的事 {#two-things-that-surprise-people}

**`--all` 不是“全部”**。它只运行安全组合：清理项 `0, 3, 5, 7, 8, 9, 15, 18, 22, 26`。六个深度清理项（6、10、11、14、21、24）它一个都不选。

**`--profile minimal --yes` 会保留你的废纸篓**。`minimal` 方案是 `5, 7, 8, 9`。要用清理项 10 无人值守地清倒废纸篓，请明确选择它，并同时传入 `--yes` 和 `--i-understand-deep`。给任何方案加上 `--yes` 之前，先用 `--dry-run` 预览。

## 下一步 {#next}

- [用 `--dry-run` 预览](/before-you-run/dry-run)：删除任何东西之前，先看准确的路径。
- [安全模型](/before-you-run/safety-model)：有哪些保证，以及它们的限度。
- [28 个清理项](/reference/sections)：每个清理项的细节、sudo 需求和参数。
