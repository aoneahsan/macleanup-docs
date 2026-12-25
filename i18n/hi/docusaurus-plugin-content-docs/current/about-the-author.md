---
title: "macleanup के बारे में और हमसे संपर्क"
description: "macleanup बनाने वालों तक कैसे पहुँचें: GitHub पर समस्या बताएँ, बदलाव सुझाएँ, कोड का योगदान दें, या सुरक्षा की समस्या निजी तौर पर बताएँ।"
topics: [about, contact, contributing, security]
sidebar_position: 1
sidebar_label: "परिचय और संपर्क"
keywords: [macleanup contact, macleanup support, macleanup security, macleanup contributing]
---

# परिचय और संपर्क

macleanup को **macleanup की टीम** बनाती और सँभालती है। कमांड लाइन MIT लाइसेंस वाला ओपन सोर्स है; डेस्कटॉप ऐप वही स्क्रिप्ट चलाता है। इसे किसने और क्यों शुरू किया, हर पड़ाव की तारीख के साथ, [डेवलपर के बारे में](/about-developer/) पर है।

<div className="ml-author-card">

**macleanup की टीम**

- ईमेल — [aoneahsan@gmail.com](mailto:aoneahsan@gmail.com)
- समस्याएँ — [github.com/aoneahsan/macleanup/issues](https://github.com/aoneahsan/macleanup/issues)
- वेबसाइट — [macleanup.aoneahsan.com](https://macleanup.aoneahsan.com)
- टीम का और काम — [aoneahsan.com](https://aoneahsan.com)

</div>

## टर्मिनल से संपर्क करना {#getting-in-touch-from-the-terminal}

तीन विकल्प, सब पहले आपकी मशीन पर। अपने-आप कुछ नहीं भेजा जाता — पहले से भरा हर संदेश भेजने से पहले आप देखें।

```bash
macleanup --contact         # संपर्क कार्ड
macleanup --feedback        # पहले से भरे संदेश के साथ मेल ऐप खोलता है
macleanup --report-issue    # पहले से भरा GitHub issue खोलता है
macleanup --stats           # ~/.macleanup में आपके रन का इतिहास
```

`--report-issue` वर्शन, macOS का वर्शन और चिप, RAM, bash और Node के वर्शन, और सबसे नए लॉग का पाथ जुटाता है — **पूरी तरह आपकी मशीन पर**। `pbcopy` उपलब्ध हो, तो लॉग की आखिरी 50 लाइनें क्लिपबोर्ड पर आ जाती हैं, ताकि उन्हें issue में पेस्ट किया जा सके। Submit दबाने तक GitHub को कुछ नहीं मिलता।

रन एरर के साथ बंद हो, तो स्क्रिप्ट `--report-issue` का सुझाव दिखाती है, इसलिए विकल्प याद रखने की ज़रूरत नहीं।

## बग बताना {#reporting-a-bug}

[github.com/aoneahsan/macleanup/issues](https://github.com/aoneahsan/macleanup/issues) पर issue खोलें, और हो सके तो `macleanup --report-issue` से, ताकि सिस्टम का ब्योरा साथ आए।

अच्छी रिपोर्ट में वर्शन, ठीक वही कमांड, क्या होने की उम्मीद थी, क्या हुआ, और `~/.macleanup/logs/` की संबंधित लाइनें होती हैं।

## सुरक्षा की समस्या बताना {#reporting-a-security-issue}

**निजी तौर पर, [aoneahsan@gmail.com](mailto:aoneahsan@gmail.com) पर ईमेल से** — सार्वजनिक issue में नहीं। पाथ ट्रैवर्सल, अनचाहा `rm -rf` या डेटा लीक की स्थिति, सब इसमें आते हैं। देखें [SECURITY.md](https://github.com/aoneahsan/macleanup/blob/main/SECURITY.md)।

यह प्रोजेक्ट फ़ाइलें मिटाता है, इसलिए यहाँ सुरक्षा की रिपोर्ट डेटा खोने की रिपोर्ट भी हो सकती है। दोनों का स्वागत है, और दोनों को गंभीरता से लिया जाता है।

## योगदान देना {#contributing}

macleanup MIT लाइसेंस वाला ओपन सोर्स है। issue और pull request का स्वागत है, हालाँकि उन्हें स्वीकार करना देखरेख करने वालों के विवेक पर है। देखें [CONTRIBUTING.md](https://github.com/aoneahsan/macleanup/blob/main/CONTRIBUTING.md) और [आचार संहिता](https://github.com/aoneahsan/macleanup/blob/main/CODE_OF_CONDUCT.md)।

पूरा टूल पढ़ी जा सकने वाली दो फ़ाइलें है — सादे bash में `macleanup.sh` और एक छोटा Node लॉन्चर — इसलिए पहले योगदान के लिए कोई बिल्ड सिस्टम नहीं सीखना पड़ता।

## इस डॉक्यूमेंटेशन साइट के बारे में {#about-this-documentation-site}

यह साइट भी ओपन सोर्स है। कोई पेज गलत हो, साफ़ न हो, या उसमें ज़रूरी बात न हो, तो हर पेज के नीचे **इस पेज में बदलाव करें** का लिंक है, या [github.com/aoneahsan/macleanup-docs](https://github.com/aoneahsan/macleanup-docs/issues) पर issue खोलें।

फ़ाइलें मिटाने वाले टूल के डॉक्यूमेंटेशन का सबसे बड़ा काम एक ही है: चलाने से *पहले* बताना कि क्या हटेगा। जो पेज इसमें चूके, वह एक बग है जिसे बताना चाहिए।

## लाइसेंस {#licence}

**MIT।** macleanup को इस्तेमाल करें, कॉपी करें, बदलें, मिलाएँ, प्रकाशित करें, बाँटें, उप-लाइसेंस पर दें और बेचें, बशर्ते कॉपीराइट और लाइसेंस की सूचना सभी कॉपियों में बनी रहे। सॉफ़्टवेयर **जैसा है वैसा, बिना किसी वारंटी के** दिया जाता है, और इसके इस्तेमाल से हुए डेटा के किसी भी नुकसान या क्षति के लिए macleanup की टीम **उत्तरदायी नहीं** है। पूरा टेक्स्ट: [LICENSE.md](https://github.com/aoneahsan/macleanup/blob/main/LICENSE.md)।

## प्रोजेक्ट का साथ दें {#support-the-project}

macleanup से आपका समय बचा हो, तो [GitHub रिपॉज़िटरी](https://github.com/aoneahsan/macleanup) पर एक स्टार और किसी दूसरे Mac डेवलपर से इसका ज़िक्र सबसे अच्छा धन्यवाद है।
