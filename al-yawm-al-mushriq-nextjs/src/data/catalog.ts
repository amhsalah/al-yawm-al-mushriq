export interface StoreContactConfig {
  brandName: string;
  city: string;
  whatsappDisplay: string;
  whatsappPhone: string;
  whatsappUrl: string;
  mapUrl: string;
}

export const STORE_CONTACT: StoreContactConfig = {
  brandName: "مكتبة طيبة",
  city: "المدينة المنورة",
  whatsappDisplay: "0557914190",
  whatsappPhone: "966557914190",
  whatsappUrl: "https://wa.me/966557914190",
  mapUrl: "https://share.google/O9DLpSvL0Qs8AdOsu",
};

export interface ProductItem {
  id: string;
  name: string;
  category: "قرطاسية" | "كتب" | "إلكترونيات" | "مستلزمات مكتبية";
  price: number;
  badge: string;
  description: string;
}

export const CATEGORIES = [
  "الكل",
  "قرطاسية",
  "كتب",
  "إلكترونيات",
  "مستلزمات مكتبية",
] as const;

export const CATALOG: ProductItem[] = [
  {
    id: "nb-01",
    name: "طقم دفاتر طيبة الجامعي (4 قطع)",
    category: "قرطاسية",
    price: 48,
    badge: "الأكثر مبيعاً",
    description: "ورق سميك مريح للكتابة بتجليد متين مناسب لطلاب جامعة طيبة والمدارس.",
  },
  {
    id: "pen-02",
    name: "علبة أقلام حبر جاف فاخرة",
    category: "قرطاسية",
    price: 29,
    badge: "جديد",
    description: "كتابة سلسة دون تلطيخ مع قبضة مريحة للاستخدام اليومي.",
  },
  {
    id: "calc-03",
    name: "آلة حاسبة علمية متقدمة",
    category: "إلكترونيات",
    price: 95,
    badge: "موصى به",
    description: "شاشة عالية الوضوح مناسبة للهندسة والعلوم والمحاسبة.",
  },
  {
    id: "audio-04",
    name: "سماعة لاسلكية بعزل ضوضاء",
    category: "إلكترونيات",
    price: 189,
    badge: "عرض خاص",
    description: "بطارية طويلة وصوت نقي للمذاكرة والاجتماعات عن بُعد.",
  },
  {
    id: "book-05",
    name: "مفكرة سفر وتدوين جلدية",
    category: "كتب",
    price: 65,
    badge: "المدينة المنورة",
    description: "تصميم أنيق مثالي للزوار والمعتمرين وهواة القراءة والتدوين.",
  },
  {
    id: "desk-06",
    name: "منظم مكتب خشبي متكامل",
    category: "مستلزمات مكتبية",
    price: 79,
    badge: "للشركات",
    description: "ترتيب عملي للأقلام، الأوراق، والملاحظات اليومية.",
  },
];
