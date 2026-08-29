# موقع توريفي للسياحة والأسفار | Tourify Travel Website

موقع إلكتروني متكامل لوكالة **توريفي للسياحة والأسفار**، ثنائي اللغة (عربي RTL + إنجليزي)، مبني بـ HTML و CSS و JavaScript خالص بدون أي إطار عمل أو خطوة بناء.

A complete website for **Tourify Travel** — bilingual (Arabic RTL + English), built with pure HTML/CSS/JS, no build step required.

---

## 📄 الصفحات | Pages

| الملف | الصفحة |
|------|--------|
| `index.html` | الرئيسية (Home) |
| `services.html` | الخدمات (Services) |
| `destinations.html` | الوجهات (Destinations) |
| `about.html` | من نحن (About) |
| `contact.html` | اتصل بنا (Contact) |

## ✨ المميزات | Features

- 🌐 **ثنائي اللغة** — زر تبديل بين العربية والإنجليزية (يُحفظ الاختيار في المتصفح)
- 📱 **تصميم متجاوب** بالكامل مع الهواتف والأجهزة اللوحية
- 🎨 ألوان مستوحاة من اللوقو (الأزرق الكحلي + الأحمر)
- 🧭 قائمة تنقل متحركة للهواتف
- ✈️ خدمات: رحلات منظمة، تذاكر طيران، حج وعمرة، فيزا وحجز فنادق
- 🔎 شريط بحث/حجز سريع + فلترة الوجهات
- 💬 زر واتساب عائم + نموذج تواصل
- 📊 عدّادات إحصائيات متحركة وتأثيرات ظهور عند التمرير

## 🚀 التشغيل | Run locally

مجرد افتح `index.html` في المتصفح، أو شغّل خادم محلي:

```bash
cd tourify-website
python3 -m http.server 8080
# ثم افتح http://localhost:8080
```

## ⚙️ التخصيص | Customization

قبل النشر، عدّل المعلومات التالية (موجودة كقيم مؤقتة في كل الصفحات):

1. **رقم الهاتف / واتساب** — ابحث عن `+213 00 00 00 00` و `wa.me/213000000000` واستبدلها برقمك الحقيقي.
2. **البريد الإلكتروني** — مضبوط على `contact.tourify@gmail.com`.
3. **العنوان** — ابحث عن `الجزائر العاصمة، الجزائر` / `Algiers, Algeria` وحدّثه. حدّث أيضاً رابط الخريطة في `contact.html`.
4. **روابط التواصل الاجتماعي** — استبدل `href="#"` في الفيسبوك والإنستغرام بروابطك.
5. **اللوقو** — استبدل `assets/logo.svg` بملف اللوقو الرسمي (احتفظ بنفس الاسم، أو حدّث مسارات `assets/logo.svg`).
6. **الأسعار والوجهات** — عدّلها في `destinations.html` و `index.html`.

### الألوان | Colors
كل الألوان معرّفة كمتغيرات في أعلى `css/style.css`:

```css
--navy: #16357e;   /* الأزرق الكحلي */
--red:  #e01f26;   /* الأحمر */
--gold: #f2a900;   /* لون التمييز */
```

## 📁 البنية | Structure

```
tourify-website/
├── index.html
├── services.html
├── destinations.html
├── about.html
├── contact.html
├── css/style.css
├── js/main.js
├── assets/logo.svg
└── README.md
```

## 📝 ملاحظات | Notes

- نموذج التواصل هو **نموذج واجهة أمامية تجريبي** (يعرض رسالة نجاح فقط). لربطه بخادم حقيقي، استخدم خدمة مثل [Formspree](https://formspree.io) أو [Web3Forms](https://web3forms.com)، أو أضف معالجاً خلفياً.
- الصور المستخدمة من [Unsplash](https://unsplash.com) عبر روابط مباشرة — يمكن استبدالها بصور خاصة بالوكالة لأداء أفضل.
