---
title: "macleanupのJSONイベントストリーム"
description: "macleanupの--json-eventsのスキーマ、バージョン1。実行が標準出力に書き込む改行区切りのJSONイベント、そのフィールド、順序の保証、終了コードをまとめました。"
topics: [reference, json, events, automation, scripting]
sidebar_position: 6
sidebar_label: "JSONイベントストリーム"
keywords: [macleanup json-events, macleanup ndjson, macleanup event schema, macleanup automation, section_result]
---

# JSONイベントストリーム

**`--json-events`は、実行を改行区切りのJSON（NDJSON）として標準出力に流します。1行が1つのイベントです。** 人が読む行、確認、ログの行はすべて標準エラー出力に送ります。macleanupデスクトップアプリはこのストリームを読み取ります。スクリプトやCIからも読み取れます。スキーマのバージョンは**1**、macleanup 5.1.0以降です。

```bash
npx macleanup --dry-run --all --json-events
npx macleanup --only 3,5,23 --yes --json-events 2>/dev/null | jq -c 'select(.type=="section_result")'
```

`--json-events`は`--quiet`を含みます。[`--json`](/reference/cli#json-output)とは組み合わせられません。あちらは、これまでどおり最後に概要のオブジェクトを1つ出力します。両方を付けるとコード`2`で終了します。

`--json-events`には、対話式でない選択も必要です。`--only`、`--profile`、`--all`のいずれかを付けてください。ない場合はコード`2`で終了します。

## 共通の枠 {#envelope}

すべてのイベントに、同じ3つのフィールドがあります。

| フィールド | 型 | 意味 |
|---|---|---|
| `v` | 整数 | スキーマのバージョン。このページでは`1`です。読み取る側は、知らない上位のメジャーバージョンを拒否します。 |
| `type` | 文字列 | 下にあるイベントの種類のいずれか。 |
| `ts` | 整数 | イベントを書き込んだ時刻。ミリ秒単位のUnix時刻です。 |

知らないフィールドは無視してください。フィールドが追加されても`v`は上がりません。

## イベントの種類、流れる順 {#event-types}

| `type` | 時点 | フィールド |
|---|---|---|
| `plan` | 最初に1回 | `version`（CLIのバージョン）、`dry_run`（真偽値）、`profile`（文字列またはnull）、`sections`：`{id, title, stamp, sudo, deep}`の配列 |
| `disk` | `plan`のあとと、`summary`の前にもう一度 | `phase`（`"before"`または`"after"`）、`total_kb`、`free_kb`、`purgeable_kb`（不明ならnull）、`snapshots`（APFSのローカルスナップショットの数）、`snapshot_note`（真偽値：空いたはずの容量をスナップショットが抱えている可能性があればtrue） |
| `section_start` | セクションごと | `id`、`title`、`stamp` |
| `item` | セクションが触れるはずの（ドライラン）、または触れた（本実行）パスごと | `id`（セクション）、`path`、`kb`、`action`（`"delete"`、`"trash"`、`"archive"`、`"report"`、`"skip"`）、`unique`（真偽値：ほかにコピーのないユーザーのデータで、残す・アーカイブ・削除の選択が必要なもの） |
| `progress` | セクションが項目を処理しているあいだ | `id`、`done`、`total`（不明ならnull） |
| `section_result` | セクションごと、最後の`item`のあと | `id`、`status`（`"completed"`、`"skipped"`、`"failed"`）、`freed_kb`、`items`（件数）、`reason`（文字列またはnull。`skipped`と`failed`では必須） |
| `error` | 実行を止めない問題 | `id`（セクションまたはnull）、`message` |
| `summary` | 最後に1回 | `attempted`、`completed`、`skipped`、`failed`（それぞれセクションidの配列）、`freed_kb`、`disk_free_before_kb`、`disk_free_after_kb`、`elapsed_s`、`reports`（パス）、`log`（パス）、`dry_run`（真偽値） |

### セクションのフィールド {#section-fields}

| フィールド | 値 |
|---|---|
| `id` | 0から27までの整数。[セクション番号](/reference/sections)です。 |
| `title` | `--list`が表示するものと同じ文。 |
| `stamp` | セクションの復元の段階。[何が削除されるか](/before-you-run/what-gets-deleted)の3つの段階に、読み取りのみのセクションを加えたものです。`"routine"`（システムやツールが作り直すキャッシュとログ）、`"trash"`（ゴミ箱に移動。空にするまでは元に戻せる）、`"permanent"`（完全に削除。取り戻せるのはご自身のバックアップからだけ）、`"read"`（読み取って報告し、ファイルは変更しない）のいずれかです。 |
| `sudo` | 管理者パスワードを求めるセクションでは`true`：6、7、11、13、14、20、25。 |
| `deep` | `--i-understand-deep`がないと、対話式でない実行では拒否されるセクションで`true`：6、10、11、14、21、24。 |

## ストリームの例 {#example}

1つのセクションのドライランを、短くして整えたものです。値は説明用で、測定した結果ではありません。実際のイベントは、それぞれ1行です。

```json
{"v":1,"type":"plan","ts":1793318400000,"version":"5.1.0","dry_run":true,"profile":null,"sections":[{"id":3,"title":"Package-manager caches","stamp":"routine","sudo":false,"deep":false}]}
{"v":1,"type":"disk","ts":1793318400100,"phase":"before","total_kb":0,"free_kb":0,"purgeable_kb":null,"snapshots":0,"snapshot_note":false}
{"v":1,"type":"section_start","ts":1793318400200,"id":3,"title":"Package-manager caches","stamp":"routine"}
{"v":1,"type":"item","ts":1793318400300,"id":3,"path":"/Users/you/Library/Caches/Yarn","kb":0,"action":"delete","unique":false}
{"v":1,"type":"section_result","ts":1793318400400,"id":3,"status":"completed","freed_kb":0,"items":1,"reason":null}
{"v":1,"type":"disk","ts":1793318400500,"phase":"after","total_kb":0,"free_kb":0,"purgeable_kb":null,"snapshots":0,"snapshot_note":false}
{"v":1,"type":"summary","ts":1793318400600,"attempted":[3],"completed":[3],"skipped":[],"failed":[],"freed_kb":0,"disk_free_before_kb":0,"disk_free_after_kb":0,"elapsed_s":1,"reports":[],"log":"/Users/you/.macleanup/logs/macleanup-2026-10-30.log","dry_run":true}
```

対話式でない実行で深いセクションがスキップされると、次のようになります。

```json
{"v":1,"type":"section_result","ts":1793318400400,"id":10,"status":"skipped","freed_kb":0,"items":0,"reason":"needs --i-understand-deep"}
```

## 保証 {#guarantees}

- **`plan`が最初の行、`summary`が最後の行です。** `summary`なしで終わったストリームは、プロセスが中断されたことを意味します。`section_result`のないセクションはすべて、理由を`"interrupted"`とする`failed`として扱ってください。
- **ドライランの`item.action`は、起きるはずのことです。** 何も変更されず、`freed_kb`はセクションが現在表示する見積もりと同じです。
- **パスはMacの中に残ります。** 現れるのは、このローカルのストリーム、ローカルのログ、ローカルのレポートの中だけです。macleanupはどこにも何も送りません。デスクトップアプリが`path`をアップロードすることもありません。同期される実行の概要に含まれるのは、セクションのid、バイト数、状態、macOSのバージョンだけです。
- **文字列はJSONのエスケープ済みです。** バックスラッシュ、二重引用符、制御文字が対象です。
- **深いセクションには、対話式でない実行でも`--i-understand-deep`が必要です。** ない場合、セクション6、10、11、14、21、24は、理由を`"needs --i-understand-deep"`とする`skipped`で返ります。
- **パスワードが必要なセクションには、askpassヘルパーが必要です。** 対話式でない利用側は、`MACLEANUP_ASKPASS`に実行可能なaskpassヘルパーを設定します（デスクトップアプリはそうしています）。スクリプトは、それを通して`sudo`を呼び出します。ない場合、これらのセクションは、理由を`"needs administrator password"`とする`skipped`で返ります。

## 終了コード {#exit-codes}

| コード | `--json-events`での意味 |
|---|---|
| `0` | 実行が終わった。スキップされたセクションがあっても同じ |
| `1` | 少なくとも1つのセクションが失敗した |
| `2` | 引数が正しくない |
| `130` | 中断された |

`--json-events`を付けない場合、終了コードは5.0.0から変わっていません。[CLIの終了コード](/reference/cli#exit-codes)をご覧ください。

## 次に読むページ {#next}

- [CLIリファレンス](/reference/cli)：`--json-events`を含むすべてのフラグ。
- [レポートとログ](/reference/reports-and-logs)：実行が書き込むファイル。
- [デスクトップアプリ](/desktop-app/overview)：このストリームを読み取るウインドウ。
