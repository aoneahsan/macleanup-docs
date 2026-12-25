---
title: "macleanup کے بارے میں اور ہم سے رابطہ"
description: "macleanup بنانے والوں سے رابطے کا طریقہ: GitHub پر مسئلہ رپورٹ کریں، تبدیلی تجویز کریں، کوڈ دیں، یا سکیورٹی کا مسئلہ نجی طور پر بتائیں۔"
topics: [about, contact, contributing, security]
sidebar_position: 1
sidebar_label: "تعارف اور رابطہ"
keywords: [macleanup contact, macleanup support, macleanup security, macleanup contributing]
---

# تعارف اور رابطہ

macleanup کو **macleanup کی ٹیم** بناتی اور سنبھالتی ہے۔ کمانڈ لائن MIT لائسنس والی اوپن سورس ہے؛ ڈیسک ٹاپ ایپ وہی اسکرپٹ چلاتی ہے۔ اسے کس نے شروع کیا اور کیوں، ہر سنگِ میل کی تاریخ کے ساتھ، [ڈیولپر کے بارے میں](/about-developer/) پر ہے۔

<div className="ml-author-card">

**macleanup کی ٹیم**

- ای میل: [aoneahsan@gmail.com](mailto:aoneahsan@gmail.com)
- مسئلے (Issues): [github.com/aoneahsan/macleanup/issues](https://github.com/aoneahsan/macleanup/issues)
- ویب سائٹ: [macleanup.aoneahsan.com](https://macleanup.aoneahsan.com)
- ٹیم کی اور چیزیں: [aoneahsan.com](https://aoneahsan.com)

</div>

## ٹرمینل سے رابطہ {#getting-in-touch-from-the-terminal}

تین فلیگ، اور تینوں پہلے آپ کے Mac پر کام کرتے ہیں۔ کچھ بھی خود بخود نہیں بھیجا جاتا؛ پہلے سے بھرا ہوا ہر پیغام بھیجنے سے پہلے آپ دیکھتے ہیں۔

```bash
macleanup --contact         # رابطے کا کارڈ
macleanup --feedback        # آپ کی میل ایپ کھولتا ہے، پیغام پہلے سے بھرا ہوا
macleanup --report-issue    # پہلے سے بھرا ہوا GitHub issue کھولتا ہے
macleanup --stats           # ~/.macleanup میں آپ کے رن کی ہسٹری
```

`--report-issue` ورژن، macOS کا ورژن اور چپ، RAM،‏ bash اور Node کے ورژن، اور تازہ ترین لاگ کا پاتھ جمع کرتا ہے، **مکمل طور پر آپ کے Mac پر**۔ `pbcopy` دستیاب ہو تو لاگ کی آخری 50 سطریں کلپ بورڈ پر آ جاتی ہیں تاکہ انہیں issue میں پیسٹ کیا جا سکے۔ جب تک آپ Submit نہ دبائیں، GitHub تک کچھ نہیں پہنچتا۔

رن ایرر پر ختم ہو تو اسکرپٹ `--report-issue` کی طرف اشارہ دکھاتا ہے، اس لیے فلیگ یاد رکھنے کی ضرورت نہیں۔

## خرابی رپورٹ کرنا {#reporting-a-bug}

[github.com/aoneahsan/macleanup/issues](https://github.com/aoneahsan/macleanup/issues) پر issue کھولیں، بہتر ہے کہ `macleanup --report-issue` سے، تاکہ سسٹم کی تفصیل ساتھ آ جائے۔

اچھی رپورٹ میں ورژن، ٹھیک وہی کمانڈ، آپ کی توقع، اصل میں کیا ہوا، اور `~/.macleanup/logs/` سے لاگ کی متعلقہ سطریں ہوتی ہیں۔

## سکیورٹی کا مسئلہ رپورٹ کرنا {#reporting-a-security-issue}

**نجی طور پر، [aoneahsan@gmail.com](mailto:aoneahsan@gmail.com) پر ای میل سے**، عوامی issue میں نہیں۔ path traversal، بلا ارادہ `rm -rf`، یا ڈیٹا باہر جانے کی صورت، سب اس میں آتے ہیں۔ [SECURITY.md](https://github.com/aoneahsan/macleanup/blob/main/SECURITY.md) دیکھیں۔

یہ پروجیکٹ فائلیں حذف کرتا ہے، اس لیے یہاں سکیورٹی کی رپورٹ ڈیٹا ضائع ہونے کی رپورٹ بھی ہو سکتی ہے۔ دونوں کا خیر مقدم ہے، اور دونوں کو سنجیدگی سے لیا جاتا ہے۔

## پروجیکٹ میں حصہ لینا {#contributing}

macleanup‏ MIT لائسنس والی اوپن سورس ہے۔ issue اور pull request کا خیر مقدم ہے، البتہ قبول کرنا پروجیکٹ سنبھالنے والوں کی صوابدید پر ہے۔ [CONTRIBUTING.md](https://github.com/aoneahsan/macleanup/blob/main/CONTRIBUTING.md) اور [ضابطۂ اخلاق](https://github.com/aoneahsan/macleanup/blob/main/CODE_OF_CONDUCT.md) دیکھیں۔

پورا ٹول پڑھی جا سکنے والی دو فائلیں ہے: سادہ bash میں `macleanup.sh` اور ایک چھوٹا Node لانچر۔ اس لیے پہلی بار کوڈ دینے کے لیے کوئی بلڈ سسٹم سیکھنا نہیں پڑتا۔

## دستاویزات کی اس سائٹ کے بارے میں {#about-this-documentation-site}

یہ سائٹ بھی اوپن سورس ہے۔ کوئی صفحہ غلط ہو، صاف نہ ہو، یا اس میں آپ کی ضرورت کی کوئی چیز نہ ہو، تو ہر صفحے کے نیچے **اس صفحے میں ترمیم کریں** کا لنک ہے، یا [github.com/aoneahsan/macleanup-docs](https://github.com/aoneahsan/macleanup-docs/issues) پر issue کھولیں۔

فائلیں حذف کرنے والے ٹول کی دستاویزات کا ایک کام باقی سب سے اوپر ہے: آپ کو چلانے سے *پہلے* معلوم ہو کہ کیا ہٹے گا۔ جو صفحہ یہ نہ کر سکے، وہ رپورٹ کرنے کے لائق خرابی ہے۔

## لائسنس {#licence}

**MIT۔** macleanup کو استعمال، کاپی، تبدیل، ضم، شائع، تقسیم، ذیلی لائسنس پر جاری اور فروخت کیا جا سکتا ہے، بشرطیکہ کاپی رائٹ اور لائسنس کا نوٹس ہر کاپی میں برقرار رہے۔ سافٹ ویئر **جیسا ہے ویسا ہی، کسی وارنٹی کے بغیر** پیش کیا جاتا ہے، اور اس کے استعمال سے ڈیٹا ضائع ہونے یا کسی نقصان کے لیے macleanup کی ٹیم **ذمہ دار نہیں** ہے۔ پورا متن: [LICENSE.md](https://github.com/aoneahsan/macleanup/blob/main/LICENSE.md)۔

## پروجیکٹ کا ساتھ دیں {#support-the-project}

macleanup نے آپ کا وقت بچایا ہو تو [GitHub ریپوزٹری](https://github.com/aoneahsan/macleanup) پر ایک ستارہ اور کسی اور Mac ڈیولپر سے اس کا ذکر سب سے اچھا شکریہ ہے۔
