---
title: "macleanupのレシピ：目的別のコマンド"
description: "コピーして使えるmacleanupのコマンドを目的別にまとめました。開発で使った容量を取り戻す、決める前に調べる、アプリをきちんとアンインストールする、毎週の片付けを自動化する。"
topics: [recipes, examples, cookbook, cli]
sidebar_position: 4
sidebar_label: "レシピ"
keywords: [macleanup examples, free disk space mac command, delete old node_modules, mac cleanup cron]
---

# レシピ

**そのまま動くコマンドを、やりたいことごとにまとめました。** 削除を行う可能性のあるレシピは、すべて最初に`--dry-run`の形で示します。プレビューに問題がなければ`--dry-run`を外してください。コマンドの残りは同じです。

`npx macleanup`、`macleanup`、`./macleanup.sh`は自由に置き換えられます。フラグは同じです。

## 容量がどこへ行ったかを知る {#find-out-where-the-space-went}

```bash
# 読み取りのみの一通りの調査。あとでゆっくり読める.txtファイルを書き込む
macleanup --profile audit --dry-run
open ~/.macleanup/reports/

# $HOMEと~/Libraryの、ディレクトリごとの使用量
macleanup --only 26

# $HOME以下にある500 MB以上のすべてのファイル。日数では絞り込まない
macleanup --only 18

# システムの状態と、いま動いているもの
macleanup --only 0
```

ここから始めてください。どのディレクトリが40 GBを使っているかを知るほうが、やみくもにクリーンアップを実行するより、たいてい役に立ちます。

## 開発で使ったディスク容量を取り戻す {#reclaim-developer-disk-space}

```bash
# 開発向けのまとまり全体をプレビューする
macleanup --profile dev --dry-run

# 開発ツールのキャッシュとDockerの整理。Dockerボリュームの削除には別の確認がある
macleanup --only "1,2,3,4" --dry-run

# Xcodeだけ：DerivedData、DeviceSupport、シミュレータの残り
macleanup --only 1 --dry-run

# パッケージマネージャのキャッシュを、より厳しい日数の基準で
macleanup --only 3 --cache-age-days 30 --dry-run

# Docker：コンテナ、イメージ、ビルドキャッシュ。ボリュームには、対話式で別にyesと答える必要がある
macleanup --only 4 --dry-run
```

## 古いビルドディレクトリを片付ける {#sweep-stale-build-directories}

セクション23は完全に削除します。プレビューし、大事なものを保護してから、実行してください。

```bash
# 90日以上触れられていない、node_modulesのようなディレクトリすべて
macleanup --only 23 --stale-build-days 90 --dry-run

# 実際のプロジェクトのフォルダを指定する
macleanup --only 23 --scan-roots "$HOME/repos:$HOME/code" --dry-run

# 特定のフォルダを保護する。このフラグは繰り返し指定できる
macleanup --only 23 \
  --exclude-path "$HOME/Code/active-client" \
  --exclude-path "$HOME/Code/side-project" \
  --stale-build-days 120 --dry-run
```

:::warning[入れ直せることと、必ず戻ることは違います]
削除した`node_modules`が戻るのは、ロックファイルが解決でき、レジストリにそのバージョンが残っているあいだだけです。いま開発を進めているリポジトリは、`--exclude-path`で保護してください。
:::

## 長く使われていない大きいファイルを見つける {#find-big-dormant-files}

```bash
# 2 GB以上、180日間触れられていない
macleanup --only 24 --large-file-size-gb 2 --large-file-days 180 --dry-run

# 5 GB以上、1年間触れられていない
macleanup --only 24 --large-file-size-gb 5 --large-file-days 365 --dry-run
```

セクション24では、atimeとmtimeの**両方**が基準より古くなければなりません。何年も編集していないファイルでも、最近開いたなら候補になりません。出てくるはずのファイルが一覧にないときは、基準を小さくするか、日数で絞り込まないセクション18を使ってください。

選んだファイルは**ゴミ箱**に入るので、ゴミ箱を空にするまでは元に戻せます。

## もう使っていないアプリをアンインストールする {#uninstall-apps-you-no-longer-use}

```bash
# 60日以上使っていないアプリはどれか
macleanup --only 21 --threshold 60 --dry-run

# 1年以上
macleanup --only 21 --threshold 365 --dry-run

# 対話式で確かめて選ぶ（おすすめ）
macleanup --only 21 --threshold 180
```

対話式の実行では、`all`、`1,3,5-7,12`、`none`のように複数を選べます。アプリと関連データはゴミ箱に移動します。

:::danger[無人でのアンインストール]
`macleanup --only 21 --yes --i-understand-deep`は、使っていない**すべての**アプリを、それ以上確認せずにゴミ箱に移動します。必ず、先にプレビューしてください。
:::

## 設定を失わずにキャッシュを消去する {#clear-caches-without-losing-settings}

```bash
# キャッシュのすべての層
macleanup --profile cache-only --dry-run

# ブラウザのキャッシュだけ。履歴、ログイン情報、ブックマークには触れない
macleanup --only 19

# ユーザーキャッシュ。sudoが必要なものはすべてスキップする
macleanup --only 5 --no-sudo
```

## Xcodeを入れ直す前の準備 {#pre-flight-before-reinstalling-xcode}

```bash
macleanup --only "1,17" --dry-run
```

セクション1はDerivedDataとシミュレータの残りを消去し、セクション17はXcodeのアーカイブを確認できるようにします。

:::note[アーカイブにはdSYMが入っています]
すでに配布したビルドのアーカイブを削除すると、そのクラッシュレポートをシンボル化できなくなります。公開中のリリースのアーカイブは残してください。
:::

## ログイン項目を調べる {#audit-login-items}

```bash
macleanup --only 25
```

対象がもう存在しないLaunchAgentsとLaunchDaemonsを見つけます。ログインが遅い、正体のわからないプロセスが裏で動いている、といったときによくある原因です。sudoが必要なのは、`/Library/`以下のものを削除すると選んだときだけです。一括モードでは、上のコマンドは候補を報告するだけで、削除しません。無人で削除するには`--yes`と`--i-understand-deep`の両方が必要で、候補がすべて選ばれるので、先に`--dry-run`でプレビューしてください。

## 定期的な片付けを自動化する {#automate-a-routine-sweep}

無人で実行する前に、まったく同じコマンドを`--dry-run`で確かめてください。

```bash
# ステップ1：確かめる
macleanup --all --dry-run

# ステップ2：確かめたコマンドを自動化する
macleanup --all --yes --quiet --notify
```

グローバルインストールを使う、毎週の`launchd`ジョブ：

```bash
# ~/Library/LaunchAgents/com.aoneahsan.macleanup.plistが実行するコマンド：
/usr/local/bin/macleanup --all --yes --quiet --no-reports
```

`--all`は安全セットだけで、深いセクションは決して含みません。無人のジョブに求められるのは、まさにこれです。

## JSONを使ったスクリプト {#scripting-with-json}

```bash
# 空いたKB数だけ
macleanup --all --yes --json | jq .freed_kb

# 空いた容量と、実行されたセクション
macleanup --only 3,5 --yes --json | jq '{freed: .freed_kb, sections: .sections_done}'

# 何も取り戻せなかったら、CIのステップを失敗にする
test "$(macleanup --all --yes --json | jq .freed_kb)" -gt 0
```

`--json`は`--quiet`を含み、1つのJSONオブジェクト以外をすべて標準エラー出力に送るので、標準出力はパイプに渡せるきれいな状態に保たれます。

## 見直すためにプレビューを保存する {#save-a-preview-for-review}

```bash
macleanup --profile deep --dry-run --no-color > ~/Desktop/macleanup-preview.txt
```

`--no-color`はANSIエスケープを取り除くので、どのエディタでもファイルが読みやすくなります。

## 後片付け {#housekeeping}

```bash
macleanup --stats                        # ~/.macleanupにあるもの
macleanup --prune-history 30 --dry-run   # 30日を基準にした整理をプレビューする
macleanup --prune-history 30             # 整理する
macleanup --uninstall-data               # ~/.macleanupを丸ごと削除する
macleanup --check-update                 # 新しいバージョンが公開されているか
```

## 毎月の大がかりな片付け {#the-heavy-monthly-clean}

```bash
# 1. 先にスナップショットを取る
tmutil snapshot

# 2. プレビューする
macleanup --profile deep --dry-run

# 3. 自分で管理したいセクションを除いて実行する
macleanup --profile deep --exclude 17,23 --yes
```

## 次に読むページ {#next}

- [CLIリファレンス](/reference/cli)：上で使ったすべてのフラグ。
- [28のセクション](/reference/sections)：それぞれの番号がすること。
- [プロファイル](/reference/profiles)：`--profile`で選べるまとまり。
