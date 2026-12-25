---
title: "npx, npm या git से macleanup इंस्टॉल करें"
description: "macOS 11 या नए पर macleanup चलाने के तीन तरीके: npx से बिना कुछ इंस्टॉल किए, npm के ग्लोबल इंस्टॉल से, या git की कॉपी से, जिसे Node नहीं चाहिए।"
topics: [installation, npx, npm, macos, setup]
sidebar_position: 1
sidebar_label: "इंस्टॉलेशन"
keywords: [install macleanup, npx macleanup, macleanup npm, macos cleanup install]
---

# इंस्टॉलेशन

**macleanup तीन तरीकों से चलता है, और तीनों वही स्क्रिप्ट उन्हीं विकल्पों के साथ चलाते हैं।** इस्तेमाल कितनी बार होगा, इससे चुनें: कभी-कभार की सफ़ाई के लिए `npx`, नियमित सफ़ाई के लिए ग्लोबल इंस्टॉल, और पहले हर लाइन पढ़नी हो या Node हो ही नहीं, तो git की कॉपी।

## ज़रूरतें {#requirements}

| | |
|---|---|
| ऑपरेटिंग सिस्टम | **macOS 11 या नया।** कहीं और टूल चलने से मना कर देता है — Linux या Windows के लिए कोई वर्शन नहीं है |
| शेल | bash **3.2+** — वही वर्शन जो Apple देता है, इसलिए कुछ इंस्टॉल नहीं करना |
| Node.js | सिर्फ़ तरीके 1 और 2 के लिए। git की कॉपी को नहीं चाहिए |
| आर्किटेक्चर | Apple silicon (arm64) और Intel (x64) |
| डिस्क | स्क्रिप्ट एक ही फ़ाइल है, करीब 150 KB की |

## तरीका 1 — बिना इंस्टॉल, `npx` से (सुझाया गया) {#method-1--zero-install-via-npx-recommended}

```bash
npx macleanup
```

npm पैकेज को अपने कैश में लाता है, इंटरैक्टिव मेन्यू चलाता है और बाद में कैश वापस ले लेता है। कुछ भी स्थायी रूप से इंस्टॉल नहीं होता।

```bash
npx macleanup --dry-run --all   # सुरक्षित सेट का प्रीव्यू, कुछ नहीं मिटता
npx macleanup --list            # हर सेक्शन दिखाएँ, फिर बंद
npx macleanup --version         # वर्शन दिखाएँ
```

npx का पुराना कैश छोड़कर सबसे नया प्रकाशित वर्शन लेने के लिए:

```bash
npx macleanup@latest --version
```

:::tip[आपके लॉग और रिपोर्ट कभी npx के कैश में नहीं होते]
वे आपके होम फ़ोल्डर के `~/.macleanup/{logs,reports}/` में लिखे जाते हैं, इसलिए हर `npx` रन और उसके बाद कैश हटने पर भी बने रहते हैं। देखें [रिपोर्ट और लॉग](/reference/reports-and-logs)।
:::

## तरीका 2 — ग्लोबल इंस्टॉल, `npm` से {#method-2--global-install-via-npm}

यह तब सबसे अच्छा है जब सफ़ाई नियमित हो या cron से चलती हो, जहाँ हर रन पर npx का डाउनलोड बेकार का काम है।

```bash
npm install -g macleanup
```

इससे आपके `PATH` पर **दो एक जैसे कमांड** आ जाते हैं:

```bash
macleanup --version
macleanup --version      # वही बाइनरी, वही काम
```

इस डॉक्यूमेंटेशन के उदाहरणों में `macleanup` लिखा है। उसकी जगह `npx macleanup` या `./macleanup.sh` बेझिझक लगाएँ — विकल्प ठीक वैसे ही पढ़े जाते हैं।

अपडेट करना और हटाना:

```bash
npm update -g macleanup     # अपडेट
npm uninstall -g macleanup  # कमांड हटाएँ
```

पैकेज अनइंस्टॉल करने से `~/.macleanup/` **नहीं** हटता। वह डेटा फ़ोल्डर भी मिटाना हो, तो अनइंस्टॉल से पहले [`macleanup --uninstall-data`](/reference/cli#uninstall-data) चलाएँ, या बाद में फ़ोल्डर हाथ से हटाएँ।

## तरीका 3 — सीधे git की कॉपी, Node के बिना {#method-3--direct-git-checkout-no-node-required}

यह तब चुनें जब चलाने से पहले सोर्स पढ़ना हो — और फ़ाइलें मिटाने वाले टूल से यह उम्मीद वाजिब है।

```bash
git clone https://github.com/aoneahsan/macleanup.git
cd macleanup
chmod +x macleanup.sh
./macleanup.sh
```

पूरा टूल दो फ़ाइलों का है:

| फ़ाइल | यह क्या है |
|---|---|
| `macleanup.sh` | पूरा टूल — सादा bash, कोई डिपेंडेंसी नहीं |
| `bin/macleanup.js` | छोटा Node लॉन्चर, जो ऊपर की स्क्रिप्ट पर सिर्फ़ `bash` चलाता है; यह इसलिए है कि `npx` काम करे |

किसी को भी किसी भी एडिटर में खोलें। न बिल्ड का चरण है, न मिनिफ़िकेशन, न साथ में कोई बाइनरी।

## इंस्टॉल जाँचें {#verify-the-install}

```bash
macleanup --version     # वर्शन दिखाता है
macleanup --list        # सभी 28 सेक्शन दिखाकर बंद होता है
```

दोनों में से कोई कमांड कुछ नहीं मिटाता, और सेक्शन नंबरों का मतलब जानने का सबसे तेज़ तरीका `--list` है।

## सबसे पहला कमांड {#first-command-to-run}

असली सफ़ाई से शुरू न करें। प्रीव्यू से शुरू करें:

```bash
macleanup --dry-run --all
```

फिर पूरी गाइड के लिए [आपका पहला रन](/getting-started/first-run) पढ़ें।

## वैकल्पिक: कॉन्फ़िग फ़ाइल {#optional-a-config-file}

वही सीमाएँ बार-बार लिखनी पड़ रही हों, तो उन्हें `~/.macleanuprc` में रख दें:

```ini
# ~/.macleanuprc
cache-age-days = 60
idle-days = 120
large-file-size-gb = 2
```

कमांड लाइन पर दिए गए विकल्प हमेशा फ़ाइल पर भारी पड़ते हैं। देखें [कॉन्फ़िगरेशन](/reference/configuration)।

## इंस्टॉल की समस्याएँ {#troubleshooting-the-install}

| लक्षण | वजह और हल |
|---|---|
| `npx: command not found` | Node इंस्टॉल नहीं है। इसे [nodejs.org](https://nodejs.org) से इंस्टॉल करें, या तरीका 3 अपनाएँ, जिसे Node नहीं चाहिए |
| `permission denied: ./macleanup.sh` | फ़ाइल को चलाने की अनुमति हट गई। `chmod +x macleanup.sh` |
| `this tool only runs on macOS. Detected platform: linux` | Linux के लिए कोई वर्शन नहीं है — स्क्रिप्ट सिर्फ़ macOS वाले पाथ और कमांड इस्तेमाल करती है |
| `bash 3.2+ required` | स्क्रिप्ट को बहुत पुराने bash से चलाया जा रहा है |

और लक्षण व हल: [समस्याओं के हल](/troubleshooting)।

## आगे {#next}

- [आपका पहला रन](/getting-started/first-run) — साथ-साथ चलने वाला सेशन, पहले प्रीव्यू।
- [क्या-क्या मिटता है](/before-you-run/what-gets-deleted) — किसी भी असली रन से पहले इसे पढ़ें।
- [CLI संदर्भ](/reference/cli) — हर विकल्प।
