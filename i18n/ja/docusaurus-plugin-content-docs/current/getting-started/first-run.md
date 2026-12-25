---
title: "はじめてのmacleanup、順を追って"
description: "macleanupの最初のセッションを順を追って説明します。プレビューし、レポートを読み、セクションをひとつ実行し、範囲を広げます。クリーンアップの実行を選ぶまで、何も削除されません。"
topics: [getting-started, tutorial, dry-run, walkthrough]
sidebar_position: 2
sidebar_label: "はじめての実行"
keywords: [macleanup tutorial, first cleanup mac, how to use macleanup]
---

# はじめての実行

**この手順は、ステップ5まで何も削除しません。** 最初のクリーンアップを選ぶ前に、プレビューとその[限界](/before-you-run/dry-run#the-honest-limits-of-a-preview)を確かめてください。

## ステップ0：バックアップを確かめる {#step-0--check-your-backup}

最初のクリーンアップの前には、最新のバックアップを用意してください。直接削除するセクションの前には特に大切です。Time Machineを設定してある場合は、ローカルスナップショットを作ることもできます。

```bash
tmutil snapshot
```

ローカルスナップショットは、別に取ったバックアップの代わりにはなりません。Time Machineを設定していないと使えないこともあります。macleanupに取り消しの機能はありません。

## ステップ1：セクションの一覧を見る {#step-1--see-the-section-catalogue}

```bash
npx macleanup --list
```

28のセクションをすべて表示して終了します。ほかのすべては、このセクション番号で話が進みます。`--only 23`も`--profile dev`も、「この番号のセクション」という意味です。詳しくは[28のセクション](/reference/sections)をご覧ください。

## ステップ2：安全セットをプレビューする {#step-2--preview-the-safe-batch}

```bash
npx macleanup --dry-run --all
```

`--all`は**安全セット**を実行します。セクションは`0, 3, 5, 7, 8, 9, 15, 18, 22, 26`で、パッケージマネージャのキャッシュ、ユーザーキャッシュ、古いログ、一時ファイル、アップデートのキャッシュ、いくつかの読み取りのみのレポートです。`--dry-run`を付けると何も削除せず、削除するはずのものを、空く容量の見積もりとともに報告します。

出力を読んでください。気になるものがあれば、そこで止まり、先へ進む前にそのセクションを調べてください。

スクロールバックが長い場合は、保存してください。

```bash
npx macleanup --dry-run --all --no-color > ~/Desktop/macleanup-preview.txt
```

## ステップ3：何も削除しない調査を実行する {#step-3--run-an-audit-that-deletes-nothing}

```bash
npx macleanup --profile audit --dry-run
```

`audit`プロファイルのセクションは`0, 12, 18, 21, 25, 26`です。システムの状態、アプリの残存データ、大きいファイル、使っていないアプリ、LaunchAgentsの調査、ディスク使用量のレポートを含みます。`--dry-run`により、この最初の1回は何も削除しないことが保証されます。日付入りの`.txt`ファイルを`~/.macleanup/reports/`に書き込むことはあります。

```bash
open ~/.macleanup/reports/
```

これらのレポートは、ディスクの容量が実際にどこへ行ったかを教えてくれます。たいていは、1回のクリーンアップよりも役に立ちます。

## ステップ4：セクションをひとつ選んでプレビューする {#step-4--pick-one-section-and-preview-it}

狭い範囲から始めましょう。セクション3は、パッケージマネージャのキャッシュを対象にします。削除したパッケージはもう一度ダウンロードが必要になることがあり、レジストリからなくなっていることもあります。

```bash
npx macleanup --only 3 --dry-run
```

古いプロジェクトのビルドが容量不足の原因なら、かわりにセクション23をプレビューしてください。ただし、先に[セクション23が何をするか](/before-you-run/what-gets-deleted)を読んでください。削除した`node_modules`を入れ直せるのは、ロックファイルがまだ解決できるあいだだけだからです。

```bash
npx macleanup --only 23 --stale-build-days 90 --dry-run
```

## ステップ5：本実行する {#step-5--run-it-for-real}

`--dry-run`を外し、ほかはまったく同じにします。

```bash
npx macleanup --only 3
```

セクションは、動く前に確認を求めます。答えて、動きを見守り、容量を確かめてください。

```bash
df -h /
```

## ステップ6：対話式メニューを使う {#step-6--use-the-interactive-menu}

```bash
npx macleanup
```

フラグを付けないと、メニューが開きます。セクションをひとつずつ選び、削除を伴う手順には毎回確認があります。*お使いの*Macで各セクションが何をするかをまだ学んでいるあいだは、このモードがいちばん向いています。`--i-understand-deep`フラグなしで深いセクションを使えるのも、ここだけです。

セクションが**"Select items (1..N)"**と尋ねたときは、次のように答えます。

| 入力 | 意味 |
|---|---|
| `all`または`a` | すべての項目 |
| `none`、または何も入力しない | 何も選ばない |
| `1,3,5-7,12` | 項目1、3、5、6、7、12 |
| `7-3` | 逆順の範囲。3..7に自動で直します |

範囲外の番号や意味のない文字は無視します。

## ステップ7：習慣にする {#step-7--settle-into-a-routine}

お使いのMacに合うセクションがわかったら、頻度を決めましょう。

```bash
# 毎週、ほぼ安全なもの。--yesを付ける前に一度プレビューする
macleanup --profile minimal --dry-run

# 開発ツールのキャッシュと、古いビルドディレクトリ
macleanup --profile dev --dry-run

# 無人で実行。まったく同じコマンドを確かめ終えてから
macleanup --all --yes --quiet --notify
```

:::warning[自動化する前に、プロファイルを確かめる]
`--profile minimal`は、現在はゴミ箱に触れません。ほかのプロファイルは、必要なデータを削除することがあります。`--yes`を加える前に、必ず`--dry-run`を付けてプロファイルを実行してください。
:::

そのまま使えるコマンドは、[レシピ](/recipes)にもあります。

## いまディスクにあるもの {#what-you-now-have-on-disk}

```
~/.macleanup/
├── logs/
│   └── macleanup-YYYY-MM-DD.log
└── reports/
    ├── orphans-YYYY-MM-DD.txt
    ├── unused-apps-YYYY-MM-DD.txt
    ├── large-files-YYYY-MM-DD.txt
    └── …
```

ログは無期限に残り、サイズは小さいものです。好きなときに整理してください。

```bash
macleanup --prune-history 30 --dry-run   # プレビュー
macleanup --prune-history 30             # 30日より古いログとレポートを削除する
```

## うまくいかなかったとき {#if-something-went-wrong}

- クリーンアップのあとでツールが動かなくなった → [復元](/recovery)
- コマンドがエラーになった、または思わぬ動きをした → [トラブルシューティング](/troubleshooting)
- 見つかるはずのものを、セクションが見つけなかった → [よくある質問](/faq)

`macleanup --report-issue`は、手元で集めた環境情報を入力済みのGitHubのissueを開きます。送信ボタンを押すまで、何も送られません。

## 次に読むページ {#next}

- [28のセクション](/reference/sections)：それぞれの番号がすること。
- [プロファイル](/reference/profiles)：名前の付いた5つのまとまり。
- [CLIリファレンス](/reference/cli)：すべてのフラグを1ページに。
