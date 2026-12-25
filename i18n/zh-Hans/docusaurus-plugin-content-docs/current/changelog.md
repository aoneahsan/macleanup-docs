---
title: "macleanup 的版本历史"
description: "macleanup 每个版本改了什么：安全修复、双条件规则、按时间清理缓存，以及一路增加的清理项。"
topics: [changelog, releases, versions, history]
sidebar_position: 6
sidebar_label: "版本历史"
keywords: [macleanup changelog, macleanup versions, macleanup 5.2.2, macleanup 5.2.1, macleanup 5.2.0, macleanup 5.1.0, macleanup 5.0.0, macleanup 4.7.1, macleanup 4.3.1 safety fix]
---

# 版本历史

**每个版本的要点，最新的在前**。权威而完整的更新日志和源代码放在一起：[CHANGELOG.md](https://github.com/aoneahsan/macleanup/blob/main/CHANGELOG.md)。版本号遵循[语义化版本](https://semver.org)。

本文档说明的是 **5.3.3**。安装或更新之前，请用 `macleanup --check-update` 核实已发布的版本。

```bash
macleanup --version        # 你现在的版本
macleanup --check-update   # 已发布的版本
```

5.0.0 之前的条目使用当时的名称。

## 5.3.3：预览会列出运行将删除的全部内容 {#533--a-preview-lists-everything-the-run-deletes}

*发布于 2026-12-25。*

- 使用 `--only` 或 `--profile` 时，`--dry-run` 过去会漏掉需要先提问的步骤，而同样的运行加上 `--yes` 却会执行它们。现在预览会显示这些步骤：浏览器缓存（19）、全部模拟器数据（1）、旧的 Gradle 发行版（2）、Docker（4）、本地快照（11）、深层缓存（14）和系统字体缓存（27）。

## 5.3.2：修正 README 的清理项表格 {#532--the-readmes-section-table-corrected}

*发布于 2026-12-24。*

- [源代码仓库的 README](https://github.com/aoneahsan/macleanup#readme) 现在为清理项 4、13、14、20 和 23 标注的恢复级别与脚本使用的一致。清理项 14 和 23 会永久删除。清理脚本没有改变。

## 5.3.1：在哪里获取 macleanup {#531--where-to-get-macleanup}

*发布于 2026-11-21。*

- [源代码仓库的 README](https://github.com/aoneahsan/macleanup#available-on) 列出了 macleanup 的各个发布渠道。清理脚本没有改变。

## 5.3.0：助手、回执备份和必需的更新 {#530--an-assistant-receipt-backups-and-required-updates}

*发布于 2026-10-30。*

- 清理项 26（磁盘使用报告）不再测量 `~/Music`、`~/Movies` 或 `~/Pictures`，所以桌面 App 在第一次预览时不再请求访问 Apple Music、媒体或“照片”。报告会写明没有测量它们。
- 在桌面 App 中：能解释预览的[助手](/desktop-app/assistant)，打字或说话都行；Pro 和 Team 的回执备份；以及[必需的更新](/desktop-app/install#required-updates)。自动更新现在会在空闲的时候重新打开 App，绝不会在运行途中。

## 5.2.2：保留就是保留，大文件扫描更快 {#522--keep-means-keep-a-faster-large-file-scan}

*发布于 2026-10-30。*

- `--exclude-path` 现在会在每次整体清除和按时间清理中保留路径，不只是在逐项删除时；含有受保护路径的文件夹会整个保留。
- 清理项 18 会跳过照片图库、iCloud 文件夹、“影片”、“音乐”、虚拟机和废纸篓，不再逐个遍历，所以扫描只需几秒。
- 脚本拆分成一个入口文件和 `lib/` 中的若干短模块，做的事没有改变。输出中署名改为 macleanup 团队，而不是个人。
- 在桌面 App 中，定时运行现在会以回执汇报结果。

## 5.2.1：更新软件包页面 {#521--package-page-refresh}

*发布于 2026-10-30。*

- 只改动 README 和软件包元数据：npm 页面显示当前版本和大小，并把网站设为主页链接。脚本没有改变。

## 5.2.0：桌面 App 和工具链清单 {#520--the-desktop-app-and-a-toolchain-inventory}

*发布于 2026-10-30。*

- 适用于 macOS 的 [macleanup 桌面 App](/desktop-app/overview) 随这个版本发布：Apple 芯片和 Intel Mac 共用一个磁盘映像，运行同一个脚本，配有磁盘用量表、试运行清单和每次运行的回执。
- 清理项 0（系统健康，只读）会列出已安装的开发工具链：nvm 下的 Node 版本、pyenv 的 Python、rbenv 的 Ruby、rustup 工具链、Java 虚拟机、Xcode、Android SDK 和 Studio、Docker Desktop、Flutter 和 Homebrew，以及各自占用的空间。它不改动任何东西。
- 在 [JSON 事件流](./reference/json-events.md)中，每个 `item` 都带有 `age_days`，工具链项目带有 `tool` 和 `version`，清理项 5 会写出它将清除的每个缓存文件夹。结构版本仍为 1。

## 5.1.0：事件流、归档和运行统计 {#510--event-stream-archives-and-run-accounting}

*发布于 2026-10-30。*

- `--json-events` 在运行过程中于 stdout 上打印逐行分隔的 JSON 事件流：`plan`、`disk`、`section_start`、`item`、`progress`、`section_result`、`error` 和 `summary`。结构版本 1 见 [JSON 事件流](./reference/json-events.md)页面。macleanup 桌面 App 读取这个事件流。
- `--archive-path PATH`（可重复）在 PATH 被删除或移到废纸篓之前，把它写入 `~/.macleanup/archives/` 中的 gzip 归档。文件夹的权限是 700，每个归档的权限是 600。如果归档无法写入，PATH 会留在原处。
- `--exclude-path` 现在会在每个清理项的删除和移到废纸篓时保护路径，不只是在清理项 23 和 24 中。
- `--all` 通过与 `--only` 相同的调度程序运行安全组合中的清理项，所以每次运行都使用同一套统计方式。
- 运行摘要在完成的清理项之外，还分别统计尝试、跳过和失败的清理项。它还显示本地快照的数量，并说明在 macOS 释放这些快照之前，删掉的文件可能不会腾出空间。
- 清理项 12 会在报告中列出看起来像残留、但因最近动过而跳过的条目，供你查看。有条目被跳过，并不能证明没有残留。
- 清理项 25 会列出你的用户和系统这两个 launchd 域中已加载的 Homebrew 服务和第三方服务。`brew services list` 在一个域里可能显示 `none`，而 root 服务其实正在运行。
- 启动器已在 Node 14.21.3 上验证，所以声明的 `engines.node` 最低要求 `>=14` 成立。

[macleanup 桌面 App](./desktop-app/overview.md) 正与 5.1.0 一同发布。它运行同一个脚本。

## 5.0.0：一个名字，macleanup {#500--one-name-macleanup}

*发布于 2026-10-29。*

- 命令、脚本、数据文件夹、配置文件和环境变量都使用同一个名字：`macleanup`、`macleanup.sh`、`~/.macleanup/`、`~/.macleanuprc` 和 `MACLEANUP_*`。用 `macleanup` 或 `npx macleanup` 运行。
- 早先版本安装的第二个命令名已经取消。调用它的脚本和 shell 别名需要改为调用 `macleanup`。
- 第一次运行 5.x 时，会把已有的 4.x 数据文件夹复制到 `~/.macleanup/`，原件留在原处。在 5.x 中仍会读取 4.x 的配置文件和环境变量名称，并提示你改名。
- 软件包不再声明 `main` 入口，所以从 Node 导入 `macleanup` 会失败，而不是启动清理工具。

完整表格见[升级到 5.0](./getting-started/upgrading-to-5.md)。

## 4.7.1：修正启动项检查 {#471--launch-item-audit-correction}

*发布于 2026-10-26。*

- 清理项 25 会保留 LaunchAgent 结构化程序路径中的空格。它不再把仍然存在的目标（例如 `Application Support` 下的目标）报告为缺失。含义不明的原始 plist 字符串会跳过；真正缺失的目标仍会出现在检查结果中。
- 清理项 25 在批量模式下只生成报告，除非同时提供 `--yes` 和 `--i-understand-deep`。交互菜单始终会询问要移除哪些候选。以前只用 `--yes`，就会选中并移除报告出的每一个失效启动项。

## 4.7.0：安全版本 {#470--safety-release}

*发布于 2026-10-23。*

- `minimal` 方案不再选择清倒废纸篓。清理项 10 现在无人值守运行时同时需要 `--yes` 和 `--i-understand-deep`。
- 被拒绝的深度清理项不再在运行摘要中显示为已完成。
- 清理项 8 不碰 `~/tmp` 和嵌套的临时内容。它只移除系统临时位置中顶层的旧普通文件。
- 访达无法移到废纸篓时，清理项 12 和 21 会把受影响的数据留在原处，不再退回去永久删除。

## 4.6.3：补丁 {#463--patch}

*发布于 2026-07-25。*

- 修正 README 中的版本行，使其与已发布的软件包版本一致。

## 4.6.2：许可和文档 {#462--licensing-and-documentation}

*发布于 2026-07-25。*

- 软件包的许可改为 MIT。
- 重写 README，把删除行为、恢复限制和软件包的公开接口说得更清楚。

## 4.6.1：补丁 {#461--patch}

*发布于 2026-06-08。*

- **试运行现在会估算能腾出的空间**。以前 `--dry-run` 报告 `freed_kb: 0`：它逐个文件夹打印 “would clear …” 提示，却从不累计总数，所以预览显示 `0 B`。现在清理函数和清理项 5 会测量将要删除的内容，并报告估算值。
- **`--json` 只列出本次运行的报告文件**。以前它包含报告目录中的每个文件，连同一天早先运行留下的也算在内；现在只保留当前运行期间写入的文件。

## 4.6.0：图形界面的特权操作和使用体验 {#460--gui-privileged-operations-and-ux}

*发布于 2026-06-08。*

- **桌面图形界面每次运行只询问一次管理员密码**。由配套的 macOS App 启动时，命令行通过图形化的 askpass 来执行 `sudo`，所以需要特权的清理项（6、7、9、11、13、14、20）能真正从图形界面运行，并且只询问一次密码。以前因为没有终端可以显示提示，它们会悄悄跳过。**终端用户不受影响。**
- **`--dry-run` 不再尝试提升权限**：预览绝不询问密码，只有正式运行才会。

## 4.5.1：补丁 {#451--patch}

*发布于 2026-06-08。*

- **接受 `--flag=value` 写法**，与 `--flag value` 并存。`--cache-age-days=30` 这样的写法以前会被拒绝，退出码为 2。
- **未知选项的错误更清楚**：显示有问题的选项和一行提示，而不是打印整段帮助文本。

## 4.5.0：安全、正确性和功能 {#450--safety-correctness-features}

*发布于 2026-06-08。*

一次由全面检查推动的版本，其中两处行为改变会影响无人值守的用户。

- **Ctrl-C 现在真的会中止**。以前合并处理退出和中断的 trap 返回后并不退出，所以收到 `SIGINT`/`SIGTERM` 时，bash 先运行清理，然后**继续**执行被中断的操作，包括会删除内容的操作。
- **引入 `--i-understand-deep`**。深度清理项（6、11、14、21、24）现在要无人值守运行，*除了* `--yes` 还需要这个参数。只有 `--yes` 不再启用它们，`--all` 则从不启用。
- **清理项 13 从 `--all` 安全组合中移除**。无人值守地运行 `sudo periodic` 是需要特权的系统维护，不是缓存清理。
- **新增清理项 27**：QuickLook 和字体缓存。只能从菜单或 `--only` 运行。
- **`--json`**：一行运行摘要，用于脚本和 CI。
- **`--exclude-path PATH`**：可重复，保护目录树不受清理项 23 和 24 影响。
- **`--prune-history [N]`** 和 **`--uninstall-data`**：用于日常整理。
- **配置文件 `~/.mac-cleanuprc`**：以 `key = value` 形式保存默认值，命令行上明确写出的任何参数都优先于它。

## 4.4.2：安全补丁 {#442--safety-patch}

*发布于 2026-05-13。*

加固 `CRITICAL_HOME_DIRS` 保护名单，把对 pnpm 和 corepack 的保护明确写出，让以后的改动不会悄悄使其失效。对清理项 23 一直正常工作的用户，行为没有改变。

## 4.4.1：文档版本 {#441--documentation-release}

*发布于 2026-05-10。*

在源代码仓库的 `docs/` 下提供一套完整的用户文档。脚本的行为没有改变。

## 4.4.0：面向用户的改进 {#440--user-facing-polish}

*发布于 2026-05-10。*

反馈渠道成为正式功能，没有遥测的承诺不变：绝不自动发送任何内容。

- **`--contact`**：作者联系卡。
- **`--feedback`**：打开你的邮件客户端，附上预先填好的邮件。
- **`--report-issue`**（别名 `--report-bug`）：**完全在本地**收集环境信息，打开一份预先填好的 GitHub issue，并把日志的最后 50 行复制到剪贴板。在你点击 Submit 之前，不会传送任何内容。
- **`--stats`**：`~/.mac-cleanup/` 的只读摘要。

## 4.3.3：双条件规则 {#433--the-two-condition-rule}

*发布于 2026-05-10。*

凡不是纯缓存的内容，现在必须**两个**条件都满足才会自动删除：没有任何已安装的软件在用它，**并且**至少 `--idle-days` 天没动过（atime *和* mtime），默认 100。

这堵住了一种出错情形：第一个条件成立，第二个却从未检查。例如某个容器目录，按 bundle id 找不到所属的 App，但仍有东西在使用它。适用于清理项 12、21、23 和 24。

## 4.3.2：按时间清理缓存 {#432--age-aware-cache-pruning}

*发布于 2026-05-10。*

**清理项 1、2 和 3 不再清除整个缓存**。以前它们不管最近是否用过，每个文件都删，于是有了“我的 Gradle 发行版不见了”这样的反馈。现在，atime 或 mtime 在 `--cache-age-days` 之内的内容都会保留。

## 4.3.1：安全修复 {#431--safety-fix}

*发布于 2026-05-10。*

**还在用 4.3.0 的人都应该升级。**

- **清理项 23 不再进入工具链或配置目录**。4.3.0 会匹配到嵌套在 `~/.bun`、`~/.pnpm-store`、`~/.local/share/pnpm`、`~/.npm-packages`、`~/.volta`、`~/.asdf` 等目录里的 `node_modules` 类文件夹，此时选择“all”就会弄坏全局安装的工具。修复方式是加入硬性的 `CRITICAL_HOME_DIRS` 保护名单，含 35+ 个条目。
- **不再悄悄退回 `$HOME`**。找不到标准的开发文件夹时，清理项 23 现在会报错并要求提供 `--scan-roots`。
- **`brew autoremove` 改为主动开启**，通过 `--brew-autoremove`。

受 4.3.0 影响的电脑，恢复说明见[恢复](/recovery)。

## 4.3.0 {#430}

*发布于 2026-05-10。*

这个版本引入了清理项 23 的错误，已在 4.3.1 中修复。新增了方案和若干参数。**不要运行这个版本。**

## 4.2.0：无需安装即可使用 {#420--zero-install-distribution}

*发布于 2026-05-09。*

- **以 [`macleanup`](https://www.npmjs.com/package/macleanup) 之名发布到 npm**，所以不用安装，`npx macleanup` 就能运行。没有依赖的 `bin/mac-cleanup.js` 启动器会检查 Darwin 并启动 bash。`macleanup` 和 `mac-cleanup` 都注册为命令名。
- **持久的日志和报告移到 `~/.mac-cleanup/{logs,reports}/`**，不再放在仓库目录里，因为 `npx` 运行之后，npm 回收缓存时会清掉那个目录。
- 每份日志和报告都加上了署名文件头。
- 新增 `--logs-dir`、`--reports-dir`、`--no-reports`、`--cleanup-logs-on-finish`。

## 4.1.0：四个新清理项 {#410--four-new-sections}

*发布于 2026-05-09。*

- **清理项 23**：陈旧的构建产物（`node_modules`、`vendor`、`dist`、`build`、`.next`、`.nuxt`、`.turbo`、`.vite`、`.parcel-cache`、`.svelte-kit`、`.astro`、`.cache`、`target`、`Pods`、`coverage`、`.nyc_output`），按大小排序，可多选批量删除。
- **清理项 24**：长期未动的大文件，为安全起见移到废纸篓。
- **清理项 25**：LaunchAgents / LaunchDaemons 检查。
- **清理项 26**：磁盘使用报告。
- 新增 `--scan-roots`、`--list`、`--version`、`--no-color`；清理项 21 支持多选；加固路径引用，并在运行前检查 bash 版本和 macOS。

## 4.0.0：重写为单个文件 {#400--single-file-rewrite}

*发布于 2026-04-17。*

完全重写为一个独立的 `mac-cleanup.sh`，取代以前拆分的模块和四个独立的旧脚本。功能完全相同，状态、日志和提示各用一套方式，每个清理项共用同一个 `safe_rm_rf`、同一个 `clean_dir_contents` 和同一个 `confirm` 函数。

**`--all` 不再自动运行会删除重要内容的清理项**，只限于只读和仅缓存的清理。新增 `--threshold N`，以及按天滚动的日志。

## 许可 {#licence}

macleanup 采用 **MIT 许可**：你可以使用、复制、修改、合并、发布、分发、再许可和出售它，前提是保留版权声明和许可声明。它**按原样提供，不作任何担保**，对因使用它而造成的数据丢失，作者**不承担责任**。

## 下一步 {#next}

- [简介](/intro)：当前版本做什么。
- [命令行参考](/reference/cli)：每个参数及其默认值。
- [恢复](/recovery)：4.3.0 事故的完整说明。
