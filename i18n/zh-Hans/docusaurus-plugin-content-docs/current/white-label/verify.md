---
title: "查询 macleanup 授权"
description: "如何用密钥或网站查询 macleanup 白标授权、每个品牌部署提供的授权文件，以及查询结果会显示什么。"
topics: [white-label, licensing, verification]
sidebar_position: 4
sidebar_label: "查询授权"
keywords: [verify macleanup licence, macleanup licence key, macleanup white-label license file]
---

# 查询授权

任何人都可以在[查询页](https://macleanup.aoneahsan.com/verify-license)用授权密钥，或品牌版本的下载网站，查询一份授权。查询由我们的授权服务完成。

## 授权文件 {#file}

每个获得授权的部署都会提供：

```text
/.well-known/macleanup-white-label-license.json
```

用网站查询时，会读取这个文件，并核实其中写明的密钥。结果显示授权持有者、授权涵盖的内容和日期，从不显示邮箱地址或价格。

## 在品牌桌面版本里 {#in-app}

品牌桌面版本在启动时检查一次密钥，窗口重新回到前台时再检查。如果密钥已撤销或无法识别，App 会停在 “This licence is not active” 界面。Mac 上的任何内容都不会被改动或删除。没有网络连接时，App 会继续工作，并在下次启动时再检查。
