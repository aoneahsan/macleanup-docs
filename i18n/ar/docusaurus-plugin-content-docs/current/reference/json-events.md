---
title: "تدفق أحداث JSON في macleanup"
description: "مخطط ‎--json-events‎ في macleanup، الإصدار 1: أحداث JSON المفصولة بأسطر التي يكتبها التشغيل على stdout، وحقولها وضمانات ترتيبها ورموز الخروج."
topics: [reference, json, events, automation, scripting]
sidebar_position: 6
sidebar_label: "تدفق أحداث JSON"
keywords: [macleanup json-events, macleanup ndjson, macleanup event schema, macleanup automation, section_result]
---

# تدفق أحداث JSON

**يحوّل `--json-events` التشغيل إلى تدفق من JSON المفصول بأسطر (NDJSON) على stdout، حدث واحد في كل سطر.** ويذهب كل سطر مقروء وسؤال وسطر سجل إلى stderr. يقرأ تطبيق macleanup لسطح المكتب هذا التدفق، ويمكن للنصوص البرمجية وCI قراءته أيضًا. إصدار المخطط **1**، منذ macleanup 5.1.0.

```bash
npx macleanup --dry-run --all --json-events
npx macleanup --only 3,5,23 --yes --json-events 2>/dev/null | jq -c 'select(.type=="section_result")'
```

يتضمن `--json-events` الخيار `--quiet`. ولا يجتمع مع [`--json`](/reference/cli#json-output) الذي ما زال يطبع كائن ملخص واحدًا في النهاية. وتمرير الاثنين ينتهي بالرمز `2`.

يحتاج `--json-events` أيضًا إلى اختيار غير تفاعلي: `--only` أو `--profile` أو `--all`. ودونه ينتهي بالرمز `2`.

## الغلاف {#envelope}

يحمل كل حدث الحقول الثلاثة نفسها.

| الحقل | النوع | المعنى |
|---|---|---|
| `v` | عدد صحيح | إصدار المخطط. وهو `1` في هذه الصفحة. ويرفض البرنامج القارئ إصدارًا رئيسيًا أعلى لا يعرفه. |
| `type` | نص | أحد أنواع الأحداث أدناه. |
| `ts` | عدد صحيح | وقت Unix بالمللي ثانية عند كتابة الحدث. |

تُهمل الحقول غير المعروفة. وإضافة حقول لا ترفع `v`.

## أنواع الأحداث بترتيب التدفق {#event-types}

| `type` | متى | الحقول |
|---|---|---|
| `plan` | مرة واحدة، أولًا | `version` (إصدار سطر الأوامر)، `dry_run` (قيمة منطقية)، `profile` (نص أو null)، `sections`: مصفوفة من `{id, title, stamp, sudo, deep}` |
| `disk` | بعد `plan`، ومرة أخرى قبل `summary` | `phase` (`"before"` أو `"after"`)، `total_kb`، `free_kb`، `purgeable_kb` ‏(null إن لم تُعرف)، `snapshots` (عدد لقطات APFS السريعة المحلية)، `snapshot_note` (قيمة منطقية: true عندما قد تحتجز اللقطات مساحة محررة) |
| `section_start` | لكل قسم | `id`، `title`، `stamp` |
| `item` | لكل مسار كان القسم سيمسّه (تشغيل تجريبي) أو مسّه (تشغيل فعلي) | `id` (القسم)، `path`، `kb`، `action` (`"delete"`، `"trash"`، `"archive"`، `"report"`، `"skip"`)، `unique` (قيمة منطقية: بيانات مستخدم لا نسخة أخرى منها، وتحتاج إلى اختيار الإبقاء أو الأرشفة أو الحذف) |
| `progress` | أثناء مرور القسم على العناصر | `id`، `done`، `total` ‏(null إن لم يُعرف) |
| `section_result` | لكل قسم، بعد آخر `item` له | `id`، `status` (`"completed"`، `"skipped"`، `"failed"`)، `freed_kb`، `items` (عدد)، `reason` (نص أو null، ومطلوب مع `skipped` و`failed`) |
| `error` | مشكلة لا توقف التشغيل | `id` (قسم أو null)، `message` |
| `summary` | مرة واحدة، أخيرًا | `attempted`، `completed`، `skipped`، `failed` (كل منها مصفوفة أرقام أقسام)، `freed_kb`، `disk_free_before_kb`، `disk_free_after_kb`، `elapsed_s`، `reports` (مسارات)، `log` (مسار)، `dry_run` (قيمة منطقية) |

### حقول القسم {#section-fields}

| الحقل | القيم |
|---|---|
| `id` | عدد صحيح من 0 إلى 27، وهو [رقم القسم](/reference/sections). |
| `title` | النص نفسه الذي يطبعه `--list`. |
| `stamp` | مستوى الاسترداد للقسم: المستويات الثلاثة في [ما الذي يُحذف](/before-you-run/what-gets-deleted) مع أقسام القراءة فقط. وهو أحد `"routine"` (ذاكرات وسجلات يعيد النظام أو الأداة بناءها)، أو `"trash"` (نُقل إلى سلة المهملات ويمكن استرداده إلى أن تُفرَغ)، أو `"permanent"` (أُزيل نهائيًا ولا تعيده إلا نسختك الاحتياطية)، أو `"read"` (يقرأ ويكتب تقريرًا ولا يغيّر ملفات). |
| `sudo` | `true` للأقسام التي تطلب كلمة سر المسؤول: 6 و7 و11 و13 و14 و20 و25. |
| `deep` | `true` للأقسام التي يرفضها التشغيل غير التفاعلي دون `--i-understand-deep`: ‏6 و10 و11 و14 و21 و24. |

## مثال على التدفق {#example}

مختصر ومعاد تنسيقه من تشغيل تجريبي لقسم واحد. القيم للتوضيح وليست قياسًا، وكل حدث حقيقي في سطر واحد.

```json
{"v":1,"type":"plan","ts":1793318400000,"version":"5.1.0","dry_run":true,"profile":null,"sections":[{"id":3,"title":"Package-manager caches","stamp":"routine","sudo":false,"deep":false}]}
{"v":1,"type":"disk","ts":1793318400100,"phase":"before","total_kb":0,"free_kb":0,"purgeable_kb":null,"snapshots":0,"snapshot_note":false}
{"v":1,"type":"section_start","ts":1793318400200,"id":3,"title":"Package-manager caches","stamp":"routine"}
{"v":1,"type":"item","ts":1793318400300,"id":3,"path":"/Users/you/Library/Caches/Yarn","kb":0,"action":"delete","unique":false}
{"v":1,"type":"section_result","ts":1793318400400,"id":3,"status":"completed","freed_kb":0,"items":1,"reason":null}
{"v":1,"type":"disk","ts":1793318400500,"phase":"after","total_kb":0,"free_kb":0,"purgeable_kb":null,"snapshots":0,"snapshot_note":false}
{"v":1,"type":"summary","ts":1793318400600,"attempted":[3],"completed":[3],"skipped":[],"failed":[],"freed_kb":0,"disk_free_before_kb":0,"disk_free_after_kb":0,"elapsed_s":1,"reports":[],"log":"/Users/you/.macleanup/logs/macleanup-2026-10-30.log","dry_run":true}
```

يبدو القسم العميق الذي تُخطّي في تشغيل غير تفاعلي هكذا:

```json
{"v":1,"type":"section_result","ts":1793318400400,"id":10,"status":"skipped","freed_kb":0,"items":0,"reason":"needs --i-understand-deep"}
```

## الضمانات {#guarantees}

- **`plan` هو السطر الأول و`summary` هو الأخير.** التدفق الذي ينتهي دون `summary` يعني أن العملية قوطعت. ويُعامَل كل قسم دون `section_result` على أنه `failed`، بالسبب `"interrupted"`.
- **في التشغيل التجريبي، `item.action` هو ما كان سيحدث.** لا يتغيّر شيء، و`freed_kb` هو التقدير الذي يطبعه القسم اليوم.
- **المسارات تبقى على جهاز Mac.** لا تظهر إلا في هذا التدفق المحلي والسجل المحلي والتقرير المحلي. ولا يرسل macleanup شيئًا إلى أي مكان. ولا يرفع تطبيق سطح المكتب `path` أبدًا، ولا يحمل ملخص التشغيل المتزامن سوى أرقام الأقسام وأعداد البايتات والحالات وإصدار macOS.
- **النصوص مهيّأة لـ JSON**: الشرطة المائلة العكسية وعلامة الاقتباس المزدوجة ومحارف التحكم.
- **الأقسام العميقة ما زالت تحتاج إلى `--i-understand-deep`** في التشغيل غير التفاعلي. ودونه تعود الأقسام 6 و10 و11 و14 و21 و24 بالحالة `skipped` والسبب `"needs --i-understand-deep"`.
- **أقسام كلمة السر تحتاج إلى مساعد askpass.** يضبط البرنامج غير التفاعلي `MACLEANUP_ASKPASS` على مساعد askpass قابل للتنفيذ (كما يفعل تطبيق سطح المكتب)، ويمرر النص البرمجي `sudo` عبره. ودونه تعود تلك الأقسام بالحالة `skipped` والسبب `"needs administrator password"`.

## رموز الخروج {#exit-codes}

| الرمز | مع `--json-events` |
|---|---|
| `0` | انتهى التشغيل، حتى لو تُخطّيت بعض الأقسام |
| `1` | فشل قسم واحد على الأقل |
| `2` | وسائط غير صحيحة |
| `130` | قوطع |

دون `--json-events` تبقى رموز الخروج كما كانت في 5.0.0، انظر [رموز خروج سطر الأوامر](/reference/cli#exit-codes).

## التالي {#next}

- [مرجع سطر الأوامر](/reference/cli): كل خيار، ومنها `--json-events`.
- [التقارير والسجلات](/reference/reports-and-logs): الملفات التي يكتبها التشغيل.
- [تطبيق سطح المكتب](/desktop-app/overview): النافذة التي تقرأ هذا التدفق.
