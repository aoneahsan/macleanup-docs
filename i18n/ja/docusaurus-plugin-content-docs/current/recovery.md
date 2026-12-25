---
title: "macleanupの実行後にファイルを取り戻す"
description: "クリーンアップが必要なものを削除してしまったときにすること。v4.3.0のセクション23の不具合で壊れたグローバルな開発ツールを復旧する、正確なコマンドも載せています。"
topics: [recovery, incident, restore, 4.3.0, safety]
sidebar_position: 2
sidebar_label: "復元"
keywords: [macleanup broke my tools, restore bun pnpm after cleanup, macleanup 4.3.0 bug, brew autoremove undo]
---

# 復元

**macleanupに取り消しはありません。** 備わっている二度目の機会はゴミ箱だけで、対象はセクション12、21、24に限られます。ほかはすべて、バックアップから復元するか、インストールし直すことになります。

このページでは、まず一般的な復元の手段を説明し、次に、セクション23に安全の歯止めが付くきっかけとなったv4.3.0の出来事を説明します。

## まず：ゴミ箱を確かめる {#first-check-the-trash}

セクション12（アプリの残存データ）、21（アプリのアンインストール）、24（大きくて古いファイル）は、項目を削除せずに**移動**します。同じセッションのセクション10も含めて、まだゴミ箱を空にしていなければ、ゴミ箱を開いて元に戻してください。

```bash
open ~/.Trash
```

Finderで項目を右クリックし、**戻す**を選ぶと、元の場所に戻ります。

:::warning[Finderの許可が大切です]
ゴミ箱を空にすると、元に戻せなくなります。macOSがFinderのオートメーションを拒否した場合、セクション12、21、24は対象の項目を元の場所に残して警告します。直接削除に切り替えることはありません。[トラブルシューティング](/troubleshooting)をご覧ください。
:::

## 次に：スナップショットを確かめる {#then-check-your-snapshots}

実行の前にスナップショットを取ってあれば、中を見られます。このドキュメントが何度も勧めているのは、そのためです。

```bash
tmutil listlocalsnapshots /
```

Time Machineの画面から復元するか、スナップショットをマウントしてファイルをひとつずつコピーしてください。

セクション11を実行した場合、ローカルスナップショットは削除されていて、この手段は使えません。

## 本当に取り戻せないもの {#what-is-genuinely-unrecoverable}

正直に書きます。早く知っておけば、存在しない方法を探す時間を使わずに済むからです。

| 削除したもの | 取り戻せるか |
|---|---|
| セクション10。空にしたゴミ箱 | いいえ。バックアップからだけです |
| セクション11。Time Machineのローカルスナップショット | いいえ |
| セクション14。`/private/var/folders` | いいえ。もともと一時的なものです。再起動してください |
| セクション16。iOSデバイスのバックアップ | いいえ。デバイスがまだ手元にあれば、もう一度バックアップを取ってください |
| セクション17。Xcodeのアーカイブ | いいえ。配布済みのビルドのクラッシュは、もうシンボル化できません |
| セクション23。ビルドディレクトリ | インストールし直す場合だけ。それもロックファイルが解決できるあいだだけです |
| セクション1～9、19、27。キャッシュとログ | 取り戻すものはありません。作り直されます |

## v4.3.0のセクション23の出来事 {#the-430-incident}

**v4.3.0には、グローバルにインストールした開発ツールを壊す不具合がありました。** セクション23が、ツールチェーンを管理するディレクトリ（`~/.bun`、`~/.pnpm-store`、`~/.local/share/pnpm`、`~/.npm-packages`、`~/.volta`）に入り、その中の`node_modules`のような形のフォルダを削除することがありました。

**4.3.1で修正しました。** `CRITICAL_HOME_DIRS`のリストにより、セクション23はタイムスタンプに関係なくこれらのパスに入ることを拒否します。さらに、黙って`$HOME`に切り替える動作をなくし、ホームディレクトリ全体をスキャンするかわりに、エラーで終了して`--scan-roots`を求めるようにしました。

影響を受けたのは、4.3.0を`--scan-roots $HOME`付きで実行した場合、または4.3.0が自分で`$HOME`に切り替えた場合で、そのあとグローバルなツールが動かなくなったときです。

### よく使われるツールチェーンの復旧 {#restoring-the-common-toolchains}

```bash
# bun：curlの1行できれいに入れ直せる
curl -fsSL https://bun.sh/install | bash

# pnpm：corepackはNode 16以降に付属しているので、追加のインストールは不要
corepack enable
corepack prepare pnpm@latest --activate
# そのあと、グローバルのpnpmパッケージを入れ直す。例：
pnpm add -g typescript ts-node prettier eslint

# yarn：同じくcorepackを使う
corepack prepare yarn@stable --activate

# nvm + Node：~/.nvmが残っていれば、読み込み直すだけ
source "$HOME/.nvm/nvm.sh"
nvm use --lts

# グローバルのnpmパッケージ：最近のnpm-shrinkwrapがあれば
# それで入れ直す。なければ、手で書き出す
npm install -g typescript prettier serve

# Volta、asdf、fnm、Deno、rbenv、pyenv、rustup：それぞれのインストーラをもう一度実行する
curl https://get.volta.sh | bash
curl https://raw.githubusercontent.com/asdf-vm/asdf/master/bin/install | sh
curl -fsSL https://fnm.vercel.app/install | bash
curl -fsSL https://deno.land/install.sh | sh
```

### `brew autoremove`がformulaをアンインストールしたとき {#if-brew-autoremove-uninstalled-a-formula}

4.3.0を`--all`モードで実行し、ツールの依存関係のひとつが「もう不要」と判断されたときに起きました。実際には`node`、`python`、`openssl`で、それをもとに作られたものがすべて、気付かないうちに壊れます。

```bash
brew log                                    # 最近アンインストールされたformula
brew install node python openssl            # まだ必要なものを入れ直す
```

**`brew autoremove`は4.3.1から任意の機能です。** 使うには、[`--brew-autoremove`](/reference/cli#brew-autoremove)を付けて自分で有効にします。初期の流れには含まれません。

### 4.3.0に限らず大切な理由 {#why-this-matters-beyond-430}

この出来事は、このドキュメントが繰り返し勧めている習慣の、いちばん強い実例です。

- **どの本実行の前にも、`--dry-run`でプレビューする。** 問題のパスは、プレビューで見えていたはずです。
- **セクション23には`--scan-roots`をはっきり指定する。** コードのある場所を、スキャンするセクションに推測させないでください。
- **進行中の作業は`--exclude-path`で保護する。** 繰り返し指定でき、必要なのはフラグ1つだけです。

## プロジェクトの依存関係が削除されたとき {#if-a-projects-dependencies-were-removed}

セクション23が削除するのはビルドディレクトリで、ソースではありません。コードとロックファイルは無事なので、インストールし直してください。

```bash
cd ~/path/to/project
npm ci            # または：yarn install --immutable / pnpm install --frozen-lockfile
```

これが使えるのは、ロックファイルが解決でき、レジストリにそのバージョンが残っているあいだです。アクセスできなくなった非公開レジストリや、取り下げられたバージョンは戻りません。セクション23を[何が削除されるか](/before-you-run/what-gets-deleted)で完全削除に分類しているのは、まさにそのためです。

## 次を防ぐために {#preventing-the-next-one}

```bash
# 大きな実行の前にスナップショットを取る
tmutil snapshot

# いつでも、すべてをプレビューする
macleanup --profile deep --dry-run

# スキャンするフォルダをはっきり指定し、使っているものを保護する
macleanup --only 23 \
  --scan-roots "$HOME/Code:$HOME/repos" \
  --exclude-path "$HOME/Code/active-client" --dry-run

# ~/.macleanuprcの基準は控えめにしておく
```

## データが失われる不具合を報告する {#reporting-a-data-loss-bug}

macleanupが削除すべきでないものを削除したなら、ぜひ報告してください。`CRITICAL_HOME_DIRS`のリストがあるのは、まさにそうした報告があったからです。

```bash
macleanup --report-issue
```

パスの不正な参照、意図しない`rm -rf`、データが漏れる可能性など、セキュリティに関わることは、公開のissueを作らずに、**aoneahsan@gmail.com**へ非公開でメールしてください。

## 次に読むページ {#next}

- [トラブルシューティング](/troubleshooting)：データの消失以外の問題の、症状と直し方。
- [安全の仕組み](/before-you-run/safety-model)：この出来事のあとで加えた歯止め。
- [何が削除されるか](/before-you-run/what-gets-deleted)：元に戻せるものと、戻せないもの。
