---
title: "CLIリファレンス：macleanupのすべてのフラグ"
description: "macleanupのすべてのフラグ。選択、確認、基準、出力、履歴のコマンドまで、初期値、例、終了コードとともにまとめました。"
topics: [reference, cli, flags, options]
sidebar_position: 1
sidebar_label: "CLIリファレンス"
keywords: [macleanup flags, macleanup options, macleanup cli reference, dry-run, only, profile]
---

# CLIリファレンス

**macleanupが受け付けるすべてのフラグと、その働き、使いどころです。** どの方法で起動しても、フラグは同じです。`npx macleanup`も、グローバルの`macleanup`コマンドも、直接実行する`./macleanup.sh`も、同じ引数を読み取ります。

```
macleanup [options]
```

オプションを付けないと、macleanupは初回だけのあいさつ（そのMacでの最初の実行時）を表示し、対話式メニューを開きます。セクションをひとつずつ選び、削除を伴う処理の前には毎回確認があります。

`--flag value`と`--flag=value`のどちらの書き方も使えます（`=`の書き方は4.5.1から）。

## 一覧 {#at-a-glance}

| フラグ | 型 | 初期値 | 目的 |
|---|---|---|---|
| `--all` | スイッチ | オフ | 安全なセクションをすべて一括で実行 |
| `--only "L"` | 文字列 | — | 指定したセクションだけを実行 |
| `--exclude "L"` | 文字列 | — | 指定したセクションをスキップ |
| `--profile NAME` | 文字列 | — | 名前の付いたまとまりを実行 |
| `--yes`、`-y` | スイッチ | オフ | `[y/N]`の質問に自動で同意 |
| `--i-understand-deep` | スイッチ | オフ | `--yes`と一緒に使い、一括モードで深いセクション（6、10、11、14、21、24）とセクション25の削除を許可 |
| `--dry-run` | スイッチ | オフ | 削除せずにプレビュー |
| `--no-sudo` | スイッチ | オフ | sudoを使うセクションをすべてスキップ |
| `--quiet` | スイッチ | オフ | 情報メッセージを抑える |
| `--json` | スイッチ | オフ | 実行の概要を1行のJSONで標準出力に出す（`--quiet`を含む） |
| `--json-events` | スイッチ | オフ | NDJSONのイベントを標準出力に流す（`--quiet`を含む。5.1.0以降） |
| `--no-color` | スイッチ | 自動 | ANSIカラーを無効にする |
| `--notify` | スイッチ | オフ | 完了時にmacOSの通知を出す |
| `--check-update` | スイッチ | オフ | 新しいバージョンがあるかをnpmに問い合わせる |
| `--brew-autoremove` | スイッチ | オフ | セクション3で`brew autoremove`を許可 |
| `--threshold N` | 整数 | 100 | 「使っていないアプリ」とみなす未使用日数（セクション21） |
| `--cache-age-days N` | 整数 | 100 | キャッシュの日数の基準（セクション1、2、3） |
| `--idle-days N` | 整数 | 100 | 未使用日数の基準。削除の条件（12、23）、目立たせるだけ（16、17） |
| `--stale-build-days N` | 整数 | 100 | 古いビルドの生成物の日数（セクション23） |
| `--large-file-days N` | 整数 | 100 | 使われていない大きいファイルの日数（セクション24） |
| `--large-file-size-gb N` | 整数 | 1 | 大きいファイルとみなす最小サイズ、GB単位（セクション24） |
| `--scan-roots "P1:P2"` | 文字列 | 自動 | セクション23と24がスキャンするフォルダ |
| `--exclude-path PATH` | 文字列、繰り返し可 | — | どのセクションでも、PATHとその中には触れない（5.1.0以降。それより前はセクション23と24のみ） |
| `--archive-path PATH` | 文字列、繰り返し可 | — | 削除する前に、PATHを`~/.macleanup/archives/`にアーカイブ（5.1.0以降） |
| `--logs-dir PATH` | 文字列 | `~/.macleanup/logs` | ログを残すディレクトリ |
| `--reports-dir PATH` | 文字列 | `~/.macleanup/reports` | レポートを残すディレクトリ |
| `--no-reports` | スイッチ | オフ | セクションごとのレポートを書き込まない |
| `--cleanup-logs-on-finish` | スイッチ | オフ | 終了時に、この実行のログを削除 |
| `--list` | スイッチ | オフ | セクションの一覧を表示して終了 |
| `--version`、`-V` | スイッチ | オフ | バージョンを表示して終了 |
| `--contact` | スイッチ | オフ | 作者の連絡先を表示 |
| `--feedback` | スイッチ | オフ | 本文が入力済みのメールをメールアプリで開く |
| `--report-issue`、`--report-bug` | スイッチ | オフ | 入力済みのGitHubのissueを開く |
| `--stats` | スイッチ | オフ | `~/.macleanup`にある実行の履歴を表示 |
| `--prune-history [N]` | 整数 | 90 | N日より古いログとレポートを削除 |
| `--uninstall-data` | スイッチ | オフ | `~/.macleanup`ディレクトリを丸ごと削除 |
| `-h`、`--help` | スイッチ | オフ | ヘルプを表示して終了 |

## 選択：何を実行するか {#selection--what-runs}

### `--all` {#all}

セクションごとの確認なしに**安全セット**を実行します。安全セットの内容は、正確に次のとおりです。

```
0  3  5  7  8  9  15  18  22  26
```

キャッシュ、ログ、一時ファイル、読み取りのみのレポートです。ほかには何もありません。

**`--all`が深いセクションを選ぶことは決してありません。`--all --yes`でも同じです。** セクション6、10、11、14、21、24を無人で実行するには、明示して選び、`--yes`と[`--i-understand-deep`](#i-understand-deep)の両方を付けてください。

```bash
macleanup --all             # 安全セット、一括モード
macleanup --all --yes       # 安全セットを無人で実行
macleanup --all --dry-run   # プレビューする
```

:::note[セクション13は4.5.0で安全セットから外れました]
`sudo periodic`を無人で実行していましたが、これはキャッシュのクリーンアップではなく、権限の要るシステムの保守だからです。メニューか`--only 13`で実行してください。
:::

### `--only "L"` {#only}

指定したセクション**だけ**を実行します。`L`は、0～27の番号をカンマで区切ったリストです。空白があっても構いません。範囲外の番号は無視します。

```bash
macleanup --only 5                        # 1つのセクション
macleanup --only "1,2,3,4"                # 開発キャッシュの4つ
macleanup --only 23 --stale-build-days 90 --dry-run
```

### `--exclude "L"` {#exclude}

指定したセクションをスキップします。`--all`、`--only`、`--profile`に**重ねて**適用します。

```bash
macleanup --profile deep --exclude 14      # deepプリセットから、再起動が必要なものを除く
macleanup --all --exclude "10,11"
```

### `--profile NAME` {#profile}

名前の付いたまとまりを実行します。`dev`、`minimal`、`cache-only`、`deep`、`audit`のいずれかです。`--exclude`と組み合わせると、一部を除けます。詳しくは[プロファイル](/reference/profiles)をご覧ください。

```bash
macleanup --profile dev --dry-run
macleanup --profile deep --exclude 14,17 --yes
```

## 確認と動作 {#confirmation-and-behaviour}

### `--yes`, `-y` {#yes}

`[y/N]`の質問に自動で同意します。`--all`と組み合わせると、安全なクリーンアップを完全に無人で実行できます。セクション14の`yes`と入力させる確認は**影響を受けません**。この関門は独立しています。

`--yes`だけで深いセクションが有効になることは**決してありません**。`--only 21 --yes`は一括モードで拒否され、ツールは警告してスキップします。

```bash
macleanup --all --yes                          # 安全セットを無人で実行
macleanup --only 21 --yes --dry-run            # プレビューだけ
macleanup --only 21 --yes --i-understand-deep  # 使っていないアプリを実際にアンインストールする
```

### `--i-understand-deep` {#i-understand-deep}

いちばん深いセクションを、`--only`またはそれを含むプロファイルで無人のまま実行するために、**`--yes`に加えて**必要です。`--all`がこれらを選ぶことはありません。関門のあるセクションは次のとおりです。

| セクション | すること |
|---|---|
| 6 | ルート権限でシステムキャッシュを消去 |
| 10 | ゴミ箱を空にする（外部ボリュームのゴミ箱を含む） |
| 11 | Time Machineのローカルスナップショットを削除 |
| 14 | `/private/var/folders`の深い消去 |
| 21 | アプリと関連データのアンインストール |
| 24 | 大きくて古いファイルをゴミ箱に移動 |

これがないと、一括モードでは該当のセクションを拒否するので、セクション番号の打ち間違いで元に戻せない処理が始まることはありません。`--dry-run`のプレビューはいつでも許可されます。

セクション25は、このフラグがなくても、一括モードではレポートとして実行されます。古い起動項目の候補を無人で削除するには、`--yes`と`--i-understand-deep`の両方を付けてください。この組み合わせは候補をすべて選びます。

```bash
macleanup --only 14 --yes --i-understand-deep
macleanup --profile deep --yes --i-understand-deep
```

:::danger[`--only 21 --yes --i-understand-deep`は確認なしでアンインストールします]
この組み合わせは、`--threshold`を超えて使っていない**すべての**アプリを、それ以上確認せずにゴミ箱に移動します。仕事で頼りにしているMacで実行する前に、[セクション21](/reference/sections#section-21)を読んでください。
:::

### `--dry-run` {#dry-run}

削除される**はずの**ものを表示し、何も削除しません。削除を行う関数はすべてこのフラグを確かめ、実行するかわりに`[dry-run] …`と表示します。ほかのどのフラグとも組み合わせられ、必ず優先されます。

4.6.1からは、空く容量の見積もりも出ます。4.6.0からは権限の昇格を決して試みないので、sudoが必要なセクションをプレビューしてもパスワードは求められません。

```bash
macleanup --dry-run --all
macleanup --only 23 --dry-run
```

[`--dry-run`でプレビュー](/before-you-run/dry-run)をご覧ください。

### `--no-sudo` {#no-sudo}

sudoが必要なセクションをすべてスキップします。管理者権限がないときや、権限なしのセクションだけで何ができるかを確かめたいときに役立ちます。

sudoを使うセクション：6、7（システムログ）、9（システムアップデート）、11、13、14、20、25（システムのLaunchAgents）、27（任意で行うシステムのフォントキャッシュの消去のみ）。

```bash
macleanup --all --no-sudo
```

### `--quiet` {#quiet}

`info`と`note`の行を抑えます。エラーと警告は表示されます。cronの出力には、`--all --yes`と一緒に使うのがいちばん向いています。

### `--json` {#json-output}

標準出力に**1行のJSONで実行の概要**を出力します。人が読む概要、ログ、警告など、ほかの出力はすべて標準エラー出力に送るので、標準出力にはこのオブジェクトだけが流れます。`--quiet`を含みます。

```json
{
  "tool": "macleanup",
  "version": "5.0.0",
  "dry_run": false,
  "freed_kb": 1048576,
  "disk_free_delta_kb": 1310720,
  "elapsed_s": 42,
  "sections_done": [3, 5, 7],
  "reports": ["/Users/you/.macleanup/reports/orphans-2026-06-08.txt"],
  "log_file": "/Users/you/.macleanup/logs/macleanup-2026-06-08.log"
}
```

| フィールド | 意味 |
|---|---|
| `freed_kb` | この実行で空いたと記録された合計KB（`--dry-run`では見積もり） |
| `disk_free_delta_kb` | `/`の空き容量の変化。0以上に丸めます |
| `sections_done` | 完了したセクションの番号 |
| `reports` | **この実行で**書き込んだレポートファイル（4.6.1からは、同じディレクトリにある古いファイルを含みません） |

```bash
macleanup --all --yes --json | jq .freed_kb
```

### `--json-events` {#json-events}

実行中に、標準出力へ1行に1つずつJSONオブジェクトを流します。`plan`、`disk`、`section_start`、`item`、`progress`、`section_result`、`error`、最後に`summary`です。人が読む出力は標準エラー出力に送ります。`--only`、`--profile`、`--all`のいずれかが必要で、`--json`とは組み合わせられません。`--quiet`を含みます。5.1.0以降。スキーマの全体と終了コードは、[JSONイベントストリーム](/reference/json-events)をご覧ください。

```bash
macleanup --dry-run --all --json-events | jq -c 'select(.type=="section_result")'
```

### `--no-color` {#no-color}

ANSIカラーを無効にします。TTYでない場合は自動で無効になるので、必要になるのは主に、`less -R`にパイプで渡すときや、出力をファイルに保存するときです。

### `--notify` {#notify}

実行が終わると、`osascript`でmacOSの通知を表示します。`osascript`が使えない場合は、静かに何もしません。

### `--check-update` {#check-update}

公開されている最新バージョンを、npmの公開レジストリに問い合わせます。印の付いた1行を表示します。最新なら`[ OK ]`、新しいバージョンがあれば更新方法を添えた`[WARN]`です。ネットワークに失敗した場合は何も表示しません（接続の時間切れは4秒、全体で6秒。実行が止まることはありません）。

これは、このスクリプトが外部に対して行える**唯一の**ネットワーク通信で、自分で有効にしたときだけ行われ、**ユーザーのデータは送りません**。`https://registry.npmjs.org/macleanup/latest`への認証なしの`GET`が1回だけです。

### `--brew-autoremove` {#brew-autoremove}

セクション3の一部として`brew autoremove`を実行します。**4.3.1から初期設定ではオフです。** 依存関係としてインストールされ、いまは不要とみなされたformulaをアンインストールすることがあり、実際には`node`、`python`、`openssl`が対象になって、それに頼るグローバルなツールがすべて気付かないうちに壊れるからです。よく整理されたbrew環境でだけ有効にしてください。[復元](/recovery)をご覧ください。

## 基準：何を「古い」とみなすか {#thresholds--what-counts-as-old}

初期値は、わざと控えめに100日としています。日数の確認はすべて`atime`**と**`mtime`を調べるので、最近開いただけのファイルも残ります。

### `--threshold N` {#threshold}

セクション21でアプリを候補にするために必要な未使用日数です。初期値は`100`です。検出には5つの情報を優先順に使います。Spotlightの`kMDItemLastUsedDate`、Saved Application Stateのmtime、Containerのmtime、環境設定のplistのmtime、Spotlightの`kMDItemUseCount`です。**使える情報がない**アプリはスキップします。誤って候補にしないよう、わざと控えめに判定しています。

### `--cache-age-days N` {#cache-age-days}

セクション1、2、3で整理するキャッシュの日数です。初期値は`100`です。ファイルを削除するのは、atimeとmtimeの**両方**がN日以上前のときだけです。`0`にするとこの絞り込みが無効になり、すべて消去します。

```bash
macleanup --only 3 --cache-age-days 30
macleanup --only 3 --cache-age-days 0     # すべて消去
```

### `--idle-days N` {#idle-days}

キャッシュ以外の作業に共通する未使用日数の基準で、役割は2つあります。

- セクション12と23では**削除の条件**です。項目を削除するのは、インストール済みのどのツールも使っておらず、**しかも**N日以上触れられていないときだけです。これが[2つの条件のルール](/before-you-run/safety-model#the-two-condition-rule)です。
- セクション16と17では**目立たせるだけ**です。N日以上使われていない項目に`[idle ≥Nd]`、最近の項目に`(recent)`の印を付けます。削除の条件はありません。どちらのセクションも対話式で、同意したものを削除します。

初期値は`100`です。条件のあるセクションでは、`0`にすると2つ目の条件が無効になります。

### `--stale-build-days N` {#stale-build-days}

セクション23で、古いビルドの生成物とみなす日数の基準です。`node_modules`、`vendor`、`dist`、`.next`、`target`、`Pods`などが対象です。指定がなければ`--idle-days`を使います。初期値は`100`です。

### `--large-file-days N` {#large-file-days}

セクション24で、使われていない大きいファイルとみなす日数の基準です。初期値は`100`です。atimeとmtimeの両方が、N日以上前でなければなりません。

### `--large-file-size-gb N` {#large-file-size-gb}

セクション24のスキャンで対象にする最小サイズ（GB）です。初期値は`1`です。小さくすると候補が増え、スキャンに時間がかかります。

### `--scan-roots "P1:P2:…"` {#scan-roots}

セクション23と24で自動検出されるフォルダのかわりに、スキャンするフォルダを指定します。絶対パスをコロンで区切ります。

自動検出の順番：`~/Projects`、`~/projects`、`~/Code`、`~/code`、`~/Developer`、`~/dev`、`~/repos`、`~/work`、`~/Work`、`~/Documents`、`~/Desktop`、`~/Downloads`。

どれも存在せず、`--scan-roots`も指定されていない場合、セクション23は**エラーで終了し、フォルダの指定を求めます**。黙って`$HOME`全体のスキャンに切り替えることはありません。それが[v4.3.0の不具合](/recovery)でした。

```bash
macleanup --only 23 --scan-roots "$HOME/repos:$HOME/code" --dry-run
```

### `--exclude-path PATH` {#exclude-path}

`PATH`**とその中にあるもの**には決して触れません。5.1.0からは、すべてのセクションの削除とゴミ箱への移動がこの指定に従います。5.1.0より前は、スキャンを行うセクション23と24だけでした。繰り返し指定できるので、保護したいフォルダごとに1回ずつ渡してください。書いたとおりのパスとその中身を守る仕組みで、常に働く`CRITICAL_HOME_DIRS`の保護に重ねて適用されます。

```bash
macleanup --only 23 \
  --exclude-path "$HOME/Code/active-project" \
  --exclude-path "$HOME/Code/client-work" --dry-run
```

### `--archive-path PATH` {#archive-path}

`PATH`（またはその中にあるもの）を削除したりゴミ箱に移動したりする前に、macleanupはそれをgzipのアーカイブとして`~/.macleanup/archives/`に書き込みます。名前は`<date>-<name>.tar.gz`です。アーカイブには設定、セッション、鍵が含まれることがあるため、フォルダのモードは700、各アーカイブは600です。アーカイブを書き込めない場合、`PATH`は元の場所に残します。繰り返し指定できます。ドライランでは、アーカイブするはずのものを報告するだけです。5.1.0以降。

```bash
macleanup --only 12 \
  --archive-path "$HOME/Library/Application Support/SomeApp" --dry-run
```

## 出力と保存 {#output-and-persistence}

### `--logs-dir PATH` {#logs-dir}

ログを残すディレクトリです。初期値は`$HOME/.macleanup/logs`です。今日のログは`macleanup-YYYY-MM-DD.log`です。環境変数：`MACLEANUP_LOGS_DIR`。

### `--reports-dir PATH` {#reports-dir}

レポートを残すディレクトリです。初期値は`$HOME/.macleanup/reports`です。環境変数：`MACLEANUP_REPORTS_DIR`。[レポートとログ](/reference/reports-and-logs)をご覧ください。

### `--no-reports` {#no-reports}

セクションごとの`.txt`レポートを書き込みません。セッションのログは書き込みます。

### `--cleanup-logs-on-finish` {#cleanup-logs-on-finish}

終了時に、この実行のログを削除します。初期設定ではすべてのログを残します。1日に1つ、それぞれおよそ50 KBです。

## 情報を表示するコマンド {#informational-commands}

どれも、表示すると終了し、メニューは開きません。

### `--list` {#list}

すべてのセクションの番号と名前を表示します。番号は0～27（28のセクション）です。セクション27はメニューか`--only`だけで使え、`--all`の安全セットには入りません。

### `--version`, `-V` {#version}

バージョンを表示して終了します。

### `--contact` {#contact}

作者の連絡先を表示します。メール、Webサイト、LinkedIn、GitHub、リポジトリ、npmです。

### `--feedback` {#feedback}

作者宛ての、本文が入力済みのメールをメールアプリで開きます。件名は自動で入り、本文にはお使いのmacOSのバージョンが含まれます。**自動で送信されるものはありません。** 内容を確かめて、ご自身で送信ボタンを押してください。`open`が使えない場合は、アドレスを表示します。

### `--report-issue` {#report-issue}

別名は`--report-bug`です。入力済みのGitHubのissueを開きます。macleanupのバージョン、macOSのバージョンとチップ、RAM、bashとNodeのバージョン、最新のログのパスが含まれます。環境情報を集めるのは**すべてお使いのMacの中**で、github.comで送信ボタンを押すまで何も送られません。`pbcopy`が使える場合は、ログの最後の50行をクリップボードにコピーします。

### `--stats` {#stats}

`~/.macleanup/`の読み取りのみの概要です。ディレクトリの場所、ログの数とサイズ、いちばん古いログと新しいログ、レポートの数とサイズ、最近の8つのレポートを表示します。

### `--prune-history [N]` {#prune-history}

`~/.macleanup`の両方のサブディレクトリから、N日より古いログとレポートを削除します。`N`の初期値は`90`です。`--dry-run`に従います。

```bash
macleanup --prune-history 30 --dry-run
macleanup --prune-history
```

### `--uninstall-data` {#uninstall-data}

`yes`と入力して確認したあと、`~/.macleanup`ディレクトリを丸ごと削除します。ログ、レポート、初回実行の目印が含まれます。`--dry-run`に従います。

### `-h`, `--help` {#help}

実行時の設定から読み込んだ初期値を反映したヘルプを表示します。

## 終了コード {#exit-codes}

| コード | 意味 |
|---|---|
| `0` | 実行が完了した、または情報を表示するコマンドが正常に終了した |
| `1` | プラットフォームの確認に失敗した。macOSではない、またはbashが古すぎる |
| `2` | CLIの読み取りエラー。誤ったフラグ、引数の不足、不明なプロファイル |
| `127` | Nodeのランチャーが`bash`を起動できなかった |
| シグナル | 受け取ったものと同じシグナルを改めて送ります（Ctrl+C、SIGTERMなど） |

`--json-events`は独自のコードを使います。`0`、セクションが失敗したときの`1`、`2`、中断されたときの`130`です。[JSONイベントストリーム](/reference/json-events#exit-codes)をご覧ください。

`SIGINT`、`SIGTERM`、`SIGHUP`、`SIGQUIT`は、Nodeのランチャーからbashの子プロセスに伝わります。そのため、`npx`の中でCtrl+Cを押すと、下で動いているスクリプトもきれいに終了します。

## よく使う組み合わせ {#common-compounds}

| 目的 | フラグ |
|---|---|
| 安全セットをプレビューする | `--dry-run --all` |
| cron / launchdで無人実行する | `--all --yes --quiet --notify` |
| 読み取りのみの調査 | `--profile audit --dry-run` |
| 開発ツールのキャッシュだけ | `--profile dev --cache-age-days 60 --yes` |
| 古い`node_modules`だけ | `--only 23 --stale-build-days 90 --dry-run` |
| 長く使われていない大きいファイルだけ | `--only 24 --large-file-size-gb 5 --large-file-days 180 --dry-run` |
| sudoが必要なものをすべてスキップする | `--all --no-sudo` |
| 大がかりな片付け、再起動が必要なものは除く | `--profile deep --exclude 14 --yes` |

## 次に読むページ {#next}

- [28のセクション](/reference/sections)：それぞれの番号がすること。
- [プロファイル](/reference/profiles)：5つのまとまりの詳細。
- [設定](/reference/configuration)：設定ファイルと環境変数。
- [JSONイベントストリーム](/reference/json-events)：`--json-events`のスキーマ。
- [レシピ](/recipes)：目的別の、そのまま使えるコマンド。
