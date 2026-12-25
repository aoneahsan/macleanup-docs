---
title: "macleanup 5.0 پر اپ گریڈ"
description: "macleanup 5.0.0 ہر جگہ ایک ہی نام استعمال کرتا ہے: کمانڈ، ڈیٹا فولڈر، کنفگ فائل اور ویری ایبل میں کیا بدلا، اور 5.x کا پہلا رن کیا کرتا ہے۔"
topics: [upgrade, migration, installation, configuration]
sidebar_position: 3
sidebar_label: "5.0 پر اپ گریڈ"
keywords: [macleanup 5.0.0, upgrade macleanup, macleanup command renamed, macleanuprc, MACLEANUP_LOGS_DIR]
---

# 5.0 پر اپ گریڈ

**macleanup 5.0.0 میں ہر چیز کا ایک ہی نام ہے: کمانڈ، اسکرپٹ، ڈیٹا فولڈر، کنفگ فائل اور انوائرنمنٹ ویری ایبل۔** اسے `macleanup` یا `npx macleanup` سے چلائیں۔ زیادہ تر اپ گریڈ میں ہاتھ سے کچھ نہیں کرنا پڑتا، کیونکہ 5.x کا پہلا رن پرانے لاگ اور رپورٹیں کاپی کر لیتا ہے۔

## کیا بدلا {#what-changed}

| 5.0.0 سے پہلے | 5.0.0 سے | پرانے نام کا کیا ہوتا ہے |
|---|---|---|
| `mac-cleanup` کمانڈ | `macleanup` کمانڈ | ہٹا دی گئی۔ اسکرپٹ اور شیل کے عرف میں `macleanup` لکھ دیں۔ |
| `mac-cleanup.sh` | `macleanup.sh` | پیکیج اور ریپوزٹری میں نام بدل دیا گیا۔ |
| `~/.mac-cleanup/` | `~/.macleanup/` | 5.x کے پہلے رن پر ایک بار کاپی ہوتا ہے۔ اصل فولڈر وہیں رہتا ہے۔ |
| `~/.mac-cleanuprc` | `~/.macleanuprc` | نئی فائل نہ ہو تو اب بھی پڑھی جاتی ہے، ایک نوٹ کے ساتھ۔ |
| `MAC_CLEANUP_LOGS_DIR`، `MAC_CLEANUP_REPORTS_DIR`، `MAC_CLEANUP_RC` | `MACLEANUP_LOGS_DIR`، `MACLEANUP_REPORTS_DIR`، `MACLEANUP_RC` | نیا ویری ایبل سیٹ نہ ہو تو 5.x میں اب بھی پڑھے جاتے ہیں، ایک نوٹ کے ساتھ۔ |
| روز کا لاگ `mac-cleanup-YYYY-MM-DD.log` | `macleanup-YYYY-MM-DD.log` | نئے لاگ نئے نام سے بنتے ہیں۔ کاپی کیے گئے لاگ کا نام وہی رہتا ہے۔ |

## 5.x کا پہلا رن کیا کرتا ہے {#what-the-first-5x-run-does}

جب `~/.mac-cleanup/` موجود ہو اور `~/.macleanup/` نہ ہو، تو macleanup پورا فولڈر `~/.macleanup/` میں کاپی کرتا ہے اور اس کے اندر `.migrated-from-4x` نام کی نشانی لکھتا ہے۔ اصل فولڈر کو وہ نہ کبھی منتقل کرتا ہے نہ حذف۔ اس کے بعد `--stats` اور `--prune-history` نیا فولڈر پڑھتے ہیں۔

```text
[NOTE] Copied /Users/you/.mac-cleanup to /Users/you/.macleanup. The old folder was left in place; remove it when you no longer need it.
```

اگر کاپی ناکام ہو، مثلاً ڈسک بھری ہونے کی وجہ سے، تو macleanup یہ بتا دیتا ہے اور پرانے لاگ اور رپورٹیں جہاں تھیں وہیں رہتی ہیں۔

## اپ گریڈ مکمل کریں {#finish-the-upgrade}

1. جو اسکرپٹ، عرف یا شیڈول کی ہوئی جاب پرانی کمانڈ چلاتی ہے، اسے بدل دیں:

   ```bash
   macleanup --version   # macleanup 5.0.0
   ```

2. کنفگ فائل ہو تو اس کا نام بدلیں:

   ```bash
   mv ~/.mac-cleanuprc ~/.macleanuprc
   ```

3. شیل پروفائل میں `MAC_CLEANUP_*` والے ہر ویری ایبل کا نام `MACLEANUP_*` کر دیں۔
4. جب پرانے لاگ اور رپورٹوں کی ضرورت نہ رہے، تو پرانا فولڈر خود ہٹا دیں۔ یہ ہمیشہ کے لیے حذف ہے، اس لیے پہلے کاپی دیکھ لیں:

   ```bash
   ls ~/.macleanup/reports
   rm -rf ~/.mac-cleanup
   ```

جب کوئی چیز پرانا نام استعمال نہ کر رہی ہو تو `[NOTE]` والی سطریں آنا بند ہو جاتی ہیں۔
