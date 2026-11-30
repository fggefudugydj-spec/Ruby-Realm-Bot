# Ruby Realm Bot

بوت تجريبي بلغة JavaScript للاتصال بسيرفر Minecraft Bedrock وإرسال واستقبال رسائل الدردشة.

## المتطلبات
- Node.js 20 أو أحدث.
- سيرفر Bedrock يعمل ويقبل اتصالات البوت.
- موافقة مالك السيرفر على دخول البوت.

## الإعداد
1. انسخ `.env.example` إلى ملف باسم `.env`.
2. عدّل `MC_HOST` و`MC_PORT` عند الحاجة.
3. افتح الطرفية داخل المشروع وشغّل:

```bash
npm install
npm start
```

## بيانات سيرفر Ruby Realm الحالية
- العنوان: `ViableJarl7233.aternos.me`
- المنفذ: `19132`
- اسم البوت: `Ruby`

## ملاحظات مهمة
- هذه نسخة أولية للدردشة فقط؛ لا تتبع اللاعبين ولا تجمع الموارد بعد.
- يجب أن يكون سيرفر Aternos قيد التشغيل. قد تمنع إعدادات السيرفر دخول عميل آلي أو تتطلب إعداد مصادقة مختلفًا.
- لا تضع كلمات مرور أو رموز وصول أو مفاتيح API داخل GitHub. احتفظ بها في `.env` ولا ترفع هذا الملف.
- لا تشارك بيانات حساب Microsoft أو مفاتيح Claude API.
- استخدم البوت فقط في سيرفرك وبموافقة اللاعبين.

## الخطة التالية
1. اختبار اتصال Bedrock.
2. إضافة أوامر عربية بسيطة وآمنة.
3. إضافة ميزات متابعة اللاعب بعد اختبار التوافق مع إصدار السيرفر.


## Minecraft Bedrock Add-On (new installation method)

The project now includes a Bedrock add-on that can be imported into an existing world. It adds Ruby as a tameable companion; it does not require the Aternos server or a separate Node.js bot process.

See [addon/README.md](addon/README.md) for installation and in-world spawn instructions. Download the `Ruby-Realm.mcaddon` file from the **Ruby Realm - Build Ruby Realm Add-On** workflow artifact in GitHub Actions.
