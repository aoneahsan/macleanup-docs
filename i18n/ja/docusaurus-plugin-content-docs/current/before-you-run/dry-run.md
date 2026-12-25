---
title: "--dry-runでプレビュー"
description: "macleanupがどのファイルを削除するのかを、何も削除せずに正確に見る方法。新しいMac、新しいセクション、新しいスクリプトで最初に使うフラグです。"
topics: [safety, dry-run, preview, cli]
sidebar_position: 2
sidebar_label: "--dry-runでプレビュー"
keywords: [macleanup dry run, preview mac cleanup, test cleanup without deleting]
---

# `--dry-run`でプレビュー

**`--dry-run`を付けると、macleanupは削除するはずのものを報告し、何も削除しません。** スクリプトの中で削除を行う関数はすべてこのフラグを確かめ、実行するかわりに`[dry-run] …`という行を表示します。このツールでいちばん役に立つフラグで、かかるのは1回余分に実行する時間だけです。

```bash
npx macleanup --dry-run --all
```

## 次の4つの場面では、毎回使ってください {#use-it-in-these-four-situations-every-time}

1. **新しいMacでの最初の実行。** ディレクトリの構成はMacごとに違います。ご自分の構成を見てください。
2. **どのセクションでも、初めて実行するとき。** 特に12、21、23、24です。決まったパスの一覧ではなく、推定で判断します。
3. **コマンドをスクリプト、cronジョブ、CIのステップに組み込む前。** セクション番号の打ち間違いは、プレビューで見つけるほうがずっと安く済みます。
4. **基準を変えたあと。** `--cache-age-days`や`--idle-days`を小さくすると対象が広がり、思ったよりずっと増えることがあります。

## プレビューで実際に見えるもの {#what-a-preview-actually-shows-you}

- 選んだ各セクションが触れるはずのパス。
- **空く容量の見積もり**。4.6.1より前のドライランは、ここにいつも`0`と表示していました。今は、削除するはずのもののサイズを測ります。
- 対話式のセクションでは、候補の一覧。残存データ、使っていないアプリ、古いビルドディレクトリ、長く使われていない大きなファイルです。どれも危険にさらす前に、実際の名前を確認できます。
- 書き込むはずのレポートファイル。

`--dry-run`はほかのどのフラグとも組み合わせられ、必ず優先されます。フラグをどんな順に並べても、ドライランが本実行に変わることはありません。

## セクションをひとつずつプレビューする {#preview-one-section-at-a-time}

いちばん役に立つのは、範囲を絞ったプレビューです。セクション番号は[28のセクション](/reference/sections)か`npx macleanup --list`で確かめられます。

```bash
# 90日を基準にすると、どの古いビルドディレクトリが消えるか
npx macleanup --only 23 --stale-build-days 90 --dry-run

# 60日で使っていないとみなされるアプリはどれか
npx macleanup --only 21 --threshold 60 --dry-run

# 2 GB以上で、しかも180日間触れられていないファイルはどれか
npx macleanup --only 24 --large-file-size-gb 2 --large-file-days 180 --dry-run

# プロファイル全体では何をするか
npx macleanup --profile deep --dry-run
```

## 深いセクションも安全にプレビューできます {#deep-sections-preview-safely-too}

6つの深いセクション（6、10、11、14、21、24）は、無人の一括モードでは`--yes`と`--i-understand-deep`の両方がないと拒否されます。**`--dry-run`のプレビューはいつでも許可され**、ファイルを削除しません。通常のログは書き込みます。

```bash
npx macleanup --only 21 --yes --dry-run   # プレビューするだけで、何も削除しない
npx macleanup --only 21 --yes             # --i-understand-deepがないと、一括モードでは拒否される
```

4.6.0からは、ドライランが権限の昇格を試みることもなくなりました。sudoが必要なセクションをプレビューしても、パスワードは求められません。

## プレビューを保存して、じっくり読む {#capture-the-preview-so-you-can-read-it-properly}

数百行のパスを見直すのに、ターミナルのスクロールバックは向いていません。もっとよい方法が2つあります。

```bash
# ファイルに保存して、エディタで読む
npx macleanup --only 23 --dry-run --no-color > ~/Desktop/macleanup-preview.txt

# または、機械で読める概要を受け取る
npx macleanup --only 3,5 --dry-run --json
```

`--no-color`はANSIエスケープを取り除くので、ファイルが読みやすいままになります。`--json`は標準出力に1行のオブジェクトを出力し、それ以外はすべて標準エラー出力に送ります。中身は`freed_kb`、`sections_done`、レポートのパスです。全体の形は[`--json`](/reference/cli#json-output)をご覧ください。

いくつかのセクションは、ドライランでも日付入りの`.txt`レポートを`~/.macleanup/reports/`に書き込みます。多くの場合、作業にはこの一覧がいちばん使いやすいでしょう。[レポートとログ](/reference/reports-and-logs)をご覧ください。

## プレビューの正直な限界 {#the-honest-limits-of-a-preview}

`--dry-run`は、macleanup自身の動きについての強い保証です。お使いのファイルシステムについての約束ではありません。

- **ある瞬間の写しです。** プレビューが映すのは、その時点の状態です。プレビューのあとでファイルを開くとアクセス日時が変わり、本実行では対象から外れることがあります。その逆もあります。
- **本実行では、もっと見つかることがあります。** 2回の実行のあいだに、ファイルが基準を過ぎるからです。時間が空いたら、もう一度プレビューしてください。
- **対話式のセクションは、それでも質問します。** プレビューは候補の一覧を見せ、本実行ではそこから選びます。選んだものが消えます。
- **判断の正しさは確かめません。** macleanupは、あるディレクトリが200日間触れられていないと伝えられます。それが必要かどうかは伝えられません。
- **バックアップではありません。** 大きな実行の前には、最新のバックアップを別に用意してください。Time Machineを設定してある場合は、ローカルスナップショットを作ることもできます。

  ```bash
  tmutil snapshot
  ```

## 次に読むページ {#next}

- [安全の仕組み](/before-you-run/safety-model)：確認と関門が実際に何を保証するか。
- [はじめての実行](/getting-started/first-run)：プレビューから始める、一通りのセッション。
- [CLIリファレンス](/reference/cli)：`--dry-run`と組み合わせられるすべてのフラグ。
