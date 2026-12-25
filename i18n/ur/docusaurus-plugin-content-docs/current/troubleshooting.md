---
title: "macleanup کے مسئلوں کے حل: علامت کے حساب سے"
description: "macleanup میں واقعی پیش آنے والے مسئلوں کی علامت، وجہ اور حل: ناکام انسٹال، سیکشن کو کچھ نہ ملنا، اجازت کے سوال اور سست اسکین۔"
topics: [troubleshooting, errors, fixes, support]
sidebar_position: 1
sidebar_label: "مسئلوں کے حل"
keywords: [macleanup not working, macleanup command not found, section 23 finds nothing, macleanup permission]
---

# مسئلوں کے حل

**پہلے علامت، پھر وجہ، پھر حل۔** “یہ اس طرح کیوں کام کرتا ہے” جیسے سوالوں کے لیے [سوال جواب](/faq) پڑھیں۔ v4.3.0 میں سیکشن 23 کی خرابی سے ہٹے ہوئے ٹول واپس لانے کے لیے [واپسی](/recovery) پر جائیں۔

اگر یہاں کسی چیز سے مدد نہ ملے:

```bash
macleanup --report-issue
```

یہ پہلے سے بھرا ہوا GitHub issue کھولتا ہے، جس میں سسٹم کی معلومات **آپ ہی کے Mac پر** جمع کی جاتی ہیں۔ جب تک آپ Submit نہ دبائیں، کچھ نہیں بھیجا جاتا۔

## انسٹال کرنا اور چلانا {#install-and-invocation}

### `npx: command not found` {#npx-command-not-found}

Node انسٹال نہیں ہے۔ اسے [nodejs.org](https://nodejs.org) سے انسٹال کریں، یا [git کی کاپی والا طریقہ](/getting-started/installation) اپنائیں، جسے Node نہیں چاہیے۔

### `permission denied: ./macleanup.sh` {#permission-denied-macleanupsh}

فائل کی چلانے کی اجازت (executable bit) ختم ہو گئی ہے، عموماً zip کھولنے یا ایک والیوم سے دوسرے پر کاپی کرنے سے۔

```bash
chmod +x macleanup.sh
./macleanup.sh
```

### `npm install -g` کے بعد `command not found: macleanup` {#command-not-found-macleanup-after-npm-install--g}

آپ کے شیل کے `PATH` میں npm کا گلوبل bin فولڈر شامل نہیں ہے۔

```bash
npm config get prefix          # مثلاً /usr/local
echo $PATH | tr ':' '\n'       # کیا اس میں <prefix>/bin ہے؟
```

اسے `~/.zshrc` (یا `~/.bash_profile`) میں شامل کریں اور فائل دوبارہ لوڈ کریں:

```bash
export PATH="$(npm config get prefix)/bin:$PATH"
```

اس کے بعد `which macleanup` کو پاتھ دکھانا چاہیے۔

### `bundled script not found at …macleanup.sh` {#bundled-script-not-found-at-macleanupsh}

npm پیکیج خراب ہے یا پورا نہیں کھلا۔

```bash
npm uninstall -g macleanup
npm cache clean --force
npm install -g macleanup
```

یا کیش کو بالکل چھوڑ دیں: `npx --yes macleanup --version`۔

### `this tool only runs on macOS. Detected platform: linux` {#this-tool-only-runs-on-macos-detected-platform-linux}

اس کا کوئی حل نہیں اور Linux کا ورژن بھی نہیں ہے۔ macleanup وہ پاتھ پڑھتا ہے جو صرف macOS میں ہوتے ہیں (`~/Library`، `/private/var/folders`،‏ APFS اسنیپ شاٹ) اور `tmutil`، `xcrun`، `dscacheutil`، `mDNSResponder`، `launchctl` اور `osascript` چلاتا ہے۔ Linux میں ان میں سے کسی کا متبادل نہیں۔

### `bash 3.2+ required` {#bash-32-required}

کوئی غیر معمولی طور پر پرانا bash استعمال ہو رہا ہے۔ اسے سسٹم کے bash سے چلائیں:

```bash
/bin/bash --version
/bin/bash macleanup.sh
```

### موجود فلیگ پر `Unknown option` {#unknown-option-on-a-flag-that-exists}

4.5.1 سے پہلے `--flag=value` والی شکل ایگزٹ کوڈ 2 کے ساتھ رد ہو جاتی تھی۔ یا تو اپ گریڈ کریں، یا بیچ میں خالی جگہ والی شکل لکھیں:

```bash
macleanup --cache-age-days 30    # ہمیشہ چلتی ہے
macleanup --cache-age-days=30    # 4.5.1 یا نیا
```

## سیکشن کو کچھ نہیں ملتا {#a-section-finds-nothing}

### “No large stale files found” — لیکن Finder میں 5 GB کی فائل نظر آتی ہے {#no-large-stale-files-found--but-finder-shows-a-5-gb-file}

سیکشن 24 کے لیے `atime` اور `mtime` **دونوں** کا حد سے پرانا ہونا ضروری ہے۔ فائل حال میں کھولی گئی ہو تو اس کا رسائی کا وقت تازہ ہوتا ہے اور وہ نہیں پکڑی جاتی۔ یہ حفاظت کا اصول اپنا کام کر رہا ہے، خرابی نہیں۔

```bash
macleanup --only 24 --large-file-days 30 --dry-run   # کم مدت
macleanup --only 18                                  # صرف سائز سے، مدت کے فلٹر کے بغیر
```

### سیکشن 23 کے مطابق کوئی پرانی بلڈ فائل نہیں، لیکن پرانا `node_modules` سامنے پڑا ہے {#section-23-reports-zero-stale-builds-but-the-old-node_modules-is-right-there}

تین وجہیں ہو سکتی ہیں:

**آپ کا ایڈیٹر atime کو تازہ رکھ رہا ہے۔** آٹو کمپلیٹ کے لیے فائلیں پڑھنے والا لینگویج سرور بھی رسائی میں گنا جاتا ہے۔ حد کم کریں:

```bash
macleanup --only 23 --stale-build-days 30 --dry-run
```

**فولڈر کسی محفوظ ٹول چین کے پاتھ میں ہے۔** سیکشن 23 کبھی `~/.bun`، `~/.pnpm-store`، `~/.local/share/pnpm`، `~/.npm-packages`، `~/.volta` یا ان جیسے فولڈرز میں داخل نہیں ہوگا۔ ٹول چین کے کیش سیکشن 3 کا کام ہیں:

```bash
macleanup --only 3
```

**آپ کے اسکین فولڈر اس تک نہیں پہنچتے۔** بتائیں کہ آپ کا کوڈ کہاں ہے:

```bash
macleanup --only 23 --scan-roots "$HOME/repos:$HOME/work:$HOME/code" --dry-run
```

### سیکشن 23 کا ایرر: “no scan roots found, pass `--scan-roots`” {#section-23-errors-no-scan-roots-found-pass---scan-roots}

یہ ٹھیک کام کر رہا ہے۔ سیکشن 23 چپکے سے پورا `$HOME` اسکین کرنے سے انکار کرتا ہے؛ یہی [v4.3.0 کی خرابی](/recovery) تھی۔ وہ ڈیولپمنٹ کے عام فولڈر (`~/Projects`، `~/Code`، `~/Developer`، `~/dev`، `~/repos`، `~/work`، `~/Documents`، `~/Desktop`، `~/Downloads`) خود ڈھونڈتا ہے اور کوئی نہ ملے تو کہتا ہے کہ فولڈر صاف بتائیں:

```bash
macleanup --only 23 --scan-roots "$HOME/path/to/your/code"
```

### سیکشن 21 سے وہ ایپ رہ گئی جو برسوں سے استعمال نہیں ہوئی {#section-21-missed-an-app-i-have-not-used-in-years}

آخری استعمال کے پانچ اشاروں میں سے کسی سے کارآمد تاریخ نہیں ملی، اس لیے ایپ چھوڑ دی گئی۔ ٹول جان بوجھ کر کم پکڑتا ہے تاکہ غلط ایپ پکڑنے کا خطرہ نہ ہو۔

عام وجہیں: macOS کے اپ ڈیٹ یا `mdutil -E /` کے بعد Spotlight انڈیکس دوبارہ بنا رہا ہے؛ ایپ انسٹال ہوئی مگر کبھی کھولی نہیں گئی، اس لیے “آخری استعمال” کا ڈیٹا کہیں نہیں ہے؛ یا ایپ اپنی حالت عام جگہوں سے باہر رکھتی ہے۔

اس کا کوئی خودکار حل نہیں۔ Spotlight کا کام پورا ہونے دیں، یا ایپ خود کھینچ کر Trash میں ڈال دیں۔

### Docker والا سیکشن کہتا ہے کہ ڈیمن نہیں چل رہا {#docker-section-says-the-daemon-is-not-running}

Docker Desktop شروع کریں، وہیل کے آئیکن کے ٹھہرنے کا انتظار کریں، پھر سیکشن 4 دوبارہ چلائیں۔ یا اسے چھوڑ دیں:

```bash
macleanup --all --exclude 4 --yes
```

### `xcrun simctl delete unavailable failed` {#xcrun-simctl-delete-unavailable-failed}

Xcode کھلا ہے یا بلڈ کر رہا ہے اور اس نے سمیولیٹر رن ٹائم کو لاک کر رکھا ہے۔ Xcode پوری طرح بند کریں اور سیکشن 1 دوبارہ چلائیں۔

## حذف کرنے کا اثر نظر نہیں آیا {#deletions-that-did-not-take-effect}

### Trash اصل میں خالی نہیں ہوا {#the-trash-did-not-actually-empty}

اس میں کوئی فائل لاک ہے، کسی چلتی ہوئی ایپ کے استعمال میں ہے، یا کسی اور صارف کی ملکیت ہے۔

```bash
ls -la  ~/.Trash/       # اب بھی کیا پڑا ہے
ls -laO ~/.Trash/       # 'uchg' فلیگ کا مطلب ہے کہ صارف نے فائل لاک کی ہے
chflags -R nouchg ~/.Trash/
macleanup --only 10
```

### Time Machine کے اسنیپ شاٹ حذف ہوئے مگر خالی جگہ نہیں بدلی {#time-machine-snapshots-were-deleted-but-free-space-did-not-change}

یہ متوقع ہے۔ APFS اسنیپ شاٹ کی جگہ **آہستہ آہستہ** واپس لیتا ہے، جب ڈسک کو واقعی ضرورت ہو۔ یا تو جگہ خالی کرنے کی درخواست کریں یا بس انتظار کریں:

```bash
macleanup --only 22
```

### sudo کے پیغام کے ساتھ سیکشن چھوڑ دیا گیا {#a-section-was-skipped-with-a-sudo-message}

اس سیکشن کو root چاہیے، اور یا تو sudo دستیاب نہیں تھا یا `--no-sudo` لگایا گیا تھا۔ macleanup ایسے سیکشن آدھے چلانے کے بجائے چھوڑ دیتا ہے۔ sudo والے سیکشن یہ ہیں: 6، 7 (سسٹم لاگ)، 9 (سسٹم اپ ڈیٹ)، 11، 13، 14، 20، 25 (سسٹم کے LaunchAgents) اور 27 (صرف فونٹ کی اختیاری صفائی)۔

### سیٹ موڈ میں گہرا سیکشن رد ہو گیا {#a-deep-section-was-refused-in-batch-mode}

یہ بھی متوقع ہے۔ سیکشن 6، 10، 11، 14، 21 اور 24 کو بغیر نگرانی کے چلانے کے لیے `--yes` **کے ساتھ** `--i-understand-deep` بھی چاہیے:

```bash
macleanup --only 21 --yes                       # رد ہوتا ہے، تنبیہ دیتا ہے اور چھوڑ دیتا ہے
macleanup --only 21 --yes --i-understand-deep   # چلتا ہے
macleanup --only 21 --yes --dry-run             # پری ویو کی ہمیشہ اجازت ہے
```

## اجازتیں {#permissions}

### `osascript` بار بار Automation کی اجازت مانگتا ہے {#osascript-keeps-asking-for-automation-permission}

macOS میں ایک ایپ کو دوسری ایپ چلانے کے لیے صاف اجازت چاہیے۔ یہاں وہ Finder ہے: چیزیں Trash میں بھیجنے اور اطلاع کے بینر کے لیے۔

**System Settings → Privacy & Security → Automation** کھولیں، اپنا ٹرمینل ڈھونڈیں (Terminal،‏ iTerm،‏ Warp…)، اور اسے **Finder** اور **System Events** چلانے کی اجازت دیں۔

`--notify` کام مکمل ہونے کی اطلاع کے لیے ہے، Finder کے Trash والے کام کے لیے نہیں۔ Finder تک رسائی نہ دی گئی ہو تو سیکشن 12، 21 اور 24 تنبیہ دیتے ہیں اور متعلقہ چیزیں اپنی جگہ رہنے دیتے ہیں۔ یہ سیکشن دوبارہ آزمانے سے پہلے اجازت دیں۔

## لاگ اور رپورٹیں {#logs-and-reports}

### `~/.macleanup/` موجود نہیں ہے {#macleanup-does-not-exist}

ابھی تک ایسا کچھ نہیں چلا جو لکھتا ہو؛ `--list` اور `--version` اسے نہیں بناتے۔ کوئی بھی سیکشن چلائیں:

```bash
macleanup --only 0
```

### رپورٹ فائلیں آنا بند ہو گئیں {#report-files-stopped-appearing}

یا تو `--no-reports` لگا ہوا ہے، یا `MACLEANUP_REPORTS_DIR` ایسی جگہ ہے جہاں لکھنے کی اجازت نہیں۔

```bash
echo "$MACLEANUP_REPORTS_DIR"
macleanup --reports-dir ~/.macleanup/reports --only 23 --dry-run
ls -la ~/.macleanup/reports/
```

### لاگ جمع ہوتے جا رہے ہیں {#logs-are-piling-up}

ہر دن کی ایک فائل، جو ہمیشہ رکھی جاتی ہے، تقریباً 50 KB کی۔ چند سال میں یہ کافی ہو جاتا ہے:

```bash
macleanup --prune-history 90            # اندر موجود چھانٹی
macleanup --cleanup-logs-on-finish      # ہر رن پر: اسی رن کا لاگ حذف کریں
macleanup --uninstall-data              # ~/.macleanup پورا ہٹائیں
```

### ڈرائی رن نے `freed_kb: 0` بتایا {#a-dry-run-reported-freed_kb-0}

4.6.1 میں ٹھیک ہو گیا۔ اس سے پہلے کے ورژن ہر فولڈر کے لیے “would clear” کا نوٹ دکھاتے تھے مگر کل نہیں جوڑتے تھے، اس لیے پری ویو ہمیشہ `0 B` دکھاتا تھا۔ اپ گریڈ کریں:

```bash
npx macleanup@latest --version
```

## رفتار {#performance}

### سیکشن 18 یا 24 میں بہت دیر لگتی ہے {#section-18-or-24-takes-a-long-time}

دونوں پورا `$HOME` دیکھتے ہیں، جو بڑے ہوم فولڈر پر سست ہوتا ہے۔

سیکشن 18 صرف پڑھتا ہے، اس لیے اسے پورا ہونے دیں؛ عموماً ایک آدھ منٹ لگتا ہے۔ سیکشن 24 کا دائرہ کم کیا جا سکتا ہے:

```bash
macleanup --only 24 --large-file-size-gb 5 --large-file-days 365 --dry-run
```

### سیکشن 23 سست ہے {#section-23-is-slow}

اسے بڑے فولڈر دیکھنے دینے کے بجائے ٹھیک ٹھیک فولڈر بتائیں:

```bash
macleanup --only 23 --scan-roots "$HOME/Code" --dry-run
```

`~/Downloads` اور `~/Documents` خود بخود چنے جانے والے فولڈر ہیں، اور اکثر سب سے بڑے یہی ہوتے ہیں جبکہ بلڈ فائلیں ان میں سب سے کم ہوتی ہیں۔

## مسئلہ اب بھی باقی ہے {#still-stuck}

```bash
macleanup --stats          # کیا کیا چل چکا ہے، اور لاگ کہاں ہیں
macleanup --check-update   # کیا نیا ورژن شائع ہوا ہے؟
macleanup --report-issue   # پہلے سے بھرا ہوا GitHub issue، معلومات اسی Mac پر جمع شدہ
```

آپ کے تازہ ترین لاگ کی آخری 50 سطریں کلپ بورڈ پر کاپی ہو جاتی ہیں (جب `pbcopy` دستیاب ہو) تاکہ انہیں سیدھا issue میں پیسٹ کیا جا سکے۔

## آگے {#next}

- [واپسی](/recovery): v4.3.0 کی خرابی سے ہٹے ہوئے ٹول واپس لانا۔
- [سوال جواب](/faq): “یہ اس طرح کیوں کام کرتا ہے” والے سوال۔
- [حفاظت کا طریقہ](/before-you-run/safety-model): روک کے اصول کس بات کی ضمانت دیتے ہیں۔
