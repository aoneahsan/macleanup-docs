---
title: "عن macleanup وكيفية التواصل معنا"
description: "كيفية الوصول إلى من يصنعون macleanup: الإبلاغ عن مشكلة على GitHub، أو اقتراح تغيير، أو المساهمة بالشيفرة، أو الإبلاغ الخاص عن مشكلة أمنية."
topics: [about, contact, contributing, security]
sidebar_position: 1
sidebar_label: "عن المشروع والتواصل"
keywords: [macleanup contact, macleanup support, macleanup security, macleanup contributing]
---

# عن المشروع والتواصل

يبني macleanup ويصونه **فريق macleanup**. سطر الأوامر مفتوح المصدر برخصة MIT، ويشغّل تطبيق سطح المكتب النص البرمجي نفسه. أما من بدأه ولماذا، مع كل محطة مؤرخة، ففي صفحة [عن المطوّر](/about-developer/).

<div className="ml-author-card">

**فريق macleanup**

- البريد الإلكتروني: [aoneahsan@gmail.com](mailto:aoneahsan@gmail.com)
- البلاغات: [github.com/aoneahsan/macleanup/issues](https://github.com/aoneahsan/macleanup/issues)
- الموقع: [macleanup.aoneahsan.com](https://macleanup.aoneahsan.com)
- المزيد من الفريق: [aoneahsan.com](https://aoneahsan.com)

</div>

## التواصل من الطرفية {#getting-in-touch-from-the-terminal}

ثلاثة خيارات، كلها محلية أولًا. لا يُرسل شيء تلقائيًا، وتراجع كل رسالة معبأة مسبقًا قبل إرسالها.

```bash
macleanup --contact         # بطاقة التواصل
macleanup --feedback        # يفتح برنامج البريد برسالة معبأة مسبقًا
macleanup --report-issue    # يفتح بلاغًا معبأً مسبقًا على GitHub
macleanup --stats           # سجل مرات التشغيل لديك تحت ‎~/.macleanup
```

يجمع `--report-issue` رقم الإصدار وإصدار macOS والمعالج والذاكرة وإصداري bash وNode ومسار أحدث سجل، **كله على جهازك**. وعندما يكون `pbcopy` متاحًا، توضع آخر 50 سطرًا من السجل في الحافظة للصقها في البلاغ. ولا يصل شيء إلى GitHub إلى أن تضغط Submit.

إن انتهى تشغيل بخطأ، يطبع النص البرمجي تلميحًا إلى `--report-issue`، فلا حاجة إلى تذكّر الخيار.

## الإبلاغ عن خطأ {#reporting-a-bug}

يُفتح البلاغ على [github.com/aoneahsan/macleanup/issues](https://github.com/aoneahsan/macleanup/issues)، والأفضل عبر `macleanup --report-issue` كي ترافقه تفاصيل البيئة.

يذكر البلاغ الجيد الإصدار والأمر بالضبط وما كنت تتوقعه وما حدث وأسطر السجل المعنية من `~/.macleanup/logs/`.

## الإبلاغ عن مشكلة أمنية {#reporting-a-security-issue}

**برسالة خاصة إلى [aoneahsan@gmail.com](mailto:aoneahsan@gmail.com)**، لا ببلاغ عام. ويشمل ذلك الخروج عن المسار المسموح، و`rm -rf` غير المقصود، واحتمال تسرب البيانات. انظر [SECURITY.md](https://github.com/aoneahsan/macleanup/blob/main/SECURITY.md).

هذا المشروع يحذف ملفات، فقد يكون البلاغ الأمني هنا بلاغًا عن فقدان بيانات. كلاهما مرحب به، وكلاهما يؤخذ على محمل الجد.

## المساهمة {#contributing}

‏macleanup مفتوح المصدر برخصة MIT. البلاغات وطلبات السحب مرحب بها، والقبول يعود إلى تقدير القائمين على الصيانة. انظر [CONTRIBUTING.md](https://github.com/aoneahsan/macleanup/blob/main/CONTRIBUTING.md) و[مدونة السلوك](https://github.com/aoneahsan/macleanup/blob/main/CODE_OF_CONDUCT.md).

الأداة كلها ملفان مقروءان، `macleanup.sh` بلغة bash خالصة ومشغّل Node قصير، فلا تتطلب المساهمة الأولى تعلّم نظام بناء.

## عن موقع التوثيق هذا {#about-this-documentation-site}

هذا الموقع مفتوح المصدر أيضًا. إن كانت صفحة خاطئة أو غير واضحة أو ينقصها شيء احتجت إليه، ففي أسفل كل صفحة رابط **تعديل هذه الصفحة**، أو يمكن فتح بلاغ على [github.com/aoneahsan/macleanup-docs](https://github.com/aoneahsan/macleanup-docs/issues).

لتوثيق أداة تحذف الملفات مهمة قبل كل المهام: أن تعرف ما سيُزال *قبل* تشغيلها. والصفحة التي تفشل في ذلك خطأ يستحق الإبلاغ.

## الرخصة {#licence}

**MIT.** يجوز استخدام macleanup ونسخه وتعديله ودمجه ونشره وتوزيعه وترخيصه من الباطن وبيعه، بشرط الإبقاء على إشعار حقوق النشر والترخيص في كل النسخ. البرنامج مقدَّم **كما هو، بلا أي ضمان**، وفريق macleanup **غير مسؤول** عن أي فقدان بيانات أو ضرر ناتج عن استخدامه. النص الكامل: [LICENSE.md](https://github.com/aoneahsan/macleanup/blob/main/LICENSE.md).

## دعم المشروع {#support-the-project}

إن وفّر لك macleanup وقتًا، فنجمة على [مستودع GitHub](https://github.com/aoneahsan/macleanup) وذكره لمطوّر Mac آخر هما ألطف شكر.
