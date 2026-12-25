---
title: "macleanup 的 28 个清理项，逐一说明"
description: "macleanup 从 0 到 27 的每个清理项：移除什么、是否需要 sudo、能否撤销，以及哪些参数会改变它的选择范围。"
topics: [reference, sections, macos, cleanup, sudo]
sidebar_position: 2
sidebar_label: "28 个清理项"
keywords: [macleanup sections, macleanup section 23, section 21 uninstall, macleanup section list]
---

# 28 个清理项

**macleanup 由二十八个编号的清理项组成，你没有选择的都不会运行**。可以从交互菜单选、用 `--only` 按编号选，或通过 `--all` / `--profile` 选。

随时可以打印当前目录：

```bash
macleanup --list
```

## 图例 {#legend}

| 列 | 含义 |
|---|---|
| **Sudo** | 需要 root。sudo 不可用或设置了 `--no-sudo` 时会跳过，绝不会只做一半 |
| **风险** | 🟢 常规直接删除（不一定能重新生成） · 🟡 移到废纸篓 · 🔴 影响更大的永久删除 · ⚪️ 仅报告 |
| **在 `--all` 中** | 属于安全组合 `0, 3, 5, 7, 8, 9, 15, 18, 22, 26` |
| **深度** | 无人值守运行时，除 `--yes` 外还需要 `--i-understand-deep` |

## 完整目录 {#the-full-catalogue}

| # | 清理项 | Sudo | 风险 | 在 `--all` 中 | 深度 |
|---|---|:-:|:-:|:-:|:-:|
| 0 | 系统健康和进程监控 | — | ⚪️ | ✅ | — |
| 1 | Xcode 缓存、DerivedData、模拟器 | — | 🟢 | — | — |
| 2 | Android / Gradle 缓存 | — | 🟢 | — | — |
| 3 | 包管理器缓存 | — | 🟢 | ✅ | — |
| 4 | Docker 清理；可选的交互式卷清理 | — | 🔴* | — | — |
| 5 | 用户缓存 | — | 🟢 | ✅ | — |
| 6 | 系统缓存（`/Library/Caches`） | ✅ | 🟢 | — | ✅ |
| 7 | 日志，用户和系统 | ✅ | 🟢 | ✅ | — |
| 8 | 临时文件 | — | 🟢 | ✅ | — |
| 9 | 更新缓存 | ✅ | 🟢 | ✅ | — |
| 10 | 清倒废纸篓 | — | 🔴 | — | ✅ |
| 11 | Time Machine 本地快照 | ✅ | 🔴 | — | ✅ |
| 12 | App 残留数据扫描 | — | 🟡 | — | — |
| 13 | 系统维护（`periodic`） | ✅ | 🟢 | — | — |
| 14 | 深层缓存 `/private/var/folders`，**需要重新启动** | ✅ | 🔴 | — | ✅ |
| 15 | 安装程序残留报告 | — | ⚪️ | ✅ | — |
| 16 | iOS / iPadOS 设备备份 | — | 🔴 | — | — |
| 17 | Xcode 归档 | — | 🔴 | — | — |
| 18 | 大文件报告（`$HOME` 中 ≥ 500 MB） | — | ⚪️ | ✅ | — |
| 19 | 浏览器缓存 | — | 🟢 | — | — |
| 20 | DNS / mDNS 重置 | ✅ | 🟢 | — | — |
| 21 | N 天以上未使用的 App：查看或批量卸载 | — | 🟡 | — | ✅ |
| 22 | 触发释放可清除空间 | — | 🟢 | ✅ | — |
| 23 | N 天以上的陈旧构建产物 | — | 🔴 | — | — |
| 24 | 长期未动的大文件：≥ N GB、N 天以上未使用 | — | 🟡 | — | ✅ |
| 25 | LaunchAgents / LaunchDaemons 检查和可选的移除 | ✅* | 🔴 | — | 移除时* |
| 26 | 磁盘使用报告 | — | ⚪️ | ✅ | — |
| 27 | macOS 界面维护：QuickLook + 字体缓存 | ✅† | 🟢 | — | — |

\* 清理项 4 默认保留卷。它另有一个只在交互模式下提供的卷清理，会永久删除其中的数据。清理项 25 只有在移除 `/Library/` 下的项目时才需要 sudo；批量移除同时需要 `--yes` 和 `--i-understand-deep`。† 只有可选的全系统字体缓存清除需要 sudo。只能从菜单或 `--only` 运行。

## 只读清理项 {#read-only-sections}

它们把带日期的 `.txt` 写到 `~/.macleanup/reports/`，什么都不删。`--profile audit` 包含它们，还包含经确认可以把项目移到废纸篓的清理项 12 和 21，以及可以移除启动项的清理项 25。

### 清理项 0：系统健康和进程监控 {#section-0--system-health-and-process-monitor}

系统状态和运行中进程的概览。只作诊断。

### 清理项 15：安装程序残留报告 {#section-15--installer-leftovers-report}

列出它能识别的安装程序残留。仅供参考，什么都不移除。

### 清理项 18：大文件报告 {#section-18--large-files-report}

`$HOME` 下所有 ≥ 500 MB 的文件。与清理项 24 不同，它**不按时间过滤**，所以不管上次何时打开、只想看到大文件时，用它正合适。

### 清理项 26：磁盘使用报告 {#section-26--disk-usage-report}

`$HOME` 和 `~/Library` 中各目录的占用。想知道“磁盘空间去哪儿了”，它通常最快给出答案。

## 检查，可选移除 {#audit-with-optional-removal}

### 清理项 25：LaunchAgents / LaunchDaemons 检查 {#section-25--launchagents--launchdaemons-audit}

查找残留的登录项，即目标已不存在的启动条目。交互运行时，你可以选择要卸载并永久删除的 plist。批量运行只生成报告，除非 `--yes` 和 `--i-understand-deep` **同时**出现；这个组合会选中报告出的每一个失效项。移除 `/Library/` 下的项目需要 sudo。请先用 `--dry-run` 查看候选。

4.7.1 版会保留 plist 结构化程序路径中的空格，所以 `Application Support` 下仍然存在的目标不会被误认为残留。遇到含义不明的原始字符串，检查会跳过，而不是猜测它的路径。

## 缓存清理项 {#cache-sections}

### 清理项 1：Xcode 缓存、DerivedData、模拟器 {#section-1--xcode-caches-deriveddata-simulators}

按时间清理 `~/Library/Developer/Xcode/DerivedData`、`iOS`、`tvOS` 和 `watchOS DeviceSupport` 目录、Xcode 的 `Logs`、`DocumentationCache` 和 `~/Library/Caches/com.apple.dt.Xcode`。还会运行 `xcrun simctl delete unavailable`。

另有一个**单独的可选确认**，提供整个清除 `~/Library/Developer/CoreSimulator`。这会丢失每个模拟器保存的状态，已安装的 App 会回到首次运行的样子。

用 `--cache-age-days` 调整。即使上级文件夹很大，最近构建过的项目也会保留，因为时间检查同时读取 atime 和 mtime。

### 清理项 2：Android / Gradle 缓存 {#section-2--android--gradle-caches}

按时间清理 Gradle 构建缓存和 Android SDK 构建缓存。用 `--cache-age-days` 调整。

### 清理项 3：包管理器缓存 {#section-3--package-manager-caches}

npm、yarn、pnpm、Homebrew、pip、CocoaPods、cargo、go、Ruby 和 Flutter 的缓存。选中的软件包缓存一般可以重新下载。重建可能需要一些时间，或需要可用的网络连接。

`brew autoremove` **默认关闭**，必须用 `--brew-autoremove` 主动开启。它可能卸载现在被认为不再使用的依赖 formula，弄坏全局安装的工具。见[恢复](/recovery)。

### 清理项 4：Docker 清理 {#section-4--docker-prune}

清理未使用的容器、镜像、网络和构建缓存。卷默认保留。只在交互模式下，另有一个需要输入 `yes` 的提示，提供清理未使用的卷；其中可能有数据库的唯一副本。批量模式会跳过卷清理。Docker 守护进程必须正在运行。

### 清理项 5：用户缓存 {#section-5--user-caches}

清理 `~/Library/Caches`，以及可选的 `~/Library/Saved Application State`（默认为是，单独确认）和 `~/Library/Logs/DiagnosticReports`。

**始终保留：** Apple 的内容（`com.apple.*`）、每个受支持的浏览器、密码管理器（1Password、Bitwarden、KeePassXC），以及 `Caches/node`。删除最后这一项会弄坏每个由 corepack 固定版本的 yarn 或 pnpm。

清除“保存的应用程序状态”，意味着 App 不再重新打开你留着没关的窗口。这是预期的行为，不是故障。

### 清理项 6：系统缓存 {#section-6}

清理 `/Library/Caches` 中非 Apple 的内容。保留 Apple 缓存。**需要 sudo**，sudo 关卡就是确认步骤。设有深度清理项关卡。

### 清理项 7：日志 {#section-7--logs}

清理用户和系统日志文件，每个位置的时间期限不同。只移除旧文件。系统日志部分需要 sudo。

### 清理项 8：临时文件 {#section-8--temp-files}

只针对 `$TMPDIR` 和 `/private/tmp` 中属于你的用户、位于顶层、至少两天前的普通文件。不碰嵌套的内容和 `~/tmp`。

### 清理项 9：更新缓存 {#section-9--update-caches}

已下载的 macOS 更新缓存。需要 sudo。

### 清理项 19：浏览器缓存 {#section-19--browser-caches}

清除**每个配置文件**的 HTTP 和代码缓存，不只是 `Default`。

**Chromium 系列：** Chrome、Chrome Canary、Brave、Edge、Vivaldi、Chromium、Opera、Opera GX、DuckDuckGo、Arc。只碰这些子目录：`Cache`、`Code Cache`、`GPUCache`、`DawnGraphiteCache`、`DawnWebGPUCache`、`Service Worker/CacheStorage`、`Service Worker/ScriptCache`。

**Firefox 系列：** Firefox、Developer Edition、Nightly、LibreWolf、Floorp、Zen，包括顶层缓存条目和每个配置文件的 `cache2`。

**配置文件数据、历史记录、登录状态、书签和扩展都原样保留**。Safari 只给建议：macleanup 会告诉你通过 Safari 自己的菜单清除。

重新缓存之前，页面加载会变慢，某些网站还可能让你退出登录。

### 清理项 20：DNS / mDNS 重置 {#section-20--dns--mdns-reset}

`dscacheutil -flushcache`、`killall -HUP mDNSResponder`，以及存在 `en0` 时的 `ipconfig set en0 DHCP`。全部需要 sudo。不涉及用户数据。

### 清理项 22：触发释放可清除空间 {#section-22--purgeable-space-trigger}

请 macOS 回收可清除空间。实际清除什么由 macOS 决定。

### 清理项 27：macOS 界面维护 {#section-27--macos-ui-maintenance}

清除 QuickLook 缩略图缓存和字体缓存。只有可选的全系统字体清除需要 sudo。只能从菜单或 `--only` 运行，从不在 `--all` 中。

## 会删除内容的清理项 {#destructive-sections}

### 清理项 10：清倒废纸篓 {#section-10--empty-trash}

先统计，经你明确确认后清倒 `~/.Trash`，然后是每个已装载的**外置**宗卷上属于该用户的废纸篓，每个都单独确认并统计大小。启动宗卷和只读装载会跳过。

:::danger[这不可撤销]
清倒废纸篓，也就放弃了恢复清理项 12、21 和 24 在同一次会话中先前移入内容的机会。

清理项 10 不在 `--all` 或 `minimal` 中。要无人值守地运行，请明确选择它，并同时传入 `--yes` 和 `--i-understand-deep`。
:::

### 清理项 11：Time Machine 本地快照 {#section-11--time-machine-local-snapshots}

通过 `tmutil listlocalsnapshots /` 列出 APFS 本地快照，删除你确认的那些。需要 sudo。设有深度清理项关卡。

这些快照是你本地的回退点；删除之后，就无法恢复最近的本地改动。APFS 可能不会马上报告腾出的空间，它会延后回收，所以 `df -h /` 没有变化是正常的。

### 清理项 12：App 残留数据 {#section-12--orphaned-app-data}

扫描 `~/Library`，查找所属 App 已不再安装的应用程序数据，并提供移到废纸篓。交互式。访达移动失败时，受影响的数据会留在原处。

遵守[双条件规则](/before-you-run/safety-model#the-two-condition-rule)：只有当项目对应不到任何已安装的 App，**并且**至少 `--idle-days` 天没动过，才会列出来供你选择。仍然由你来选。

“残留”是一种推断。请查看列表，不要不看就确认。

### 清理项 13：系统维护（`periodic`） {#section-13--system-maintenance-periodic}

运行 macOS 自己的 `periodic` 维护，主要是日志轮换。需要 sudo。4.5.0 起从 `--all` 安全组合中移除，因为无人值守地运行需要特权的系统维护，和清除缓存是两回事。

### 清理项 14：深层缓存 `/private/var/folders` {#section-14}

清除各用户的深层缓存。**之后需要重新启动**。在你重新启动之前，macOS 会表现异常，因为正在运行的进程占用着这些状态。

这个工具里最强的关卡：sudo；**输入 `yes`**（只输入 `y` 不行）；从不属于 `--all`；无人值守运行时需要 `--i-understand-deep`。

### 清理项 16：iOS / iPadOS 设备备份 {#section-16--ios--ipados-device-backups}

列出设备备份，按设备逐个查看，删除你确认的那些。

`--idle-days` 在这里只用 `[idle ≥Nd]` 标记**突出显示**。没有删除关卡，你确认的任何备份都会被删除，不管新旧。设备备份可能是手机数据的唯一副本。

### 清理项 17：Xcode 归档 {#section-17--xcode-archives}

按归档逐个查看和删除。和清理项 16 一样，`--idle-days` 只突出显示。

归档含有 dSYM，你已发布的构建的崩溃报告要靠它符号化。删除某个已发布构建的归档，就意味着再也无法符号化它的崩溃报告。

### 清理项 21：N 天以上未使用的 App {#section-21}

查找闲置至少 `--threshold` 天（默认 100）的应用程序，提供逐个查看或批量卸载，可以多选。

卸载会把 App 移到**废纸篓**，并移除已知的关联数据：应用程序支持文件、缓存、偏好设置、容器和 Group Containers。这才算真正的卸载，同时也意味着 App 的本地数据会一起移除。请先从 App 的容器中导出你需要的内容。

闲置检测使用五种迹象，并**跳过没有可用迹象的 App**，有意宁可漏标。

设有深度清理项关卡。`--only 21 --yes --i-understand-deep` 会卸载每一个闲置 App，不再有任何提示。

### 清理项 23：陈旧的构建产物 {#section-23}

在你的扫描根目录中清理至少 `--stale-build-days` 天没动过的构建目录：`node_modules`、`vendor`、`dist`、`.next`、`target`、`Pods` 之类（未设置时使用 `--idle-days`；默认 100）。

**永久删除，不移到废纸篓**。原则上可以重新安装，但只有在锁文件仍能解析、registry 仍提供那些版本时才行。

两道安全护栏，都是在 v4.3.0 事故之后加上的：

- 硬性的 `CRITICAL_HOME_DIRS` 保护名单。不管时间戳如何，清理项 23 都拒绝进入 `~/.bun`、`~/.pnpm-store`、`~/.local/share/pnpm`、`~/.npm-packages`、`~/.volta` 和同类目录。
- **不会悄悄退回 `$HOME`**。如果标准的开发文件夹都不存在，也没有给出 `--scan-roots`，它会报错并要求你指定根目录。

用可重复的 `--exclude-path` 保护其他目录树。

### 清理项 24：长期未动的大文件 {#section-24--large-stale-files}

查找至少 `--large-file-size-gb` GB（默认 1），并且 atime **和** mtime 都至少是 `--large-file-days` 天前（默认 100）的文件，把你确认的移到**废纸篓**。设有深度清理项关卡。

因为两个时间戳都算数，你最近只是打开过的大文件不会被标出。如果你以为会出现的文件没有出现，原因就在这里：调低期限，或使用不按时间过滤的清理项 18。

## 交互式多选 {#interactive-multi-select}

当清理项询问 **“Select items (1..N)”** 时：

| 输入 | 含义 |
|---|---|
| `all` 或 `a` | 每一项 |
| `none` 或空 | 一项都不选 |
| `1,3,5-7,12` | 第 1、3、5、6、7、12 项 |
| `7-3` | 颠倒的范围，自动换成 3..7 |

超出范围或无法识别的输入会被忽略，不作提示。

## 下一步 {#next}

- [命令行参考](/reference/cli)：用来调整这些清理项的参数。
- [方案](/reference/profiles)：每个组合运行哪些清理项。
- [安全模型](/before-you-run/safety-model)：各道关卡的细节。
