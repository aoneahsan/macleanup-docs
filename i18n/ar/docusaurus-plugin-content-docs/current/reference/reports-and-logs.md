---
title: "أين يكتب macleanup التقارير والسجلات"
description: "أين يكتب macleanup سجلات الجلسات المؤرخة وتقارير الأقسام، وما يحمله كل منها، وكيفية نقلها أو تخطيها أو حذف القديم منها."
topics: [reference, logs, artefacts, output]
sidebar_position: 5
sidebar_label: "التقارير والسجلات"
keywords: [macleanup logs, macleanup report files, dot macleanup directory, prune-history]
---

# التقارير والسجلات

**يكتب كل تشغيل لـ macleanup سجلًا مؤرخًا، وتكتب الأقسام التي تنتج قوائم ملف `.txt` مؤرخًا أيضًا.** كلاهما في مجلد المنزل لديك، وليس أبدًا داخل ذاكرة npx، فيبقيان بعد كل تشغيل وبعد استعادة مساحة الذاكرة التي تليه.

## مكان الملفات {#where-the-files-live}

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

## ما يحمله كل ملف {#what-each-file-holds}

| الملف | يكتبه | المحتوى |
|---|---|---|
| `orphans-*.txt` | القسم 12 | بيانات تطبيقات لا تطبيق مثبّت لها، ومن 5.1.0 أيضًا العناصر المشابهة لها التي تخطاها لأنها مُسّت مؤخرًا، للمراجعة |
| `unused-apps-*.txt` | القسم 21 | التطبيقات التي تجاوز خمولها `--threshold` يومًا |
| `large-files-*.txt` | القسم 18 | كل ما حجمه ≥ 500 MB تحت `$HOME`، دون مرشّح للعمر |
| `stale-build-*.txt` | القسم 23 | مجلدات البناء التي لم تُمسّ لأكثر من `--stale-build-days` |
| `large-stale-*.txt` | القسم 24 | ملفات حجمها ≥ `--large-file-size-gb` ‏GB وتجاوز خمولها `--large-file-days` |
| `launch-audit-*.txt` | القسم 25 | ‏LaunchAgents وLaunchDaemons المتبقية، ومن 5.1.0 أيضًا خدمات Homebrew والجهات الأخرى المحمّلة في نطاقي launchd، نطاق المستخدم ونطاق النظام |
| `disk-usage-*.txt` | القسم 26 | الاستخدام لكل مجلد في `$HOME` و`~/Library` |

تُكتب هذه الملفات **أثناء التشغيل التجريبي أيضًا**، فهي أريح طريقة لمراجعة قائمة مرشحين طويلة، وأفضل بكثير من التمرير في الطرفية:

```bash
macleanup --only 23 --stale-build-days 90 --dry-run
open ~/.macleanup/reports/
```

العنصر المتخطى في تقرير القسم 12 ليس دليلًا على أن لا شيء بقي، فتلزم مراجعة القائمة بنفسك. ويقرأ القسم 25 نطاقي launchd كليهما لأن `brew services list` في أحدهما قد يقول `none` بينما تعمل خدمة بصلاحيات root.

قد تحمل الأرشيفات التي يكتبها [`--archive-path`](/reference/cli#archive-path) إعدادات أو جلسات أو مفاتيح، لذلك صلاحيات المجلد 700 وصلاحيات كل ملف 600.

## ملخص الجلسة {#session-summary}

من 5.1.0 يعدّ الملخص في نهاية التشغيل الأقسام بأربع طرق:

| العدد | المعنى |
|---|---|
| تمت محاولتها | كل قسم حدده التشغيل |
| مكتملة | الأقسام التي أنهت عملها |
| متخطاة | الأقسام التي لم تعمل، ومع كل منها سبب، مثل قسم عميق رُفض دون `--i-understand-deep` |
| فاشلة | الأقسام التي توقفت بسبب خطأ |

لا يُحسب القسم المتخطى أو الفاشل مكتملًا أبدًا.

يعرض الملخص أيضًا عدد لقطات APFS السريعة المحلية. **وقد لا تحرر الملفات المحذوفة مساحة على القرص إلى أن يتخلى macOS عن تلك اللقطات**، فقد تزيد المساحة الحرة أقل من التقدير. والقسم 11 هو الذي يتعامل مع لقطات Time Machine السريعة المحلية، وتلزم قراءة [ما كُتب عنه](/reference/sections#section-11--time-machine-local-snapshots) قبل تحديده.

## ترويسة التعريف {#the-credits-header}

يبدأ كل سجل وكل ملف `.txt` بترويسة تذكر إصدار الأداة والمؤلف ورابط المستودع ورابط npm ووقت التشغيل واسم الجهاز. فيعرّف كل ملف بنفسه، وهذا مفيد عندما يُلصق في تذكرة بعد أشهر ولا يتذكر أحد ما الذي أنتجه.

## التحكم في مكان حفظها {#controlling-where-they-go}

| الخيار | متغير البيئة | الافتراضي |
|---|---|---|
| `--logs-dir PATH` | `MACLEANUP_LOGS_DIR` | `~/.macleanup/logs` |
| `--reports-dir PATH` | `MACLEANUP_REPORTS_DIR` | `~/.macleanup/reports` |

```bash
macleanup --logs-dir /tmp/mc --reports-dir /tmp/mc-out --only 18
```

## إيقافها {#turning-them-off}

| السلوك الافتراضي | كيفية تغييره |
|---|---|
| تُحفظ السجلات دائمًا، سجل لكل يوم | يحذف `--cleanup-logs-on-finish` سجل **هذا التشغيل** عند الخروج |
| يُكتب ملف `.txt` لكل قسم معني | يتخطاها `--no-reports` كلها، ويظل سجل الجلسة يُكتب |

```bash
macleanup --only 18 --cleanup-logs-on-finish   # فحص لمرة واحدة، دون ترك شيء
macleanup --all --yes --no-reports             # تشغيل من cron، بالسجل فقط
```

حجم السجل نحو 50 KB لكل يوم، فالاحتفاظ بها يكاد لا يكلّف شيئًا.

## مراجعة السجل التاريخي {#reviewing-your-history}

```bash
macleanup --stats
```

يطبع مكان مجلد البيانات، وعدد السجلات وحجمها الكلي، وأقدم سجل وأحدثه، وعدد ملفات `.txt` وحجمها الكلي، وأحدث ثمانية ملفات.

## حذف الملفات القديمة {#pruning-old-artefacts}

```bash
macleanup --prune-history 30 --dry-run   # معاينة حذف ما تجاوز 30 يومًا
macleanup --prune-history 30             # الحذف الفعلي
macleanup --prune-history                # الافتراضي: الأقدم من 90 يومًا
```

يحذف السجلات **و** ملفات `.txt` الأقدم من N يومًا من المجلدين الفرعيين. يلتزم بـ `--dry-run` وهو أمر سريع الخروج: لا يدخل القائمة أبدًا ولا يشغّل قسم تنظيف.

## إزالة مجلد البيانات {#removing-the-data-directory}

```bash
macleanup --uninstall-data --dry-run   # رؤية ما كان سيُزال
macleanup --uninstall-data             # إزالته، بعد تأكيد مكتوب
```

يزيل مجلد `~/.macleanup` كله: السجلات وملفات `.txt` وعلامة أول تشغيل. وحذف العلامة يعيد ظهور شاشة الترحيب التي تظهر مرة واحدة في التشغيل التالي.

إزالة تثبيت حزمة npm **لا** تزيل هذا المجلد. لإزالة نظيفة يُشغَّل `--uninstall-data` أولًا.

## مخرجات تقرؤها البرامج {#machine-readable-output}

في النصوص البرمجية يكون `--json` عادةً أفضل من تحليل ملف `.txt`:

```bash
macleanup --all --yes --json | jq '{freed: .freed_kb, sections: .sections_done}'
```

تذكر مصفوفة `reports` في الكائن الملفات التي كتبها **ذلك التشغيل**، وقبل 4.6.1 كانت تذكر كل ما في المجلد، ومنه ما بقي من مرات تشغيل سابقة في اليوم نفسه. الشكل الكامل: [`--json`](/reference/cli#json-output).

لمتابعة التشغيل أثناء حدوثه، بكل قسم وعنصر ونتيجة، يُستخدم [`--json-events`](/reference/json-events) بدلًا من ذلك. ويحمل حدث `summary` فيه أرقام الأقسام التي تمت محاولتها والمكتملة والمتخطاة والفاشلة، وتحمل أحداث `disk` عدد اللقطات السريعة.

## التالي {#next}

- [الإعدادات](/reference/configuration): ضبط هذين المجلدين بصورة دائمة.
- [مرجع سطر الأوامر](/reference/cli): ‏`--stats` و`--prune-history` و`--json`.
- [وصفات](/recipes): حفظ المخرجات للمراجعة.
