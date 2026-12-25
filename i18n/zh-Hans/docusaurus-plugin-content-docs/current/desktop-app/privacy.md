---
title: "桌面 App 中的隐私"
description: "macleanup Mac App 在你的 Mac 上保存什么、同步什么：文件路径从不离开，登录后只同步清理项编号、大小和状态。"
topics: [desktop-app, privacy, sync]
sidebar_position: 5
sidebar_label: "App 中的隐私"
keywords: [macleanup privacy, macleanup telemetry, macleanup sync, macleanup data, macleanup account]
---

# 桌面 App 中的隐私

**文件路径从不离开你的 Mac**。App 读取你 Mac 上的文件夹来测量大小，把结果显示给你，不把这些信息发送到任何地方。它用 Google Analytics 和 Amplitude 统计打开了哪些界面、执行了哪些操作；统计从不包含路径、文件名或你的邮箱地址。它不录制你的屏幕。这里唯一的推广内容，是 macleanup 开发者的其他产品。不使用任何广告网络。命令行不做任何统计。

## 在你的 Mac 上 {#on-your-mac}

日志、报告、回执和归档写到 `~/.macleanup/` 并留在那里，与命令行共用。设置保存在 `~/.macleanuprc` 和 App 的本地存储中。

## 登录后会同步什么 {#sync}

账户是可选的。用 Google 登录后，每次运行的摘要**只**同步：

| 会同步 | 从不同步 |
|---|---|
| 清理项编号 | 文件和文件夹路径 |
| 字节数 | 文件名或内容 |
| 状态：完成、跳过、失败 | 报告、日志和回执 |
| macOS 版本 | 归档 |

账户本身保存来自 Google 的邮箱地址和姓名、你的语言、套餐、每月运行次数和你保存的快捷键，存放在后端服务商 Supabase。付款由 Polar 处理，它会把你的套餐和付款状态告诉 App；卡号从不到达 macleanup。

同一条规则也是 [JSON 事件流](/reference/json-events#guarantees)的保证：`path` 只出现在本地的事件流、日志和报告里。

## 网络请求 {#network}

- **检查更新**：会联系 GitHub Releases，并向我们的更新服务 Native Update 询问仍可使用的最早版本。它会发送 App 版本和为这次安装生成的随机编号。无法自行更新的旧版本还会发送 macOS 版本和更新尝试的日志。
- **登录和同步**：只在你登录时。
- **结账**：在浏览器中打开。
- **版本通知**：App 在启动时和你回到它时，从后端服务商读取最新的版本通知，并保持一个连接，好让新发布的通知马上送达。它只说明是哪个产品在询问，不含任何关于你的信息。
- **助手**：只在你提问时。它发送你的问题和各清理项的编号、大小和数量，从不发送路径。回答来自 Anthropic 的 Claude 模型，经由 FilesHub；使用 Pro 或 Team 时，如果那个账户不可用，则来自 OpenAI 的模型。语音提问由 Groq 转成文字，录音不会保存。见[助手和备份](/desktop-app/assistant)。
- **回执备份**：只在 Pro 或 Team 中，在你备份或恢复时。摘要以私密方式存放在 FilesHub，不含路径。
- **使用统计**：一个界面或操作的名称和简单的数字，例如一次预览涵盖了多少个清理项，发送给 Google Analytics 和 Amplitude，并附上这次安装的随机统计 ID（登录后还有你账户的随机 ID）。
- **版本邮件**：只在你打开**账户 → 邮件**时（App 5.3.2 或更高版本）。你的 Google 邮箱地址会加入 FilesHub 上的可选版本邮件列表；用这个开关或任何一封邮件里的退订链接都能退出。

每个服务都会收到平常的请求信息，例如 IP 地址。

## 邮件 {#emails}

账户邮件（回执、邀请、定时运行的结果）和少量重要的产品更新，例如必需的更新，或套餐、条款的变更，会发给每个账户。版本消息和其他可选动态只发给主动要求接收的人，可以在“账户”页面或网站的[下载页](https://macleanup.aoneahsan.com/download#updates)设置。完整表述见[隐私政策](https://macleanup.aoneahsan.com/privacy#p-email)。

## 下载或删除你的数据 {#your-data}

你可以在“账户”页面下载账户数据或删除账户。删除会从服务器上移除账户、套餐记录、已同步的运行数字和回执备份；你 Mac 上的一切都会保留，直到你自己移除。完整政策见[隐私政策](https://macleanup.aoneahsan.com/privacy)。

## 下一步 {#next}

- [套餐和额度](/desktop-app/plans)
- [常见问题](/faq)：关于命令行的隐私问题。
