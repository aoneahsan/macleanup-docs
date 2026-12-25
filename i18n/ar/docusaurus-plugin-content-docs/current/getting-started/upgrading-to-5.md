---
title: "الترقية إلى macleanup 5.0"
description: "يستخدم macleanup 5.0.0 اسمًا واحدًا في كل مكان: ما تغيّر في الأمر ومجلد البيانات وملف الإعدادات والمتغيرات، وما يفعله أول تشغيل من 5.x."
topics: [upgrade, migration, installation, configuration]
sidebar_position: 3
sidebar_label: "الترقية إلى 5.0"
keywords: [macleanup 5.0.0, upgrade macleanup, macleanup command renamed, macleanuprc, MACLEANUP_LOGS_DIR]
---

# الترقية إلى 5.0

**يستخدم macleanup 5.0.0 اسمًا واحدًا لكل شيء: الأمر والنص البرمجي ومجلد البيانات وملف الإعدادات ومتغيرات البيئة.** يُشغَّل بالأمر `macleanup` أو `npx macleanup`. ولا تحتاج معظم الترقيات إلى خطوة يدوية، لأن أول تشغيل من 5.x ينسخ سجلاتك وتقاريرك السابقة.

## ما الذي تغيّر {#what-changed}

| قبل 5.0.0 | من 5.0.0 | ما يحدث للاسم القديم |
|---|---|---|
| الأمر `mac-cleanup` | الأمر `macleanup` | أُزيل. يلزم تحديث النصوص البرمجية والأسماء المستعارة في الصدفة لاستدعاء `macleanup`. |
| `mac-cleanup.sh` | `macleanup.sh` | تغيّر اسمه في الحزمة والمستودع. |
| `~/.mac-cleanup/` | `~/.macleanup/` | يُنسخ مرة واحدة في أول تشغيل من 5.x. ويبقى الأصل في مكانه. |
| `~/.mac-cleanuprc` | `~/.macleanuprc` | ما زال يُقرأ عند غياب الملف الجديد، مع ملاحظة. |
| `MAC_CLEANUP_LOGS_DIR` و`MAC_CLEANUP_REPORTS_DIR` و`MAC_CLEANUP_RC` | `MACLEANUP_LOGS_DIR` و`MACLEANUP_REPORTS_DIR` و`MACLEANUP_RC` | ما زالت تُقرأ في 5.x عند عدم ضبط المتغير الجديد، مع ملاحظة. |
| السجل اليومي `mac-cleanup-YYYY-MM-DD.log` | `macleanup-YYYY-MM-DD.log` | تستخدم السجلات الجديدة الاسم الجديد. وتحتفظ السجلات المنسوخة باسمها. |

## ما يفعله أول تشغيل من 5.x {#what-the-first-5x-run-does}

عندما يوجد `~/.mac-cleanup/` ولا يوجد `~/.macleanup/`، ينسخ macleanup المجلد كله إلى `~/.macleanup/` ويكتب داخله علامة `.migrated-from-4x`. ولا ينقل الأصل ولا يحذفه أبدًا. ثم يقرأ `--stats` و`--prune-history` المجلد الجديد.

```text
[NOTE] Copied /Users/you/.mac-cleanup to /Users/you/.macleanup. The old folder was left in place; remove it when you no longer need it.
```

إن فشل النسخ، بسبب امتلاء القرص مثلًا، يذكر macleanup ذلك وتبقى سجلاتك وتقاريرك الأقدم حيث كانت.

## إكمال الترقية {#finish-the-upgrade}

1. تحديث أي نص برمجي أو اسم مستعار أو مهمة مجدولة تستدعي الأمر القديم:

   ```bash
   macleanup --version   # macleanup 5.0.0
   ```

2. إعادة تسمية ملف الإعدادات، إن وُجد:

   ```bash
   mv ~/.mac-cleanuprc ~/.macleanuprc
   ```

3. إعادة تسمية أي متغيرات `MAC_CLEANUP_*` في ملف إعداد الصدفة إلى `MACLEANUP_*`.
4. عند انتهاء الحاجة إلى السجلات والتقارير القديمة، يُزال المجلد القديم يدويًا. هذا حذف نهائي، فيلزم التحقق من النسخة أولًا:

   ```bash
   ls ~/.macleanup/reports
   rm -rf ~/.mac-cleanup
   ```

تتوقف أسطر `[NOTE]` عندما لا يبقى شيء يستخدم اسمًا قديمًا.
