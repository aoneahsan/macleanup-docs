---
title: "macleanupがレポートとログを書き込む場所"
description: "macleanupが日付入りのセッションログとセクションごとのレポートを書き込む場所、それぞれの内容、移動・省略・古いものの整理の方法をまとめました。"
topics: [reference, logs, artefacts, output]
sidebar_position: 5
sidebar_label: "レポートとログ"
keywords: [macleanup logs, macleanup report files, dot macleanup directory, prune-history]
---

# レポートとログ

**macleanupは実行のたびに日付入りのログを書き込み、一覧を作るセクションは日付入りの`.txt`ファイルも書き込みます。** どちらもホームディレクトリにあり、npxのキャッシュに入ることはありません。何度実行しても、そのあとでキャッシュが回収されても残ります。

## ファイルのある場所 {#where-the-files-live}

```
~/.macleanup/
├── archives/          (5.1.0+, only with --archive-path)
│   └── <date>-<name>.tar.gz
├── logs/
│   └── macleanup-YYYY-MM-DD.log
└── reports/
    ├── orphans-YYYY-MM-DD.txt
    ├── unused-apps-YYYY-MM-DD.txt
    ├── large-files-YYYY-MM-DD.txt
    ├── stale-build-YYYY-MM-DD.txt
    ├── large-stale-YYYY-MM-DD.txt
    ├── launch-audit-YYYY-MM-DD.txt
    └── disk-usage-YYYY-MM-DD.txt
```

```bash
open ~/.macleanup/reports/
```

## それぞれのファイルの内容 {#what-each-file-holds}

| ファイル | 書き込むもの | 内容 |
|---|---|---|
| `orphans-*.txt` | セクション12 | インストール済みの親アプリがないアプリケーションデータ。5.1.0からは、残存データに見えるものの、最近触れられたためスキップした項目も、確認用に載ります |
| `unused-apps-*.txt` | セクション21 | `--threshold`日を超えて使っていないアプリケーション |
| `large-files-*.txt` | セクション18 | `$HOME`以下にある500 MB以上のものすべて。日数では絞り込みません |
| `stale-build-*.txt` | セクション23 | `--stale-build-days`を超えて触れられていないビルドディレクトリ |
| `large-stale-*.txt` | セクション24 | `--large-file-size-gb` GB以上で、`--large-file-days`を超えて使われていないファイル |
| `launch-audit-*.txt` | セクション25 | 対象のなくなったLaunchAgentsとLaunchDaemons。5.1.0からは、launchdの2つのドメイン（ユーザーとシステム）で読み込まれているHomebrewと他社製のサービスも載ります |
| `disk-usage-*.txt` | セクション26 | `$HOME`と`~/Library`のディレクトリごとの使用量 |

これらのファイルは**ドライランでも**書き込まれるので、長い候補の一覧を見直すのにいちばん楽な方法です。ターミナルをさかのぼるより、ずっと読みやすくなります。

```bash
macleanup --only 23 --stale-build-days 90 --dry-run
open ~/.macleanup/reports/
```

セクション12のレポートにスキップされた項目があっても、残っているものがほかにない証拠にはなりません。一覧はご自身で確かめてください。セクション25がlaunchdの両方のドメインを読むのは、ルートのサービスが動いていても、一方のドメインの`brew services list`が`none`と表示することがあるからです。

[`--archive-path`](/reference/cli#archive-path)が書き込むアーカイブには、設定、セッション、鍵が含まれることがあります。そのため、フォルダのモードは700、各ファイルは600です。

## セッションの概要 {#session-summary}

5.1.0からは、実行の最後の概要でセクションを4通りに数えます。

| 数 | 意味 |
|---|---|
| 試行 | この実行で選ばれたすべてのセクション |
| 完了 | 作業を終えたセクション |
| スキップ | 実行されなかったセクション。`--i-understand-deep`がなくて拒否された深いセクションなど、それぞれに理由が付きます |
| 失敗 | エラーで止まったセクション |

スキップまたは失敗したセクションを、完了として数えることはありません。

概要には、APFSのローカルスナップショットの数も表示されます。**ファイルを削除しても、macOSがそれらのスナップショットを手放すまで、ディスクの容量は空かないことがあります。** そのため、空き容量の増え方が見積もりより小さくなることがあります。Time Machineのローカルスナップショットを扱うのはセクション11です。選ぶ前に、[その説明](/reference/sections#section-11--time-machine-local-snapshots)を読んでください。

## 先頭の情報 {#the-credits-header}

すべてのログと`.txt`は、ツールのバージョン、作者、リポジトリのURL、npmのURL、実行した日時、ホスト名を記した見出しで始まります。どのファイルも自分の出どころを示すので、何か月もあとでチケットに貼られ、何が作ったものか誰も覚えていないときに役立ちます。

## 書き込み先を変える {#controlling-where-they-go}

| フラグ | 環境変数 | 初期値 |
|---|---|---|
| `--logs-dir PATH` | `MACLEANUP_LOGS_DIR` | `~/.macleanup/logs` |
| `--reports-dir PATH` | `MACLEANUP_REPORTS_DIR` | `~/.macleanup/reports` |

```bash
macleanup --logs-dir /tmp/mc --reports-dir /tmp/mc-out --only 18
```

## 書き込みを止める {#turning-them-off}

| 初期の動作 | 変え方 |
|---|---|
| ログは1日に1つ、ずっと残る | `--cleanup-logs-on-finish`は、終了時に**この実行の**ログを削除します |
| 該当するセクションごとに`.txt`を書き込む | `--no-reports`はすべて省きます。セッションのログは書き込みます |

```bash
macleanup --only 18 --cleanup-logs-on-finish   # 一度だけのスキャン。何も残さない
macleanup --all --yes --no-reports             # cronで実行し、ログだけを残す
```

ログは1日におよそ50 KBなので、残しておいてもほとんど負担になりません。

## 履歴を見る {#reviewing-your-history}

```bash
macleanup --stats
```

データディレクトリの場所、ログの数と合計サイズ、いちばん古いログと新しいログ、`.txt`の数と合計サイズ、最近の8つのファイルを表示します。

## 古いファイルを整理する {#pruning-old-artefacts}

```bash
macleanup --prune-history 30 --dry-run   # 30日を基準にした整理をプレビューする
macleanup --prune-history 30             # 実際に整理する
macleanup --prune-history                # 初期値：90日より古いもの
```

両方のサブディレクトリから、N日より古いログ**と**`.txt`ファイルを削除します。`--dry-run`に従います。すぐに終了するコマンドで、メニューを開いたり、クリーンアップのセクションを実行したりすることはありません。

## データディレクトリを削除する {#removing-the-data-directory}

```bash
macleanup --uninstall-data --dry-run   # 何が消えるかを見る
macleanup --uninstall-data             # 文字を入力して確認したあと、削除する
```

`~/.macleanup`ディレクトリを丸ごと削除します。ログ、`.txt`ファイル、初回実行の目印が含まれます。目印を削除すると、次の実行で初回だけのあいさつがもう一度表示されます。

npmパッケージをアンインストールしても、このディレクトリは**削除されません**。きれいに削除したい場合は、先に`--uninstall-data`を実行してください。

## 機械で読める出力 {#machine-readable-output}

スクリプトから使うなら、たいてい`.txt`を解析するより`--json`のほうが向いています。

```bash
macleanup --all --yes --json | jq '{freed: .freed_kb, sections: .sections_done}'
```

オブジェクトの`reports`配列は、**その実行で**書き込んだファイルを並べます。4.6.1より前は、同じ日の以前の実行で残ったものも含め、ディレクトリにあるものをすべて並べていました。全体の形は[`--json`](/reference/cli#json-output)をご覧ください。

実行の途中で、セクション、項目、結果をひとつずつ追うには、かわりに[`--json-events`](/reference/json-events)を使ってください。`summary`イベントには試行、完了、スキップ、失敗したセクションのid、`disk`イベントにはスナップショットの数が入ります。

## 次に読むページ {#next}

- [設定](/reference/configuration)：これらのディレクトリをずっと使うように設定する。
- [CLIリファレンス](/reference/cli)：`--stats`、`--prune-history`、`--json`。
- [レシピ](/recipes)：出力を保存して見直す方法。
