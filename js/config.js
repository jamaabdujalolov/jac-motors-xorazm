// ============================================================
//  JAC MOTORS XORAZM — sayt sozlamalari
//  Shu fayldagi qiymatlarni o'zgartirib, saytni moslashtiring.
// ============================================================
window.SITE_CONFIG = {
  phone: "+998622007070",
  phoneDisplay: "+998 62 200-70-70",
  instagram: "https://www.instagram.com/jacmotors.xorazm/",
  youtube: "https://www.youtube.com/@Jacmotors.xorazm",

  // Manzil va ish vaqti (aniq ma'lumotni kiriting)
  address: "Xorazm viloyati, Urganch shahri",
  workHours: "Dushanba – Shanba: 09:00 – 18:00",

  // "Biz bilan bog'laning" bo'limidagi xarita (Google Maps).
  //   Aniq joy uchun koordinatalarni yozing, masalan: "41.5500, 60.6300"
  //   (Google Maps'da avtosalon ustiga o'ng tugmani bosing — birinchi qatordagi raqamlar).
  mapQuery: "41.545544,60.600181",   // JAC MOTORS Xorazm avtosaloni
  mapZoom: 16,

  // Bosh sahifa slayderida har bir avtomobil necha millisekund turadi (3500 = 3.5 soniya)
  heroSlideMs: 3500,          // telefonda
  heroSlideMsDesktop: 4000,   // kompyuterda (animatsiya uzunroq)

  // ---- Test-drayv arizalarini qabul qilish ----
  // 1-variant: o'zingizning server/forma xizmatingiz manzili (JSON POST qabul qiladi).
  //   Masalan: "https://formspree.io/f/xxxxxxx"
  formEndpoint: "",

  // 2-variant: Telegram bot orqali arizalarni guruh/kanalga yuborish.
  //   @BotFather orqali bot yarating, tokenni va chat_id ni shu yerga yozing.
  //   Eslatma: token sahifa kodida ko'rinadi — faqat shu ish uchun alohida bot ishlating.
  telegramBotToken: "",
  telegramChatId: "",
};
