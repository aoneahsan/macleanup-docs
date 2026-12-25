---
title: "安装桌面 App"
description: "在 macOS 11 或更高版本上安装 macleanup Mac App：Apple 芯片和 Intel 共用一个磁盘映像、选择一次“仍要打开”、完全磁盘访问权限和更新。"
topics: [desktop-app, installation, gatekeeper, full-disk-access]
sidebar_position: 2
sidebar_label: "安装和第一次打开"
keywords: [install macleanup app, macleanup gatekeeper, open anyway macos, macleanup full disk access, macleanup dmg]
---

# 安装桌面 App

**桌面 App 是一个磁盘映像，Apple 芯片和 Intel Mac 共用，需要 macOS 11 或更高版本**。它随 macleanup 5.2.0 于 2026 年 10 月 30 日发布。从[下载页](https://macleanup.aoneahsan.com/download)或 [GitHub 发布页](https://github.com/aoneahsan/macleanup/releases/latest)获取。

| | |
|---|---|
| 系统要求 | macOS 11 或更高版本 |
| 芯片 | Apple 芯片和 Intel |
| 更新 | 在 App 中检查；更新包带签名，由 App 验证 |
| 命令行 | 不需要。`npx macleanup` 与 App 并存，照常可用 |

## 安装 {#install}

1. 打开磁盘映像。
2. 把 macleanup 拖到“应用程序”。
3. 从“应用程序”打开 macleanup。

## macOS 第一次拒绝打开它时 {#gatekeeper}

macleanup 还没有用 Apple 开发者证书签名，所以第一次打开时可能会被拒绝。你只需允许**一次**：

1. 打开 **“系统设置”→“隐私与安全性”**。
2. 滚动到**安全性**。
3. 点 macleanup 旁边的**仍要打开**。

之后就能正常打开。

## 扫描之前的“完全磁盘访问权限” {#full-disk-access}

有了“完全磁盘访问权限”，macleanup 就能扫描受保护的文件夹，不必逐个询问。App 会在预览或运行之前检查它。

授权方法：

1. 打开 **“系统设置”→“隐私与安全性”→“完全磁盘访问权限”**。
2. 打开 macleanup 的开关。
3. 回到 App。

如果一次运行会在清理项 12、21 或 24 中把项目移到废纸篓，App 会说明访达权限，并在开始之前检查。如果权限还没有打开，macOS 会询问一次。不需要“辅助功能”权限。

## 更新 {#updates}

App 在启动时、你回到它时，以及新版本发布的那一刻，自己检查更新。打开**自动安装更新**后，它会下载带签名的更新，并在空闲的时候重新打开，绝不会在运行途中。检查时会联系 GitHub Releases，对方会收到平常的请求信息，例如 IP 地址。见 [App 中的隐私](/desktop-app/privacy)。

### 必需的更新 {#required-updates}

有时必须先安装更新才能继续，例如它修正了一条安全规则。App 在启动时、你回到它时，以及通知发布的那一刻，读取版本通知：

- **紧急：** App 会停下来，显示原因和一个**立即更新**按钮。它安装更新并重新打开，你的回执和设置都会保留。
- **普通：** App 告诉你有新版本，并且从下次启动起必须更新。从下次启动起，它会要求你先更新。

如果无法读取通知，例如处于离线状态，App 会继续工作。本网站和文档使用同样的通知，在那里**立即更新**会重新加载页面。

## 下一步 {#next}

- [套餐和额度](/desktop-app/plans)：预览始终免费。
- [用 `--dry-run` 预览](/before-you-run/dry-run)：预览能证明什么，不能证明什么。
