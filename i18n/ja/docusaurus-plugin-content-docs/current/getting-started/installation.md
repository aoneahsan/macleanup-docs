---
title: "macleanupをnpx、npm、gitでインストールする"
description: "macOS 11以降でmacleanupを実行する3つの方法。何もインストールしないnpx、npmのグローバルインストール、Nodeの要らないgitのチェックアウト。"
topics: [installation, npx, npm, macos, setup]
sidebar_position: 1
sidebar_label: "インストール"
keywords: [install macleanup, npx macleanup, macleanup npm, macos cleanup install]
---

# インストール

**macleanupの実行方法は3つあり、どれも同じスクリプトを同じフラグで実行します。** 使う頻度で選んでください。たまのクリーンアップなら`npx`、定期的に使うならグローバルインストール、先に全行を読みたい場合やNodeがない場合はgitのチェックアウトです。

## 必要なもの {#requirements}

| | |
|---|---|
| オペレーティングシステム | **macOS 11以降。** ほかの環境では起動を拒否します。Linux版もWindows版もありません |
| シェル | bash **3.2以降**。Appleが標準で入れているバージョンなので、インストールは不要です |
| Node.js | 方法1と2だけに必要です。gitのチェックアウトには要りません |
| アーキテクチャ | Appleシリコン（arm64）とIntel（x64） |
| ディスク | スクリプトは1つのファイルで、およそ150 KBです |

## 方法1：`npx`で、インストールなし（おすすめ） {#method-1--zero-install-via-npx-recommended}

```bash
npx macleanup
```

npmがパッケージをキャッシュに取得し、対話式メニューを実行し、終わったあとでキャッシュを回収します。ずっと残る形でインストールされるものはありません。

```bash
npx macleanup --dry-run --all   # 安全セットをプレビューする。何も削除しない
npx macleanup --list            # すべてのセクションを表示して終了する
npx macleanup --version         # バージョンを表示する
```

古いnpxのキャッシュを使わず、公開されている最新バージョンを使うには、次のようにします。

```bash
npx macleanup@latest --version
```

:::tip[ログとレポートがnpxのキャッシュに入ることはありません]
ホームディレクトリの`~/.macleanup/{logs,reports}/`に書き込むので、`npx`を何度実行しても、そのあとでキャッシュが回収されても残ります。[レポートとログ](/reference/reports-and-logs)をご覧ください。
:::

## 方法2：`npm`で、グローバルインストール {#method-2--global-install-via-npm}

定期的に、またはcronからクリーンアップを実行する場合に向いています。実行のたびにnpxで取得する手間が無駄になるからです。

```bash
npm install -g macleanup
```

これで`PATH`に**同じ内容のコマンドが2つ**入ります。

```bash
macleanup --version
macleanup --version      # 同じプログラム、同じ動き
```

このドキュメントの例は`macleanup`で書いています。`npx macleanup`や`./macleanup.sh`に自由に置き換えてください。引数の読み取り方は同じです。

更新と削除：

```bash
npm update -g macleanup     # 更新する
npm uninstall -g macleanup  # コマンドを削除する
```

パッケージをアンインストールしても、`~/.macleanup/`は**削除されません**。このデータディレクトリも削除するには、アンインストールの前に[`macleanup --uninstall-data`](/reference/cli#uninstall-data)を実行するか、あとでフォルダを手で削除してください。

## 方法3：gitから直接チェックアウト、Nodeは不要 {#method-3--direct-git-checkout-no-node-required}

実行する前にソースを読みたい場合に選ぶ方法です。ファイルを削除するツールに対して、もっともな望みです。

```bash
git clone https://github.com/aoneahsan/macleanup.git
cd macleanup
chmod +x macleanup.sh
./macleanup.sh
```

このツールは、2つのファイルでできています。

| ファイル | 内容 |
|---|---|
| `macleanup.sh` | ツールのすべて。素のbashで、依存関係はありません |
| `bin/macleanup.js` | 上のスクリプトに対して`bash`を起動するだけの、小さなNodeのランチャー。`npx`で動かすためにあります |

どちらも、好きなエディタで開けます。ビルドの手順も、圧縮も、同梱されたバイナリもありません。

## インストールを確かめる {#verify-the-install}

```bash
macleanup --version     # バージョンを表示する
macleanup --list        # 28のセクションをすべて表示して終了する
```

どちらのコマンドも何も削除しません。セクション番号の意味を知るには、`--list`がいちばん早い方法です。

## 最初に実行するコマンド {#first-command-to-run}

いきなり本物のクリーンアップから始めず、プレビューから始めてください。

```bash
macleanup --dry-run --all
```

続けて、全体の手順を[はじめての実行](/getting-started/first-run)で読んでください。

## 任意：設定ファイル {#optional-a-config-file}

同じ基準を何度も指定しているなら、`~/.macleanuprc`に書いておけます。

```ini
# ~/.macleanuprc
cache-age-days = 60
idle-days = 120
large-file-size-gb = 2
```

CLIで明示したフラグは、常にファイルより優先されます。[設定](/reference/configuration)をご覧ください。

## インストールのトラブルシューティング {#troubleshooting-the-install}

| 症状 | 原因と直し方 |
|---|---|
| `npx: command not found` | Nodeがインストールされていません。[nodejs.org](https://nodejs.org)からインストールするか、Nodeの要らない方法3を使ってください |
| `permission denied: ./macleanup.sh` | 実行権限が失われています。`chmod +x macleanup.sh` |
| `this tool only runs on macOS. Detected platform: linux` | Linux版はありません。スクリプトはmacOSだけのパスとコマンドを使います |
| `bash 3.2+ required` | スクリプトの起動に、とても古いbashが使われています |

ほかの症状と直し方：[トラブルシューティング](/troubleshooting)。

## 次に読むページ {#next}

- [はじめての実行](/getting-started/first-run)：プレビューから始める、案内付きのセッション。
- [何が削除されるか](/before-you-run/what-gets-deleted)：本実行の前に必ず読んでください。
- [CLIリファレンス](/reference/cli)：すべてのフラグ。
