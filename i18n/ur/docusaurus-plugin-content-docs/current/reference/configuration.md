---
title: "macleanup کی ترتیبات: فائل اور ویری ایبل"
description: "macleanup کی طے شدہ قدریں ایک بار ‎~/.macleanuprc‎ میں رکھیں، انوائرنمنٹ ویری ایبل سے لاگ اور رپورٹوں کی جگہ بدلیں، اور جانیں کہ ان میں سے کس کی بات پہلے چلتی ہے۔"
topics: [reference, configuration, config-file, environment]
sidebar_position: 4
sidebar_label: "ترتیبات"
keywords: [macleanuprc, macleanup config file, MACLEANUP_LOGS_DIR, macleanup defaults]
---

# ترتیبات

**macleanup طے شدہ قدریں ایک کنفگ فائل اور دو انوائرنمنٹ ویری ایبل سے پڑھتا ہے، اور کمانڈ لائن پر دیے گئے فلیگ ہمیشہ ان پر بھاری ہوتے ہیں۔** یہاں کی کوئی چیز یہ نہیں بدلتی کہ سیکشن کیا کرتا ہے؛ صرف وہ نمبر بدلتے ہیں جن سے سیکشن فیصلہ کرتا ہے، اور یہ کہ فائلیں کہاں لکھی جائیں۔

## کس کی بات پہلے {#precedence}

```
CLI flag  >  environment variable  >  ~/.macleanuprc  >  built-in default
```

کنفگ فائل کمانڈ لائن سے **پہلے** پڑھی جاتی ہے، اس لیے آپ کا لکھا ہوا فلیگ ہمیشہ اس پر بھاری ہوتا ہے۔

## کنفگ فائل {#the-config-file}

طے شدہ جگہ `~/.macleanuprc` ہے، یا جہاں `$MACLEANUP_RC` اشارہ کرے۔

```ini
# ~/.macleanuprc
# # سے شروع ہونے والی سطریں تبصرہ ہیں۔ خالی سطریں نظر انداز ہوتی ہیں۔

cache-age-days = 60
idle-days = 120
large-file-size-gb = 2
notify = true
```

### جو کلیدیں پہچانی جاتی ہیں {#recognised-keys}

| کلید | قسم | برابر کا فلیگ |
|---|---|---|
| `cache-age-days` | عدد | [`--cache-age-days`](/reference/cli#cache-age-days) |
| `idle-days` | عدد | [`--idle-days`](/reference/cli#idle-days) |
| `threshold` | عدد | [`--threshold`](/reference/cli#threshold) |
| `stale-build-days` | عدد | [`--stale-build-days`](/reference/cli#stale-build-days) |
| `large-file-days` | عدد | [`--large-file-days`](/reference/cli#large-file-days) |
| `large-file-size-gb` | عدد | [`--large-file-size-gb`](/reference/cli#large-file-size-gb) |
| `scan-roots` | متن | [`--scan-roots`](/reference/cli#scan-roots) |
| `quiet` | `1` / `true` | [`--quiet`](/reference/cli#quiet) |
| `notify` | `1` / `true` | [`--notify`](/reference/cli#notify) |
| `brew-autoremove` | `1` / `true` | [`--brew-autoremove`](/reference/cli#brew-autoremove) |

باقی ہر کلید نظر انداز ہو جاتی ہے۔

### فائل کیسے پڑھی جاتی ہے {#how-the-file-is-parsed}

یہ جاننا ضروری ہے، کیونکہ یہ فائل ایسے ٹول پر اثر ڈالتی ہے جو چیزیں حذف کرتا ہے:

- یہ `read` سے پڑھی جاتی ہے: **نہ کبھی source ہوتی ہے، نہ کبھی `eval`**۔ فائل میں لکھی شیل کمانڈ نہیں چلتی۔
- صرف اوپر کی منظور شدہ کلیدیں مانی جاتی ہیں۔
- بگڑی ہوئی سطر پر تنبیہ آتی ہے اور وہ چھوڑ دی جاتی ہے۔ ایک فالتو سطر ٹول کو بند نہیں کر سکتی۔

### فائل کیا نہیں کر سکتی {#what-the-file-cannot-do}

`--dry-run`، `--yes`، `--i-understand-deep`، `--only`، `--all` یا `--profile` کے لیے کوئی کلید نہیں۔ **کون سے سیکشن چلیں، اور ان کی تصدیق ہو یا نہیں، یہ ہمیشہ کمانڈ لائن پر صاف فیصلہ ہوتا ہے۔** یہ جان بوجھ کر ہے: کنفگ فائل کو کبھی اس قابل نہیں ہونا چاہیے کہ پری ویو کو حذف میں بدل دے۔

## انوائرنمنٹ ویری ایبل {#environment-variables}

| ویری ایبل | برابر کا فلیگ |
|---|---|
| `MACLEANUP_LOGS_DIR` | [`--logs-dir`](/reference/cli#logs-dir) |
| `MACLEANUP_REPORTS_DIR` | [`--reports-dir`](/reference/cli#reports-dir) |
| `MACLEANUP_RC` | کنفگ فائل کا پاتھ (طے شدہ `~/.macleanuprc`) |

```bash
export MACLEANUP_LOGS_DIR=/var/log/macleanup
export MACLEANUP_REPORTS_DIR=/var/log/macleanup/reports
```

دونوں سیٹ ہوں تو کمانڈ لائن کا فلیگ مانا جاتا ہے۔

## کام کی ترتیبات {#useful-configurations}

### محتاط ترتیب {#a-cautious-default}

حدیں بڑھا دیں تاکہ صرف واقعی بہت پرانی چیزیں زد میں آئیں، اور کسی پروجیکٹ فولڈر کو اسکین کرنے والے سیکشنز سے باہر رکھیں:

```ini
# ~/.macleanuprc
cache-age-days = 180
idle-days = 365
large-file-size-gb = 5
scan-roots = /Users/you/Code:/Users/you/Projects
```

### بار بار صفائی کی ترتیب {#a-frequent-cleaner-default}

صفائی ہر ہفتے ہوتی ہو تو 100 دن کی طے شدہ حد میں کم ہی کچھ آتا ہے:

```ini
# ~/.macleanuprc
cache-age-days = 30
idle-days = 60
stale-build-days = 45
notify = true
```

### ہر پروجیکٹ کی اپنی کنفگ {#a-per-project-config}

`MACLEANUP_RC` سے ریپوزٹری اپنی ترتیبات ساتھ رکھ سکتی ہے، ہوم فولڈر کو چھوئے بغیر:

```bash
MACLEANUP_RC=./tools/macleanup.rc macleanup --only 23 --dry-run
```

## دیکھیں کہ کیا لاگو ہے {#verify-what-is-in-effect}

`--help` مدد کا متن **آپ کی موجودہ کنفگ کی طے شدہ قدروں کے ساتھ** دکھاتا ہے، اس لیے یہ جاننے کا سب سے تیز طریقہ یہی ہے کہ فائل پڑھی گئی:

```bash
macleanup --help
```

کوئی قدر غلط لگے تو دیکھیں کہ شیل میں `MACLEANUP_RC` کسی اور جگہ اشارہ تو نہیں کر رہا:

```bash
echo "${MACLEANUP_RC:-~/.macleanuprc}"
```

## آگے {#next}

- [CLI کا حوالہ](/reference/cli): ہر وہ فلیگ جس کی یہ کلیدیں برابر ہیں۔
- [رپورٹیں اور لاگ](/reference/reports-and-logs): ان فولڈرز میں کیا ہوتا ہے۔
- [تیار کمانڈز](/recipes): وہ کمانڈز جو کنفگ اور فلیگ ساتھ استعمال کرتی ہیں۔
