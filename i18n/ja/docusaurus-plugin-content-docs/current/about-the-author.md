---
title: "macleanupについて、そして連絡方法"
description: "macleanupを作っている人たちへの連絡方法。GitHubで問題を報告する、変更を提案する、コードで参加する、セキュリティの問題を非公開で報告する。"
topics: [about, contact, contributing, security]
sidebar_position: 1
sidebar_label: "概要と連絡先"
keywords: [macleanup contact, macleanup support, macleanup security, macleanup contributing]
---

# 概要と連絡先

macleanupは、**macleanupチーム**が作り、保守しています。コマンドラインはMITライセンスのオープンソースで、デスクトップアプリも同じスクリプトを実行します。誰がなぜ始めたのか、日付入りの節目もすべて[開発者について](/about-developer/)に載せています。

<div className="ml-author-card">

**macleanupチーム**

- メール：[aoneahsan@gmail.com](mailto:aoneahsan@gmail.com)
- Issue：[github.com/aoneahsan/macleanup/issues](https://github.com/aoneahsan/macleanup/issues)
- Webサイト：[macleanup.aoneahsan.com](https://macleanup.aoneahsan.com)
- チームのほかの製品：[aoneahsan.com](https://aoneahsan.com)

</div>

## ターミナルから連絡する {#getting-in-touch-from-the-terminal}

3つのフラグがあり、どれもまずお使いのMacの中で動きます。自動で送信されるものはありません。入力済みの内容は、送る前に必ずご自身で確かめられます。

```bash
macleanup --contact         # 連絡先を表示
macleanup --feedback        # 本文が入力済みのメールをメールアプリで開く
macleanup --report-issue    # 入力済みのGitHubのissueを開く
macleanup --stats           # ~/.macleanupにある実行の履歴
```

`--report-issue`は、バージョン、macOSのバージョンとチップ、RAM、bashとNodeのバージョン、最新のログのパスを、**すべてお使いのMacの中で**集めます。`pbcopy`が使える場合は、ログの最後の50行がクリップボードに入るので、issueに貼り付けられます。送信ボタンを押すまで、GitHubには何も届きません。

実行がエラーで終わると、スクリプトは`--report-issue`を案内する行を表示します。フラグを覚えておく必要はありません。

## 不具合を報告する {#reporting-a-bug}

[github.com/aoneahsan/macleanup/issues](https://github.com/aoneahsan/macleanup/issues)でissueを開いてください。環境の情報も一緒に入るので、できれば`macleanup --report-issue`から開くのがおすすめです。

よい報告には、バージョン、実行したとおりのコマンド、期待したこと、実際に起きたこと、`~/.macleanup/logs/`にある関連するログの行が書かれています。

## セキュリティの問題を報告する {#reporting-a-security-issue}

公開のissueではなく、**[aoneahsan@gmail.com](mailto:aoneahsan@gmail.com)へ非公開でメールしてください。** パスの不正な参照、意図しない`rm -rf`、データが漏れる可能性は、どれも対象です。[SECURITY.md](https://github.com/aoneahsan/macleanup/blob/main/SECURITY.md)をご覧ください。

このプロジェクトはファイルを削除するので、ここでのセキュリティの報告は、データ消失の報告でもありえます。どちらも歓迎し、どちらも真剣に受け止めます。

## 開発に参加する {#contributing}

macleanupはMITライセンスのオープンソースです。issueとプルリクエストを歓迎しますが、取り入れるかどうかは保守担当者が判断します。[CONTRIBUTING.md](https://github.com/aoneahsan/macleanup/blob/main/CONTRIBUTING.md)と[行動規範](https://github.com/aoneahsan/macleanup/blob/main/CODE_OF_CONDUCT.md)をご覧ください。

ツールのすべては、読める2つのファイルです。素のbashで書かれた`macleanup.sh`と、短いNodeのランチャーです。初めての参加でも、ビルドの仕組みを覚える必要はありません。

## このドキュメントサイトについて {#about-this-documentation-site}

このサイトもオープンソースです。間違っている、わかりにくい、必要なことが書かれていないページがあれば、各ページの下にある**このページを編集**のリンクを使うか、[github.com/aoneahsan/macleanup-docs](https://github.com/aoneahsan/macleanup-docs/issues)でissueを開いてください。

ファイルを削除するツールのドキュメントには、何よりも大切な役割がひとつあります。何が削除されるかを、実行する*前に*知らせることです。それができていないページは、報告する価値のある不具合です。

## ライセンス {#licence}

**MIT。** すべてのコピーに著作権表示とライセンス表示を残すかぎり、macleanupの使用、複製、改変、結合、公開、配布、サブライセンス、販売ができます。このソフトウェアは**現状のまま、無保証で**提供され、使用によって生じたデータの消失や損害について、macleanupチームは**責任を負いません**。全文：[LICENSE.md](https://github.com/aoneahsan/macleanup/blob/main/LICENSE.md)。

## プロジェクトを応援する {#support-the-project}

macleanupが時間の節約になったなら、[GitHubのリポジトリ](https://github.com/aoneahsan/macleanup)にスターを付け、ほかのMac開発者に紹介していただけると、とてもうれしく思います。
