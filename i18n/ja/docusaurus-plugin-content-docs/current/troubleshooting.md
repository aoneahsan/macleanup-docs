---
title: "macleanupのトラブルシューティング、症状別"
description: "macleanupで実際によく起きる問題の症状、原因、直し方。インストールの失敗、何も見つけないセクション、許可の確認、遅いスキャンをまとめました。"
topics: [troubleshooting, errors, fixes, support]
sidebar_position: 1
sidebar_label: "トラブルシューティング"
keywords: [macleanup not working, macleanup command not found, section 23 finds nothing, macleanup permission]
---

# トラブルシューティング

**症状、原因、直し方の順です。** 「なぜこう動くのか」という疑問には、[よくある質問](/faq)をお読みください。v4.3.0のセクション23の不具合で削除されたツールを復旧するには、[復元](/recovery)へ進んでください。

ここで解決しないときは：

```bash
macleanup --report-issue
```

**お使いのMacの中で**集めた環境情報を入力済みのGitHubのissueが開きます。送信ボタンを押すまで、何も送られません。

## インストールと起動 {#install-and-invocation}

### `npx: command not found` {#npx-command-not-found}

Nodeがインストールされていません。[nodejs.org](https://nodejs.org)からインストールするか、Nodeの要らない[gitのチェックアウト](/getting-started/installation)を使ってください。

### `permission denied: ./macleanup.sh` {#permission-denied-macleanupsh}

実行権限が失われています。たいていは、zipの展開か、ボリュームをまたいだコピーが原因です。

```bash
chmod +x macleanup.sh
./macleanup.sh
```

### `npm install -g`のあとで`command not found: macleanup` {#command-not-found-macleanup-after-npm-install--g}

シェルの`PATH`に、npmのグローバルのbinディレクトリが含まれていません。

```bash
npm config get prefix          # 例：/usr/local
echo $PATH | tr ':' '\n'       # <prefix>/binがここにあるか
```

`~/.zshrc`（または`~/.bash_profile`）に追加して、読み込み直してください。

```bash
export PATH="$(npm config get prefix)/bin:$PATH"
```

これで`which macleanup`が見つけるはずです。

### `bundled script not found at …macleanup.sh` {#bundled-script-not-found-at-macleanupsh}

npmパッケージが壊れているか、途中までしか展開されていません。

```bash
npm uninstall -g macleanup
npm cache clean --force
npm install -g macleanup
```

または、キャッシュをまったく使わない方法もあります：`npx --yes macleanup --version`。

### `this tool only runs on macOS. Detected platform: linux` {#this-tool-only-runs-on-macos-detected-platform-linux}

直す方法はなく、Linux版もありません。macleanupはmacOS固有のパス（`~/Library`、`/private/var/folders`、APFSのスナップショット）を読み、`tmutil`、`xcrun`、`dscacheutil`、`mDNSResponder`、`launchctl`、`osascript`を呼び出します。どれにも、Linuxで対応するものがありません。

### `bash 3.2+ required` {#bash-32-required}

とても古いbashが使われています。システムのbashで実行してください。

```bash
/bin/bash --version
/bin/bash macleanup.sh
```

### 実在するフラグで`Unknown option` {#unknown-option-on-a-flag-that-exists}

4.5.1より前では、`--flag=value`の書き方は終了コード2で拒否されました。アップグレードするか、空白で区切る書き方を使ってください。

```bash
macleanup --cache-age-days 30    # いつでも動く
macleanup --cache-age-days=30    # 4.5.1以降
```

## セクションが何も見つけない {#a-section-finds-nothing}

### 「No large stale files found」と表示されるが、Finderには5 GBのファイルが見える {#no-large-stale-files-found--but-finder-shows-a-5-gb-file}

セクション24では、`atime`と`mtime`の**両方**が基準より古くなければなりません。最近そのファイルを開いたなら、アクセス日時が新しいので候補になりません。これは安全のルールが働いているのであって、不具合ではありません。

```bash
macleanup --only 24 --large-file-days 30 --dry-run   # 期間を短くする
macleanup --only 18                                  # サイズだけで探す。日数では絞り込まない
```

### セクション23は古いビルドがゼロと報告するが、古い`node_modules`がすぐそこにある {#section-23-reports-zero-stale-builds-but-the-old-node_modules-is-right-there}

考えられる原因は3つです。

**エディタがatimeを新しいままにしている。** 言語サーバーが補完のためにファイルを読むと、アクセスとして数えられます。基準を小さくしてください。

```bash
macleanup --only 23 --stale-build-days 30 --dry-run
```

**ディレクトリが、保護されたツールチェーンのパスの中にある。** セクション23は、`~/.bun`、`~/.pnpm-store`、`~/.local/share/pnpm`、`~/.npm-packages`、`~/.volta`などには決して入りません。ツールチェーンのキャッシュは、セクション3の役割です。

```bash
macleanup --only 3
```

**スキャンするフォルダに含まれていない。** コードのある場所を伝えてください。

```bash
macleanup --only 23 --scan-roots "$HOME/repos:$HOME/work:$HOME/code" --dry-run
```

### セクション23のエラー：「no scan roots found, pass `--scan-roots`」 {#section-23-errors-no-scan-roots-found-pass---scan-roots}

意図したとおりの動作です。セクション23は、黙って`$HOME`全体をスキャンすることを拒否します。それが[v4.3.0の不具合](/recovery)でした。標準の開発フォルダ（`~/Projects`、`~/Code`、`~/Developer`、`~/dev`、`~/repos`、`~/work`、`~/Documents`、`~/Desktop`、`~/Downloads`）を自動で検出し、ひとつも見つからなければ、はっきり指定するよう求めます。

```bash
macleanup --only 23 --scan-roots "$HOME/path/to/your/code"
```

### 何年も使っていないアプリを、セクション21が見逃した {#section-21-missed-an-app-i-have-not-used-in-years}

最後に使った日を示す5つの情報のどれからも、使える日付が得られなかったので、そのアプリはスキップされました。誤って候補にする危険を冒すより、わざと控えめに判定しています。

よくある理由は次のとおりです。macOSのアップデートや`mdutil -E /`のあとで、Spotlightがインデックスを作り直している。アプリはインストールされたが一度も開かれておらず、「最後に使った日」がどこにもない。または、アプリが標準の場所の外に状態を保存している。

自動で直す方法はありません。Spotlightが終わるのを待つか、アプリをご自身でゴミ箱にドラッグしてください。

### Dockerのセクションが、デーモンが動いていないと言う {#docker-section-says-the-daemon-is-not-running}

Docker Desktopを起動し、クジラのアイコンが落ち着くのを待ってから、セクション4をもう一度実行してください。または、スキップします。

```bash
macleanup --all --exclude 4 --yes
```

### `xcrun simctl delete unavailable failed` {#xcrun-simctl-delete-unavailable-failed}

Xcodeが開いているかビルド中で、シミュレータのランタイムをロックしています。Xcodeを完全に終了して、セクション1をもう一度実行してください。

## 削除が反映されない {#deletions-that-did-not-take-effect}

### ゴミ箱が実際には空になっていない {#the-trash-did-not-actually-empty}

中のファイルがロックされているか、動作中のアプリに使われているか、別のユーザーのものです。

```bash
ls -la  ~/.Trash/       # まだ何が残っているか
ls -laO ~/.Trash/       # 「uchg」フラグは、ユーザーが変更不可にしたという意味
chflags -R nouchg ~/.Trash/
macleanup --only 10
```

### Time Machineのスナップショットを削除したのに、空き容量が変わらない {#time-machine-snapshots-were-deleted-but-free-space-did-not-change}

想定どおりです。APFSはスナップショットの容量を、ディスクが実際に必要としたときに**あとからゆっくり**回収します。解放を促すか、そのまま待ってください。

```bash
macleanup --only 22
```

### sudoのメッセージが出て、セクションがスキップされた {#a-section-was-skipped-with-a-sudo-message}

そのセクションにはルート権限が必要ですが、sudoが使えなかったか、`--no-sudo`を付けていました。macleanupは、こうしたセクションを途中まで実行せずにスキップします。sudoを使うセクションは、6、7（システムログ）、9（システムアップデート）、11、13、14、20、25（システムのLaunchAgents）、27（任意で行うフォントの消去のみ）です。

### 深いセクションが一括モードで拒否された {#a-deep-section-was-refused-in-batch-mode}

これも想定どおりです。セクション6、10、11、14、21、24を無人で実行するには、`--yes`**に加えて**`--i-understand-deep`が必要です。

```bash
macleanup --only 21 --yes                       # 拒否される。警告してスキップ
macleanup --only 21 --yes --i-understand-deep   # 実行される
macleanup --only 21 --yes --dry-run             # プレビューはいつでも許可される
```

## アクセス権 {#permissions}

### `osascript`がオートメーションの許可を何度も求める {#osascript-keeps-asking-for-automation-permission}

macOSでは、あるアプリが別のアプリを操作するのに、はっきりした許可が必要です。ここでは、ゴミ箱への移動と通知のためにFinderを操作します。

**「システム設定」→「プライバシーとセキュリティ」→「オートメーション」**を開き、お使いのターミナル（ターミナル、iTerm、Warpなど）を見つけて、**Finder**と**System Events**の操作を許可してください。

`--notify`が制御するのは完了の通知で、Finderによるゴミ箱の操作ではありません。Finderへのアクセスが拒否されると、セクション12、21、24は警告し、対象の項目を元の場所に残します。これらのセクションをもう一度試す前に、許可を与えてください。

## ログとレポート {#logs-and-reports}

### `~/.macleanup/`が存在しない {#macleanup-does-not-exist}

書き込みをするものが、まだ何も実行されていません。`--list`と`--version`はこのフォルダを作りません。どれかセクションを実行してください。

```bash
macleanup --only 0
```

### レポートファイルが作られなくなった {#report-files-stopped-appearing}

`--no-reports`が付いているか、`MACLEANUP_REPORTS_DIR`が書き込めない場所を指しています。

```bash
echo "$MACLEANUP_REPORTS_DIR"
macleanup --reports-dir ~/.macleanup/reports --only 23 --dry-run
ls -la ~/.macleanup/reports/
```

### ログがたまっていく {#logs-are-piling-up}

1日に1つのファイルがずっと残り、それぞれおよそ50 KBです。何年かたつと、それなりの量になります。

```bash
macleanup --prune-history 90            # 備え付けの整理機能
macleanup --cleanup-logs-on-finish      # 実行ごと：この実行のログを削除する
macleanup --uninstall-data              # ~/.macleanupを丸ごと削除する
```

### ドライランが`freed_kb: 0`と報告した {#a-dry-run-reported-freed_kb-0}

4.6.1で直りました。それより前のバージョンは、フォルダごとに「would clear」という注記を出すだけで合計を数えていなかったので、プレビューはいつも`0 B`と表示していました。アップグレードしてください。

```bash
npx macleanup@latest --version
```

## 速さ {#performance}

### セクション18または24に時間がかかる {#section-18-or-24-takes-a-long-time}

どちらも`$HOME`全体を調べるので、大きなホームディレクトリでは時間がかかります。

セクション18は読み取りのみなので、終わるまで待ってください。1分ほどかかるのが普通です。セクション24は範囲を絞れます。

```bash
macleanup --only 24 --large-file-size-gb 5 --large-file-days 365 --dry-run
```

### セクション23が遅い {#section-23-is-slow}

広いフォルダを調べさせるかわりに、正確な場所を指定してください。

```bash
macleanup --only 23 --scan-roots "$HOME/Code" --dry-run
```

`~/Downloads`と`~/Documents`は自動で検出されるフォルダですが、いちばん大きいわりに、ビルドの生成物はほとんどないことがよくあります。

## まだ解決しないとき {#still-stuck}

```bash
macleanup --stats          # 何が実行されたか、ログはどこにあるか
macleanup --check-update   # 新しいバージョンが公開されているか
macleanup --report-issue   # 入力済みのGitHubのissue。情報はお使いのMacの中で集める
```

最新のログの最後の50行がクリップボードにコピーされるので（`pbcopy`が使える場合）、そのままissueに貼り付けられます。

## 次に読むページ {#next}

- [復元](/recovery)：v4.3.0の不具合で削除されたツールを復旧する。
- [よくある質問](/faq)：「なぜこう動くのか」という疑問。
- [安全の仕組み](/before-you-run/safety-model)：それぞれの関門が保証すること。
