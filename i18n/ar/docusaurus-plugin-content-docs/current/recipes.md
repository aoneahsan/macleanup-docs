---
title: "وصفات macleanup: أوامر بحسب الهدف"
description: "أوامر macleanup جاهزة للنسخ واللصق بحسب الهدف: استعادة مساحة أدوات التطوير، والمراجعة قبل القرار، وإزالة تطبيق كما يجب، وأتمتة تنظيف أسبوعي."
topics: [recipes, examples, cookbook, cli]
sidebar_position: 4
sidebar_label: "وصفات"
keywords: [macleanup examples, free disk space mac command, delete old node_modules, mac cleanup cron]
---

# وصفات

**أوامر تعمل، مجمّعة بحسب ما تريد تحقيقه.** كل وصفة قد تحذف تظهر أولًا بصيغة `--dry-run`. وعندما تبدو المعاينة صحيحة يُحذف `--dry-run`، ويبقى سائر الأمر كما هو.

يمكن وضع `npx macleanup` أو `macleanup` أو `./macleanup.sh` بحرية، فالخيارات نفسها.

## معرفة أين ذهبت المساحة {#find-out-where-the-space-went}

```bash
# مراجعة كاملة للقراءة فقط، تكتب ملفات .txt تُقرأ على مهل
macleanup --profile audit --dry-run
open ~/.macleanup/reports/

# الاستخدام لكل مجلد في $HOME و~/Library
macleanup --only 26

# كل ملف حجمه ≥ 500 MB تحت $HOME، دون مرشّح للعمر
macleanup --only 18

# حالة النظام وما يعمل الآن
macleanup --only 0
```

البداية من هنا. معرفة المجلد الذي يحمل 40 GB أفضل عادةً من تشغيل تنظيف دون معرفة.

## استعادة مساحة القرص من أدوات التطوير {#reclaim-developer-disk-space}

```bash
# معاينة مجموعة أدوات التطوير كلها
macleanup --profile dev --dry-run

# ذاكرات أدوات التطوير وتنقية Docker، ولحذف وحدات تخزين Docker سؤال منفصل
macleanup --only "1,2,3,4" --dry-run

# ‏Xcode وحده: DerivedData وDeviceSupport وبقايا المحاكيات
macleanup --only 1 --dry-run

# ذاكرات مديري الحزم بحد عمر أضيق
macleanup --only 3 --cache-age-days 30 --dry-run

# ‏Docker: الحاويات والصور وذاكرة البناء، وتحتاج وحدات التخزين إلى yes تفاعلية منفصلة
macleanup --only 4 --dry-run
```

## تنظيف مجلدات البناء القديمة {#sweep-stale-build-directories}

يحذف القسم 23 نهائيًا. المعاينة، ثم حماية المهم، ثم التشغيل.

```bash
# كل مجلد من نوع node_modules لم يُمسّ منذ 90+ يومًا
macleanup --only 23 --stale-build-days 90 --dry-run

# توجيهه إلى مجلدات مشاريعك الفعلية
macleanup --only 23 --scan-roots "$HOME/repos:$HOME/code" --dry-run

# حماية مجلدات محددة، والخيار قابل للتكرار
macleanup --only 23 \
  --exclude-path "$HOME/Code/active-client" \
  --exclude-path "$HOME/Code/side-project" \
  --stale-build-days 120 --dry-run
```

:::warning[إمكانية إعادة التثبيت ليست ضمانًا]
لا يعود `node_modules` المحذوف إلا ما دام ملف القفل صالحًا والسجل ما زال يقدّم تلك الإصدارات. والمستودع الذي تعمل عليه الآن تلزم حمايته بالخيار `--exclude-path`.
:::

## العثور على الملفات الكبيرة الخاملة {#find-big-dormant-files}

```bash
# 2 GB+، لم تُمسّ منذ 180 يومًا
macleanup --only 24 --large-file-size-gb 2 --large-file-days 180 --dry-run

# 5 GB+، لم تُمسّ منذ عام
macleanup --only 24 --large-file-size-gb 5 --large-file-days 365 --dry-run
```

يشترط القسم 24 أن يكون atime وmtime **كلاهما** أقدم من الحد. فالملف الذي فتحته مؤخرًا لا يُذكر حتى لو لم تعدّله منذ سنوات. وإن غاب عن القائمة ملف توقعته، فالحل خفض الحد أو استخدام القسم 18 الذي لا مرشّح للعمر فيه.

تذهب الملفات المحددة إلى **سلة المهملات**، فيمكن استردادها إلى أن تُفرَغ.

## إزالة التطبيقات التي لم تعد تستخدمها {#uninstall-apps-you-no-longer-use}

```bash
# أي تطبيقات خاملة منذ 60+ يومًا؟
macleanup --only 21 --threshold 60 --dry-run

# عام أو أكثر
macleanup --only 21 --threshold 365 --dry-run

# المراجعة والاختيار تفاعليًا (موصى به)
macleanup --only 21 --threshold 180
```

يدعم التشغيل التفاعلي التحديد المتعدد: `all` أو `1,3,5-7,12` أو `none`. وتنتقل التطبيقات وبياناتها المرافقة إلى سلة المهملات.

:::danger[إزالة دون إشراف]
ينقل `macleanup --only 21 --yes --i-understand-deep` **كل** تطبيق خامل إلى سلة المهملات دون أي سؤال آخر. المعاينة أولًا، دائمًا.
:::

## مسح الذاكرات دون فقدان الإعدادات {#clear-caches-without-losing-settings}

```bash
# كل طبقات الذاكرات
macleanup --profile cache-only --dry-run

# ذاكرات المتصفحات فقط، ولا يُمسّ سجل التصفح وبيانات الدخول والإشارات المرجعية
macleanup --only 19

# ذاكرات المستخدم، مع تخطي كل ما يحتاج إلى sudo
macleanup --only 5 --no-sudo
```

## فحص قبل إعادة تثبيت Xcode {#pre-flight-before-reinstalling-xcode}

```bash
macleanup --only "1,17" --dry-run
```

يمسح القسم 1 مجلد DerivedData وبقايا المحاكيات، ويعرض القسم 17 أرشيفات Xcode للمراجعة.

:::note[الأرشيفات تحمل ملفات dSYM لديك]
حذف أرشيف نسخة أصدرتها بالفعل يعني أن رموز تقارير أعطالها لم تعد قابلة للقراءة. تلزم المحافظة على أرشيفات الإصدارات المستخدمة.
:::

## مراجعة عناصر الدخول {#audit-login-items}

```bash
macleanup --only 25
```

يعثر على LaunchAgents وLaunchDaemons التي لم يعد هدفها موجودًا، وهي سبب شائع لبطء تسجيل الدخول ولعمليات غامضة في الخلفية. ولا يلزم sudo إلا إن اخترت إزالة شيء تحت `/Library/`. وفي وضع التشغيل المجمّع يعرض الأمر أعلاه المرشحين دون إزالتهم. وإزالتهم دون إشراف تتطلب `--yes` و`--i-understand-deep` معًا وتحدد كل المرشحين، فتلزم المعاينة باستخدام `--dry-run` أولًا.

## أتمتة تنظيف اعتيادي {#automate-a-routine-sweep}

يلزم التحقق من الأمر نفسه بالضبط باستخدام `--dry-run` قبل أن يعمل دون إشراف ولو مرة.

```bash
# الخطوة 1 — التحقق
macleanup --all --dry-run

# الخطوة 2 — أتمتة الأمر الذي تم التحقق منه
macleanup --all --yes --quiet --notify
```

مهمة أسبوعية في `launchd`، باستخدام التثبيت العام:

```bash
# يشغّل ~/Library/LaunchAgents/com.aoneahsan.macleanup.plist ما يلي:
/usr/local/bin/macleanup --all --yes --quiet --no-reports
```

`--all` هو المجموعة الآمنة فقط، ولا يتضمن الأقسام العميقة أبدًا، وهذا هو المطلوب بالضبط من مهمة تعمل دون إشراف.

## نصوص برمجية مع JSON {#scripting-with-json}

```bash
# عدد KB المحررة فقط
macleanup --all --yes --json | jq .freed_kb

# المساحة المحررة مع الأقسام التي عملت
macleanup --only 3,5 --yes --json | jq '{freed: .freed_kb, sections: .sections_done}'

# إفشال خطوة CI إن لم تُستعد أي مساحة
test "$(macleanup --all --yes --json | jq .freed_kb)" -gt 0
```

يتضمن `--json` الخيار `--quiet` ويضع كل شيء عدا كائن JSON الواحد على stderr، فيبقى stdout نظيفًا للتمرير إلى أمر آخر.

## حفظ معاينة للمراجعة {#save-a-preview-for-review}

```bash
macleanup --profile deep --dry-run --no-color > ~/Desktop/macleanup-preview.txt
```

يزيل `--no-color` رموز ANSI فيُقرأ الملف في أي محرر.

## أعمال الترتيب {#housekeeping}

```bash
macleanup --stats                        # محتوى ~/.macleanup
macleanup --prune-history 30 --dry-run   # معاينة حذف ما تجاوز 30 يومًا
macleanup --prune-history 30             # حذف القديم
macleanup --uninstall-data               # إزالة ~/.macleanup بالكامل
macleanup --check-update                 # هل نُشر إصدار أحدث؟
```

## التنظيف الشهري الواسع {#the-heavy-monthly-clean}

```bash
# 1. اللقطة السريعة أولًا
tmutil snapshot

# 2. المعاينة
macleanup --profile deep --dry-run

# 3. التشغيل، دون الأقسام التي تريد إبقاءها تحت سيطرتك
macleanup --profile deep --exclude 17,23 --yes
```

## التالي {#next}

- [مرجع سطر الأوامر](/reference/cli): كل خيار مستخدم أعلاه.
- [الأقسام الـ 28](/reference/sections): ما يفعله كل رقم.
- [ملفات التعريف](/reference/profiles): المجموعات خلف `--profile`.
