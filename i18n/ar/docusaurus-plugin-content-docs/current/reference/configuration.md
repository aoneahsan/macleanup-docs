---
title: "إعداد macleanup: الملف والمتغيرات"
description: "ضبط القيم الافتراضية لـ macleanup مرة واحدة في ‎~/.macleanuprc‎، وتوجيه السجلات والتقارير إلى مكان آخر بمتغيرات البيئة، وترتيب الأولوية بينها."
topics: [reference, configuration, config-file, environment]
sidebar_position: 4
sidebar_label: "الإعدادات"
keywords: [macleanuprc, macleanup config file, MACLEANUP_LOGS_DIR, macleanup defaults]
---

# الإعدادات

**يقرأ macleanup القيم الافتراضية من ملف إعدادات ومتغيري بيئة، وتتقدم خيارات سطر الأوامر الصريحة دائمًا.** لا يغيّر شيء هنا ما يفعله القسم، بل يغيّر الأرقام التي يحكم بها القسم والمكان الذي تُكتب فيه الملفات.

## ترتيب الأولوية {#precedence}

```
CLI flag  >  environment variable  >  ~/.macleanuprc  >  built-in default
```

يُقرأ ملف الإعدادات **قبل** سطر الأوامر، فيتقدم عليه دائمًا الخيار الذي تكتبه.

## ملف الإعدادات {#the-config-file}

المكان الافتراضي `~/.macleanuprc`، أو حيث يشير `$MACLEANUP_RC`.

```ini
# ~/.macleanuprc
# الأسطر التي تبدأ بـ # تعليقات. وتُهمل الأسطر الفارغة.

cache-age-days = 60
idle-days = 120
large-file-size-gb = 2
notify = true
```

### المفاتيح المعروفة {#recognised-keys}

| المفتاح | النوع | الخيار المقابل |
|---|---|---|
| `cache-age-days` | عدد | [`--cache-age-days`](/reference/cli#cache-age-days) |
| `idle-days` | عدد | [`--idle-days`](/reference/cli#idle-days) |
| `threshold` | عدد | [`--threshold`](/reference/cli#threshold) |
| `stale-build-days` | عدد | [`--stale-build-days`](/reference/cli#stale-build-days) |
| `large-file-days` | عدد | [`--large-file-days`](/reference/cli#large-file-days) |
| `large-file-size-gb` | عدد | [`--large-file-size-gb`](/reference/cli#large-file-size-gb) |
| `scan-roots` | نص | [`--scan-roots`](/reference/cli#scan-roots) |
| `quiet` | `1` / `true` | [`--quiet`](/reference/cli#quiet) |
| `notify` | `1` / `true` | [`--notify`](/reference/cli#notify) |
| `brew-autoremove` | `1` / `true` | [`--brew-autoremove`](/reference/cli#brew-autoremove) |

يُهمل أي مفتاح آخر.

### كيف يُحلَّل الملف {#how-the-file-is-parsed}

معرفة ذلك مفيدة، لأنه ملف يؤثر في أداة تحذف أشياء:

- يُقرأ بواسطة `read`، و**لا يُحمَّل أبدًا كنص برمجي ولا يمر على `eval`**. وأمر الصدفة المكتوب في الملف لا يُنفّذ.
- لا تُحترم إلا المفاتيح المسموح بها أعلاه.
- السطر غير الصحيح يُخرج تحذيرًا ويُتخطى. ولا يمكن لسطر شارد أن يعطّل الأداة.

### ما لا يستطيع الملف فعله {#what-the-file-cannot-do}

لا يوجد مفتاح لـ `--dry-run` أو `--yes` أو `--i-understand-deep` أو `--only` أو `--all` أو `--profile`. **ما يعمل من أقسام، وما إذا كان مؤكَّدًا، قرار صريح دائمًا في سطر الأوامر.** وهذا مقصود: لا ينبغي أبدًا أن يستطيع ملف إعدادات تحويل معاينة إلى حذف.

## متغيرات البيئة {#environment-variables}

| المتغير | الخيار المقابل |
|---|---|
| `MACLEANUP_LOGS_DIR` | [`--logs-dir`](/reference/cli#logs-dir) |
| `MACLEANUP_REPORTS_DIR` | [`--reports-dir`](/reference/cli#reports-dir) |
| `MACLEANUP_RC` | مسار ملف الإعدادات (الافتراضي `~/.macleanuprc`) |

```bash
export MACLEANUP_LOGS_DIR=/var/log/macleanup
export MACLEANUP_REPORTS_DIR=/var/log/macleanup/reports
```

تتقدم خيارات سطر الأوامر عند ضبط الاثنين.

## إعدادات مفيدة {#useful-configurations}

### إعداد حذر {#a-cautious-default}

رفع الحدود كي لا يُرشَّح إلا القديم حقًا، وإبقاء مجلد مشروع خارج أقسام الفحص:

```ini
# ~/.macleanuprc
cache-age-days = 180
idle-days = 365
large-file-size-gb = 5
scan-roots = /Users/you/Code:/Users/you/Projects
```

### إعداد لمن ينظّف كثيرًا {#a-frequent-cleaner-default}

مع التنظيف الأسبوعي، نادرًا ما تجد القيمة الافتراضية 100 يوم شيئًا:

```ini
# ~/.macleanuprc
cache-age-days = 30
idle-days = 60
stale-build-days = 45
notify = true
```

### إعداد لكل مشروع {#a-per-project-config}

يتيح `MACLEANUP_RC` لمستودع أن يحمل إعداداته الخاصة دون مسّ مجلد المنزل لديك:

```bash
MACLEANUP_RC=./tools/macleanup.rc macleanup --only 23 --dry-run
```

## التحقق من القيم السارية {#verify-what-is-in-effect}

يطبع `--help` المساعدة المدمجة **وفيها القيم الافتراضية من إعداداتك الحالية**، فهو أسرع طريقة للتأكد من قراءة الملف:

```bash
macleanup --help
```

إن بدت قيمة ما خاطئة، يلزم البحث عن `MACLEANUP_RC` في بيئة الصدفة يشير إلى مكان غير متوقع:

```bash
echo "${MACLEANUP_RC:-~/.macleanuprc}"
```

## التالي {#next}

- [مرجع سطر الأوامر](/reference/cli): كل خيار تقابله هذه المفاتيح.
- [التقارير والسجلات](/reference/reports-and-logs): محتوى المجلدات.
- [وصفات](/recipes): أوامر تجمع الإعدادات مع الخيارات.
