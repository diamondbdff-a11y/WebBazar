# WebBazar 2.0 — Marketplace + Admin Dashboard

এটি একটি static front-end demo project। এতে দুটি আলাদা পেজ আছে:
- `index.html` — Customer Marketplace
- `admin.html` — Dark Admin Dashboard

## কীভাবে চালাবেন
1. ZIP ফাইল extract করুন।
2. `index.html` খুললে Customer Website পাবেন।
3. `admin.html` খুললে Admin Dashboard পাবেন।
4. `Add Website` দিয়ে নতুন listing যোগ করুন; Edit/Delete-ও কাজ করবে।
5. একই ব্রাউজারের localStorage-এ listing সংরক্ষিত থাকে, তাই একই browser-এ storefront-এও দেখাবে।
6. মোবাইলে Chrome-এ দুই পেজই responsive।

## ফাইলগুলোর কাজ
- `index.html` — customer page structure
- `admin.html` — admin dashboard structure
- `styles.css` — সব ডিজাইন ও responsive styling
- `data.js` — sample listings ও shared browser storage helpers
- `store.js` — homepage search/category/demo interactions
- `admin.js` — dashboard CRUD, filter, modal ও demo navigation

## প্রকাশের আগে অবশ্যই বদলাবেন
- `index.html`-এর WhatsApp URL `8801XXXXXXXXX` এবং Telegram URL `yourtelegram` নিজের তথ্য দিয়ে বদলান।
- `data.js`-এর sample website name, price, description এবং `demo` URL নিজের আসল তথ্য দিয়ে বদলান।
- `example.com` ডেমো URL; নিজের live demo URL বসান।
- নিজের screenshot URL Admin Panel-এর Preview Image URL ঘরে দিতে পারবেন।

## গুরুত্বপূর্ণ সীমাবদ্ধতা
এটি backend ছাড়া front-end prototype:
- Admin login/security নেই।
- ডেটা শুধু ঐ browser-এর localStorage-এ থাকে; অন্য ডিভাইসে sync হয় না।
- Order, payment, customer account, upload storage বা database নেই।
- localStorage-এ সংরক্ষিত listing বাস্তব production data হিসেবে নিরাপদ নয়।

বাস্তব ব্যবসার জন্য পরবর্তী ধাপে server/backend, database, secure admin authentication, image storage, order workflow, এবং trusted payment gateway integration লাগবে। কখনোই এই demo-কে সরাসরি real payment বা production admin system হিসেবে ব্যবহার করবেন না।
