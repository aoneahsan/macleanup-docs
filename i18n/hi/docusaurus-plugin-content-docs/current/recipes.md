---
title: "macleanup की रेसिपी: मकसद के हिसाब से कमांड"
description: "macleanup के कॉपी करके चलाने लायक कमांड, मकसद के हिसाब से: डेवलपमेंट की जगह वापस पाएँ, फ़ैसले से पहले जाँचें, ऐप ठीक से अनइंस्टॉल करें, हर हफ़्ते की सफ़ाई ऑटोमेट करें।"
topics: [recipes, examples, cookbook, cli]
sidebar_position: 4
sidebar_label: "रेसिपी"
keywords: [macleanup examples, free disk space mac command, delete old node_modules, mac cleanup cron]
---

# रेसिपी

**चलने वाले कमांड, आपके मकसद के हिसाब से।** जो रेसिपी मिटा सकती है, वह पहले `--dry-run` के साथ दिखाई गई है। प्रीव्यू ठीक लगे, तो `--dry-run` हटाएँ — बाकी कमांड वही रहता है।

`npx macleanup`, `macleanup` या `./macleanup.sh` में से कोई भी लगाएँ; विकल्प वही हैं।

## पता करें कि जगह कहाँ गई {#find-out-where-the-space-went}

```bash
# सिर्फ़ पढ़ने वाला पूरा ऑडिट — .txt फ़ाइलें लिखता है, जिन्हें फ़ुरसत से पढ़ा जा सके
macleanup --profile audit --dry-run
open ~/.macleanup/reports/

# $HOME और ~/Library में फ़ोल्डर के हिसाब से इस्तेमाल
macleanup --only 26

# $HOME में ≥ 500 MB की हर फ़ाइल, उम्र की छँटाई के बिना
macleanup --only 18

# सिस्टम की हालत और अभी क्या चल रहा है
macleanup --only 0
```

यहीं से शुरू करें। किस फ़ोल्डर में 40 GB है, यह जानना आम तौर पर आँख मूँदकर सफ़ाई चलाने से बेहतर है।

## डेवलपमेंट में गई जगह वापस पाएँ {#reclaim-developer-disk-space}

```bash
# डेवलपमेंट के पूरे सेट का प्रीव्यू
macleanup --profile dev --dry-run

# डेवलपर कैश और Docker की छँटाई; Docker वॉल्यूम मिटाने का सवाल अलग है
macleanup --only "1,2,3,4" --dry-run

# सिर्फ़ Xcode: DerivedData, DeviceSupport, सिम्युलेटर के अवशेष
macleanup --only 1 --dry-run

# पैकेज मैनेजर के कैश, उम्र की ज़्यादा सख्त सीमा के साथ
macleanup --only 3 --cache-age-days 30 --dry-run

# Docker: कंटेनर, इमेज और बिल्ड कैश; वॉल्यूम के लिए अलग से इंटरैक्टिव yes चाहिए
macleanup --only 4 --dry-run
```

## पुराने बिल्ड फ़ोल्डर हटाएँ {#sweep-stale-build-directories}

सेक्शन 23 स्थायी रूप से मिटाता है। प्रीव्यू देखें, ज़रूरी चीज़ें बचाएँ, फिर चलाएँ।

```bash
# 90+ दिन से अनछुआ हर node_modules जैसा फ़ोल्डर
macleanup --only 23 --stale-build-days 90 --dry-run

# अपने असली प्रोजेक्ट फ़ोल्डर बताएँ
macleanup --only 23 --scan-roots "$HOME/repos:$HOME/code" --dry-run

# खास फ़ोल्डर बचाएँ — यह विकल्प बार-बार दिया जा सकता है
macleanup --only 23 \
  --exclude-path "$HOME/Code/active-client" \
  --exclude-path "$HOME/Code/side-project" \
  --stale-build-days 120 --dry-run
```

:::warning[दोबारा इंस्टॉल हो सकना गारंटी नहीं है]
मिटाया गया `node_modules` तभी लौटता है जब lockfile काम करे और रजिस्ट्री वे वर्शन अब भी देती हो। जिस रिपॉज़िटरी से अभी रिलीज़ निकल रही हो, उसे `--exclude-path` से बचाएँ।
:::

## लंबे समय से अनछुई बड़ी फ़ाइलें खोजें {#find-big-dormant-files}

```bash
# 2 GB+, 180 दिन से अनछुई
macleanup --only 24 --large-file-size-gb 2 --large-file-days 180 --dry-run

# 5 GB+, साल भर से अनछुई
macleanup --only 24 --large-file-size-gb 5 --large-file-days 365 --dry-run
```

सेक्शन 24 में atime और mtime **दोनों** सीमा से पुराने होने चाहिए। हाल में खोली गई फ़ाइल नहीं पकड़ी जाती, भले ही उसमें सालों से बदलाव न हुआ हो। सूची में कोई अपेक्षित फ़ाइल न हो, तो सीमा घटाएँ या सेक्शन 18 इस्तेमाल करें, जिसमें उम्र की छँटाई नहीं है।

चुनी हुई फ़ाइलें **रद्दी** में जाती हैं, इसलिए रद्दी खाली होने तक वापस मिल सकती हैं।

## जो ऐप अब काम के नहीं, उन्हें अनइंस्टॉल करें {#uninstall-apps-you-no-longer-use}

```bash
# कौन-से ऐप 60+ दिन से अनछुए हैं?
macleanup --only 21 --threshold 60 --dry-run

# साल भर या ज़्यादा
macleanup --only 21 --threshold 365 --dry-run

# इंटरैक्टिव मोड में जाँचें और चुनें (सुझाया गया)
macleanup --only 21 --threshold 180
```

इंटरैक्टिव रन में कई चीज़ें एक साथ चुनी जा सकती हैं — `all`, `1,3,5-7,12`, या `none`। ऐप और उनके साथ का डेटा रद्दी में जाता है।

:::danger[बिना निगरानी अनइंस्टॉल]
`macleanup --only 21 --yes --i-understand-deep` बिना और पूछे **हर** अनछुए ऐप को रद्दी में भेज देता है। पहले प्रीव्यू देखें, हमेशा।
:::

## सेटिंग खोए बिना कैश साफ़ करें {#clear-caches-without-losing-settings}

```bash
# कैश की हर परत
macleanup --profile cache-only --dry-run

# सिर्फ़ ब्राउज़र के कैश — इतिहास, लॉगिन और बुकमार्क नहीं छुए जाते
macleanup --only 19

# यूज़र कैश, sudo वाला सब कुछ छोड़कर
macleanup --only 5 --no-sudo
```

## Xcode दोबारा इंस्टॉल करने से पहले {#pre-flight-before-reinstalling-xcode}

```bash
macleanup --only "1,17" --dry-run
```

सेक्शन 1 DerivedData और सिम्युलेटर के अवशेष साफ़ करता है; सेक्शन 17 Xcode आर्काइव जाँचने के लिए दिखाता है।

:::note[आर्काइव में आपके dSYM हैं]
पहले से जारी बिल्ड का आर्काइव मिटाने पर उसकी क्रैश रिपोर्ट फिर नहीं पढ़ी जा सकतीं। चालू रिलीज़ के आर्काइव रखें।
:::

## लॉगइन आइटम जाँचें {#audit-login-items}

```bash
macleanup --only 25
```

ऐसे LaunchAgents और LaunchDaemons खोजता है जिनका प्रोग्राम अब मौजूद नहीं — धीमे लॉगइन और बैकग्राउंड के अनजाने प्रोसेस की आम वजह। sudo सिर्फ़ तब चाहिए जब `/Library/` की कोई चीज़ हटाना चुना जाए। बैच मोड में ऊपर का कमांड दावेदारों को हटाए बिना उनकी रिपोर्ट देता है। उन्हें बिना निगरानी हटाने के लिए `--yes` और `--i-understand-deep` दोनों चाहिए और इससे हर दावेदार चुन लिया जाता है, इसलिए पहले `--dry-run` से प्रीव्यू देखें।

## नियमित सफ़ाई ऑटोमेट करें {#automate-a-routine-sweep}

बिना निगरानी चलने से पहले ठीक उसी कमांड को `--dry-run` से जाँच लें।

```bash
# कदम 1 — जाँचें
macleanup --all --dry-run

# कदम 2 — जाँचे हुए कमांड को ऑटोमेट करें
macleanup --all --yes --quiet --notify
```

हर हफ़्ते का `launchd` जॉब, ग्लोबल इंस्टॉल के साथ:

```bash
# ~/Library/LaunchAgents/com.aoneahsan.macleanup.plist यह चलाता है:
/usr/local/bin/macleanup --all --yes --quiet --no-reports
```

`--all` सिर्फ़ सुरक्षित सेट है, और उसमें गहरे सेक्शन कभी नहीं होते — बिना निगरानी वाले जॉब से ठीक यही चाहिए।

## JSON के साथ स्क्रिप्ट {#scripting-with-json}

```bash
# सिर्फ़ खाली हुए KB की संख्या
macleanup --all --yes --json | jq .freed_kb

# खाली हुई जगह और कौन-से सेक्शन चले
macleanup --only 3,5 --yes --json | jq '{freed: .freed_kb, sections: .sections_done}'

# कुछ वापस न मिले, तो CI का चरण विफल करें
test "$(macleanup --all --yes --json | jq .freed_kb)" -gt 0
```

`--json` के साथ `--quiet` भी लागू होता है, और JSON के एक ऑब्जेक्ट को छोड़कर सब कुछ stderr पर जाता है, इसलिए stdout पाइप के लिए साफ़ रहता है।

## जाँचने के लिए प्रीव्यू सहेजें {#save-a-preview-for-review}

```bash
macleanup --profile deep --dry-run --no-color > ~/Desktop/macleanup-preview.txt
```

`--no-color` ANSI के रंग कोड हटाता है, ताकि फ़ाइल किसी भी एडिटर में पढ़ी जा सके।

## देखरेख {#housekeeping}

```bash
macleanup --stats                        # ~/.macleanup में क्या है
macleanup --prune-history 30 --dry-run   # 30 दिन की छँटाई का प्रीव्यू
macleanup --prune-history 30             # छँटाई
macleanup --uninstall-data               # ~/.macleanup पूरा हटाएँ
macleanup --check-update                 # क्या नया वर्शन आया है?
```

## महीने की बड़ी सफ़ाई {#the-heavy-monthly-clean}

```bash
# 1. पहले स्नैपशॉट
tmutil snapshot

# 2. प्रीव्यू
macleanup --profile deep --dry-run

# 3. चलाएँ, उन सेक्शन को छोड़कर जिन पर नियंत्रण अपने हाथ में रखना हो
macleanup --profile deep --exclude 17,23 --yes
```

## आगे {#next}

- [CLI संदर्भ](/reference/cli) — ऊपर इस्तेमाल हुआ हर विकल्प।
- [28 सेक्शन](/reference/sections) — हर नंबर क्या करता है।
- [प्रोफ़ाइल](/reference/profiles) — `--profile` के पीछे के सेट।
