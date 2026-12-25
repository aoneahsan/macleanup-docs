---
title: "macleanupのよくある質問：安全、プライバシー、使い方"
description: "macleanupについての率直な回答。安全か、何を壊す可能性があるか、なぜ1つのBashファイルなのか、データを集めるか、何をしないか。"
topics: [faq, questions, safety, licence, privacy]
sidebar_position: 5
sidebar_label: "よくある質問"
keywords: [is macleanup safe, does macleanup collect data, macleanup license, macleanup vs cleanmymac]
---

# よくある質問

## 安全 {#safety}

### Macが起動しなくなることはありますか？ {#will-this-brick-my-mac}

絶対にないと保証できるクリーンアップツールはありません。特に注意が必要なのはセクション**14**（`/private/var/folders`）です。終了後に再起動が必要で、`yes`と入力する関門があり、`--all`には決して含まれず、無人で実行するには`--i-understand-deep`が必要です。実行する前に、最新のバックアップを用意してください。

もうひとつの危険は、**残しておきたかったものを削除すること**です。セクションを選ぶ前に、[何が削除されるか](/before-you-run/what-gets-deleted)を読み、[`--dry-run`](/before-you-run/dry-run)でプレビューしてください。

### クリーンアップを取り消せますか？ {#can-i-undo-a-cleanup}

いいえ。`macleanup --undo`も、復元ポイントも、取り消し用の記録もありません。

一部だけの例外が3つあります。セクション12、21、24は項目を**ゴミ箱**に移動するので、空にするまでは元に戻せます。直接削除したものにはバックアップが必要です。Time Machineを設定してあればローカルスナップショットが役立つこともありますが、別に取ったバックアップではありません。

```bash
tmutil snapshot
```

### `--all --yes`を無人で実行しても安全ですか？ {#is-it-safe-to-run---all---yes-unattended}

安全セットに深いセクションは含まれませんが、自動の削除に危険がまったくないことはありません。まったく同じコマンドを`--dry-run`でプレビューし、最新のバックアップを用意してください。`--all`が選ぶセクションは`0, 3, 5, 7, 8, 9, 15, 18, 22, 26`で、`--yes`を付けても深いセクションは**決して**実行しません。

`--profile … --yes`には、もっと注意してください。`dev`と`deep`のプロファイルには、完全に削除することがあるセクションが含まれます。`minimal`はゴミ箱に触れません。[プロファイル](/reference/profiles)をご覧ください。

### 書類や写真を削除しますか？ {#will-it-delete-my-documents-or-photos}

それを目的とした処理はなく、書類のパスを並べたリストもありません。ただし、次のセクションは個人のデータに届くことがあります。

- **セクション24**は、サイズが基準以上で、atimeとmtimeの両方が日数の基準より古いファイルを候補にします。初期値は1 GBと100日で、一致したものは直接削除されず、**ゴミ箱**に入ります。
- **セクション23**は、スキャンするフォルダの中のビルドディレクトリを削除します。`dist`や`vendor`という名前そのもののフォルダに書類を入れているなら、`--exclude-path`で保護してください。
- **セクション12**は、アプリのサポートデータを残存データと判断することがあります。ゴミ箱に移動する前に、一覧を確かめてください。
- **セクション21**は、アプリと既知の関連データをゴミ箱に移動します。アプリのコンテナにある書類は、先に書き出してください。
- **セクション4**は、データベースの入ったDockerボリュームを削除することがありますが、対話式モードで別に`yes`と入力した場合だけです。

ほかのセクションは、ドキュメントに書かれたパスと確認に従って動きます。[完全な一覧](/before-you-run/what-gets-deleted)をご覧ください。

### ブラウザのパスワードや履歴を削除しますか？ {#does-it-delete-my-browser-passwords-or-history}

いいえ。セクション19が消去するのは**キャッシュのサブディレクトリだけ**です。`Cache`、`Code Cache`、`GPUCache`、サービスワーカーのキャッシュが対象です。プロファイルのデータ、履歴、保存したログイン情報、ブックマーク、拡張機能はそのまま残ります。パスワードマネージャ（1Password、Bitwarden、KeePassXC）のキャッシュは、セクション5の残すものの一覧に入っています。

セッションのデータがキャッシュにあることもあるので、最初のページの読み込みが遅くなったり、一部のサイトからサインアウトされたりすることがあります。

### 2つの条件のルールとは何ですか？ {#what-is-the-two-condition-rule}

セクション12、21、23、24では、次の**両方**が成り立つ項目だけが対象になります。そのセクションの確認で現在の使用が見つからず、**しかも**そのセクションの日数の基準を満たしていることです。セクション12と23は`--idle-days`、21は`--threshold`、24は`--large-file-days`を使います。初期値はどれも100日です。セクション12、23、24はアクセス日時と更新日時を調べ、21はアプリを最後に使ったことを示す情報を使います。

アクセス日時も数えるので、エディタが補完のために読む`node_modules`は残り、毎月使うGradleの配布物も残ります。詳しくは：[安全の仕組み](/before-you-run/safety-model#the-two-condition-rule)。

## 動作 {#behaviour}

### セクションが何も見つけなかったのはなぜですか？ {#why-did-a-section-find-nothing}

たいていは、日数の絞り込みが役目を果たした結果です。`atime`も数えるので、最近開いただけのファイルは対象になりません。よくある3つの原因と直し方は、[トラブルシューティング](/troubleshooting#a-section-finds-nothing)をご覧ください。

### `--all`がこんなに多くをスキップするのはなぜですか？ {#why-does---all-skip-so-much}

「すべて」とは「安全なものすべて」という意味だからです。内容は、キャッシュ、ログ、一時ファイル、レポートです。ゴミ箱を空にする、スナップショットを削除する、アプリをアンインストールする、`/private/var/folders`を消去するといったセクションは、習慣で実行した`--all --yes`が事故にならないように、意図して外してあります。

### `brew autoremove`が初期設定でオフなのはなぜですか？ {#why-is-brew-autoremove-off-by-default}

依存関係としてインストールされ、いまは不要とみなされたformulaをアンインストールすることがあるからです。実際には`node`、`python`、`openssl`が対象になり、それをもとにしたグローバルなツールが、気付かないうちにすべて壊れます。4.3.1からは、`--brew-autoremove`で自分で有効にするものになりました。[復元](/recovery)をご覧ください。

### 自分のセクションを追加できますか？ {#can-i-add-my-own-section}

はい。MITライセンスなので、フォークし、編集し、変更を再配布できます。本体に欲しい機能があれば、使いみちを説明するissueかPRを開いてください。

### LinuxやWindowsで動きますか？ {#does-it-work-on-linux-or-windows}

いいえ。移植の予定もありません。スクリプトはmacOS固有のパスを読み、`tmutil`、`xcrun`、`dscacheutil`、`mDNSResponder`、`launchctl`、`osascript`を呼び出します。Darwin以外のプラットフォームでは、予測できないことをするかわりに、起動を拒否します。

## プライバシーと信頼 {#privacy-and-trust}

### 利用状況のデータを集めていますか？ {#do-you-collect-any-telemetry}

まったく集めていません。このスクリプトは、**初期設定ではネットワーク通信を行いません**。Nodeのランチャーはbashを起動するだけです。アクセス解析も、クラッシュ報告も、開発元への送信もありません。ログとレポートは、お使いのMacの`~/.macleanup/`に残ります。

ただひとつの例外は、自分で有効にするものです。`--check-update`は、バージョン番号を比べるために`https://registry.npmjs.org/macleanup/latest`へ認証なしの`GET`を1回だけ送ります。クリーンアップのパスやレポートは送りません。npmには、IPアドレスなど通常のリクエスト情報が届きます。

`--feedback`と`--report-issue`は、メールアプリか、入力済みのGitHubのissueを開きます。内容を確かめて送るのは**ご自身**です。自動では何も送信されません。

### `npx macleanup`は実際には何を実行しますか？ {#what-does-npx-macleanup-actually-run}

npmが公開済みのパッケージをキャッシュにダウンロードし、`bin/macleanup.js`を実行します。これは、同梱された`macleanup.sh`を`bash`で起動する小さなNodeのランチャーです。そのあと、npmがキャッシュを回収します。

ログとレポートは`~/.macleanup/`に書き込まれ、**キャッシュの中に入ることはない**ので、残ります。

### 実行する前にソースを読めますか？ {#can-i-read-the-source-before-running-it}

はい、ぜひ読んでください。ツールのすべては2つのファイルです。`macleanup.sh`（素のbash）と`bin/macleanup.js`（短いNodeのランチャー）です。ビルドの手順も、圧縮も、同梱されたバイナリもありません。

```bash
git clone https://github.com/aoneahsan/macleanup.git
cd macleanup && less macleanup.sh
```

### `brew install`ではなく1つのファイルなのはなぜですか？ {#why-one-file-instead-of-brew-install}

1つのファイルなら、curlをbashに渡すことも、署名鍵を心配することも、Homebrewのtapを信頼することも要らず、実行する前に全行を読めます。`~/bin/`に置けば、それで終わりです。

### オープンソースですか？ {#is-it-open-source}

はい、**MITライセンス**です。著作権表示とライセンス表示を残すかぎり、使用、複製、改変、結合、公開、配布、サブライセンス、販売ができます。**現状のまま、無保証で**提供され、使用によって生じたデータの消失について、作者は**責任を負いません**。

### セキュリティの問題はどこに報告すればよいですか？ {#where-do-i-report-a-security-issue}

公開のissueではなく、**aoneahsan@gmail.com**へ非公開でご連絡ください。パスの不正な参照、意図しない`rm -rf`、データが漏れる可能性は、どれも対象です。

## 実用 {#practical}

### どれくらい容量が空きますか？ {#how-much-space-will-it-free}

前もって知ることはできず、ここに具体的な数字を書けば作り話になります。お使いのMacで確かめてください。

```bash
macleanup --dry-run --all          # 空くはずの容量を見積もる
macleanup --profile audit          # 容量が実際にどこへ行ったかを報告する
```

何年分ものXcodeのDerivedDataや、何十もの古い`node_modules`があるMacほど、多くの容量が戻る傾向があります。新しいMacでは、ほとんど変わらないこともあります。

### どれくらいの頻度で実行すればよいですか？ {#how-often-should-i-run-it}

このツールに決まった周期は要りません。うまくいく一例は次のとおりです。

| 頻度 | コマンド |
|---|---|
| 毎週 | `macleanup --profile minimal --yes` |
| 毎月 | `macleanup --profile dev --dry-run`のあと、問題なさそうなものを実行 |
| 容量が少なくなったとき | `macleanup --profile audit`を実行し、レポートを読んでから決める |

もっと頻繁に実行すると、100日という初期値に当てはまるものはほとんどなくなります。`~/.macleanuprc`で小さくしてください。[設定](/reference/configuration)をご覧ください。

### cronやlaunchdから実行できますか？ {#can-i-run-it-from-cron-or-launchd}

はい。先に`--dry-run`でコマンドを確かめ、確かめたとおりの形で自動化してください。

```bash
macleanup --all --yes --quiet --notify
```

`--json`を付けると、CI向けに機械で読める概要が得られます。[レシピ](/recipes)をご覧ください。

### macleanupを完全に削除するには？ {#how-do-i-remove-macleanup-completely}

```bash
macleanup --uninstall-data      # ~/.macleanupを削除する（先に確認あり）
npm uninstall -g macleanup        # コマンドを削除する
```

順番が大切です。先にパッケージをアンインストールするとデータディレクトリが残り、手で削除することになります。

### どのコマンド名を使えばよいですか？ {#which-command-name-should-i-use}

`macleanup`です。npmパッケージは`macleanup`というコマンドを1つインストールします。`npx macleanup`と`./macleanup.sh`も、同じスクリプトを同じフラグで実行します。5.0.0より前は、パッケージが2つ目のコマンド名もインストールしていましたが、5.0.0で廃止しました。[5.0へのアップグレード](./getting-started/upgrading-to-5.md)をご覧ください。

### 最新バージョンかどうかを知るには？ {#how-do-i-know-i-am-on-the-latest-version}

```bash
macleanup --version
macleanup --check-update
```

## 次に読むページ {#next}

- [何が削除されるか](/before-you-run/what-gets-deleted)：完全な一覧。
- [トラブルシューティング](/troubleshooting)：症状と直し方。
- [CLIリファレンス](/reference/cli)：すべてのフラグ。
