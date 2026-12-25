---
title: "macleanupの設定：ファイルと変数"
description: "macleanupの初期値を~/.macleanuprcに一度だけ設定し、環境変数でログとレポートの保存先を変え、両者の優先順位を理解します。"
topics: [reference, configuration, config-file, environment]
sidebar_position: 4
sidebar_label: "設定"
keywords: [macleanuprc, macleanup config file, MACLEANUP_LOGS_DIR, macleanup defaults]
---

# 設定

**macleanupは、設定ファイルと2つの環境変数から初期値を読みます。コマンドラインで明示したフラグが常に優先されます。** ここで変わるのは、セクションの動作ではありません。セクションが判断に使う数値と、生成物の書き込み先が変わります。

## 優先順位 {#precedence}

```
CLI flag  >  environment variable  >  ~/.macleanuprc  >  built-in default
```

設定ファイルはコマンドラインより**先に**読まれるので、入力したフラグが常に上書きします。

## 設定ファイル {#the-config-file}

初期の場所は`~/.macleanuprc`、または`$MACLEANUP_RC`が指す場所です。

```ini
# ~/.macleanuprc
# #で始まる行はコメントです。空行は無視されます。

cache-age-days = 60
idle-days = 120
large-file-size-gb = 2
notify = true
```

### 使えるキー {#recognised-keys}

| キー | 型 | 対応するフラグ |
|---|---|---|
| `cache-age-days` | 整数 | [`--cache-age-days`](/reference/cli#cache-age-days) |
| `idle-days` | 整数 | [`--idle-days`](/reference/cli#idle-days) |
| `threshold` | 整数 | [`--threshold`](/reference/cli#threshold) |
| `stale-build-days` | 整数 | [`--stale-build-days`](/reference/cli#stale-build-days) |
| `large-file-days` | 整数 | [`--large-file-days`](/reference/cli#large-file-days) |
| `large-file-size-gb` | 整数 | [`--large-file-size-gb`](/reference/cli#large-file-size-gb) |
| `scan-roots` | 文字列 | [`--scan-roots`](/reference/cli#scan-roots) |
| `quiet` | `1` / `true` | [`--quiet`](/reference/cli#quiet) |
| `notify` | `1` / `true` | [`--notify`](/reference/cli#notify) |
| `brew-autoremove` | `1` / `true` | [`--brew-autoremove`](/reference/cli#brew-autoremove) |

ほかのキーは無視されます。

### ファイルの読み取り方 {#how-the-file-is-parsed}

削除を行うツールに影響するファイルなので、知っておく価値があります。

- `read`で読み取り、**読み込んで実行することも、`eval`することも決してありません**。ファイルにシェルのコマンドがあっても実行されません。
- 有効になるのは、上の許可されたキーだけです。
- 形の正しくない行は、警告を出してスキップします。余計な1行のせいでツールが使えなくなることはありません。

### このファイルにできないこと {#what-the-file-cannot-do}

`--dry-run`、`--yes`、`--i-understand-deep`、`--only`、`--all`、`--profile`に対応するキーはありません。**どのセクションを実行するか、確認が済んだとみなすかは、常にコマンドラインではっきり決めることです。** これは意図した設計です。設定ファイルが、プレビューを削除に変えられてはなりません。

## 環境変数 {#environment-variables}

| 変数 | 対応するフラグ |
|---|---|
| `MACLEANUP_LOGS_DIR` | [`--logs-dir`](/reference/cli#logs-dir) |
| `MACLEANUP_REPORTS_DIR` | [`--reports-dir`](/reference/cli#reports-dir) |
| `MACLEANUP_RC` | 設定ファイルのパス（初期値は`~/.macleanuprc`） |

```bash
export MACLEANUP_LOGS_DIR=/var/log/macleanup
export MACLEANUP_REPORTS_DIR=/var/log/macleanup/reports
```

両方が設定されている場合は、CLIのフラグが優先されます。

## 役に立つ設定 {#useful-configurations}

### 慎重な初期値 {#a-cautious-default}

本当に古いものだけが対象になるように基準を上げ、プロジェクトのフォルダをスキャンするセクションから外します。

```ini
# ~/.macleanuprc
cache-age-days = 180
idle-days = 365
large-file-size-gb = 5
scan-roots = /Users/you/Code:/Users/you/Projects
```

### 頻繁に片付ける場合の初期値 {#a-frequent-cleaner-default}

毎週片付けるなら、100日という初期値に当てはまるものはほとんどありません。

```ini
# ~/.macleanuprc
cache-age-days = 30
idle-days = 60
stale-build-days = 45
notify = true
```

### プロジェクトごとの設定 {#a-per-project-config}

`MACLEANUP_RC`を使うと、ホームディレクトリに触れずに、リポジトリに専用の設定を持たせられます。

```bash
MACLEANUP_RC=./tools/macleanup.rc macleanup --only 23 --dry-run
```

## 何が有効になっているかを確かめる {#verify-what-is-in-effect}

`--help`は、**実行時の設定から読み込んだ初期値を反映した**ヘルプを表示します。ファイルが読み込まれたかを確かめるいちばん早い方法です。

```bash
macleanup --help
```

値がおかしいときは、シェルの環境に、思わぬ場所を指す`MACLEANUP_RC`がないかを確かめてください。

```bash
echo "${MACLEANUP_RC:-~/.macleanuprc}"
```

## 次に読むページ {#next}

- [CLIリファレンス](/reference/cli)：これらのキーに対応するすべてのフラグ。
- [レポートとログ](/reference/reports-and-logs)：それぞれのディレクトリにあるもの。
- [レシピ](/recipes)：設定とフラグを組み合わせたコマンド。
