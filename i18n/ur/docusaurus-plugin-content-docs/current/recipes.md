---
title: "macleanup کی تیار کمانڈز: مقصد کے حساب سے"
description: "macleanup کی کاپی کر کے چلانے والی کمانڈز، مقصد کے حساب سے: ڈیولپمنٹ کی جگہ واپس لیں، فیصلے سے پہلے جائزہ لیں، ایپ ٹھیک سے ہٹائیں، ہفتے کی صفائی خودکار کریں۔"
topics: [recipes, examples, cookbook, cli]
sidebar_position: 4
sidebar_label: "تیار کمانڈز"
keywords: [macleanup examples, free disk space mac command, delete old node_modules, mac cleanup cron]
---

# تیار کمانڈز

**چلتی ہوئی کمانڈز، اس حساب سے کہ آپ کیا کرنا چاہتے ہیں۔** جو کمانڈ کچھ حذف کر سکتی ہے وہ پہلے `--dry-run` کے ساتھ دکھائی گئی ہے۔ پری ویو ٹھیک لگے تو `--dry-run` ہٹا دیں؛ باقی کمانڈ ویسی ہی رہتی ہے۔

`npx macleanup`، `macleanup` یا `./macleanup.sh` میں سے جو چاہیں لکھیں؛ فلیگ وہی ہیں۔

## جانیں کہ جگہ کہاں گئی {#find-out-where-the-space-went}

```bash
# صرف پڑھنے والا پورا جائزہ؛ .txt فائلیں لکھتا ہے جو آرام سے پڑھی جا سکتی ہیں
macleanup --profile audit --dry-run
open ~/.macleanup/reports/

# $HOME اور ~/Library کے ہر فولڈر کا استعمال
macleanup --only 26

# $HOME کے اندر ≥ 500 MB کی ہر فائل، مدت کے فلٹر کے بغیر
macleanup --only 18

# سسٹم کی صحت اور اس وقت کیا چل رہا ہے
macleanup --only 0
```

یہاں سے شروع کریں۔ یہ جاننا کہ کس فولڈر میں 40 GB پڑے ہیں، عموماً آنکھ بند کر کے صفائی چلانے سے بہتر ہے۔

## ڈیولپمنٹ سے بھری ڈسک کی جگہ واپس لیں {#reclaim-developer-disk-space}

```bash
# ڈیولپمنٹ کے پورے مجموعے کا پری ویو
macleanup --profile dev --dry-run

# ڈیولپمنٹ کے کیش اور Docker کی چھانٹی؛ Docker والیوم حذف کرنے کا الگ سوال ہے
macleanup --only "1,2,3,4" --dry-run

# صرف Xcode: DerivedData،‏ DeviceSupport، سمیولیٹر کا بچا ہوا سامان
macleanup --only 1 --dry-run

# پیکیج مینیجر کیش، مدت کی سخت حد کے ساتھ
macleanup --only 3 --cache-age-days 30 --dry-run

# Docker: کنٹینر، امیج اور بلڈ کیش؛ والیوم کے لیے انٹرایکٹو موڈ میں الگ yes چاہیے
macleanup --only 4 --dry-run
```

## پرانے بلڈ فولڈر صاف کریں {#sweep-stale-build-directories}

سیکشن 23 ہمیشہ کے لیے حذف کرتا ہے۔ پری ویو دیکھیں، جو اہم ہے اسے بچائیں، پھر چلائیں۔

```bash
# node_modules جیسا ہر فولڈر جسے 90+ دن سے چھوا نہیں گیا
macleanup --only 23 --stale-build-days 90 --dry-run

# اسے اپنے پروجیکٹس کے اصل فولڈر بتائیں
macleanup --only 23 --scan-roots "$HOME/repos:$HOME/code" --dry-run

# خاص فولڈر بچائیں؛ فلیگ بار بار لگ سکتا ہے
macleanup --only 23 \
  --exclude-path "$HOME/Code/active-client" \
  --exclude-path "$HOME/Code/side-project" \
  --stale-build-days 120 --dry-run
```

:::warning[دوبارہ انسٹال ہو سکنا اور ضمانت ایک بات نہیں]
حذف ہوا `node_modules` تبھی واپس آتا ہے جب لاک فائل کے پیکیج دستیاب ہوں اور رجسٹری وہ ورژن اب بھی دیتی ہو۔ جس ریپوزٹری سے ریلیز جاری ہو رہی ہوں، اسے `--exclude-path` سے بچائیں۔
:::

## مدت سے پڑی بڑی فائلیں ڈھونڈیں {#find-big-dormant-files}

```bash
# 2 GB+،‏ 180 دن سے نہ چھوئی گئیں
macleanup --only 24 --large-file-size-gb 2 --large-file-days 180 --dry-run

# 5 GB+، ایک سال سے نہ چھوئی گئیں
macleanup --only 24 --large-file-size-gb 5 --large-file-days 365 --dry-run
```

سیکشن 24 کے لیے atime اور mtime **دونوں** کا حد سے پرانا ہونا ضروری ہے۔ جو فائل حال میں کھولی گئی ہو وہ نہیں پکڑی جاتی، چاہے برسوں سے اس میں تبدیلی نہ ہوئی ہو۔ جس فائل کی توقع تھی وہ فہرست میں نہ ہو تو حد کم کریں، یا سیکشن 18 چلائیں جس میں مدت کا فلٹر نہیں۔

چنی ہوئی فائلیں **Trash** میں جاتی ہیں، اس لیے Trash خالی کرنے تک واپس آ سکتی ہیں۔

## جو ایپس اب استعمال نہیں ہوتیں انہیں ہٹائیں {#uninstall-apps-you-no-longer-use}

```bash
# کون سی ایپس 60+ دن سے بے کار ہیں؟
macleanup --only 21 --threshold 60 --dry-run

# ایک سال یا زیادہ
macleanup --only 21 --threshold 365 --dry-run

# دیکھ کر ایک ایک چنیں (تجویز کردہ)
macleanup --only 21 --threshold 180
```

انٹرایکٹو رن میں ایک ساتھ کئی چنی جا سکتی ہیں: `all`، `1,3,5-7,12` یا `none`۔ ایپس اور ان کا ساتھی ڈیٹا Trash میں جاتے ہیں۔

:::danger[بغیر نگرانی کے ہٹانا]
`macleanup --only 21 --yes --i-understand-deep` **ہر** بے کار ایپ کو مزید کسی سوال کے بغیر Trash میں بھیج دیتا ہے۔ ہمیشہ پہلے پری ویو دیکھیں۔
:::

## ترتیبات کھوئے بغیر کیش صاف کریں {#clear-caches-without-losing-settings}

```bash
# کیش کی ہر تہہ
macleanup --profile cache-only --dry-run

# صرف براؤزر کیش؛ ہسٹری، لاگ اِن اور بک مارک کو نہیں چھوا جاتا
macleanup --only 19

# صارف کے کیش، جسے sudo چاہیے وہ سب چھوڑ کر
macleanup --only 5 --no-sudo
```

## Xcode دوبارہ انسٹال کرنے سے پہلے {#pre-flight-before-reinstalling-xcode}

```bash
macleanup --only "1,17" --dry-run
```

سیکشن 1،‏ DerivedData اور سمیولیٹر کا بچا ہوا سامان صاف کرتا ہے؛ سیکشن 17 دیکھنے کے لیے Xcode آرکائیو سامنے لاتا ہے۔

:::note[آرکائیو میں آپ کے dSYM ہوتے ہیں]
پہلے سے جاری بلڈ کا آرکائیو حذف کرنے کا مطلب ہے کہ اس کی کریش رپورٹیں اب نہیں پڑھی جا سکیں گی۔ جو ریلیز استعمال میں ہیں ان کے آرکائیو رکھیں۔
:::

## لاگ اِن آئٹم جانچیں {#audit-login-items}

```bash
macleanup --only 25
```

ایسے LaunchAgents اور LaunchDaemons ڈھونڈتا ہے جن کی اصل فائل اب موجود نہیں؛ سست لاگ اِن اور پس منظر کے انجان پروسیس کی یہ عام وجہ ہے۔ sudo صرف تب چاہیے جب `/Library/` کی کوئی چیز ہٹانا چنا جائے۔ سیٹ موڈ میں اوپر کی کمانڈ امیدوار دکھاتی ہے، ہٹاتی نہیں۔ بغیر نگرانی کے ہٹانے کے لیے `--yes` اور `--i-understand-deep` دونوں لازمی ہیں اور اس سے ہر امیدوار چن لیا جاتا ہے، اس لیے پہلے `--dry-run` سے پری ویو دیکھیں۔

## معمول کی صفائی خودکار کریں {#automate-a-routine-sweep}

بغیر نگرانی کے چلانے سے پہلے ٹھیک اسی کمانڈ کو `--dry-run` سے جانچیں۔

```bash
# قدم 1 — جانچیں
macleanup --all --dry-run

# قدم 2 — جانچی ہوئی کمانڈ کو خودکار کریں
macleanup --all --yes --quiet --notify
```

ہر ہفتے کی `launchd` جاب، گلوبل انسٹال کے ساتھ:

```bash
# ~/Library/LaunchAgents/com.aoneahsan.macleanup.plist یہ چلاتی ہے:
/usr/local/bin/macleanup --all --yes --quiet --no-reports
```

`--all` صرف محفوظ سیٹ ہے اور اس میں گہرے سیکشن کبھی شامل نہیں ہوتے؛ بغیر نگرانی کی جاب سے یہی چاہیے ہوتا ہے۔

## JSON کے ساتھ اسکرپٹ {#scripting-with-json}

```bash
# صرف خالی ہوئے KB کی تعداد
macleanup --all --yes --json | jq .freed_kb

# خالی ہوئی جگہ، ساتھ یہ کہ کون سے سیکشن چلے
macleanup --only 3,5 --yes --json | jq '{freed: .freed_kb, sections: .sections_done}'

# کچھ خالی نہ ہوا ہو تو CI کا قدم ناکام کریں
test "$(macleanup --all --yes --json | jq .freed_kb)" -gt 0
```

`--json` کے ساتھ `--quiet` لاگو ہو جاتا ہے اور اس ایک JSON آبجیکٹ کے سوا سب کچھ stderr پر جاتا ہے، اس لیے stdout پائپ کے لیے صاف رہتا ہے۔

## دیکھنے کے لیے پری ویو محفوظ کریں {#save-a-preview-for-review}

```bash
macleanup --profile deep --dry-run --no-color > ~/Desktop/macleanup-preview.txt
```

`--no-color` رنگ کے ANSI کوڈ ہٹا دیتا ہے تاکہ فائل کسی بھی ایڈیٹر میں پڑھی جا سکے۔

## دیکھ بھال {#housekeeping}

```bash
macleanup --stats                        # ~/.macleanup میں کیا ہے
macleanup --prune-history 30 --dry-run   # 30 دن والی چھانٹی کا پری ویو
macleanup --prune-history 30             # چھانٹی
macleanup --uninstall-data               # ~/.macleanup پورا ہٹائیں
macleanup --check-update                 # کیا نیا ورژن شائع ہوا ہے؟
```

## مہینے کی بھاری صفائی {#the-heavy-monthly-clean}

```bash
# 1. پہلے اسنیپ شاٹ
tmutil snapshot

# 2. پری ویو
macleanup --profile deep --dry-run

# 3. چلائیں، ان سیکشنز کے بغیر جن کا اختیار اپنے ہاتھ میں رکھنا ہو
macleanup --profile deep --exclude 17,23 --yes
```

## آگے {#next}

- [CLI کا حوالہ](/reference/cli): اوپر آیا ہر فلیگ۔
- [28 سیکشن](/reference/sections): ہر نمبر کیا کرتا ہے۔
- [پروفائل](/reference/profiles): `--profile` کے پیچھے کے مجموعے۔
