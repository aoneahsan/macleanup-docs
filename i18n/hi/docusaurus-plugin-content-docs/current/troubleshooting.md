---
title: "macleanup की समस्याएँ, लक्षण के हिसाब से"
description: "macleanup में सच में आने वाली समस्याओं के लक्षण, वजह और हल: इंस्टॉल की नाकामी, कुछ न खोजने वाले सेक्शन, अनुमति के सवाल और धीमे स्कैन।"
topics: [troubleshooting, errors, fixes, support]
sidebar_position: 1
sidebar_label: "समस्याओं के हल"
keywords: [macleanup not working, macleanup command not found, section 23 finds nothing, macleanup permission]
---

# समस्याओं के हल

**पहले लक्षण, फिर वजह, फिर हल।** “यह ऐसे क्यों काम करता है” जैसे सवालों के लिए [आम सवाल](/faq) पढ़ें। v4.3.0 में सेक्शन 23 के बग से हटे टूल वापस लाने के लिए [वापसी](/recovery) पर जाएँ।

यहाँ कुछ काम न आए, तो:

```bash
macleanup --report-issue
```

इससे पहले से भरा GitHub issue खुलता है, जिसमें **आपकी मशीन पर ही** जुटाई गई सिस्टम की जानकारी होती है। Submit दबाने तक कुछ नहीं भेजा जाता।

## इंस्टॉल और चलाना {#install-and-invocation}

### `npx: command not found` {#npx-command-not-found}

Node इंस्टॉल नहीं है। इसे [nodejs.org](https://nodejs.org) से इंस्टॉल करें, या [git की कॉपी वाला तरीका](/getting-started/installation) अपनाएँ, जिसे Node नहीं चाहिए।

### `permission denied: ./macleanup.sh` {#permission-denied-macleanupsh}

फ़ाइल को चलाने की अनुमति हट गई — आम तौर पर zip खोलने या एक वॉल्यूम से दूसरे पर कॉपी करने से।

```bash
chmod +x macleanup.sh
./macleanup.sh
```

### `npm install -g` के बाद `command not found: macleanup` {#command-not-found-macleanup-after-npm-install--g}

शेल के `PATH` में npm का ग्लोबल bin फ़ोल्डर नहीं है।

```bash
npm config get prefix          # जैसे /usr/local
echo $PATH | tr ':' '\n'       # क्या इसमें <prefix>/bin है?
```

इसे `~/.zshrc` (या `~/.bash_profile`) में जोड़ें और फ़ाइल दोबारा लोड करें:

```bash
export PATH="$(npm config get prefix)/bin:$PATH"
```

अब `which macleanup` को पाथ दिखाना चाहिए।

### `bundled script not found at …macleanup.sh` {#bundled-script-not-found-at-macleanupsh}

npm पैकेज बिगड़ा हुआ है या अधूरा खुला है।

```bash
npm uninstall -g macleanup
npm cache clean --force
npm install -g macleanup
```

या कैश को पूरी तरह छोड़ दें: `npx --yes macleanup --version`।

### `this tool only runs on macOS. Detected platform: linux` {#this-tool-only-runs-on-macos-detected-platform-linux}

इसका कोई हल नहीं है और Linux के लिए कोई वर्शन नहीं है। macleanup macOS के अपने पाथ (`~/Library`, `/private/var/folders`, APFS स्नैपशॉट) पढ़ता है और `tmutil`, `xcrun`, `dscacheutil`, `mDNSResponder`, `launchctl` और `osascript` को बुलाता है। Linux में इनमें से किसी के बराबर कुछ नहीं है।

### `bash 3.2+ required` {#bash-32-required}

बहुत पुराना bash इस्तेमाल हो रहा है। इसे सिस्टम के bash से चलाएँ:

```bash
/bin/bash --version
/bin/bash macleanup.sh
```

### मौजूद विकल्प पर भी `Unknown option` {#unknown-option-on-a-flag-that-exists}

4.5.1 से पहले `--flag=value` वाला रूप एग्ज़िट कोड 2 के साथ नामंज़ूर होता था। या तो अपग्रेड करें, या खाली जगह वाला रूप लगाएँ:

```bash
macleanup --cache-age-days 30    # हमेशा चलता है
macleanup --cache-age-days=30    # 4.5.1 और उसके बाद
```

## सेक्शन को कुछ नहीं मिलता {#a-section-finds-nothing}

### “No large stale files found” — पर Finder में 5 GB की फ़ाइल दिखती है {#no-large-stale-files-found--but-finder-shows-a-5-gb-file}

सेक्शन 24 में `atime` और `mtime` **दोनों** सीमा से पुराने होने चाहिए। फ़ाइल हाल में खोली गई हो, तो उसका ऐक्सेस समय ताज़ा है और वह नहीं पकड़ी जाती। यह सुरक्षा नियम का काम है, बग नहीं।

```bash
macleanup --only 24 --large-file-days 30 --dry-run   # छोटी अवधि
macleanup --only 18                                  # सिर्फ़ साइज़ से, उम्र की छँटाई के बिना
```

### सेक्शन 23 शून्य पुरानी बिल्ड बताता है, पर पुराना `node_modules` वहीं है {#section-23-reports-zero-stale-builds-but-the-old-node_modules-is-right-there}

तीन वजहें हो सकती हैं:

**आपका एडिटर atime को ताज़ा रखता है।** ऑटोकंप्लीट के लिए फ़ाइलें पढ़ने वाला language server भी ऐक्सेस गिना जाता है। सीमा घटाएँ:

```bash
macleanup --only 23 --stale-build-days 30 --dry-run
```

**फ़ोल्डर किसी सुरक्षित टूलचेन पाथ के अंदर है।** सेक्शन 23 कभी `~/.bun`, `~/.pnpm-store`, `~/.local/share/pnpm`, `~/.npm-packages`, `~/.volta` या ऐसे ही फ़ोल्डर में नहीं जाता। टूलचेन के कैश सेक्शन 3 का काम हैं:

```bash
macleanup --only 3
```

**आपके स्कैन फ़ोल्डर में वह आता ही नहीं।** बताएँ कि आपका कोड कहाँ है:

```bash
macleanup --only 23 --scan-roots "$HOME/repos:$HOME/work:$HOME/code" --dry-run
```

### सेक्शन 23 का एरर: "no scan roots found, pass `--scan-roots`" {#section-23-errors-no-scan-roots-found-pass---scan-roots}

यह सही काम कर रहा है। सेक्शन 23 चुपचाप पूरा `$HOME` स्कैन करने से मना करता है — वही [v4.3.0 का बग](/recovery) था। वह आम डेवलपमेंट फ़ोल्डर (`~/Projects`, `~/Code`, `~/Developer`, `~/dev`, `~/repos`, `~/work`, `~/Documents`, `~/Desktop`, `~/Downloads`) खुद खोजता है, और कोई न मिले तो साफ़-साफ़ बताने को कहता है:

```bash
macleanup --only 23 --scan-roots "$HOME/path/to/your/code"
```

### सेक्शन 21 से वह ऐप छूट गया जो सालों से नहीं खुला {#section-21-missed-an-app-i-have-not-used-in-years}

आखिरी इस्तेमाल के पाँच संकेतों में से किसी से काम की तारीख नहीं मिली, इसलिए ऐप छोड़ दिया गया — गलत पकड़ का जोखिम लेने के बजाय टूल जान-बूझकर कम पकड़ता है।

आम वजहें: macOS अपडेट या `mdutil -E /` के बाद Spotlight दोबारा इंडेक्स बना रहा है; ऐप इंस्टॉल हुआ पर कभी खुला नहीं, इसलिए “आखिरी इस्तेमाल” का डेटा कहीं है ही नहीं; या ऐप अपनी स्थिति आम जगहों से बाहर रखता है।

इसका कोई अपने-आप होने वाला हल नहीं है। Spotlight का काम पूरा होने दें, या ऐप को खुद रद्दी में खींच दें।

### Docker वाला सेक्शन कहता है कि डीमन नहीं चल रहा {#docker-section-says-the-daemon-is-not-running}

Docker Desktop चालू करें और व्हेल वाले आइकॉन के थमने का इंतज़ार करें, फिर सेक्शन 4 दोबारा चलाएँ। या उसे छोड़ दें:

```bash
macleanup --all --exclude 4 --yes
```

### `xcrun simctl delete unavailable failed` {#xcrun-simctl-delete-unavailable-failed}

Xcode खुला है या बिल्ड कर रहा है और उसने सिम्युलेटर रनटाइम पर लॉक ले रखा है। Xcode पूरी तरह बंद करें और सेक्शन 1 दोबारा चलाएँ।

## मिटाना जिसका असर नहीं दिखा {#deletions-that-did-not-take-effect}

### रद्दी असल में खाली नहीं हुई {#the-trash-did-not-actually-empty}

उसकी कोई फ़ाइल लॉक है, किसी चलते ऐप के इस्तेमाल में है, या किसी और यूज़र की है।

```bash
ls -la  ~/.Trash/       # अब भी वहाँ क्या है
ls -laO ~/.Trash/       # 'uchg' फ़्लैग यानी यूज़र ने बदलाव पर रोक लगाई है
chflags -R nouchg ~/.Trash/
macleanup --only 10
```

### Time Machine के स्नैपशॉट मिट गए, पर खाली जगह नहीं बदली {#time-machine-snapshots-were-deleted-but-free-space-did-not-change}

यह सामान्य है। APFS स्नैपशॉट की जगह **धीरे-धीरे** वापस लेता है, जब डिस्क को सच में ज़रूरत हो। या तो पर्ज करवाएँ, या बस इंतज़ार करें:

```bash
macleanup --only 22
```

### सेक्शन sudo के संदेश के साथ छोड़ा गया {#a-section-was-skipped-with-a-sudo-message}

सेक्शन को root चाहिए, और या तो sudo नहीं मिला या `--no-sudo` दिया गया था। macleanup ऐसे सेक्शन को आधा चलाने के बजाय छोड़ देता है। sudo वाले सेक्शन 6, 7 (सिस्टम लॉग), 9 (सिस्टम अपडेट), 11, 13, 14, 20, 25 (सिस्टम LaunchAgents) और 27 (सिर्फ़ फ़ॉन्ट की वैकल्पिक सफ़ाई) हैं।

### गहरा सेक्शन बैच मोड में नामंज़ूर हुआ {#a-deep-section-was-refused-in-batch-mode}

यह भी सामान्य है। बिना निगरानी चलने के लिए सेक्शन 6, 10, 11, 14, 21 और 24 को `--yes` के **साथ** `--i-understand-deep` भी चाहिए:

```bash
macleanup --only 21 --yes                       # नामंज़ूर, चेतावनी देकर छोड़ता है
macleanup --only 21 --yes --i-understand-deep   # चलता है
macleanup --only 21 --yes --dry-run             # प्रीव्यू की हमेशा इजाज़त
```

## अनुमतियाँ {#permissions}

### `osascript` बार-बार ऑटोमेशन की अनुमति माँगता है {#osascript-keeps-asking-for-automation-permission}

एक ऐप दूसरे को चलाए, इसके लिए macOS साफ़ अनुमति माँगता है — यहाँ Finder को, रद्दी में भेजने और सूचना दिखाने के लिए।

**सिस्टम सेटिंग → गोपनीयता और सुरक्षा → ऑटोमेशन** खोलें, अपना टर्मिनल (Terminal, iTerm, Warp…) खोजें, और उसे **Finder** और **System Events** को चलाने की अनुमति दें।

`--notify` पूरा होने की सूचना के लिए है, Finder के रद्दी वाले काम के लिए नहीं। Finder का ऐक्सेस न मिले, तो सेक्शन 12, 21 और 24 चेतावनी देते हैं और चीज़ें अपनी जगह छोड़ देते हैं। ये सेक्शन दोबारा चलाने से पहले अनुमति दें।

## लॉग और रिपोर्ट {#logs-and-reports}

### `~/.macleanup/` मौजूद नहीं है {#macleanup-does-not-exist}

अब तक ऐसा कुछ नहीं चला जो फ़ाइल लिखता हो — `--list` और `--version` यह फ़ोल्डर नहीं बनाते। कोई भी सेक्शन चलाएँ:

```bash
macleanup --only 0
```

### रिपोर्ट फ़ाइलें आना बंद हो गईं {#report-files-stopped-appearing}

या तो `--no-reports` लगा है, या `MACLEANUP_REPORTS_DIR` ऐसी जगह इशारा करता है जहाँ लिखने की अनुमति नहीं।

```bash
echo "$MACLEANUP_REPORTS_DIR"
macleanup --reports-dir ~/.macleanup/reports --only 23 --dry-run
ls -la ~/.macleanup/reports/
```

### लॉग जमा हो रहे हैं {#logs-are-piling-up}

हर दिन की एक फ़ाइल, हमेशा रखी जाती है, करीब 50 KB की। कुछ साल में यह जुड़ जाता है:

```bash
macleanup --prune-history 90            # टूल की अपनी छँटाई
macleanup --cleanup-logs-on-finish      # हर रन में: इस रन का लॉग मिटाएँ
macleanup --uninstall-data              # ~/.macleanup पूरा हटाएँ
```

### ड्राई रन ने `freed_kb: 0` बताया {#a-dry-run-reported-freed_kb-0}

4.6.1 में ठीक किया गया। पुराने वर्शन हर फ़ोल्डर पर “would clear” लिखते थे पर जोड़ कभी नहीं करते थे, इसलिए प्रीव्यू हमेशा `0 B` दिखाता था। अपग्रेड करें:

```bash
npx macleanup@latest --version
```

## रफ़्तार {#performance}

### सेक्शन 18 या 24 में बहुत समय लगता है {#section-18-or-24-takes-a-long-time}

दोनों पूरा `$HOME` छानते हैं, जो बड़े होम फ़ोल्डर में धीमा है।

सेक्शन 18 सिर्फ़ पढ़ता है — उसे पूरा होने दें; आम तौर पर एक मिनट के आसपास लगता है। सेक्शन 24 का दायरा घटाया जा सकता है:

```bash
macleanup --only 24 --large-file-size-gb 5 --large-file-days 365 --dry-run
```

### सेक्शन 23 धीमा है {#section-23-is-slow}

बड़े फ़ोल्डर छानने देने के बजाय उसे सटीक फ़ोल्डर दें:

```bash
macleanup --only 23 --scan-roots "$HOME/Code" --dry-run
```

`~/Downloads` और `~/Documents` अपने-आप चुने जाने वाले फ़ोल्डर हैं, और अक्सर सबसे बड़े होते हैं जबकि बिल्ड फ़ाइलें उनमें सबसे कम मिलती हैं।

## अब भी अटके हैं {#still-stuck}

```bash
macleanup --stats          # क्या-क्या चला, और लॉग कहाँ हैं
macleanup --check-update   # क्या नया वर्शन आया है?
macleanup --report-issue   # पहले से भरा GitHub issue, मशीन पर ही जुटाई गई जानकारी
```

आपके सबसे नए लॉग की आखिरी 50 लाइनें क्लिपबोर्ड पर कॉपी हो जाती हैं (जब `pbcopy` उपलब्ध हो), ताकि उन्हें सीधे issue में पेस्ट किया जा सके।

## आगे {#next}

- [वापसी](/recovery) — v4.3.0 के बग से हटे टूल वापस लाना।
- [आम सवाल](/faq) — “यह ऐसे क्यों काम करता है” वाले सवाल।
- [सुरक्षा मॉडल](/before-you-run/safety-model) — हर रोक किस बात की गारंटी देती है।
