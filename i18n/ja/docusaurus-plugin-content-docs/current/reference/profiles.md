---
title: "プロファイル：macleanupのセクションのまとまり"
description: "macleanupの5つのプロファイル、dev、minimal、cache-only、deep、auditについて、何を実行するか、いつ使うか、どれがファイルを完全に削除するかをまとめました。"
topics: [reference, profiles, presets, cli]
sidebar_position: 3
sidebar_label: "プロファイル"
keywords: [macleanup profiles, macleanup dev profile, macleanup audit profile, mac cleanup preset]
---

# プロファイル

**プロファイルは、セクション番号に名前を付けたまとまりです。** よくある作業を、番号のリストではなくフラグ1つで実行できます。`--profile NAME`で選び、`--exclude`で一部を除きます。

```bash
macleanup --profile dev --dry-run
macleanup --profile deep --exclude 14,17 --yes
```

## 5つのプロファイル {#the-five-profiles}

| プロファイル | セクション | 完全に削除するか | 使いどころ |
|---|---|:-:|---|
| `audit` | `0, 12, 18, 21, 25, 26` | 同意した場合だけ、ゴミ箱への移動と起動項目の削除 | 何かを決める前に、ディスクの容量がどこへ行ったかを知る |
| `dev` | `1, 2, 3, 4, 23` | ⚠️ はい。セクション23 | 開発ツールのキャッシュと古い`node_modules`の容量を取り戻す |
| `minimal` | `5, 7, 8, 9` | いいえ | ゴミ箱に触れない、毎週の手早い片付け |
| `cache-only` | `3, 5, 6, 7, 9, 19` | ログとキャッシュを直接削除 | キャッシュとログの層 |
| `deep` | `0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 17, 19, 23, 26` | ⚠️ はい。セクション17と23 | 毎月の大がかりなクリーンアップ |

:::warning[「プロファイル」は「安全」という意味ではありません]
5つのうち2つには、完全に削除するセクションが含まれます。どのプロファイルも、`--yes`を付けて実行する前に`--dry-run`で実行してください。
:::

## `audit`：見るだけで、触らない {#audit--look-dont-touch}

```bash
macleanup --profile audit
```

セクション`0, 12, 18, 21, 25, 26`：システムの状態、アプリの残存データ、大きいファイル、使っていないアプリ、LaunchAgentsの調査、ディスク使用量のレポートです。日付入りの`.txt`ファイルを`~/.macleanup/reports/`に書き込みます。

セクション0、18、26はレポートだけです。セクション**12と21は、同意するとデータをゴミ箱に移動することがあります**。セクション25は、選んだ起動項目を完全に削除することがあります。一括モードでは、`--yes`と`--i-understand-deep`の両方がないかぎりレポートだけにとどまり、この組み合わせは候補をすべて削除します。セクション21も、無人で実行するには両方のフラグが必要です。

見るだけで終わることを確実にしたいときは、`--dry-run`を付けてください。

```bash
macleanup --profile audit --dry-run
```

インストールしたあと、最初に実行するコマンドとしていちばん向いています。

## `dev`：開発で使った容量を取り戻す {#dev--reclaim-developer-space}

```bash
macleanup --profile dev --dry-run
```

セクション`1, 2, 3, 4, 23`：Xcode、Gradle/Android、パッケージマネージャ、Docker、古いビルドの生成物です。

最初の3つは、開発ツールのキャッシュを対象にします。セクション4には、対話式でDockerボリュームを削除する操作もあり、データベースのデータを完全に削除することがあります。一括モードでは、この操作は出てきません。**セクション23は、`--stale-build-days`日のあいだ触れられていないビルドディレクトリを完全に削除します。** `node_modules`、`vendor`、`dist`、`.next`、`target`、`Pods`が対象です。より厳しい基準と、保護するパスを組み合わせてください。

```bash
macleanup --profile dev --stale-build-days 120 \
  --exclude-path "$HOME/Code/active-client" --dry-run
```

または、セクション23を丸ごと外すと、ビルドディレクトリを削除しない開発環境の手入れになります。対話式モードでは、セクション4がDockerボリュームの削除を任意で提案します。ボリュームが大事なら断ってください。

```bash
macleanup --profile dev --exclude 23 --yes
```

## `minimal`：毎週の片付け {#minimal--the-weekly-sweep}

```bash
macleanup --profile minimal --dry-run
```

セクション`5, 7, 8, 9`：ユーザーキャッシュ、ログ、最上位にある古い一時ファイル、アップデートのキャッシュです。このプロファイルはゴミ箱を空にしません。セクション10は明示して選ぶ必要があり、無人で実行するには`--yes`と`--i-understand-deep`の両方が必要です。

## `cache-only`：キャッシュのすべての層 {#cache-only--every-cache-layer}

```bash
macleanup --profile cache-only --dry-run
```

セクション`3, 5, 6, 7, 9, 19`：パッケージマネージャ、ユーザーキャッシュ、システムキャッシュ（sudo）、ログ、アップデートのキャッシュ、ブラウザのキャッシュです。

このプロファイルの中心はキャッシュとログですが、削除したログや保存されたウインドウの状態は、ほかにないものかもしれません。セクション6にはsudoが必要で、深いセクションの関門もあるため、無人で実行するには`--i-understand-deep`を付けるか、スキップしてください。

```bash
macleanup --profile cache-only --no-sudo --yes
```

実行後は、ブラウザのキャッシュが作り直されるまで、最初のページの読み込みが遅くなります。

## `deep`：毎月の片付け {#deep--the-monthly-clean}

```bash
macleanup --profile deep --dry-run
```

セクション`0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 17, 19, 23, 26`：いちばん範囲の広いまとまりです。

このうち2つは完全に削除します。

- **セクション17**：Xcodeのアーカイブです。すでに配布したビルドのクラッシュをシンボル化するためのdSYMが入っています。
- **セクション23**：古いビルドディレクトリです。

よくある形は、大がかりな片付けから、自分で管理したい2つを除いたものです。

```bash
macleanup --profile deep --exclude 17,23 --yes
```

`deep`という名前から想像されるかもしれませんが、セクション14（`/private/var/folders`）は**含まれません**。セクション14を使えるのはメニューか`--only`だけで、`yes`と入力する必要があります。

## プロファイルとほかのフラグを組み合わせる {#combining-profiles-with-other-flags}

```bash
# セクションを除く
macleanup --profile deep --exclude 14,17

# プロファイルに含まれるセクションの基準を調整する
macleanup --profile dev --cache-age-days 60 --yes

# 深いセクションも含めて、無人で実行する
macleanup --profile deep --yes --i-understand-deep

# sudoが必要なものをすべてスキップする
macleanup --profile cache-only --no-sudo --yes
```

`--exclude`はプロファイルに重ねて適用されます。プロファイルにセクションを*追加*する方法はありません。かわりに、`--only`で番号を明示してください。

## プロファイルを選ぶ {#choosing-a-profile}

```mermaid
flowchart TD
  A["何をしたいですか？"] --> B["容量がどこへ行ったかを知りたいだけ"]
  A --> C["危険なことをせずに容量を空ける"]
  A --> D["開発で使ったディスクを取り戻す"]
  A --> E["定期的な大がかりな片付け"]
  B --> B1["--profile audit --dry-run"]
  C --> C1["--profile cache-only"]
  D --> D1["--profile dev --dry-run<br/>そのあとでセクション23を決める"]
  E --> E1["--profile deep --dry-run<br/>残したいものを--excludeで除く"]
```

## 次に読むページ {#next}

- [28のセクション](/reference/sections)：プロファイルに含まれる各番号がすること。
- [CLIリファレンス](/reference/cli)：`--profile`、`--exclude`、基準のフラグ。
- [レシピ](/recipes)：プロファイルも含む、目的別のコマンド。
