// ============================================================
//  EHTIYOT QISMLAR (zapchast.html sahifasi)
//  Ro'yxat bo'sh bo'lsa, sahifada "Ro'yxat tez orada qo'shiladi" yozuvi chiqadi.
// ============================================================

// Toifalar. "id" — ichki nom (o'zgartirmang), "label" — saytda ko'rinadigan nom.
// Boshqa tillardagi nomi js/i18n.js dagi "pcat.<id>" kalitlarida.
window.PART_CATEGORIES = [
  { id: "engine", label: "Dvigatel" },
  { id: "brakes", label: "Tormoz tizimi" },
  { id: "filters", label: "Filtrlar" },
  { id: "body", label: "Kuzov va optika" },
  { id: "suspension", label: "Osma (xodovoy)" },
  { id: "electric", label: "Elektrika" },
  { id: "fluids", label: "Moylar va suyuqliklar" },
  { id: "accessories", label: "Aksessuarlar" },
];

// Qismlar ro'yxati. Har bir qism — bitta { ... } qator:
//   name     — nomi (majburiy)
//   article  — artikul (bo'lmasa "")
//   category — yuqoridagi toifa id si, masalan "filters"
//   models   — qaysi modellarga mos: "m3", "m3-van", "m4", "sunray", "sunray-van", "rf8", "t8", "t9", "js8"
//   price    — narx, faqat raqam: 185000 (bo'sh qoldirilsa "Narxini so'rang" chiqadi)
//   inStock  — omborda bor: true, buyurtma asosida: false
//   image    — rasm yo'li, masalan "images/parts/moy-filtri.jpg" (bo'lmasa "" — belgi chiqadi)
//
// Namuna (oldidagi // ni olib tashlab, o'z ma'lumotingizni yozing):
//   { name: "Moy filtri", article: "ABC-123", category: "filters", models: ["t8", "t9"], price: 0, inStock: true, image: "" },
window.PARTS = [
];
