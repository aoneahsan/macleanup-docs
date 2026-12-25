---
title: "npx،‏ npm یا git سے macleanup انسٹال کریں"
description: "macOS 11 یا نئے پر macleanup چلانے کے تین طریقے: npx سے، کچھ انسٹال کیے بغیر؛ npm کے گلوبل انسٹال سے؛ یا git کی کاپی سے، جسے Node نہیں چاہیے۔"
topics: [installation, npx, npm, macos, setup]
sidebar_position: 1
sidebar_label: "انسٹال کرنا"
keywords: [install macleanup, npx macleanup, macleanup npm, macos cleanup install]
---

# انسٹال کرنا

**macleanup تین طرح سے چلتا ہے، اور تینوں وہی اسکرپٹ انہی فلیگ کے ساتھ چلاتے ہیں۔** اس حساب سے چنیں کہ کتنی بار چلانا ہے: کبھی کبھار کی صفائی کے لیے `npx`، باقاعدہ صفائی کے لیے گلوبل انسٹال، اور اگر پہلے ہر لائن پڑھنی ہو یا Node موجود ہی نہ ہو تو git کی کاپی۔

## کیا چاہیے {#requirements}

| | |
|---|---|
| آپریٹنگ سسٹم | **macOS 11 یا نیا۔** کہیں اور ٹول شروع ہونے سے انکار کر دیتا ہے؛ Linux یا Windows کا ورژن نہیں ہے |
| شیل | bash **3.2+**، یعنی وہی ورژن جو Apple ساتھ دیتا ہے، اس لیے کچھ انسٹال نہیں کرنا |
| Node.js | صرف طریقہ 1 اور 2 کے لیے۔ git کی کاپی کو نہیں چاہیے |
| آرکیٹیکچر | Apple silicon (arm64) اور Intel (x64) |
| ڈسک | اسکرپٹ ایک ہی فائل ہے، تقریباً 150 KB |

## طریقہ 1 — کچھ انسٹال کیے بغیر، `npx` سے (تجویز کردہ) {#method-1--zero-install-via-npx-recommended}

```bash
npx macleanup
```

npm پیکیج کو اپنے کیش میں لاتا ہے، مینیو چلاتا ہے، اور بعد میں کیش کی جگہ واپس لے لیتا ہے۔ کچھ بھی مستقل انسٹال نہیں ہوتا۔

```bash
npx macleanup --dry-run --all   # محفوظ سیٹ کا پری ویو، کچھ حذف نہیں ہوتا
npx macleanup --list            # ہر سیکشن دکھا کر ختم
npx macleanup --version         # ورژن دکھائیں
```

پرانے npx کیش سے بچ کر سب سے نیا شائع شدہ ورژن چلانے کے لیے:

```bash
npx macleanup@latest --version
```

:::tip[لاگ اور رپورٹیں npx کیش کے اندر کبھی نہیں ہوتیں]
یہ آپ کے ہوم فولڈر میں `~/.macleanup/{logs,reports}/` میں لکھی جاتی ہیں، اس لیے `npx` کے ہر رن اور اس کے بعد کیش کی صفائی کے بعد بھی موجود رہتی ہیں۔ [رپورٹیں اور لاگ](/reference/reports-and-logs) دیکھیں۔
:::

## طریقہ 2 — گلوبل انسٹال، `npm` سے {#method-2--global-install-via-npm}

تب بہتر ہے جب صفائی باقاعدگی سے یا cron سے چلتی ہو، جہاں ہر رن پر npx کا پیکیج لانا فضول کام ہے۔

```bash
npm install -g macleanup
```

اس سے آپ کے `PATH` میں **دو ایک جیسی کمانڈز** آ جاتی ہیں:

```bash
macleanup --version
macleanup --version      # وہی فائل، وہی کام
```

ان دستاویزات کی مثالوں میں `macleanup` لکھا ہے۔ اس کی جگہ `npx macleanup` یا `./macleanup.sh` بے فکر لکھیں؛ آرگومنٹ ایک ہی طرح پڑھے جاتے ہیں۔

اپ ڈیٹ کرنا اور ہٹانا:

```bash
npm update -g macleanup     # اپ ڈیٹ کریں
npm uninstall -g macleanup  # کمانڈ ہٹائیں
```

پیکیج اَن انسٹال کرنے سے `~/.macleanup/` **نہیں** ہٹتا۔ وہ ڈیٹا فولڈر بھی حذف کرنا ہو تو اَن انسٹال سے پہلے [`macleanup --uninstall-data`](/reference/cli#uninstall-data) چلائیں، یا بعد میں فولڈر ہاتھ سے ہٹا دیں۔

## طریقہ 3 — براہِ راست git کی کاپی، Node کے بغیر {#method-3--direct-git-checkout-no-node-required}

یہ تب چنیں جب چلانے سے پہلے سورس پڑھنا ہو، اور فائلیں حذف کرنے والے ٹول سے یہ توقع معقول ہے۔

```bash
git clone https://github.com/aoneahsan/macleanup.git
cd macleanup
chmod +x macleanup.sh
./macleanup.sh
```

پورا ٹول دو فائلوں میں ہے:

| فائل | یہ کیا ہے |
|---|---|
| `macleanup.sh` | پورا ٹول: سادہ bash، کسی ڈیپینڈنسی کے بغیر |
| `bin/macleanup.js` | ایک چھوٹا Node لانچر جو اوپر والے اسکرپٹ پر صرف `bash` چلاتا ہے؛ یہ اس لیے ہے کہ `npx` چل سکے |

دونوں میں سے کوئی بھی کسی بھی ایڈیٹر میں کھولیں۔ نہ بلڈ کا مرحلہ ہے، نہ کوڈ سکیڑا گیا ہے، نہ ساتھ کوئی بائنری ہے۔

## انسٹال جانچیں {#verify-the-install}

```bash
macleanup --version     # ورژن دکھاتا ہے
macleanup --list        # تمام 28 سیکشن دکھا کر ختم ہو جاتا ہے
```

دونوں میں سے کوئی کمانڈ کچھ حذف نہیں کرتی، اور سیکشن نمبروں کا مطلب جاننے کا سب سے تیز طریقہ `--list` ہے۔

## پہلی کمانڈ {#first-command-to-run}

اصل صفائی سے شروع نہ کریں۔ پری ویو سے شروع کریں:

```bash
macleanup --dry-run --all
```

پھر پوری گائیڈ کے لیے [آپ کا پہلا رن](/getting-started/first-run) پڑھیں۔

## اختیاری: کنفگ فائل {#optional-a-config-file}

اگر وہی حدیں بار بار لکھنی پڑ رہی ہوں، تو انہیں `~/.macleanuprc` میں رکھ دیں:

```ini
# ~/.macleanuprc
cache-age-days = 60
idle-days = 120
large-file-size-gb = 2
```

کمانڈ لائن پر دیا گیا فلیگ ہمیشہ فائل پر بھاری ہوتا ہے۔ [ترتیبات](/reference/configuration) دیکھیں۔

## انسٹال کے مسئلے {#troubleshooting-the-install}

| علامت | وجہ اور حل |
|---|---|
| `npx: command not found` | Node انسٹال نہیں ہے۔ اسے [nodejs.org](https://nodejs.org) سے انسٹال کریں، یا طریقہ 3 اپنائیں، جسے Node نہیں چاہیے |
| `permission denied: ./macleanup.sh` | فائل کی چلنے کی اجازت ختم ہو گئی۔ `chmod +x macleanup.sh` |
| `this tool only runs on macOS. Detected platform: linux` | Linux کا ورژن نہیں ہے؛ اسکرپٹ صرف macOS کے پاتھ اور کمانڈز استعمال کرتا ہے |
| `bash 3.2+ required` | اسکرپٹ کسی غیر معمولی پرانے bash سے چلایا جا رہا ہے |

مزید علامتیں اور حل: [مسئلوں کے حل](/troubleshooting)۔

## آگے {#next}

- [آپ کا پہلا رن](/getting-started/first-run): قدم بہ قدم سیشن، پہلے پری ویو۔
- [کیا حذف ہوتا ہے](/before-you-run/what-gets-deleted): ہر اصل رن سے پہلے یہ پڑھیں۔
- [CLI کا حوالہ](/reference/cli): ہر فلیگ۔
