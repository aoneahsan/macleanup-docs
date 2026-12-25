---
title: "تثبيت macleanup باستخدام npx أو npm أو git"
description: "ثلاث طرق لتشغيل macleanup على macOS 11 أو أحدث: عبر npx دون تثبيت شيء، أو تثبيت npm عام، أو نسخة git لا تحتاج إلى Node."
topics: [installation, npx, npm, macos, setup]
sidebar_position: 1
sidebar_label: "التثبيت"
keywords: [install macleanup, npx macleanup, macleanup npm, macos cleanup install]
---

# التثبيت

**يعمل macleanup بثلاث طرق، وكلها تنفّذ النص البرمجي نفسه بالخيارات نفسها.** يعتمد الاختيار على معدل الاستخدام: `npx` لتنظيف من حين إلى آخر، وتثبيت عام لتنظيف منتظم، ونسخة git لمن يريد قراءة كل سطر أولًا أو ليس لديه Node.

## المتطلبات {#requirements}

| | |
|---|---|
| نظام التشغيل | **macOS 11 أو أحدث.** ترفض الأداة البدء على غيره، ولا توجد نسخة لنظام Linux أو Windows |
| الصدفة | bash **3.2+**، وهو الإصدار المرفق من Apple، فلا شيء يلزم تثبيته |
| Node.js | للطريقتين 1 و2 فقط. نسخة git لا تحتاج إليه |
| المعمارية | Apple silicon ‏(arm64) وIntel ‏(x64) |
| القرص | النص البرمجي ملف واحد حجمه نحو 150 KB |

## الطريقة 1 — دون تثبيت، عبر `npx` (موصى بها) {#method-1--zero-install-via-npx-recommended}

```bash
npx macleanup
```

يجلب npm الحزمة إلى ذاكرته المؤقتة، ويشغّل القائمة التفاعلية، ثم يستعيد مساحة الذاكرة بعد ذلك. ولا يُثبّت شيء بصورة دائمة.

```bash
npx macleanup --dry-run --all   # معاينة المجموعة الآمنة دون حذف شيء
npx macleanup --list            # طباعة كل الأقسام ثم الخروج
npx macleanup --version         # طباعة الإصدار
```

لفرض أحدث إصدار منشور وتجاوز ذاكرة npx قديمة:

```bash
npx macleanup@latest --version
```

:::tip[سجلاتك وتقاريرك ليست أبدًا داخل ذاكرة npx]
تُكتب في `~/.macleanup/{logs,reports}/` داخل مجلد المنزل لديك، فتبقى بعد كل تشغيل عبر `npx` وبعد استعادة مساحة الذاكرة التي تليه. انظر [التقارير والسجلات](/reference/reports-and-logs).
:::

## الطريقة 2 — تثبيت عام، عبر `npm` {#method-2--global-install-via-npm}

الأنسب لتشغيل التنظيف بانتظام أو من cron، حيث يكون جلب npx في كل مرة عملًا ضائعًا.

```bash
npm install -g macleanup
```

يضع ذلك **أمرين متطابقين** في `PATH` لديك:

```bash
macleanup --version
macleanup --version      # الملف التنفيذي نفسه والسلوك نفسه
```

تستخدم الأمثلة في هذا التوثيق كله `macleanup`. ويمكن وضع `npx macleanup` أو `./macleanup.sh` مكانه بحرية، فتحليل الوسائط متطابق.

التحديث والإزالة:

```bash
npm update -g macleanup     # تحديث
npm uninstall -g macleanup  # إزالة الأمر
```

إزالة تثبيت الحزمة **لا** تزيل `~/.macleanup/`. لحذف مجلد البيانات ذاك أيضًا، يُشغَّل [`macleanup --uninstall-data`](/reference/cli#uninstall-data) قبل إزالة التثبيت، أو يُزال المجلد يدويًا بعدها.

## الطريقة 3 — نسخة git مباشرة، دون الحاجة إلى Node {#method-3--direct-git-checkout-no-node-required}

الخيار المناسب لقراءة الشيفرة المصدرية قبل تشغيلها، وهو مطلب معقول من أداة تحذف ملفات.

```bash
git clone https://github.com/aoneahsan/macleanup.git
cd macleanup
chmod +x macleanup.sh
./macleanup.sh
```

الأداة كلها ملفان:

| الملف | ما هو |
|---|---|
| `macleanup.sh` | الأداة كاملة: bash خالص بلا تبعيات |
| `bin/macleanup.js` | مشغّل Node صغير لا يفعل سوى بدء `bash` على النص البرمجي أعلاه، ووُجد كي يعمل `npx` |

يمكن فتح أي منهما في أي محرر. لا توجد خطوة بناء ولا تصغير للشيفرة ولا ملف تنفيذي مرفق.

## التحقق من التثبيت {#verify-the-install}

```bash
macleanup --version     # يطبع الإصدار
macleanup --list        # يطبع الأقسام الـ 28 كلها ثم يخرج
```

لا يحذف أي من الأمرين شيئًا، و`--list` هو أسرع طريقة لمعرفة معاني أرقام الأقسام.

## أول أمر يُشغَّل {#first-command-to-run}

البداية ليست بتنظيف فعلي، بل بمعاينة:

```bash
macleanup --dry-run --all
```

ثم قراءة [أول تشغيل](/getting-started/first-run) لجولة كاملة.

## اختياري: ملف إعدادات {#optional-a-config-file}

عند تكرار الحدود نفسها كل مرة، يمكن وضعها في `~/.macleanuprc` بدلًا من ذلك:

```ini
# ~/.macleanuprc
cache-age-days = 60
idle-days = 120
large-file-size-gb = 2
```

تتقدم خيارات سطر الأوامر الصريحة دائمًا على الملف. انظر [الإعدادات](/reference/configuration).

## حل مشكلات التثبيت {#troubleshooting-the-install}

| العَرَض | السبب والحل |
|---|---|
| `npx: command not found` | لم يُثبّت Node. يمكن تثبيته من [nodejs.org](https://nodejs.org)، أو استخدام الطريقة 3 التي لا تحتاج إلى Node |
| `permission denied: ./macleanup.sh` | فُقدت صلاحية التنفيذ. `chmod +x macleanup.sh` |
| `this tool only runs on macOS. Detected platform: linux` | لا توجد نسخة لنظام Linux: يستخدم النص البرمجي مسارات وأوامر خاصة بنظام macOS |
| `bash 3.2+ required` | يُستخدم إصدار bash قديم على غير المعتاد لتشغيل النص البرمجي |

أعراض وحلول أخرى: [استكشاف الأخطاء وإصلاحها](/troubleshooting).

## التالي {#next}

- [أول تشغيل](/getting-started/first-run): جلسة موجّهة تبدأ بالمعاينة.
- [ما الذي يُحذف](/before-you-run/what-gets-deleted): تلزم قراءته قبل أي تشغيل فعلي.
- [مرجع سطر الأوامر](/reference/cli): كل خيار.
