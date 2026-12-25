---
title: "macleanup रिपोर्ट और लॉग कहाँ लिखता है"
description: "macleanup सेशन के तारीख वाले लॉग और हर सेक्शन की रिपोर्ट कहाँ लिखता है, हर एक में क्या होता है, और उनकी जगह कैसे बदलें, उन्हें कैसे छोड़ें या पुरानी कैसे छाँटें।"
topics: [reference, logs, artefacts, output]
sidebar_position: 5
sidebar_label: "रिपोर्ट और लॉग"
keywords: [macleanup logs, macleanup report files, dot macleanup directory, prune-history]
---

# रिपोर्ट और लॉग

**macleanup का हर रन तारीख वाला लॉग लिखता है, और सूची बनाने वाले सेक्शन तारीख वाली `.txt` फ़ाइल भी लिखते हैं।** दोनों आपके होम फ़ोल्डर में रहते हैं — npx के कैश में कभी नहीं — इसलिए हर रन और उसके बाद कैश हटने पर भी बने रहते हैं।

## फ़ाइलें कहाँ हैं {#where-the-files-live}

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

## हर फ़ाइल में क्या है {#what-each-file-holds}

| फ़ाइल | किसने लिखी | क्या है |
|---|---|---|
| `orphans-*.txt` | सेक्शन 12 | ऐप का डेटा जिसका मूल ऐप इंस्टॉल नहीं है; 5.1.0 से वे मिलती-जुलती चीज़ें भी, जो हाल में छुए जाने की वजह से छोड़ी गईं, जाँच के लिए |
| `unused-apps-*.txt` | सेक्शन 21 | `--threshold` दिन से ज़्यादा अनछुए ऐप |
| `large-files-*.txt` | सेक्शन 18 | `$HOME` में ≥ 500 MB की हर चीज़, उम्र की छँटाई के बिना |
| `stale-build-*.txt` | सेक्शन 23 | `--stale-build-days` से ज़्यादा अनछुए बिल्ड फ़ोल्डर |
| `large-stale-*.txt` | सेक्शन 24 | ≥ `--large-file-size-gb` GB की फ़ाइलें, `--large-file-days` से ज़्यादा अनछुई |
| `launch-audit-*.txt` | सेक्शन 25 | जिनका ऐप नहीं बचा, वे LaunchAgents और LaunchDaemons; 5.1.0 से launchd के दोनों डोमेन, आपके यूज़र और सिस्टम, में चालू Homebrew और दूसरी कंपनियों की सेवाएँ भी |
| `disk-usage-*.txt` | सेक्शन 26 | `$HOME` और `~/Library` में फ़ोल्डर के हिसाब से इस्तेमाल |

ये फ़ाइलें **ड्राई रन में भी** लिखी जाती हैं, इसलिए दावेदारों की लंबी सूची जाँचने का यह सबसे आरामदेह तरीका है — Terminal में ऊपर स्क्रोल करने से कहीं बेहतर:

```bash
macleanup --only 23 --stale-build-days 90 --dry-run
open ~/.macleanup/reports/
```

सेक्शन 12 की रिपोर्ट में छोड़ी गई कोई चीज़ इसका सबूत नहीं कि पीछे कुछ नहीं बचा; सूची खुद जाँचें। सेक्शन 25 launchd के दोनों डोमेन पढ़ता है, क्योंकि एक डोमेन में `brew services list` `none` बता सकता है जबकि root की सेवा चल रही हो।

[`--archive-path`](/reference/cli#archive-path) से लिखे आर्काइव में सेटिंग, सेशन या कुंजियाँ हो सकती हैं, इसलिए फ़ोल्डर का मोड 700 और हर फ़ाइल का 600 है।

## सेशन का सार {#session-summary}

5.1.0 से रन के अंत का सार सेक्शन को चार तरह से गिनता है:

| गिनती | मतलब |
|---|---|
| शुरू हुए | हर सेक्शन जिसे रन ने चुना |
| पूरे हुए | जिन सेक्शन का काम पूरा हुआ |
| छोड़े गए | जो सेक्शन नहीं चले, हर एक वजह के साथ, जैसे `--i-understand-deep` के बिना नामंज़ूर हुआ गहरा सेक्शन |
| विफल | जो सेक्शन एरर पर रुक गए |

छोड़ा गया या विफल सेक्शन कभी पूरा हुआ नहीं गिना जाता।

सार में स्थानीय APFS स्नैपशॉट की संख्या भी होती है। **जब तक macOS वे स्नैपशॉट नहीं छोड़ता, मिटाई गई फ़ाइलों से डिस्क की जगह शायद खाली न हो**, इसलिए खाली जगह अनुमान से कम बढ़ सकती है। Time Machine के स्थानीय स्नैपशॉट सेक्शन 11 सँभालता है; उसे चुनने से पहले [उसके बारे में](/reference/sections#section-11--time-machine-local-snapshots) पढ़ें।

## पहचान वाला हेडर {#the-credits-header}

हर लॉग और हर `.txt` एक हेडर से शुरू होती है, जिसमें टूल का वर्शन, लेखक, रिपॉज़िटरी का URL, npm का URL, रन का समय और होस्ट होता है। इसलिए हर फ़ाइल अपनी पहचान खुद बताती है — महीनों बाद जब वह किसी टिकट में चिपकी मिले और किसी को याद न हो कि वह कहाँ से आई, तब यह काम आता है।

## ये कहाँ जाएँ, यह तय करना {#controlling-where-they-go}

| विकल्प | एनवायरनमेंट वेरिएबल | डिफ़ॉल्ट |
|---|---|---|
| `--logs-dir PATH` | `MACLEANUP_LOGS_DIR` | `~/.macleanup/logs` |
| `--reports-dir PATH` | `MACLEANUP_REPORTS_DIR` | `~/.macleanup/reports` |

```bash
macleanup --logs-dir /tmp/mc --reports-dir /tmp/mc-out --only 18
```

## इन्हें बंद करना {#turning-them-off}

| डिफ़ॉल्ट बर्ताव | कैसे बदलें |
|---|---|
| लॉग हमेशा रखे जाते हैं, हर दिन का एक | `--cleanup-logs-on-finish` बंद होते समय **इस रन का** लॉग मिटाता है |
| हर संबंधित सेक्शन की एक `.txt` लिखी जाती है | `--no-reports` सबको छोड़ देता है; सेशन का लॉग फिर भी लिखा जाता है |

```bash
macleanup --only 18 --cleanup-logs-on-finish   # एक बार का स्कैन, पीछे कुछ नहीं छूटता
macleanup --all --yes --no-reports             # cron का रन, सिर्फ़ लॉग
```

एक दिन का लॉग करीब 50 KB का होता है, इसलिए इन्हें रखने में लगभग कोई जगह नहीं जाती।

## अपना इतिहास देखना {#reviewing-your-history}

```bash
macleanup --stats
```

डेटा फ़ोल्डर की जगह, लॉग की गिनती और कुल साइज़, सबसे पुराना और सबसे नया लॉग, `.txt` की गिनती और कुल साइज़, और सबसे नई आठ फ़ाइलें दिखाता है।

## पुरानी फ़ाइलें छाँटना {#pruning-old-artefacts}

```bash
macleanup --prune-history 30 --dry-run   # 30 दिन की छँटाई का प्रीव्यू
macleanup --prune-history 30             # सच में छाँटें
macleanup --prune-history                # डिफ़ॉल्ट: 90 दिन से पुरानी
```

दोनों सबफ़ोल्डर से N दिन से पुराने लॉग **और** `.txt` फ़ाइलें मिटाता है। यह `--dry-run` को मानता है और तुरंत बंद होने वाला कमांड है — कभी मेन्यू नहीं खोलता, न सफ़ाई का कोई सेक्शन चलाता है।

## डेटा फ़ोल्डर हटाना {#removing-the-data-directory}

```bash
macleanup --uninstall-data --dry-run   # देखें कि क्या जाएगा
macleanup --uninstall-data             # हटाएँ, लिखकर पुष्टि करने के बाद
```

पूरा `~/.macleanup` फ़ोल्डर हटाता है — लॉग, `.txt` फ़ाइलें और पहले रन का निशान। निशान मिटने पर अगले रन में एक बार वाला स्वागत संदेश फिर दिखता है।

npm पैकेज अनइंस्टॉल करने से यह फ़ोल्डर **नहीं** हटता। सब कुछ हटाना हो, तो पहले `--uninstall-data` चलाएँ।

## मशीन के पढ़ने लायक आउटपुट {#machine-readable-output}

स्क्रिप्ट के लिए `.txt` पढ़ने से `--json` आम तौर पर बेहतर है:

```bash
macleanup --all --yes --json | jq '{freed: .freed_kb, sections: .sections_done}'
```

ऑब्जेक्ट की `reports` सूची में **उसी रन की** लिखी फ़ाइलें होती हैं; 4.6.1 से पहले उसमें फ़ोल्डर की हर चीज़ आती थी, उसी दिन के पिछले रन की बची फ़ाइलें भी। पूरा ढाँचा: [`--json`](/reference/cli#json-output)।

रन को चलते-चलते देखने के लिए — हर सेक्शन, चीज़ और नतीजा — इसके बजाय [`--json-events`](/reference/json-events) इस्तेमाल करें। उसके `summary` इवेंट में शुरू हुए, पूरे हुए, छोड़े गए और विफल सेक्शन के id होते हैं, और `disk` इवेंट में स्नैपशॉट की गिनती।

## आगे {#next}

- [कॉन्फ़िगरेशन](/reference/configuration) — ये फ़ोल्डर हमेशा के लिए तय करें।
- [CLI संदर्भ](/reference/cli) — `--stats`, `--prune-history`, `--json`।
- [रेसिपी](/recipes) — जाँच के लिए आउटपुट सहेजना।
