---
title: "macleanup رپورٹیں اور لاگ کہاں لکھتا ہے"
description: "macleanup تاریخ والے سیشن لاگ اور ہر سیکشن کی رپورٹ کہاں لکھتا ہے، ہر ایک میں کیا ہوتا ہے، اور ان کی جگہ کیسے بدلیں، انہیں کیسے بند کریں یا پرانی کیسے کم کریں۔"
topics: [reference, logs, artefacts, output]
sidebar_position: 5
sidebar_label: "رپورٹیں اور لاگ"
keywords: [macleanup logs, macleanup report files, dot macleanup directory, prune-history]
---

# رپورٹیں اور لاگ

**macleanup کا ہر رن تاریخ والا لاگ لکھتا ہے، اور فہرست بنانے والے سیکشن تاریخ والی `.txt` فائل بھی لکھتے ہیں۔** دونوں آپ کے ہوم فولڈر میں ہیں، npx کیش کے اندر کبھی نہیں، اس لیے ہر رن اور اس کے بعد کیش کی صفائی کے بعد بھی موجود رہتے ہیں۔

## فائلیں کہاں ہیں {#where-the-files-live}

```
~/.macleanup/
├── archives/          (5.1.0+, only with --archive-path)
│   └── <date>-<name>.tar.gz
├── logs/
│   └── macleanup-YYYY-MM-DD.log
└── reports/
    ├── orphans-YYYY-MM-DD.txt
    ├── unused-apps-YYYY-MM-DD.txt
    ├── large-files-YYYY-MM-DD.txt
    ├── stale-build-YYYY-MM-DD.txt
    ├── large-stale-YYYY-MM-DD.txt
    ├── launch-audit-YYYY-MM-DD.txt
    └── disk-usage-YYYY-MM-DD.txt
```

```bash
open ~/.macleanup/reports/
```

## ہر فائل میں کیا ہوتا ہے {#what-each-file-holds}

| فائل | کون لکھتا ہے | اس میں کیا ہے |
|---|---|---|
| `orphans-*.txt` | سیکشن 12 | ایپس کا وہ ڈیٹا جس کی اصل ایپ انسٹال نہیں؛ 5.1.0 سے وہ ملتی جلتی چیزیں بھی جنہیں حال میں چھوئے جانے کی وجہ سے چھوڑ دیا گیا، تاکہ آپ دیکھ سکیں |
| `unused-apps-*.txt` | سیکشن 21 | `--threshold` دن سے زیادہ بے کار ایپس |
| `large-files-*.txt` | سیکشن 18 | `$HOME` کے اندر ≥ 500 MB کی ہر فائل، مدت کے فلٹر کے بغیر |
| `stale-build-*.txt` | سیکشن 23 | `--stale-build-days` سے زیادہ مدت سے نہ چھوئے گئے بلڈ فولڈر |
| `large-stale-*.txt` | سیکشن 24 | ≥ `--large-file-size-gb` GB کی فائلیں، `--large-file-days` سے زیادہ بے کار |
| `launch-audit-*.txt` | سیکشن 25 | LaunchAgents اور LaunchDaemons جن کی اصل ایپ نہیں رہی؛ 5.1.0 سے launchd کے دونوں ڈومین، یعنی آپ کے صارف اور سسٹم، میں لوڈ ہوئی Homebrew اور دوسری کمپنیوں کی سروسز بھی |
| `disk-usage-*.txt` | سیکشن 26 | `$HOME` اور `~/Library` کے ہر فولڈر کا استعمال |

یہ فائلیں **ڈرائی رن میں بھی** لکھی جاتی ہیں، اس لیے امیدواروں کی لمبی فہرست دیکھنے کا سب سے آرام دہ طریقہ یہی ہے، Terminal میں اوپر نیچے کرنے سے کہیں بہتر:

```bash
macleanup --only 23 --stale-build-days 90 --dry-run
open ~/.macleanup/reports/
```

سیکشن 12 کی رپورٹ میں چھوڑی گئی چیز کا ہونا اس کا ثبوت نہیں کہ پیچھے کچھ نہیں بچا؛ فہرست خود دیکھیں۔ سیکشن 25 دونوں launchd ڈومین اس لیے پڑھتا ہے کہ ایک ڈومین میں `brew services list`،‏ `none` کہہ سکتا ہے جبکہ root کی کوئی سروس چل رہی ہو۔

[`--archive-path`](/reference/cli#archive-path) کے لکھے آرکائیو میں ترتیبات، سیشن یا کلیدیں ہو سکتی ہیں، اس لیے فولڈر کا موڈ 700 اور ہر فائل کا موڈ 600 ہے۔

## سیشن کا خلاصہ {#session-summary}

5.1.0 سے رن کے آخر کا خلاصہ سیکشنز کو چار طرح گنتا ہے:

| گنتی | مطلب |
|---|---|
| کوشش ہوئی | ہر وہ سیکشن جو رن نے چنا |
| مکمل | وہ سیکشن جنہوں نے اپنا کام پورا کیا |
| چھوڑ دیے گئے | وہ سیکشن جو نہیں چلے، ہر ایک وجہ کے ساتھ، جیسے `--i-understand-deep` کے بغیر رد ہوا گہرا سیکشن |
| ناکام | وہ سیکشن جو ایرر پر رک گئے |

چھوڑا گیا یا ناکام سیکشن کبھی مکمل نہیں گنا جاتا۔

خلاصے میں مقامی APFS اسنیپ شاٹ کی تعداد بھی ہوتی ہے۔ **جب تک macOS وہ اسنیپ شاٹ نہ چھوڑے، حذف ہوئی فائلوں سے شاید ڈسک کی جگہ خالی نہ ہو**، اس لیے خالی جگہ اندازے سے کم بڑھ سکتی ہے۔ Time Machine کے مقامی اسنیپ شاٹ سیکشن 11 سنبھالتا ہے؛ اسے چننے سے پہلے [اس کی تفصیل](/reference/sections#section-11--time-machine-local-snapshots) پڑھیں۔

## بنانے والے کی سطریں {#the-credits-header}

ہر لاگ اور ہر `.txt` کے شروع میں ٹول کا ورژن، مصنف، ریپوزٹری کا URL،‏ npm کا URL، رن کا وقت اور ہوسٹ لکھا ہوتا ہے۔ یوں ہر فائل خود بتاتی ہے کہ وہ کہاں سے آئی، جو تب کام آتا ہے جب مہینوں بعد وہ کسی ٹکٹ میں چپکی ملے اور کسی کو یاد نہ ہو کہ اسے کس نے بنایا۔

## یہ کہاں جائیں، اس کا اختیار {#controlling-where-they-go}

| فلیگ | انوائرنمنٹ ویری ایبل | طے شدہ |
|---|---|---|
| `--logs-dir PATH` | `MACLEANUP_LOGS_DIR` | `~/.macleanup/logs` |
| `--reports-dir PATH` | `MACLEANUP_REPORTS_DIR` | `~/.macleanup/reports` |

```bash
macleanup --logs-dir /tmp/mc --reports-dir /tmp/mc-out --only 18
```

## انہیں بند کرنا {#turning-them-off}

| طے شدہ رویہ | اسے کیسے بدلیں |
|---|---|
| لاگ ہمیشہ رکھے جاتے ہیں، دن میں ایک | `--cleanup-logs-on-finish` ختم ہونے پر **اسی رن کا** لاگ حذف کرتا ہے |
| ہر متعلقہ سیکشن کی `.txt` لکھی جاتی ہے | `--no-reports` سب چھوڑ دیتا ہے؛ سیشن کا لاگ پھر بھی لکھا جاتا ہے |

```bash
macleanup --only 18 --cleanup-logs-on-finish   # ایک بار کا اسکین، پیچھے کچھ نہیں رہتا
macleanup --all --yes --no-reports             # cron کا رن، صرف لاگ
```

لاگ دن کا تقریباً 50 KB ہوتا ہے، اس لیے انہیں رکھنے میں نہ ہونے کے برابر جگہ لگتی ہے۔

## اپنی ہسٹری دیکھنا {#reviewing-your-history}

```bash
macleanup --stats
```

ڈیٹا فولڈر کی جگہ، لاگ کی تعداد اور کل سائز، سب سے پرانا اور سب سے نیا لاگ، `.txt` کی تعداد اور کل سائز، اور آٹھ تازہ ترین فائلیں دکھاتا ہے۔

## پرانی فائلیں کم کرنا {#pruning-old-artefacts}

```bash
macleanup --prune-history 30 --dry-run   # 30 دن والی چھانٹی کا پری ویو
macleanup --prune-history 30             # واقعی کم کریں
macleanup --prune-history                # طے شدہ: 90 دن سے پرانی
```

دونوں ذیلی فولڈرز سے N دن سے پرانے لاگ **اور** `.txt` فائلیں حذف کرتا ہے۔ یہ `--dry-run` کو مانتا ہے اور فوراً ختم ہونے والی کمانڈ ہے: نہ مینیو کھولتی ہے، نہ صفائی کا کوئی سیکشن چلاتی ہے۔

## ڈیٹا فولڈر ہٹانا {#removing-the-data-directory}

```bash
macleanup --uninstall-data --dry-run   # دیکھیں کہ کیا جائے گا
macleanup --uninstall-data             # لکھ کر تصدیق کے بعد ہٹائیں
```

پورا `~/.macleanup` فولڈر ہٹاتا ہے: لاگ، `.txt` فائلیں اور پہلے رن کی نشانی۔ نشانی حذف ہونے سے ایک بار والا خوش آمدید کا پیغام اگلے رن پر پھر آتا ہے۔

npm پیکیج اَن انسٹال کرنے سے یہ فولڈر **نہیں** ہٹتا۔ سب کچھ صاف ہٹانا ہو تو پہلے `--uninstall-data` چلائیں۔

## پروگرام کے پڑھنے کا آؤٹ پٹ {#machine-readable-output}

اسکرپٹ کے لیے `--json` عموماً `.txt` پڑھنے سے بہتر ہے:

```bash
macleanup --all --yes --json | jq '{freed: .freed_kb, sections: .sections_done}'
```

آبجیکٹ کی `reports` فہرست میں **اسی رن کی** لکھی ہوئی فائلیں ہوتی ہیں؛ 4.6.1 سے پہلے اس میں فولڈر کی ہر فائل آتی تھی، اسی دن کے پچھلے رن کی بھی۔ پوری ساخت: [`--json`](/reference/cli#json-output)۔

رن کو چلتے ہوئے دیکھنا ہو، یعنی ہر سیکشن، چیز اور نتیجہ، تو اس کے بجائے [`--json-events`](/reference/json-events) استعمال کریں۔ اس کے `summary` واقعے میں ان سیکشنز کے نمبر ہوتے ہیں جن کی کوشش ہوئی، جو مکمل ہوئے، چھوڑ دیے گئے اور ناکام رہے، اور `disk` واقعات میں اسنیپ شاٹ کی تعداد۔

## آگے {#next}

- [ترتیبات](/reference/configuration): یہ فولڈر مستقل طور پر طے کریں۔
- [CLI کا حوالہ](/reference/cli): `--stats`، `--prune-history`، `--json`۔
- [تیار کمانڈز](/recipes): دیکھنے کے لیے آؤٹ پٹ محفوظ کرنا۔
