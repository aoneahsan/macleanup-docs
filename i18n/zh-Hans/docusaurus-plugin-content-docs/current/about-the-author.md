---
title: "关于 macleanup 与联系方式"
description: "怎样联系制作 macleanup 的人：在 GitHub 上报告问题、提出改动建议、贡献代码，或私下报告安全问题。"
topics: [about, contact, contributing, security]
sidebar_position: 1
sidebar_label: "关于与联系方式"
keywords: [macleanup contact, macleanup support, macleanup security, macleanup contributing]
---

# 关于与联系方式

macleanup 由 **macleanup 团队**开发和维护。命令行是采用 MIT 许可的开源软件；桌面 App 运行同一个脚本。谁发起了它、为什么，以及每个有日期的里程碑，见[关于开发者](/about-developer/)。

<div className="ml-author-card">

**macleanup 团队**

- 电子邮件：[aoneahsan@gmail.com](mailto:aoneahsan@gmail.com)
- 问题：[github.com/aoneahsan/macleanup/issues](https://github.com/aoneahsan/macleanup/issues)
- 网站：[macleanup.aoneahsan.com](https://macleanup.aoneahsan.com)
- 团队的更多作品：[aoneahsan.com](https://aoneahsan.com)

</div>

## 从终端联系我们 {#getting-in-touch-from-the-terminal}

三个参数，都先在本地处理。没有任何内容会自动发送，每份预先填好的内容都由你检查后再提交。

```bash
macleanup --contact         # 联系卡
macleanup --feedback        # 打开你的邮件客户端，内容已预先填好
macleanup --report-issue    # 打开一份预先填好的 GitHub issue
macleanup --stats           # ~/.macleanup 中的运行历史
```

`--report-issue` **完全在你的电脑上**收集版本、macOS 版本和芯片、内存、bash 和 Node 版本，以及最新日志的路径。`pbcopy` 可用时，日志的最后 50 行会放进剪贴板，方便你粘贴到 issue 里。在你点击 Submit 之前，不会有任何内容到达 GitHub。

如果运行因错误退出，脚本会打印提示，告诉你使用 `--report-issue`，所以不必记住这个参数。

## 报告错误 {#reporting-a-bug}

在 [github.com/aoneahsan/macleanup/issues](https://github.com/aoneahsan/macleanup/issues) 提交 issue，最好通过 `macleanup --report-issue`，这样会带上环境信息。

一份好的报告会写明版本、准确的命令、你预期的结果、实际发生的情况，以及 `~/.macleanup/logs/` 中相关的日志行。

## 报告安全问题 {#reporting-a-security-issue}

**请私下发邮件到 [aoneahsan@gmail.com](mailto:aoneahsan@gmail.com)**，不要提交公开的 issue。路径穿越、意外的 `rm -rf` 或数据泄露的情形都算。见 [SECURITY.md](https://github.com/aoneahsan/macleanup/blob/main/SECURITY.md)。

这个项目会删除文件，所以这里的安全报告也可能是数据丢失报告。两者都欢迎，两者都会认真对待。

## 参与贡献 {#contributing}

macleanup 是采用 MIT 许可的开源软件。欢迎提交 issue 和 pull request，是否接受由维护者决定。见 [CONTRIBUTING.md](https://github.com/aoneahsan/macleanup/blob/main/CONTRIBUTING.md) 和[行为准则](https://github.com/aoneahsan/macleanup/blob/main/CODE_OF_CONDUCT.md)。

整个工具就是两个可读的文件：纯 bash 写的 `macleanup.sh` 和一个简短的 Node 启动器。所以第一次贡献不需要先学一套构建系统。

## 关于这个文档网站 {#about-this-documentation-site}

这个网站也是开源的。如果某一页有错误、不清楚，或缺少你需要的内容，每页底部都有**编辑此页**链接，你也可以在 [github.com/aoneahsan/macleanup-docs](https://github.com/aoneahsan/macleanup-docs/issues) 提交 issue。

给一个会删除文件的工具写文档，有一件事比什么都重要：让你在运行*之前*就知道会移除什么。做不到这一点的页面就是错误，值得报告。

## 许可 {#licence}

**MIT**。你可以使用、复制、修改、合并、发布、分发、再许可和出售 macleanup，前提是在所有副本中保留版权声明和许可声明。软件**按原样提供，不作任何担保**，对因使用它而造成的任何数据丢失或损害，macleanup 团队**不承担责任**。全文：[LICENSE.md](https://github.com/aoneahsan/macleanup/blob/main/LICENSE.md)。

## 支持这个项目 {#support-the-project}

如果 macleanup 帮你省了时间，给 [GitHub 仓库](https://github.com/aoneahsan/macleanup)点一颗星，或向另一位 Mac 开发者提起它，就是最好的感谢。
