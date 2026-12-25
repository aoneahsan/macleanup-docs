---
title: "macleanup 5.0へのアップグレード"
description: "macleanup 5.0.0は、どこでもひとつの名前を使います。コマンド、データフォルダ、設定ファイル、変数の変更点と、最初の5.xの実行がすることをまとめました。"
topics: [upgrade, migration, installation, configuration]
sidebar_position: 3
sidebar_label: "5.0へのアップグレード"
keywords: [macleanup 5.0.0, upgrade macleanup, macleanup command renamed, macleanuprc, MACLEANUP_LOGS_DIR]
---

# 5.0へのアップグレード

**macleanup 5.0.0は、コマンド、スクリプト、データフォルダ、設定ファイル、環境変数のすべてにひとつの名前を使います。** `macleanup`または`npx macleanup`で実行してください。最初の5.xの実行が以前のログとレポートをコピーするので、ほとんどのアップグレードに手作業は要りません。

## 変わったこと {#what-changed}

| 5.0.0より前 | 5.0.0から | 古い名前の扱い |
|---|---|---|
| `mac-cleanup`コマンド | `macleanup`コマンド | 廃止。スクリプトとシェルのエイリアスは、`macleanup`を呼び出すように直してください。 |
| `mac-cleanup.sh` | `macleanup.sh` | パッケージとリポジトリで名前を変更しました。 |
| `~/.mac-cleanup/` | `~/.macleanup/` | 最初の5.xの実行で一度だけコピーします。元のフォルダはそのまま残ります。 |
| `~/.mac-cleanuprc` | `~/.macleanuprc` | 新しいファイルがないときは、注意を表示したうえで引き続き読みます。 |
| `MAC_CLEANUP_LOGS_DIR`、`MAC_CLEANUP_REPORTS_DIR`、`MAC_CLEANUP_RC` | `MACLEANUP_LOGS_DIR`、`MACLEANUP_REPORTS_DIR`、`MACLEANUP_RC` | 新しい変数が設定されていないときは、5.xのあいだ、注意を表示したうえで引き続き読みます。 |
| 日ごとのログ`mac-cleanup-YYYY-MM-DD.log` | `macleanup-YYYY-MM-DD.log` | 新しいログは新しい名前を使います。コピーしたログの名前は変わりません。 |

## 最初の5.xの実行がすること {#what-the-first-5x-run-does}

`~/.mac-cleanup/`があって`~/.macleanup/`がないとき、macleanupはフォルダ全体を`~/.macleanup/`にコピーし、その中に`.migrated-from-4x`という目印を書き込みます。元のフォルダを移動したり削除したりすることはありません。そのあと、`--stats`と`--prune-history`は新しいフォルダを読みます。

```text
[NOTE] Copied /Users/you/.mac-cleanup to /Users/you/.macleanup. The old folder was left in place; remove it when you no longer need it.
```

ディスクがいっぱいなどの理由でコピーに失敗した場合、macleanupはそのことを伝え、以前のログとレポートは元の場所に残ります。

## アップグレードの仕上げ {#finish-the-upgrade}

1. 古いコマンドを呼び出しているスクリプト、エイリアス、スケジュールされたジョブを更新してください。

   ```bash
   macleanup --version   # macleanup 5.0.0
   ```

2. 設定ファイルがある場合は、名前を変更してください。

   ```bash
   mv ~/.mac-cleanuprc ~/.macleanuprc
   ```

3. シェルのプロファイルにある`MAC_CLEANUP_*`の変数は、`MACLEANUP_*`に名前を変更してください。
4. 古いログとレポートが要らなくなったら、古いフォルダはご自身で削除してください。これは完全削除なので、先にコピーを確かめてください。

   ```bash
   ls ~/.macleanup/reports
   rm -rf ~/.mac-cleanup
   ```

古い名前を使うものがなくなれば、`[NOTE]`の行は表示されなくなります。
