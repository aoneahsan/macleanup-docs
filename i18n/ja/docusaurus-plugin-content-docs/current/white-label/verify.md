---
title: "macleanupのライセンスを確認する"
description: "macleanupのホワイトラベルのライセンスをキーまたはWebサイトで確認する方法、ブランド版の配布物が公開するライセンスファイル、確認結果に表示されるもの。"
topics: [white-label, licensing, verification]
sidebar_position: 4
sidebar_label: "ライセンスを確認する"
keywords: [verify macleanup licence, macleanup licence key, macleanup white-label license file]
---

# ライセンスを確認する

[確認ページ](https://macleanup.aoneahsan.com/verify-license)で、ライセンスキー、またはブランド版をダウンロードするWebサイトから、誰でもライセンスを確認できます。確認は私たちのライセンスサービスが行います。

## ライセンスファイル {#file}

ライセンスのある配布物は、どれも次のファイルを公開します。

```text
/.well-known/macleanup-white-label-license.json
```

Webサイトからの確認では、このファイルを読み、そこに書かれたキーを確かめます。結果に表示されるのは、ライセンスの保有者、対象、日付です。メールアドレスや価格が表示されることはありません。

## ブランド版デスクトップアプリの中で {#in-app}

ブランド版のデスクトップアプリは、起動したときと、ウインドウに戻ったときに、キーを1回ずつ確認します。キーが取り消されているか不明な場合、アプリは「このライセンスは有効ではありません」という画面で止まります。Macの中のものは何も変更も削除もされません。ネットワークに接続していないときはそのまま動き、次の起動でもう一度確認します。
