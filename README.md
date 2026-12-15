# Dana Alasmari — Portfolio

موقع شخصي بالعربية والإنجليزية، مبني بـ HTML وCSS وJavaScript بدون أي مكتبات، ويعمل مباشرة على GitHub Pages.

## الملفات
- `index.html` — الصفحة الرئيسية
- `case.html` — صفحة دراسة الحالة (تعرض أي مشروع حسب الرابط `case.html?p=nabeeh`)
- `js/data.js` — **كل النصوص والمشاريع هنا**. أي تعديل في المحتوى يكون من هذا الملف فقط
- `css/style.css` — التصميم
- `assets/` — الصور والسيرة الذاتية

## إضافة الصور
1. صدّري الشاشات من Figma بصيغة PNG (يفضّل بعرض 1600 بكسل).
2. ضعيها في `assets/projects/` بنفس الأسماء الظاهرة في المربعات المنقطة، مثل `nabeeh-1.png`.
3. في `js/data.js` عدّلي `src: ""` إلى `src: "assets/projects/nabeeh-1.png"`.

## إضافة السيرة الذاتية
صدّري السيرة PDF وسمّيها `Dana_Alasmari_CV.pdf`، ثم ضعيها داخل مجلد `assets/`.

## النشر على GitHub Pages
1. أنشئي مستودعاً جديداً باسم `Da1423.github.io`.
2. ارفعي كل الملفات (Add file ← Upload files).
3. من Settings ← Pages اختاري Branch: `main` ثم Save.
4. بعد دقيقة أو دقيقتين يكون الموقع على: https://da1423.github.io
