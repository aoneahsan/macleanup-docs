---
title: "macleanup का कॉन्फ़िगरेशन: फ़ाइल और वेरिएबल"
description: "macleanup के डिफ़ॉल्ट ~/.macleanuprc में एक बार तय करें, एनवायरनमेंट वेरिएबल से लॉग और रिपोर्ट की जगह बदलें, और जानें कि इनमें से कौन किस पर भारी पड़ता है।"
topics: [reference, configuration, config-file, environment]
sidebar_position: 4
sidebar_label: "कॉन्फ़िगरेशन"
keywords: [macleanuprc, macleanup config file, MACLEANUP_LOGS_DIR, macleanup defaults]
---

# कॉन्फ़िगरेशन

**macleanup अपने डिफ़ॉल्ट एक कॉन्फ़िग फ़ाइल और दो एनवायरनमेंट वेरिएबल से पढ़ता है, और कमांड लाइन पर दिए विकल्प हमेशा भारी पड़ते हैं।** यहाँ की कोई चीज़ यह नहीं बदलती कि सेक्शन क्या करता है — बदलती हैं वे संख्याएँ जिनसे सेक्शन फ़ैसला करता है, और यह कि फ़ाइलें कहाँ लिखी जाएँ।

## कौन किस पर भारी {#precedence}

```
CLI flag  >  environment variable  >  ~/.macleanuprc  >  built-in default
```

कॉन्फ़िग फ़ाइल कमांड लाइन से **पहले** पढ़ी जाती है, इसलिए लिखा हुआ विकल्प हमेशा उस पर भारी पड़ता है।

## कॉन्फ़िग फ़ाइल {#the-config-file}

डिफ़ॉल्ट जगह `~/.macleanuprc`, या जहाँ `$MACLEANUP_RC` इशारा करे।

```ini
# ~/.macleanuprc
# # से शुरू होने वाली लाइनें टिप्पणी हैं। खाली लाइनें अनदेखी की जाती हैं।

cache-age-days = 60
idle-days = 120
large-file-size-gb = 2
notify = true
```

### मान्य कुंजियाँ {#recognised-keys}

| कुंजी | प्रकार | बराबर का विकल्प |
|---|---|---|
| `cache-age-days` | पूर्णांक | [`--cache-age-days`](/reference/cli#cache-age-days) |
| `idle-days` | पूर्णांक | [`--idle-days`](/reference/cli#idle-days) |
| `threshold` | पूर्णांक | [`--threshold`](/reference/cli#threshold) |
| `stale-build-days` | पूर्णांक | [`--stale-build-days`](/reference/cli#stale-build-days) |
| `large-file-days` | पूर्णांक | [`--large-file-days`](/reference/cli#large-file-days) |
| `large-file-size-gb` | पूर्णांक | [`--large-file-size-gb`](/reference/cli#large-file-size-gb) |
| `scan-roots` | स्ट्रिंग | [`--scan-roots`](/reference/cli#scan-roots) |
| `quiet` | `1` / `true` | [`--quiet`](/reference/cli#quiet) |
| `notify` | `1` / `true` | [`--notify`](/reference/cli#notify) |
| `brew-autoremove` | `1` / `true` | [`--brew-autoremove`](/reference/cli#brew-autoremove) |

बाकी कोई भी कुंजी अनदेखी की जाती है।

### फ़ाइल कैसे पढ़ी जाती है {#how-the-file-is-parsed}

यह जानना काम का है, क्योंकि यह फ़ाइल चीज़ें मिटाने वाले टूल पर असर डालती है:

- इसे `read` से पढ़ा जाता है — **कभी source नहीं किया जाता और कभी `eval` नहीं होता**। फ़ाइल में लिखा शेल कमांड नहीं चलता।
- सिर्फ़ ऊपर की सूची वाली कुंजियाँ मानी जाती हैं।
- बिगड़ी हुई लाइन पर चेतावनी आती है और उसे छोड़ दिया जाता है। एक फ़ालतू लाइन टूल को ठप नहीं कर सकती।

### फ़ाइल क्या नहीं कर सकती {#what-the-file-cannot-do}

`--dry-run`, `--yes`, `--i-understand-deep`, `--only`, `--all` या `--profile` के लिए कोई कुंजी नहीं है। **कौन-से सेक्शन चलें और उनकी पुष्टि हो या नहीं, यह हमेशा कमांड लाइन पर साफ़-साफ़ लिया गया फ़ैसला है।** यह जान-बूझकर है: कॉन्फ़िग फ़ाइल कभी प्रीव्यू को मिटाने में नहीं बदल पानी चाहिए।

## एनवायरनमेंट वेरिएबल {#environment-variables}

| वेरिएबल | बराबर का विकल्प |
|---|---|
| `MACLEANUP_LOGS_DIR` | [`--logs-dir`](/reference/cli#logs-dir) |
| `MACLEANUP_REPORTS_DIR` | [`--reports-dir`](/reference/cli#reports-dir) |
| `MACLEANUP_RC` | कॉन्फ़िग फ़ाइल का पाथ (डिफ़ॉल्ट `~/.macleanuprc`) |

```bash
export MACLEANUP_LOGS_DIR=/var/log/macleanup
export MACLEANUP_REPORTS_DIR=/var/log/macleanup/reports
```

दोनों सेट हों, तो कमांड लाइन के विकल्प भारी पड़ते हैं।

## काम के कॉन्फ़िगरेशन {#useful-configurations}

### सावधान डिफ़ॉल्ट {#a-cautious-default}

सीमाएँ बढ़ाएँ, ताकि सिर्फ़ सच में बहुत पुरानी चीज़ें दायरे में आएँ, और किसी प्रोजेक्ट फ़ोल्डर को स्कैन करने वाले सेक्शन से बाहर रखें:

```ini
# ~/.macleanuprc
cache-age-days = 180
idle-days = 365
large-file-size-gb = 5
scan-roots = /Users/you/Code:/Users/you/Projects
```

### बार-बार सफ़ाई के लिए डिफ़ॉल्ट {#a-frequent-cleaner-default}

सफ़ाई हर हफ़्ते होती हो, तो 100 दिन के डिफ़ॉल्ट में शायद ही कुछ आता है:

```ini
# ~/.macleanuprc
cache-age-days = 30
idle-days = 60
stale-build-days = 45
notify = true
```

### हर प्रोजेक्ट का अपना कॉन्फ़िग {#a-per-project-config}

`MACLEANUP_RC` से कोई रिपॉज़िटरी आपके होम फ़ोल्डर को छुए बिना अपनी सेटिंग साथ रख सकती है:

```bash
MACLEANUP_RC=./tools/macleanup.rc macleanup --only 23 --dry-run
```

## देखें कि क्या लागू है {#verify-what-is-in-effect}

`--help` सहायता **आपके मौजूदा कॉन्फ़िग के डिफ़ॉल्ट भरकर** दिखाता है, इसलिए फ़ाइल पढ़ी गई या नहीं, यह जाँचने का सबसे तेज़ तरीका यही है:

```bash
macleanup --help
```

कोई मान गलत लगे, तो देखें कि शेल में `MACLEANUP_RC` किसी अनपेक्षित जगह तो इशारा नहीं कर रहा:

```bash
echo "${MACLEANUP_RC:-~/.macleanuprc}"
```

## आगे {#next}

- [CLI संदर्भ](/reference/cli) — वे विकल्प जिनकी जगह ये कुंजियाँ लेती हैं।
- [रिपोर्ट और लॉग](/reference/reports-and-logs) — फ़ोल्डर में क्या होता है।
- [रेसिपी](/recipes) — कॉन्फ़िग और विकल्प मिलाने वाले कमांड।
