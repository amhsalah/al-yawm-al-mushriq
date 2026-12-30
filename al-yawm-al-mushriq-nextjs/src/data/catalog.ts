export const STORE_CONFIG = {
  name: "اليوم المشرق",
  subtitle: "مكتبة وقرطاسية",
  cityBadge: "توصيل إلى المدينة المنورة | استلام من الفرع",
  promoBar: "عروض العودة الدراسية: خصومات تصل إلى 40% على المستلزمات المكتبية والمدرسية",
  whatsappNumber: "966557914190",
  mapsUrl: "https://share.google/O9DLpSvL0Qs8AdOsu",
  logoSrc: "/logo.png",
  heroBannerSrc: "/hero-banner.jpg",
};

export const CATEGORIES = [
  "الكل",
  "الكتب والروايات",
  "الأدوات المدرسية",
  "الأدوات المكتبية",
  "الرسم والفنون",
  "الشنط والمستلزمات",
  "الألعاب التعليمية",
  "الملحقات المكتبية",
  "عروض التوفير",
];

export const QUICK_SEARCHES = [
  "دفاتر سلك A4",
  "أقلام حبر",
  "حقائب ظهر",
  "ورق تصوير",
  "ألوان أكريليك",
];

export const BRANDS = [
  { name: "روكو Roco", tag: "روكو" },
  { name: "فابر كاستل Faber-Castell", tag: "FC" },
  { name: "يوني بول Uniball", tag: "uni" },
  { name: "كانسون Canson", tag: "Canson" },
  { name: "إتش بي HP", tag: "hp" },
  { name: "ستيدلر Staedtler", tag: "S" },
  { name: "روترينغ Rotring", tag: "rOtring" },
];

export interface Product {
  id: string;
  title: string;
  brand: string;
  category: string;
  rating: string;
  reviewsCount?: number;
  price: number;
  oldPrice?: number;
  badge?: string;
  image: string;
  tabs: Array<"bestseller" | "new" | "deals" | "online" | "tags">;
}

export const PRODUCTS: Product[] = [
  {
    id: "faber-36",
    title: "علبة ألوان خشبية فابر كاستل (36 لون)",
    brand: "فابر كاستل",
    category: "الرسم والفنون",
    rating: "4.9",
    price: 72.0,
    image: "/prod-faber.jpg",
    tabs: ["bestseller", "online"],
  },
  {
    id: "bag-school",
    title: "حقيبة ظهر مدرسية مقاومة للماء متعددة الجيوب",
    brand: "روكو",
    category: "الشنط والمستلزمات",
    rating: "4.7",
    price: 129.0,
    oldPrice: 160.0,
    badge: "الأكثر مبيعاً",
    image: "/prod-bag.jpg",
    tabs: ["bestseller", "deals"],
  },
  {
    id: "uniball-12",
    title: "طقم أقلام حبر جاف يوني بول (12 قلم)",
    brand: "يوني بول",
    category: "الأدوات المدرسية",
    rating: "4.9",
    price: 28.5,
    image: "/prod-uniball.jpg",
    tabs: ["bestseller", "new", "tags"],
  },
  {
    id: "notebooks-a4",
    title: "طقم دفاتر سلك جامعية A4 (6 حبات)",
    brand: "روكو",
    category: "الأدوات المدرسية",
    rating: "4.8",
    reviewsCount: 120,
    price: 54.0,
    oldPrice: 75.0,
    image: "/prod-notebooks.jpg",
    tabs: ["bestseller", "deals", "new"],
  },
];
