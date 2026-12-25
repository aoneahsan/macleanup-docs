---
title: "استكشاف أخطاء macleanup وإصلاحها بحسب العَرَض"
description: "العَرَض والسبب والحل للمشكلات التي يواجهها الناس فعلًا مع macleanup: فشل التثبيت، وأقسام لا تجد شيئًا، وطلبات الأذونات، والفحص البطيء."
topics: [troubleshooting, errors, fixes, support]
sidebar_position: 1
sidebar_label: "استكشاف الأخطاء وإصلاحها"
keywords: [macleanup not working, macleanup command not found, section 23 finds nothing, macleanup permission]
---

# استكشاف الأخطاء وإصلاحها

**العَرَض، ثم السبب، ثم الحل.** لأسئلة «لماذا يعمل بهذه الطريقة» توجد [الأسئلة الشائعة](/faq). ولاستعادة أدوات أزالها خطأ القسم 23 في v4.3.0 توجد صفحة [الاسترداد](/recovery).

إن لم يفد شيء هنا:

```bash
macleanup --report-issue
```

يفتح ذلك بلاغًا معبأً مسبقًا على GitHub بمعلومات عن البيئة جُمعت **محليًا**. ولا يُرسل شيء إلى أن تضغط Submit.

## التثبيت والتشغيل {#install-and-invocation}

### `npx: command not found` {#npx-command-not-found}

لم يُثبّت Node. يمكن تثبيته من [nodejs.org](https://nodejs.org)، أو استخدام [طريقة نسخة git](/getting-started/installation) التي لا تحتاج إلى Node.

### `permission denied: ./macleanup.sh` {#permission-denied-macleanupsh}

فُقدت صلاحية التنفيذ، وعادةً بسبب فك ضغط ملف zip أو النسخ بين وحدات التخزين.

```bash
chmod +x macleanup.sh
./macleanup.sh
```

### `command not found: macleanup` بعد `npm install -g` {#command-not-found-macleanup-after-npm-install--g}

لا يتضمن `PATH` في الصدفة لديك مجلد الملفات التنفيذية العام لـ npm.

```bash
npm config get prefix          # مثلًا ‎/usr/local
echo $PATH | tr ':' '\n'       # هل يوجد فيه ‎<prefix>/bin؟
```

إضافته إلى `~/.zshrc` (أو `~/.bash_profile`) ثم إعادة التحميل:

```bash
export PATH="$(npm config get prefix)/bin:$PATH"
```

بعدها ينبغي أن يعثر `which macleanup` عليه.

### `bundled script not found at …macleanup.sh` {#bundled-script-not-found-at-macleanupsh}

حزمة npm تالفة أو فُك ضغطها جزئيًا.

```bash
npm uninstall -g macleanup
npm cache clean --force
npm install -g macleanup
```

أو تجاوز الذاكرة المؤقتة بالكامل: `npx --yes macleanup --version`.

### `this tool only runs on macOS. Detected platform: linux` {#this-tool-only-runs-on-macos-detected-platform-linux}

لا يوجد حل ولا نسخة لنظام Linux. يقرأ macleanup مسارات خاصة بنظام macOS ‏(`~/Library` و`/private/var/folders` ولقطات APFS السريعة) ويستدعي `tmutil` و`xcrun` و`dscacheutil` و`mDNSResponder` و`launchctl` و`osascript`. ولا مقابل لأي منها في Linux.

### `bash 3.2+ required` {#bash-32-required}

يُستخدم إصدار bash قديم على غير المعتاد. يُشغَّل عبر bash المرفق مع النظام:

```bash
/bin/bash --version
/bin/bash macleanup.sh
```

### `Unknown option` مع خيار موجود {#unknown-option-on-a-flag-that-exists}

قبل 4.5.1 كانت صيغة `--flag=value` تُرفض برمز الخروج 2. الحل هو الترقية أو استخدام الصيغة المفصولة بمسافة:

```bash
macleanup --cache-age-days 30    # تعمل دائمًا
macleanup --cache-age-days=30    # من 4.5.1 وما بعده
```

## قسم لا يجد شيئًا {#a-section-finds-nothing}

### "No large stale files found"، مع أن Finder يعرض ملفًا حجمه 5 GB {#no-large-stale-files-found--but-finder-shows-a-5-gb-file}

يشترط القسم 24 أن يكون `atime` و`mtime` **كلاهما** أقدم من الحد. إن فتحت الملف مؤخرًا فوقت الوصول إليه حديث ولا يُذكر. هذه قاعدة الأمان تعمل، وليست خللًا.

```bash
macleanup --only 24 --large-file-days 30 --dry-run   # مدة أقصر
macleanup --only 18                                  # بالحجم فقط، دون مرشّح للعمر
```

### لا يذكر القسم 23 أي بناء قديم، مع أن `node_modules` القديم موجود أمامك {#section-23-reports-zero-stale-builds-but-the-old-node_modules-is-right-there}

ثلاثة أسباب محتملة:

**محررك يُبقي atime حديثًا.** خادم اللغة الذي يقرأ الملفات للإكمال التلقائي يُحسب وصولًا. الحل خفض الحد:

```bash
macleanup --only 23 --stale-build-days 30 --dry-run
```

**المجلد داخل مسار محمي لمدير أدوات.** لا يدخل القسم 23 أبدًا `~/.bun` أو `~/.pnpm-store` أو `~/.local/share/pnpm` أو `~/.npm-packages` أو `~/.volta` أو أمثالها. وذاكرات مديري الأدوات من عمل القسم 3:

```bash
macleanup --only 3
```

**مجلدات الفحص لا تشمله.** يلزم ذكر مكان الشيفرة لديك:

```bash
macleanup --only 23 --scan-roots "$HOME/repos:$HOME/work:$HOME/code" --dry-run
```

### خطأ من القسم 23: "no scan roots found, pass `--scan-roots`" {#section-23-errors-no-scan-roots-found-pass---scan-roots}

هذا هو السلوك المقصود. يرفض القسم 23 فحص `$HOME` كله بصمت، فذلك كان [خطأ v4.3.0](/recovery). يكتشف تلقائيًا مجلدات التطوير المعتادة (`~/Projects` و`~/Code` و`~/Developer` و`~/dev` و`~/repos` و`~/work` و`~/Documents` و`~/Desktop` و`~/Downloads`)، وإن لم يجد أيًا منها يطلب منك التصريح بها:

```bash
macleanup --only 23 --scan-roots "$HOME/path/to/your/code"
```

### فات القسم 21 تطبيقٌ لم أستخدمه منذ سنوات {#section-21-missed-an-app-i-have-not-used-in-years}

لم يعطِ أي من مؤشرات آخر استخدام الخمسة تاريخًا صالحًا، فتُخطّي التطبيق: تتعمد الأداة التقليل بدل المخاطرة بنتيجة خاطئة.

الأسباب الشائعة: يعيد Spotlight الفهرسة بعد تحديث macOS أو بعد `mdutil -E /`، أو ثُبّت التطبيق ولم يُفتح قط فلا توجد بيانات «آخر استخدام» في أي مكان، أو يحتفظ التطبيق بحالته خارج المواقع المعتادة.

لا يوجد حل تلقائي. إما انتظار انتهاء Spotlight، أو سحب التطبيق إلى سلة المهملات يدويًا.

### يقول قسم Docker إن الخدمة لا تعمل {#docker-section-says-the-daemon-is-not-running}

تشغيل Docker Desktop وانتظار استقرار أيقونة الحوت، ثم إعادة تشغيل القسم 4. أو تخطيه:

```bash
macleanup --all --exclude 4 --yes
```

### `xcrun simctl delete unavailable failed` {#xcrun-simctl-delete-unavailable-failed}

‏Xcode مفتوح أو يبني، ويقفل بيئة تشغيل المحاكي. الحل إنهاء Xcode تمامًا ثم إعادة تشغيل القسم 1.

## حذف لم يظهر أثره {#deletions-that-did-not-take-effect}

### لم تُفرَغ سلة المهملات فعلًا {#the-trash-did-not-actually-empty}

فيها ملف مقفل، أو يستخدمه تطبيق يعمل، أو يملكه مستخدم آخر.

```bash
ls -la  ~/.Trash/       # ما الذي بقي
ls -laO ~/.Trash/       # علامة 'uchg' تعني أن الملف مقفل من المستخدم
chflags -R nouchg ~/.Trash/
macleanup --only 10
```

### حُذفت لقطات Time Machine السريعة ولم تتغيّر المساحة الحرة {#time-machine-snapshots-were-deleted-but-free-space-did-not-change}

هذا متوقع. يستعيد APFS مساحة اللقطات **على مهل**، عندما يحتاج القرص إليها فعلًا. إما طلب التحرير أو الانتظار:

```bash
macleanup --only 22
```

### تُخطّي قسم مع رسالة عن sudo {#a-section-was-skipped-with-a-sudo-message}

يحتاج القسم إلى صلاحيات root، وإما أن sudo لم يكن متاحًا أو أنك مررت `--no-sudo`. يتخطى macleanup هذه الأقسام بدل تشغيلها نصف تشغيل. أقسام sudo هي 6، و7 (سجلات النظام)، و9 (تحديثات النظام)، و11، و13، و14، و20، و25 ‏(LaunchAgents الخاصة بالنظام)، و27 (مسح الخطوط الاختياري فقط).

### رُفض قسم عميق في وضع التشغيل المجمّع {#a-deep-section-was-refused-in-batch-mode}

هذا متوقع أيضًا. تحتاج الأقسام 6 و10 و11 و14 و21 و24 إلى `--i-understand-deep` **إضافةً إلى** `--yes` لتعمل دون إشراف:

```bash
macleanup --only 21 --yes                       # مرفوض، يحذّر ويتخطى
macleanup --only 21 --yes --i-understand-deep   # يعمل
macleanup --only 21 --yes --dry-run             # المعاينة مسموح بها دائمًا
```

## الأذونات {#permissions}

### يستمر `osascript` في طلب إذن التحكم التلقائي {#osascript-keeps-asking-for-automation-permission}

يشترط macOS إذنًا صريحًا كي يتحكم تطبيق في آخر، وهو هنا Finder، للنقل إلى سلة المهملات ولشريط الإشعار.

فتح **إعدادات النظام ← الخصوصية والأمن ← التحكم التلقائي**، والعثور على الطرفية (Terminal أو iTerm أو Warp…)، والسماح لها بالتحكم في **Finder** و**System Events**.

يتحكم `--notify` في إشعار الانتهاء، لا في عملية سلة المهملات في Finder. وإن رُفض الوصول إلى Finder، تحذّر الأقسام 12 و21 و24 وتترك العناصر المعنية في مكانها. يلزم منح الإذن قبل إعادة محاولة تلك الأقسام.

## السجلات والتقارير {#logs-and-reports}

### لا يوجد `~/.macleanup/` {#macleanup-does-not-exist}

لم يعمل بعد أي شيء يكتب ملفات: لا ينشئه `--list` ولا `--version`. الحل تشغيل أي قسم:

```bash
macleanup --only 0
```

### توقفت ملفات التقارير عن الظهور {#report-files-stopped-appearing}

إما أن `--no-reports` مستخدم، أو أن `MACLEANUP_REPORTS_DIR` يشير إلى مكان لا تملك الكتابة فيه.

```bash
echo "$MACLEANUP_REPORTS_DIR"
macleanup --reports-dir ~/.macleanup/reports --only 23 --dry-run
ls -la ~/.macleanup/reports/
```

### تتراكم السجلات {#logs-are-piling-up}

ملف لكل يوم، يُحفظ دائمًا، حجم كل منها نحو 50 KB. وبعد بضع سنوات يصبح ذلك ملحوظًا:

```bash
macleanup --prune-history 90            # الحذف المدمج للقديم
macleanup --cleanup-logs-on-finish      # لكل تشغيل: حذف سجل هذا التشغيل
macleanup --uninstall-data              # إزالة ~/.macleanup بالكامل
```

### عرض تشغيل تجريبي `freed_kb: 0` {#a-dry-run-reported-freed_kb-0}

أُصلح في 4.6.1. كانت الإصدارات السابقة تطبع ملاحظات "would clear" لكل مجلد دون حساب مجموع، فكانت المعاينة تعرض دائمًا `0 B`. الحل هو الترقية:

```bash
npx macleanup@latest --version
```

## الأداء {#performance}

### يستغرق القسم 18 أو 24 وقتًا طويلًا {#section-18-or-24-takes-a-long-time}

يمر كلاهما على `$HOME` كله، وهذا بطيء مع مجلد منزل كبير.

القسم 18 للقراءة فقط، فيُترك حتى ينتهي، والمعتاد نحو دقيقة. ويمكن تضييق القسم 24:

```bash
macleanup --only 24 --large-file-size-gb 5 --large-file-days 365 --dry-run
```

### القسم 23 بطيء {#section-23-is-slow}

الحل إعطاؤه مجلدات دقيقة بدل تركه يمر على مجلدات واسعة:

```bash
macleanup --only 23 --scan-roots "$HOME/Code" --dry-run
```

`~/Downloads` و`~/Documents` من المجلدات المكتشفة تلقائيًا، وهي غالبًا الأكبر والأقل فائدة في البحث عن مخرجات البناء.

## ما زالت المشكلة قائمة {#still-stuck}

```bash
macleanup --stats          # ما الذي عمل، وأين السجلات
macleanup --check-update   # هل نُشر إصدار أحدث؟
macleanup --report-issue   # بلاغ معبأ مسبقًا على GitHub بمعلومات جُمعت محليًا
```

تُنسخ آخر 50 سطرًا من أحدث سجل إلى الحافظة (عندما يكون `pbcopy` متاحًا) للصقها مباشرةً في البلاغ.

## التالي {#next}

- [الاسترداد](/recovery): استعادة أدوات أزالها خطأ v4.3.0.
- [الأسئلة الشائعة](/faq): أسئلة «لماذا يعمل بهذه الطريقة».
- [نموذج الأمان](/before-you-run/safety-model): ما تضمنه البوابات.
