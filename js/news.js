// ============================================================
//  "So'nggi yangiliklar" bo'limi (bosh sahifada) va har bir yangilikning
//  alohida sahifasi (yangilik.html?id=...).
//  - Ro'yxat bo'sh bo'lsa, bo'lim saytda ko'rinmaydi.
//  - Eng yangi yangilikni ro'yxat BOSHIGA yozing. Bosh sahifada birinchi 3 tasi chiqadi.
//  - id:    sahifa manzili uchun qisqa nom (lotin harf, raqam, "-"), masalan "m3-chegirma".
//           Har bir yangilikda boshqacha bo'lsin.
//  - image: rasm yo'li. Fonsiz mashina rasmi eng chiroyli chiqadi, masalan "images/cars/m3.png".
//  - date:  sana, masalan "14.12.2026" (bo'sh qolsa, ko'rinmaydi).
//  - title: sarlavha (qisqa, 1-2 qator).
//  - text:  kartochkadagi qisqa mazmun (1-2 gap).
//  - model: qaysi modelga tegishli (masalan "m3"). Sahifadagi "Test-drayvga yozilish"
//           tugmasi shu modelni tanlab ochadi. Bo'sh qolsa, model tanlanmaydi.
//  - body:  yangilik sahifasidagi asosiy matn. Har bir qo'shtirnoq ichidagi matn alohida
//           xatboshi bo'ladi. "- " bilan boshlangan qatorlar ro'yxat bo'lib chiqadi.
//           Bo'sh qolsa, sahifada "text" chiqadi.
//
//  Quyidagilar ixtiyoriy (aksiya yangiliklari uchun). Kerak bo'lmasa, yozmang:
//  - eyebrow:   bannerdagi kichik yozuv, masalan "Dekabr aksiyasi · JAC M3".
//  - highlight: bannerdagi katta raqam va uning izohi:
//               { value: "−10 773 000", note: "so'm chegirma, 100% naqd to'lovda" }
//  - prices:    banner ostidagi kartochkalar. accent: true bo'lgani firma rangida ajraladi:
//               [{ label: "Aksiya narxi", value: "215 460 000 so'm" }, ...]
//  - deadline:  aksiya muddati. start/end "YYYY-OO-KK" ko'rinishida; sahifada
//               "Tugashiga N kun qoldi" va chiziq o'zi hisoblanadi:
//               { text: "Aksiya muddati: ...", start: "2026-12-01", end: "2026-12-31" }
//  - sections:  matn ostidagi sarlavhali bloklar (ikki ustun):
//               [{ title: "Nega aynan hozir?", text: "..." }, ...]
//
//  Namuna:
//  {
//    id: "yangi-model",
//    image: "images/cars/t9.png",
//    date: "14.12.2026",
//    title: "Yangilik sarlavhasi",
//    text: "Yangilikning qisqa mazmuni.",
//    model: "t9",
//    body: [
//      "Birinchi xatboshi.",
//      "Ikkinchi xatboshi.",
//      "- Ro'yxatning birinchi bandi",
//      "- Ro'yxatning ikkinchi bandi",
//    ],
//  },
// ============================================================
window.NEWS = [
  {
    id: "m3-chegirma",
    image: "images/cars/m3.png?v=2",
    title: "JAC M3 endi 10 773 000 so'mga arzonroq!",
    text: "1–31-dekabr kunlari JAC M3 avtomobilini 100% naqd to'lov bilan maxsus chegirmali narxda xarid qiling. Yangi narx 215 460 000 so'm.",
    model: "m3",
    eyebrow: "Dekabr aksiyasi · JAC M3",
    highlight: { value: "−10 773 000", note: "so'm chegirma, 100% naqd to'lovda" },
    prices: [
      { label: "Avvalgi narx", value: "226 233 000 so'm" },
      { label: "Aksiya narxi", value: "215 460 000 so'm" },
      { label: "Sizning foydangiz", value: "10 773 000 so'm", accent: true },
    ],
    deadline: { text: "Aksiya muddati: 2026-yil 1-dekabrdan 31-dekabrgacha", start: "2026-12-01", end: "2026-12-31" },
    body: [
      "Yil yakunlanmoqda. Yangi yilni yangi avtomobil bilan kutib olish uchun ham ayni vaqt! JAC MOTORS Xorazm dekabr oyi uchun maxsus aksiyani e'lon qiladi. Endi JAC M3 avtomobilini ancha qulay narxda xarid qilishingiz mumkin.",
    ],
    sections: [
      {
        title: "Nega aynan hozir?",
        text: "Qariyb 11 million so'mlik chegirma oilangiz uchun yaxshi tejamdir. Bu mablag'ni qo'shimcha jihozlarga, sug'urtaga yoki yangi yil bayramiga sarflashingiz mumkin. Taklif faqat dekabr oyi oxirigacha amal qiladi, shuning uchun qaroringizni kechiktirmang.",
      },
      {
        title: "Qanday xarid qilish mumkin?",
        text: "JAC MOTORS Xorazm avtosalonimizga tashrif buyuring. Mutaxassislarimiz avtomobil bilan batafsil tanishtirib, xarid jarayonida yordam berishadi. Aksiya avtomobilni 100% naqd to'lov asosida xarid qilganlarga amal qiladi.",
      },
    ],
  },
  {
    id: "sunray-foizsiz",
    image: "images/cars/sunray.png?v=2",
    title: "JAC SUNRAY 30 oyga foizsiz muddatli to'lovda!",
    text: "Boshlang'ich to'lovi atigi 30%. Qolgan summa hech qanday foizlarsiz 30 oyga teng bo'lib beriladi.",
    model: "sunray",
    eyebrow: "Muddatli to'lov · JAC SUNRAY",
    highlight: { value: "0%", note: "foiz stavkasi, hech qanday ustama yo'q" },
    prices: [
      { label: "Boshlang'ich to'lov", value: "30%" },
      { label: "Muddat", value: "30 oy" },
      { label: "Qolgan 70%", value: "Har oy teng qismlarda" },
      { label: "Foiz stavkasi", value: "0%", accent: true },
    ],
    body: [
      "JAC MOTORS Xorazm mijozlari uchun yaxshi yangilik bor! Ishlab chiqaruvchi zavod JAC SUNRAY avtomobili uchun maxsus taklif e'lon qildi. Endi bu avtomobilni katta summani birdaniga to'lamasdan, o'zingizga qulay tarzda xarid qilishingiz mumkin.",
      "Ya'ni siz avtomobilning o'z narxini to'laysiz, ortiqcha bir so'm ham emas. Qolgan summa 30 oyga bo'lib beriladi, oylik to'lov esa oilaviy byudjetingizga og'irlik qilmaydi.",
    ],
    sections: [
      {
        title: "JAC SUNRAY kimlar uchun?",
        text: "JAC SUNRAY keng salon va katta yuk sig'imi talab qilinadigan ishlar uchun qulay. Tadbirkorlar, yo'lovchi tashish va yuk yetkazib berish bilan shug'ullanuvchilar, shuningdek katta oilalar uchun ishonchli tanlovdir. Foizsiz muddatli to'lov esa avtomobilni ishga qo'yib, to'lovlarni uning daromadidan qoplash imkonini beradi.",
      },
      {
        title: "Qanday xarid qilish mumkin?",
        text: "JAC MOTORS Xorazm avtosaloniga tashrif buyuring yoki bizga qo'ng'iroq qiling. Mutaxassislarimiz taklif shartlarini batafsil tushuntirib, oylik to'lov miqdorini hisoblab berishadi.",
      },
    ],
  },
  {
    id: "js8-foizsiz",
    image: "images/cars/js8.png?v=2",
    title: "JAC JS8 endi yanada qulay: 30% boshlang'ich to'lov, qolgani 30 oyga foizsiz!",
    text: "Zavodning maxsus taklifi bilan JAC JS8 krossoverini atigi 30% boshlang'ich to'lov bilan xarid qiling. Qolgan summani hech qanday foizlarsiz 30 oy davomida to'laysiz.",
    model: "js8",
    eyebrow: "Muddatli to'lov · JAC JS8",
    highlight: { value: "0%", note: "foiz stavkasi, ustama va yashirin foizlarsiz" },
    prices: [
      { label: "Boshlang'ich to'lov", value: "30%" },
      { label: "To'lov muddati", value: "30 oy" },
      { label: "Qolgan 70%", value: "Har oy teng qismlarda" },
      { label: "Foiz stavkasi", value: "0%", accent: true },
    ],
    body: [
      "Zamonaviy, keng va qulay krossoverni orzu qilasizmi? Endi bu orzuni amalga oshirish ancha oson! Ishlab chiqaruvchi zavod JAC JS8 avtomobili uchun maxsus taklif taqdim etdi, JAC MOTORS Xorazm esa uni sizga yetkazishdan mamnun.",
      "Bu taklifning eng katta afzalligi shundaki, siz avtomobil uchun uning o'z narxidan ortiq to'lamaysiz. Hech qanday ustama yoki yashirin foizlar yo'q. Faqat avtomobil narxi, qulay qismlarga bo'lingan holda.",
    ],
    sections: [
      {
        title: "Nega JAC JS8?",
        text: "JAC JS8 zamonaviy dizayn, keng salon va yuqori qulaylikni o'zida mujassam etgan krossover. Shahar ko'chalarida ham, uzoq safarlarda ham o'zini ishonchli tutadi. Oilaviy sayohatlar va kundalik qatnovlar uchun bir xilda mos keladi. Endi esa uni egallash uchun katta mablag' to'plashni kutish shart emas.",
      },
      {
        title: "Qanday xarid qilish mumkin?",
        text: "JAC MOTORS Xorazm avtosaloniga tashrif buyuring. JAC JS8 bilan yaqindan tanishing, test-drayvdan o'ting va mutaxassislarimiz bilan birga sizga mos to'lov jadvalini hisoblang. Hujjatlarni rasmiylashtirishda ham to'liq yordam beramiz.",
      },
    ],
  },
];
