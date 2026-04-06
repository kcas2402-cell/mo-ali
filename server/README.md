# Shop Trendly Server

هذا المجلد يحتوي على سيرفر `Express` وقاعدة بيانات `SQLite` لمتجر Shop Trendly.

## تشغيل السيرفر

1. افتح الطرفية في المجلد `server`:
   ```bash
   cd server
   npm install
   npm start
   ```

2. افتح المتصفح على:
   ```text
   http://localhost:3000
   ```

## ملاحظات

- البيانات تخزن في ملف `server/shoptrendly.db`.
- واجهة المتجر تستخدم الآن API لتحميل المنتجات والإعدادات.
- يمكنك فتح `admin.html` من نفس السيرفر للوصول إلى لوحة الإدارة.
