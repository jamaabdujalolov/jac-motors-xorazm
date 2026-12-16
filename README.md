# JAC MOTORS Xorazm — sayt

## Test-drayv arizalarini Telegramga ulash

### 1. Bot yaratish
1. Telegramda **@BotFather** ni oching → `/newbot`.
2. Bot nomini kiriting (masalan: `JAC Xorazm arizalar`) va username (masalan: `jacxorazm_leads_bot`).
3. BotFather bergan **token**ni saqlab qo'ying (ko'rinishi: `1234567890:AAH...`).

### 2. Guruhga qo'shish
1. Menejerlar uchun Telegram guruh oching (yoki mavjudini oling).
2. Botni guruhga a'zo qilib qo'shing.
3. Guruhga istalgan xabar yozing (masalan: `salom`).

### 3. Chat ID ni aniqlash
Brauzerda quyidagi manzilni oching (`<TOKEN>` o'rniga o'z tokeningizni qo'ying):

```
https://api.telegram.org/bot<TOKEN>/getUpdates
```

Javobdan `"chat":{"id":-100...` qismini toping — minus belgisi bilan boshlanadigan raqam guruhning **chat ID**si.
Agar javob bo'sh (`"result":[]`) bo'lsa, guruhga yana bir xabar yozib, sahifani yangilang.

### 4. Saytga yozish
`js/config.js` faylini oching va to'ldiring:

```js
telegramBotToken: "1234567890:AAH...",
telegramChatId: "-1001234567890",
```

Saqlang — tayyor. Saytdan yuborilgan har bir ariza guruhga shunday keladi:

```
🚗 Yangi test-drayv arizasi

👤 Ism: Aziz
📞 Telefon: +998 90 123 45 67
🚘 Model: JAC JS8
📅 Sana: 15.12.2026
⏰ Vaqt: 11:00
```

### Xavfsizlik bo'yicha eslatma
Token sayt kodida ochiq turadi — uni ko'rgan odam bot nomidan guruhga xabar yuborishi mumkin.
Shuning uchun:
- bu bot **faqat arizalar uchun** bo'lsin, unga boshqa huquq bermang;
- guruhda botni admin qilmang;
- token oshkor bo'lib qolsa, @BotFather → `/revoke` orqali yangisini oling va `config.js` ni yangilang.

Keyinchalik to'liq himoya kerak bo'lsa, tokenni kichik server-funksiyaga (masalan, Cloudflare Worker) ko'chirish mumkin — u holda `formEndpoint` ga o'sha manzil yoziladi.

## Rasmlar
`images/` papkasiga quyidagi nomlarda rasm qo'ying (shaffof fonli PNG yoki JPG, yon tomondan):
`m3.jpg, m3-van.jpg, m4.jpg, sunray.jpg, sunray-van.jpg, rf8.jpg, t8.jpg, t9.jpg, js8.jpg`
Boshqa format ishlatsangiz, `js/cars.js` dagi `image` yo'lini o'zgartiring.

## Model sahifasi (model.html)

"Batafsil" tugmasi `model.html?id=<model>` sahifasini ochadi (masalan `model.html?id=t9`).
Sahifa ma'lumotlari `js/cars.js` dan olinadi:

- `gallery` — fotogalereya. Rasmlarni `images/models/<model>/` papkasiga qo'yib, yo'llarini yozing:
  `gallery: ["images/models/t9/1.jpg", "images/models/t9/2.jpg"]`
- `specs` — texnik xususiyatlar jadvali:
  `specs: [["Dvigatel", "2.0 L dizel"], ["Uzatmalar qutisi", "6 MKPP"]]`
- `price` — narx (bo'sh bo'lsa "Menejerdan so'rang" chiqadi).
- `image` — "Sotuvdagi avtomobillar" kartochkasidagi rasm (bo'sh bo'lsa siluet chiqadi).

### Galereyaga rasm qo'shish

Har bir modelning galereyasi `js/cars.js` dagi `gallery` ro'yxatidan olinadi. Hozir unda 2 ta rasm bor:
bosh sahifa fotosurati va oq fondagi rasm. Yangi rasm qo'shish uchun:

1. Rasmni `images/gallery/<model>/` papkasiga qo'ying, masalan `images/gallery/t9/salon.jpg`.
2. Ro'yxatga yo'lini yozing:
   `gallery: ["images/hero/t9-desktop.jpg", "images/cars-src/t9.jpg", "images/gallery/t9/salon.jpg"],`

Rasm soni 1, 2, 3 yoki 4+ bo'lishiga qarab galereya o'zi chiroyli joylashadi.

### Model sahifasidagi raqamlar va xususiyatlar

Model sahifasi (to'q "Premium" dizayn) `js/cars.js` dagi ma'lumotlardan quriladi:

- `stats` — rasm ostidagi 4 ta katta raqam. Bo'sh bo'lsa, umumiy afzalliklar chiqadi (kafolat, test-drayv...).
  `stats: [["2.0 T", "Dvigatel"], ["163 o.k.", "Quvvat"], ["4×4", "Yuritma"], ["8 AT", "Uzatma"]],`
- `specs` — xususiyatlar jadvali: `specs: [["Dvigatel", "2.0 T, turbodizel"], ["Uzunlik", "5 325 mm"]],`
- `gallery` — fotogalereya rasmlari.

Sahifa oxiridagi ariza formasi model nomini o'zi qo'shadi va bosh sahifadagi forma kabi Telegramga yuboradi.
