---
title: "استرداد الملفات بعد تشغيل macleanup"
description: "ما العمل عندما يزيل تنظيف شيئًا كنت تحتاج إليه، ومنه الأوامر الدقيقة لاستعادة أدوات التطوير العامة التي أفسدها خطأ القسم 23 في v4.3.0."
topics: [recovery, incident, restore, 4.3.0, safety]
sidebar_position: 2
sidebar_label: "الاسترداد"
keywords: [macleanup broke my tools, restore bun pnpm after cleanup, macleanup 4.3.0 bug, brew autoremove undo]
---

# الاسترداد

**لا تراجع في macleanup.** سلة المهملات هي الفرصة الثانية الوحيدة المدمجة، وتشمل الأقسام 12 و21 و24 فقط. وكل ما عدا ذلك يُستعاد من نسخة احتياطية أو بإعادة التثبيت.

تغطي هذه الصفحة طرق الاسترداد العامة، ثم حادثة v4.3.0 تحديدًا، وهي التي أعطت القسم 23 حواجز الأمان.

## أولًا: فحص سلة المهملات {#first-check-the-trash}

تقوم الأقسام 12 (بقايا التطبيقات) و21 (إزالة التطبيقات) و24 (الملفات الكبيرة المهملة) **بنقل** العناصر بدل حذفها. إن لم تُفرَغ سلة المهملات، ومن ذلك الإفراغ بالقسم 10 في الجلسة نفسها، يمكن فتحها وإعادة العناصر إلى مكانها:

```bash
open ~/.Trash
```

في Finder، النقر بالزر الأيمن على العنصر واختيار **إعادة إلى مكانه** (Put Back) يعيده إلى موقعه الأصلي.

:::warning[إذن Finder مهم]
إفراغ سلة المهملات ينهي إمكانية الاسترداد. وإن رفض macOS إذن التحكم التلقائي في Finder، تترك الأقسام 12 و21 و24 العناصر المعنية في مكانها وتحذّر، ولا تنتقل إلى الحذف المباشر. انظر [استكشاف الأخطاء وإصلاحها](/troubleshooting).
:::

## ثم: فحص اللقطات السريعة {#then-check-your-snapshots}

إن أخذت لقطة سريعة قبل التشغيل، وهو سبب تكرار هذا الاقتراح في التوثيق، فيمكن تصفحها:

```bash
tmutil listlocalsnapshots /
```

الاستعادة من واجهة Time Machine، أو تركيب اللقطة لنسخ ملفات بعينها منها.

إن شغّلت القسم 11 فقد حُذفت اللقطات السريعة المحلية، وهذا الطريق مغلق.

## ما لا يمكن استرداده حقًا {#what-is-genuinely-unrecoverable}

يُذكر هذا بصراحة، لأن معرفته مبكرًا توفر وقت البحث عن خيار غير موجود:

| أزاله | قابل للاسترداد؟ |
|---|---|
| القسم 10: سلة مهملات مُفرَغة | لا. من نسخة احتياطية فقط |
| القسم 11: لقطات Time Machine السريعة المحلية | لا |
| القسم 14: `/private/var/folders` | لا، وهو مؤقت بطبيعته. يلزم إعادة تشغيل الجهاز |
| القسم 16: نسخ أجهزة iOS الاحتياطية | لا. إعادة نسخ الجهاز احتياطيًا إن كان ما زال لديك |
| القسم 17: أرشيفات Xcode | لا. لم تعد قراءة رموز أعطال نسخة صادرة ممكنة |
| القسم 23: مجلدات البناء | بإعادة التثبيت فقط، وما دام ملف القفل صالحًا |
| الأقسام 1–9 و19 و27: الذاكرات والسجلات | لا شيء يلزم استرداده، فهي تُنشأ من جديد |

## حادثة القسم 23 في v4.3.0 {#the-430-incident}

**كان في v4.3.0 خطأ أفسد أدوات تطوير مثبّتة تثبيتًا عامًا.** كان بإمكان القسم 23 دخول مجلدات مديري الأدوات، أي `~/.bun` و`~/.pnpm-store` و`~/.local/share/pnpm` و`~/.npm-packages` و`~/.volta`، وإزالة مجلدات من نوع `node_modules` داخلها.

**أُصلح في 4.3.1** بقائمة الحماية `CRITICAL_HOME_DIRS` التي تجعل القسم 23 يرفض دخول تلك المسارات أيًا كانت التواريخ، وبإزالة الانتقال الصامت إلى `$HOME`، فصار القسم يتوقف بخطأ ويطلب `--scan-roots` بدل فحص مجلد المنزل كله.

تأثرت إن شغّلت 4.3.0 مع `--scan-roots $HOME`، أو 4.3.0 انتقل إلى `$HOME` من تلقاء نفسه، ثم توقفت أدواتك العامة عن العمل.

### استعادة الأدوات الشائعة {#restoring-the-common-toolchains}

```bash
# ‏bun: سطر curl واحد يعيد تثبيته بصورة نظيفة
curl -fsSL https://bun.sh/install | bash

# ‏pnpm: يأتي corepack مع Node 16+، ولا يلزم تثبيت إضافي
corepack enable
corepack prepare pnpm@latest --activate
# ثم إعادة تثبيت حزم pnpm العامة لديك، مثلًا:
pnpm add -g typescript ts-node prettier eslint

# ‏yarn: طريق corepack نفسه
corepack prepare yarn@stable --activate

# ‏nvm + Node: إن بقي ‎~/.nvm فتكفي إعادة تحميله
source "$HOME/.nvm/nvm.sh"
nvm use --lts

# حزم npm العامة: إعادة التثبيت من npm-shrinkwrap حديث إن وُجد
# وإلا فسردها يدويًا
npm install -g typescript prettier serve

# ‏Volta وasdf وfnm وDeno وrbenv وpyenv وrustup: إعادة تشغيل برامج تثبيتها
curl https://get.volta.sh | bash
curl https://raw.githubusercontent.com/asdf-vm/asdf/master/bin/install | sh
curl -fsSL https://fnm.vercel.app/install | bash
curl -fsSL https://deno.land/install.sh | sh
```

### إن أزال `brew autoremove` صيغة {#if-brew-autoremove-uninstalled-a-formula}

حدث هذا عندما عمل 4.3.0 في وضع `--all` وحُكم على تبعية لإحدى أدواتك بأنها «لم تعد لازمة»، وهي عمليًا `node` أو `python` أو `openssl`، وهذا يُفسد بصمت كل ما بُني عليها.

```bash
brew log                                    # الصيغ التي أُزيلت مؤخرًا
brew install node python openssl            # إعادة تثبيت ما زلت تريده
```

**صار `brew autoremove` اختياريًا منذ 4.3.1** عبر [`--brew-autoremove`](/reference/cli#brew-autoremove). وليس جزءًا من المسار الافتراضي.

### لماذا يهم هذا بعد 4.3.0 {#why-this-matters-beyond-430}

هذه الحادثة أقوى حجة عملية للعادات التي يكررها هذا التوثيق:

- **المعاينة باستخدام `--dry-run` قبل أي تشغيل فعلي.** كانت المسارات الخاطئة ستظهر في المعاينة.
- **إعطاء القسم 23 مجلدات `--scan-roots` صريحة.** لا ينبغي أبدًا ترك قسم فحص يخمّن مكان الشيفرة لديك.
- **حماية العمل الجاري بالخيار `--exclude-path`.** قابل للتكرار، ولا يكلّف إلا خيارًا واحدًا.

## إن أُزيلت تبعيات مشروع {#if-a-projects-dependencies-were-removed}

يحذف القسم 23 مجلدات البناء، لا الشيفرة المصدرية. شيفرتك وملف القفل سليمان، فتكفي إعادة التثبيت:

```bash
cd ~/path/to/project
npm ci            # أو: yarn install --immutable / pnpm install --frozen-lockfile
```

ينجح هذا ما دام ملف القفل صالحًا والسجل ما زال يقدّم تلك الإصدارات. أما سجل خاص فقدت الوصول إليه أو إصدار مسحوب فلن يعود، ولهذا بالضبط يُصنَّف القسم 23 حذفًا نهائيًا في [ما الذي يُحذف](/before-you-run/what-gets-deleted).

## منع الحادثة التالية {#preventing-the-next-one}

```bash
# لقطة سريعة قبل تشغيل كبير
tmutil snapshot

# معاينة كل شيء، دائمًا
macleanup --profile deep --dry-run

# التصريح بمجلدات الفحص، وحماية ما هو قيد العمل
macleanup --only 23 \
  --scan-roots "$HOME/Code:$HOME/repos" \
  --exclude-path "$HOME/Code/active-client" --dry-run

# إبقاء الحدود متحفظة في ‎~/.macleanuprc
```

## الإبلاغ عن خطأ أفقد بيانات {#reporting-a-data-loss-bug}

إن أزال macleanup شيئًا ما كان ينبغي أن يزيله، فالإبلاغ عنه يستحق: قائمة الحماية `CRITICAL_HOME_DIRS` موجودة لأن أحدهم أبلغ عن ذلك بالضبط.

```bash
macleanup --report-issue
```

لأي أمر له جانب أمني، مثل الخروج عن المسار المسموح أو `rm -rf` غير مقصود أو احتمال تسرب بيانات، تُرسل رسالة خاصة إلى **aoneahsan@gmail.com** بدل فتح بلاغ عام.

## التالي {#next}

- [استكشاف الأخطاء وإصلاحها](/troubleshooting): من العَرَض إلى الحل للمشكلات التي لا تُفقد بيانات.
- [نموذج الأمان](/before-you-run/safety-model): الحواجز التي أُضيفت بعد هذه الحادثة.
- [ما الذي يُحذف](/before-you-run/what-gets-deleted): ما يمكن التراجع عنه وما لا يمكن.
