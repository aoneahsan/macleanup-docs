---
title: "macleanup की JSON इवेंट स्ट्रीम"
description: "macleanup के --json-events का स्कीमा, वर्शन 1: रन के stdout पर लिखे जाने वाले, लाइन से अलग किए JSON इवेंट, उनके फ़ील्ड, क्रम की गारंटी और एग्ज़िट कोड।"
topics: [reference, json, events, automation, scripting]
sidebar_position: 6
sidebar_label: "JSON इवेंट स्ट्रीम"
keywords: [macleanup json-events, macleanup ndjson, macleanup event schema, macleanup automation, section_result]
---

# JSON इवेंट स्ट्रीम

**`--json-events` रन को stdout पर लाइन से अलग किए JSON (NDJSON) की स्ट्रीम में बदल देता है, हर लाइन पर एक इवेंट।** पढ़ने वाली हर लाइन, सवाल और लॉग की लाइन stderr पर जाती है। macleanup का डेस्कटॉप ऐप यही स्ट्रीम पढ़ता है; स्क्रिप्ट और CI भी इसे पढ़ सकते हैं। स्कीमा वर्शन **1**, macleanup 5.1.0 से।

```bash
npx macleanup --dry-run --all --json-events
npx macleanup --only 3,5,23 --yes --json-events 2>/dev/null | jq -c 'select(.type=="section_result")'
```

`--json-events` के साथ `--quiet` भी लागू होता है। इसे [`--json`](/reference/cli#json-output) के साथ नहीं लगाया जा सकता, जो अब भी अंत में सार का एक ऑब्जेक्ट देता है। दोनों देने पर कोड `2` के साथ बंद होता है।

`--json-events` को बिना इंटरैक्शन वाला चुनाव भी चाहिए: `--only`, `--profile` या `--all`। इसके बिना यह कोड `2` के साथ बंद होता है।

## हर इवेंट का ढाँचा {#envelope}

हर इवेंट में यही तीन फ़ील्ड होते हैं।

| फ़ील्ड | प्रकार | मतलब |
|---|---|---|
| `v` | पूर्णांक | स्कीमा का वर्शन। इस पेज के लिए यह `1` है। पढ़ने वाला प्रोग्राम ऐसे बड़े major वर्शन को नामंज़ूर करता है जिसे वह नहीं जानता। |
| `type` | स्ट्रिंग | नीचे दिए इवेंट के प्रकारों में से एक। |
| `ts` | पूर्णांक | इवेंट लिखे जाने का Unix समय, मिलीसेकंड में। |

जो फ़ील्ड पहचान में न आएँ, उन्हें अनदेखा करें। नए फ़ील्ड जुड़ने से `v` नहीं बढ़ता।

## इवेंट के प्रकार, स्ट्रीम के क्रम में {#event-types}

| `type` | कब | फ़ील्ड |
|---|---|---|
| `plan` | एक बार, सबसे पहले | `version` (CLI का वर्शन), `dry_run` (bool), `profile` (स्ट्रिंग या null), `sections` — `{id, title, stamp, sudo, deep}` की सूची |
| `disk` | `plan` के बाद, और फिर `summary` से पहले | `phase` (`"before"` या `"after"`), `total_kb`, `free_kb`, `purgeable_kb` (पता न हो तो null), `snapshots` (स्थानीय APFS स्नैपशॉट की गिनती), `snapshot_note` (bool: true जब स्नैपशॉट ने खाली की गई जगह रोक रखी हो सकती है) |
| `section_start` | हर सेक्शन | `id`, `title`, `stamp` |
| `item` | हर पाथ जिसे सेक्शन छुएगा (ड्राई रन) या जिसे छुआ (असली रन) | `id` (सेक्शन), `path`, `kb`, `action` (`"delete"`, `"trash"`, `"archive"`, `"report"`, `"skip"`), `unique` (bool: यूज़र का ऐसा डेटा जिसकी दूसरी कॉपी नहीं, और जिसके लिए रखने, आर्काइव करने या मिटाने का चुनाव चाहिए) |
| `progress` | जब सेक्शन चीज़ों पर काम कर रहा हो | `id`, `done`, `total` (पता न हो तो null) |
| `section_result` | हर सेक्शन, उसके आखिरी `item` के बाद | `id`, `status` (`"completed"`, `"skipped"`, `"failed"`), `freed_kb`, `items` (गिनती), `reason` (स्ट्रिंग या null; `skipped` और `failed` के लिए ज़रूरी) |
| `error` | ऐसी समस्या जिससे रन नहीं रुकता | `id` (सेक्शन या null), `message` |
| `summary` | एक बार, सबसे आखिर में | `attempted`, `completed`, `skipped`, `failed` (हर एक सेक्शन id की सूची), `freed_kb`, `disk_free_before_kb`, `disk_free_after_kb`, `elapsed_s`, `reports` (पाथ), `log` (पाथ), `dry_run` (bool) |

### सेक्शन के फ़ील्ड {#section-fields}

| फ़ील्ड | मान |
|---|---|
| `id` | 0 से 27 तक का पूर्णांक — [सेक्शन का नंबर](/reference/sections)। |
| `title` | वही टेक्स्ट जो `--list` दिखाता है। |
| `stamp` | सेक्शन की वापसी का प्रकार: [क्या-क्या मिटता है](/before-you-run/what-gets-deleted) के तीन प्रकार, और सिर्फ़ पढ़ने वाले सेक्शन। इनमें से एक: `"routine"` (कैश और लॉग जिन्हें सिस्टम या टूल दोबारा बना लेता है), `"trash"` (रद्दी में भेजा गया, रद्दी खाली होने तक वापस मिल सकता है), `"permanent"` (हमेशा के लिए हटाया गया; सिर्फ़ आपका अपना बैकअप उसे वापस लाता है) या `"read"` (पढ़ता है और रिपोर्ट देता है, कोई फ़ाइल नहीं बदलता)। |
| `sudo` | उन सेक्शन के लिए `true` जो एडमिन पासवर्ड माँगते हैं: 6, 7, 11, 13, 14, 20, 25। |
| `deep` | उन सेक्शन के लिए `true` जिन्हें बिना इंटरैक्शन वाला रन `--i-understand-deep` के बिना नामंज़ूर करता है: 6, 10, 11, 14, 21, 24। |

## स्ट्रीम का उदाहरण {#example}

एक सेक्शन के ड्राई रन से, छोटा करके और नए सिरे से जमाकर। मान उदाहरण के लिए हैं, नाप नहीं; असल में हर इवेंट एक लाइन का होता है।

```json
{"v":1,"type":"plan","ts":1793318400000,"version":"5.1.0","dry_run":true,"profile":null,"sections":[{"id":3,"title":"Package-manager caches","stamp":"routine","sudo":false,"deep":false}]}
{"v":1,"type":"disk","ts":1793318400100,"phase":"before","total_kb":0,"free_kb":0,"purgeable_kb":null,"snapshots":0,"snapshot_note":false}
{"v":1,"type":"section_start","ts":1793318400200,"id":3,"title":"Package-manager caches","stamp":"routine"}
{"v":1,"type":"item","ts":1793318400300,"id":3,"path":"/Users/you/Library/Caches/Yarn","kb":0,"action":"delete","unique":false}
{"v":1,"type":"section_result","ts":1793318400400,"id":3,"status":"completed","freed_kb":0,"items":1,"reason":null}
{"v":1,"type":"disk","ts":1793318400500,"phase":"after","total_kb":0,"free_kb":0,"purgeable_kb":null,"snapshots":0,"snapshot_note":false}
{"v":1,"type":"summary","ts":1793318400600,"attempted":[3],"completed":[3],"skipped":[],"failed":[],"freed_kb":0,"disk_free_before_kb":0,"disk_free_after_kb":0,"elapsed_s":1,"reports":[],"log":"/Users/you/.macleanup/logs/macleanup-2026-10-30.log","dry_run":true}
```

बिना इंटरैक्शन वाले रन में छोड़ा गया गहरा सेक्शन ऐसा दिखता है:

```json
{"v":1,"type":"section_result","ts":1793318400400,"id":10,"status":"skipped","freed_kb":0,"items":0,"reason":"needs --i-understand-deep"}
```

## गारंटियाँ {#guarantees}

- **`plan` पहली लाइन है और `summary` आखिरी।** जो स्ट्रीम `summary` के बिना खत्म हो, उसका मतलब है कि प्रोसेस बीच में रुका। जिस सेक्शन का `section_result` न हो, उसे `failed` मानें, वजह `"interrupted"`।
- **ड्राई रन में `item.action` वह है जो होता।** कुछ नहीं बदलता, और `freed_kb` वही अनुमान है जो सेक्शन आज दिखाता है।
- **पाथ Mac पर ही रहते हैं।** वे सिर्फ़ इस स्थानीय स्ट्रीम, स्थानीय लॉग और स्थानीय रिपोर्ट में आते हैं। macleanup कहीं कुछ नहीं भेजता। डेस्कटॉप ऐप `path` कभी अपलोड नहीं करता; सिंक हुए रन के सार में सिर्फ़ सेक्शन id, बाइट की गिनती, स्थितियाँ और macOS का वर्शन होता है।
- **स्ट्रिंग JSON के नियम से एस्केप होती हैं** — बैकस्लैश, डबल कोट और कंट्रोल कैरेक्टर।
- **गहरे सेक्शन को अब भी `--i-understand-deep` चाहिए** जब रन में इंटरैक्शन न हो। इसके बिना सेक्शन 6, 10, 11, 14, 21 और 24 `skipped` लौटते हैं, वजह `"needs --i-understand-deep"`।
- **पासवर्ड वाले सेक्शन को askpass हेल्पर चाहिए।** बिना इंटरैक्शन वाला प्रोग्राम `MACLEANUP_ASKPASS` में एक चलने लायक askpass हेल्पर देता है (डेस्कटॉप ऐप यही करता है), और स्क्रिप्ट `sudo` उसी से गुज़ारती है। उसके बिना ये सेक्शन `skipped` लौटते हैं, वजह `"needs administrator password"`।

## एग्ज़िट कोड {#exit-codes}

| कोड | `--json-events` के साथ |
|---|---|
| `0` | रन पूरा हुआ, भले ही कुछ सेक्शन छोड़े गए हों |
| `1` | कम से कम एक सेक्शन विफल हुआ |
| `2` | गलत विकल्प या मान |
| `130` | बीच में रोका गया |

`--json-events` के बिना एग्ज़िट कोड वही हैं जो 5.0.0 में थे — देखें [CLI के एग्ज़िट कोड](/reference/cli#exit-codes)।

## आगे {#next}

- [CLI संदर्भ](/reference/cli) — हर विकल्प, `--json-events` समेत।
- [रिपोर्ट और लॉग](/reference/reports-and-logs) — रन कौन-सी फ़ाइलें लिखता है।
- [डेस्कटॉप ऐप](/desktop-app/overview) — वह विंडो जो यह स्ट्रीम पढ़ती है।
