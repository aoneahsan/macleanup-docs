---
title: "macleanup 5.0 पर अपग्रेड"
description: "macleanup 5.0.0 हर जगह एक ही नाम इस्तेमाल करता है: कमांड, डेटा फ़ोल्डर, कॉन्फ़िग फ़ाइल और वेरिएबल में क्या बदला, और 5.x का पहला रन क्या करता है।"
topics: [upgrade, migration, installation, configuration]
sidebar_position: 3
sidebar_label: "5.0 पर अपग्रेड"
keywords: [macleanup 5.0.0, upgrade macleanup, macleanup command renamed, macleanuprc, MACLEANUP_LOGS_DIR]
---

# 5.0 पर अपग्रेड

**macleanup 5.0.0 हर चीज़ के लिए एक ही नाम इस्तेमाल करता है: कमांड, स्क्रिप्ट, डेटा फ़ोल्डर, कॉन्फ़िग फ़ाइल और एनवायरनमेंट वेरिएबल।** इसे `macleanup` या `npx macleanup` से चलाएँ। ज़्यादातर अपग्रेड में हाथ से कुछ नहीं करना होता, क्योंकि 5.x का पहला रन आपके पुराने लॉग और रिपोर्ट कॉपी कर लेता है।

## क्या बदला {#what-changed}

| 5.0.0 से पहले | 5.0.0 से | पुराने नाम का क्या होता है |
|---|---|---|
| `mac-cleanup` कमांड | `macleanup` कमांड | हटा दिया गया। स्क्रिप्ट और शेल के alias में `macleanup` लिखें। |
| `mac-cleanup.sh` | `macleanup.sh` | पैकेज और रिपॉज़िटरी में नाम बदला गया। |
| `~/.mac-cleanup/` | `~/.macleanup/` | 5.x के पहले रन पर एक बार कॉपी होता है। मूल फ़ोल्डर अपनी जगह रहता है। |
| `~/.mac-cleanuprc` | `~/.macleanuprc` | नई फ़ाइल न हो तो अब भी पढ़ी जाती है, एक सूचना के साथ। |
| `MAC_CLEANUP_LOGS_DIR`, `MAC_CLEANUP_REPORTS_DIR`, `MAC_CLEANUP_RC` | `MACLEANUP_LOGS_DIR`, `MACLEANUP_REPORTS_DIR`, `MACLEANUP_RC` | नया वेरिएबल सेट न हो तो 5.x में अब भी पढ़े जाते हैं, एक सूचना के साथ। |
| रोज़ का लॉग `mac-cleanup-YYYY-MM-DD.log` | `macleanup-YYYY-MM-DD.log` | नए लॉग नया नाम लेते हैं। कॉपी हुए लॉग का नाम वही रहता है। |

## 5.x का पहला रन क्या करता है {#what-the-first-5x-run-does}

जब `~/.mac-cleanup/` हो और `~/.macleanup/` न हो, तो macleanup पूरा फ़ोल्डर `~/.macleanup/` में कॉपी करता है और उसके अंदर `.migrated-from-4x` नाम का निशान लिखता है। मूल फ़ोल्डर को वह कभी नहीं हटाता, न कहीं और ले जाता है। इसके बाद `--stats` और `--prune-history` नया फ़ोल्डर पढ़ते हैं।

```text
[NOTE] Copied /Users/you/.mac-cleanup to /Users/you/.macleanup. The old folder was left in place; remove it when you no longer need it.
```

कॉपी नाकाम हो, जैसे डिस्क भरी होने से, तो macleanup यह बताता है और पुराने लॉग व रिपोर्ट जहाँ थे वहीं रहते हैं।

## अपग्रेड पूरा करें {#finish-the-upgrade}

1. पुराना कमांड बुलाने वाली हर स्क्रिप्ट, alias या शेड्यूल किए जॉब को बदलें:

   ```bash
   macleanup --version   # macleanup 5.0.0
   ```

2. कॉन्फ़िग फ़ाइल हो, तो उसका नाम बदलें:

   ```bash
   mv ~/.mac-cleanuprc ~/.macleanuprc
   ```

3. शेल प्रोफ़ाइल में `MAC_CLEANUP_*` वेरिएबल हों, तो उनका नाम `MACLEANUP_*` कर दें।
4. जब पुराने लॉग और रिपोर्ट की ज़रूरत न रहे, तो पुराना फ़ोल्डर खुद हटाएँ। यह हमेशा के लिए मिटाना है, इसलिए पहले कॉपी जाँच लें:

   ```bash
   ls ~/.macleanup/reports
   rm -rf ~/.mac-cleanup
   ```

जब कोई चीज़ पुराना नाम इस्तेमाल नहीं करती, तो `[NOTE]` वाली लाइनें बंद हो जाती हैं।
