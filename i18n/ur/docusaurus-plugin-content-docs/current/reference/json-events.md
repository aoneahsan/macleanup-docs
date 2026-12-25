---
title: "macleanup کی JSON واقعات کی اسٹریم"
description: "macleanup ‎--json-events‎ کی ساخت، ورژن 1: وہ JSON واقعات جو رن stdout پر ایک ایک سطر میں لکھتا ہے، ان کے فیلڈ، ترتیب کی ضمانتیں اور ایگزٹ کوڈ۔"
topics: [reference, json, events, automation, scripting]
sidebar_position: 6
sidebar_label: "JSON واقعات کی اسٹریم"
keywords: [macleanup json-events, macleanup ndjson, macleanup event schema, macleanup automation, section_result]
---

# JSON واقعات کی اسٹریم

**`--json-events` رن کو stdout پر JSON کی ایسی اسٹریم (NDJSON) بنا دیتا ہے جس میں ہر سطر ایک واقعہ ہے۔** پڑھنے والی ہر سطر، ہر سوال اور لاگ کی ہر سطر stderr پر جاتی ہے۔ macleanup کی ڈیسک ٹاپ ایپ یہی اسٹریم پڑھتی ہے؛ اسکرپٹ اور CI بھی اسے پڑھ سکتے ہیں۔ ساخت کا ورژن **1**،‏ macleanup 5.1.0 سے۔

```bash
npx macleanup --dry-run --all --json-events
npx macleanup --only 3,5,23 --yes --json-events 2>/dev/null | jq -c 'select(.type=="section_result")'
```

`--json-events` کے ساتھ `--quiet` لاگو ہو جاتا ہے۔ یہ [`--json`](/reference/cli#json-output) کے ساتھ نہیں لگ سکتا، جو اب بھی آخر میں خلاصے کا ایک آبجیکٹ دیتا ہے۔ دونوں دینے پر کوڈ `2` کے ساتھ ختم ہوتا ہے۔

`--json-events` کو ایسا انتخاب بھی چاہیے جو مینیو سے نہ ہو: `--only`، `--profile` یا `--all`۔ اس کے بغیر کوڈ `2` کے ساتھ ختم ہوتا ہے۔

## لفافہ {#envelope}

ہر واقعے میں یہی تین فیلڈ ہوتے ہیں۔

| فیلڈ | قسم | مطلب |
|---|---|---|
| `v` | عدد | ساخت کا ورژن۔ اس صفحے کے لیے یہ `1` ہے۔ پڑھنے والا پروگرام اس سے بڑا انجان میجر ورژن رد کر دیتا ہے۔ |
| `type` | متن | نیچے دی گئی واقعات کی قسموں میں سے ایک۔ |
| `ts` | عدد | واقعہ لکھے جانے کا Unix وقت، ملی سیکنڈ میں۔ |

انجان فیلڈ نظر انداز کریں۔ نئے فیلڈ شامل ہونے سے `v` نہیں بڑھتا۔

## واقعات کی قسمیں، اسٹریم کی ترتیب میں {#event-types}

| `type` | کب | فیلڈ |
|---|---|---|
| `plan` | ایک بار، سب سے پہلے | `version` (CLI کا ورژن)، `dry_run` (bool)، `profile` (متن یا null)، `sections`: `{id, title, stamp, sudo, deep}` کی فہرست |
| `disk` | `plan` کے بعد، اور پھر `summary` سے پہلے | `phase` (`"before"` یا `"after"`)، `total_kb`، `free_kb`، `purgeable_kb` (معلوم نہ ہو تو null)، `snapshots` (مقامی APFS اسنیپ شاٹ کی تعداد)، `snapshot_note` (bool: تب true جب اسنیپ شاٹ خالی کی گئی جگہ روکے ہوئے ہو سکتے ہوں) |
| `section_start` | ہر سیکشن | `id`، `title`، `stamp` |
| `item` | ہر پاتھ جسے سیکشن چھوتا (ڈرائی رن) یا جسے اس نے چھوا (اصل رن) | `id` (سیکشن)، `path`، `kb`، `action` (`"delete"`، `"trash"`، `"archive"`، `"report"`، `"skip"`)، `unique` (bool: صارف کا ایسا ڈیٹا جس کی کوئی اور کاپی نہیں، اور جس پر رکھنے، آرکائیو کرنے یا حذف کرنے کا انتخاب چاہیے) |
| `progress` | جب سیکشن چیزوں پر کام کر رہا ہو | `id`، `done`، `total` (معلوم نہ ہو تو null) |
| `section_result` | ہر سیکشن، اس کے آخری `item` کے بعد | `id`، `status` (`"completed"`، `"skipped"`، `"failed"`)، `freed_kb`، `items` (تعداد)، `reason` (متن یا null؛ `skipped` اور `failed` کے لیے لازمی) |
| `error` | ایسا مسئلہ جس سے رن نہیں رکتا | `id` (سیکشن یا null)، `message` |
| `summary` | ایک بار، سب سے آخر میں | `attempted`، `completed`، `skipped`، `failed` (ہر ایک سیکشن نمبروں کی فہرست)، `freed_kb`، `disk_free_before_kb`، `disk_free_after_kb`، `elapsed_s`، `reports` (پاتھ)، `log` (پاتھ)، `dry_run` (bool) |

### سیکشن کے فیلڈ {#section-fields}

| فیلڈ | قدریں |
|---|---|
| `id` | 0 سے 27 تک ایک عدد: [سیکشن نمبر](/reference/sections)۔ |
| `title` | وہی متن جو `--list` دکھاتا ہے۔ |
| `stamp` | سیکشن کی واپسی کی قسم: [کیا حذف ہوتا ہے](/before-you-run/what-gets-deleted) کی تین قسمیں، اور صرف پڑھنے والے سیکشن۔ ان میں سے ایک: `"routine"` (کیش اور لاگ جنہیں سسٹم یا ٹول پھر سے بناتا ہے)، `"trash"` (Trash میں بھیجا گیا، Trash خالی کرنے تک واپس آ سکتا ہے)، `"permanent"` (ہمیشہ کے لیے ہٹایا گیا؛ صرف آپ کا اپنا بیک اپ واپس لا سکتا ہے) یا `"read"` (پڑھتا اور رپورٹ دیتا ہے، کوئی فائل نہیں بدلتا)۔ |
| `sudo` | ایڈمن پاس ورڈ مانگنے والے سیکشنز کے لیے `true`: 6، 7، 11، 13، 14، 20، 25۔ |
| `deep` | ان سیکشنز کے لیے `true` جنہیں مینیو کے بغیر چلنے والا رن `--i-understand-deep` کے بغیر رد کر دیتا ہے: 6، 10، 11، 14، 21، 24۔ |

## اسٹریم کی مثال {#example}

ایک سیکشن کے ڈرائی رن سے لی گئی، مختصر اور دوبارہ ترتیب دی ہوئی۔ قدریں مثال کے لیے ہیں، ناپی ہوئی نہیں؛ اصل میں ہر واقعہ ایک سطر ہوتا ہے۔

```json
{"v":1,"type":"plan","ts":1793318400000,"version":"5.1.0","dry_run":true,"profile":null,"sections":[{"id":3,"title":"Package-manager caches","stamp":"routine","sudo":false,"deep":false}]}
{"v":1,"type":"disk","ts":1793318400100,"phase":"before","total_kb":0,"free_kb":0,"purgeable_kb":null,"snapshots":0,"snapshot_note":false}
{"v":1,"type":"section_start","ts":1793318400200,"id":3,"title":"Package-manager caches","stamp":"routine"}
{"v":1,"type":"item","ts":1793318400300,"id":3,"path":"/Users/you/Library/Caches/Yarn","kb":0,"action":"delete","unique":false}
{"v":1,"type":"section_result","ts":1793318400400,"id":3,"status":"completed","freed_kb":0,"items":1,"reason":null}
{"v":1,"type":"disk","ts":1793318400500,"phase":"after","total_kb":0,"free_kb":0,"purgeable_kb":null,"snapshots":0,"snapshot_note":false}
{"v":1,"type":"summary","ts":1793318400600,"attempted":[3],"completed":[3],"skipped":[],"failed":[],"freed_kb":0,"disk_free_before_kb":0,"disk_free_after_kb":0,"elapsed_s":1,"reports":[],"log":"/Users/you/.macleanup/logs/macleanup-2026-10-30.log","dry_run":true}
```

مینیو کے بغیر چلنے والے رن میں چھوڑا گیا گہرا سیکشن ایسا نظر آتا ہے:

```json
{"v":1,"type":"section_result","ts":1793318400400,"id":10,"status":"skipped","freed_kb":0,"items":0,"reason":"needs --i-understand-deep"}
```

## ضمانتیں {#guarantees}

- **`plan` پہلی سطر ہے اور `summary` آخری۔** جو اسٹریم `summary` کے بغیر ختم ہو، اس کا مطلب ہے کہ پروسیس بیچ میں رک گیا۔ جس سیکشن کا `section_result` نہ ہو اسے `failed` سمجھیں، وجہ `"interrupted"` کے ساتھ۔
- **ڈرائی رن میں `item.action` وہ ہے جو ہوتا۔** کچھ نہیں بدلا جاتا، اور `freed_kb` وہی اندازہ ہے جو سیکشن آج دکھاتا ہے۔
- **پاتھ Mac پر ہی رہتے ہیں۔** یہ صرف اس مقامی اسٹریم، مقامی لاگ اور مقامی رپورٹ میں آتے ہیں۔ macleanup کہیں کچھ نہیں بھیجتا۔ ڈیسک ٹاپ ایپ `path` کبھی اپ لوڈ نہیں کرتی؛ سنک ہونے والے خلاصے میں صرف سیکشن نمبر، بائٹس کی گنتی، حالت اور macOS کا ورژن ہوتا ہے۔
- **متن JSON کے اصول سے escape ہوتا ہے**: بیک سلیش، ڈبل کوٹ اور کنٹرول کیریکٹر۔
- مینیو کے بغیر چلنے والے رن میں **گہرے سیکشن کو پھر بھی `--i-understand-deep` چاہیے**۔ اس کے بغیر سیکشن 6، 10، 11، 14، 21 اور 24 `skipped` ہو کر آتے ہیں، وجہ `"needs --i-understand-deep"` کے ساتھ۔
- **پاس ورڈ والے سیکشنز کو askpass مددگار چاہیے۔** مینیو کے بغیر چلانے والا پروگرام `MACLEANUP_ASKPASS` میں ایک چلنے والے askpass مددگار کا پاتھ دیتا ہے (ڈیسک ٹاپ ایپ ایسا ہی کرتی ہے)، اور اسکرپٹ `sudo` اسی کے ذریعے چلاتا ہے۔ یہ نہ ہو تو وہ سیکشن `skipped` ہو کر آتے ہیں، وجہ `"needs administrator password"` کے ساتھ۔

## ایگزٹ کوڈ {#exit-codes}

| کوڈ | `--json-events` کے ساتھ |
|---|---|
| `0` | رن مکمل ہوا، چاہے کچھ سیکشن چھوڑ دیے گئے ہوں |
| `1` | کم از کم ایک سیکشن ناکام ہوا |
| `2` | غلط آرگومنٹ |
| `130` | بیچ میں روک دیا گیا |

`--json-events` کے بغیر ایگزٹ کوڈ 5.0.0 والے ہی ہیں؛ [CLI کے ایگزٹ کوڈ](/reference/cli#exit-codes) دیکھیں۔

## آگے {#next}

- [CLI کا حوالہ](/reference/cli): ہر فلیگ، `--json-events` سمیت۔
- [رپورٹیں اور لاگ](/reference/reports-and-logs): رن کون سی فائلیں لکھتا ہے۔
- [ڈیسک ٹاپ ایپ](/desktop-app/overview): وہ ونڈو جو یہ اسٹریم پڑھتی ہے۔
