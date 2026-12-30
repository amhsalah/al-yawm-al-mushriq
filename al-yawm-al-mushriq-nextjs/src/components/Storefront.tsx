"use client";

import React, { useMemo, useState } from "react";
import { BRANDS, CATEGORIES, PRODUCTS, QUICK_SEARCHES, STORE_CONFIG, type Product } from "@/data/catalog";

type TabKey = "bestseller" | "new" | "deals" | "online" | "tags";

const TAB_LABELS: Array<{ key: TabKey; label: string }> = [
  { key: "bestseller", label: "الأكثر مبيعاً" },
  { key: "new", label: "وصل حديثاً" },
  { key: "deals", label: "عروض الأسبوع" },
  { key: "online", label: "حصرياً أونلاين" },
  { key: "tags", label: "تصفية للوسوم" },
];

export default function Storefront() {
  const [query, setQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("الكل");
  const [activeTab, setActiveTab] = useState<TabKey>("bestseller");
  const [cart, setCart] = useState<Array<{ product: Product; qty: number }>>([
    { product: PRODUCTS[0], qty: 1 },
    { product: PRODUCTS[1], qty: 1 },
    { product: PRODUCTS[2], qty: 1 },
  ]);
  const [cartOpen, setCartOpen] = useState(false);

  const filteredProducts = useMemo(() => {
    return PRODUCTS.filter((p) => {
      const matchesTab = p.tabs.includes(activeTab);
      const matchesCat = activeCategory === "الكل" || p.category === activeCategory;
      const q = query.trim().toLowerCase();
      const matchesQuery = !q || p.title.toLowerCase().includes(q) || p.brand.toLowerCase().includes(q);
      return matchesTab && matchesCat && matchesQuery;
    });
  }, [activeTab, activeCategory, query]);

  const addToCart = (product: Product) => {
    setCart((prev) => {
      const found = prev.find((i) => i.product.id === product.id);
      if (found) {
        return prev.map((i) => (i.product.id === product.id ? { ...i, qty: i.qty + 1 } : i));
      }
      return [...prev, { product, qty: 1 }];
    });
  };

  const totalItems = cart.reduce((acc, i) => acc + i.qty, 0);
  const totalPrice = cart.reduce((acc, i) => acc + i.product.price * i.qty, 0);

  const whatsappOrderUrl = useMemo(() => {
    const lines = cart.map((i) => `- ${i.product.title} × ${i.qty} (${(i.product.price * i.qty).toFixed(2)} ر.س)`);
    const text = `مرحباً مكتبة ${STORE_CONFIG.name}، أود طلب:\n${lines.join("\n")}\nالإجمالي: ${totalPrice.toFixed(2)} ر.س\nالفرع: ${STORE_CONFIG.mapsUrl}`;
    return `https://wa.me/${STORE_CONFIG.whatsappNumber}?text=${encodeURIComponent(text)}`;
  }, [cart, totalPrice]);

  return (
    <div dir="rtl" className="min-h-screen bg-[#F7F6F2] text-[#132A4A]">
      {/* الشريط العلوي */}
      <div className="bg-[#112642] text-white text-xs">
        <div className="max-w-7xl mx-auto px-4 py-2 flex flex-wrap items-center justify-between gap-2">
          <span>{STORE_CONFIG.cityBadge}</span>
          <span className="text-[#F5C451] font-medium">{STORE_CONFIG.promoBar}</span>
          <div className="flex items-center gap-3">
            <a href={STORE_CONFIG.mapsUrl} target="_blank" rel="noreferrer" className="hover:underline">
              فروعنا
            </a>
            <a href={`https://wa.me/${STORE_CONFIG.whatsappNumber}`} target="_blank" rel="noreferrer" className="hover:underline">
              اتصل بنا
            </a>
          </div>
        </div>
      </div>

      {/* الهيدر والبحث */}
      <header className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 py-3 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <img
              src={STORE_CONFIG.logoSrc}
              alt={STORE_CONFIG.name}
              className="h-12 w-auto object-contain"
            />
            <div>
              <div className="text-xl font-extrabold text-[#132A4A]">{STORE_CONFIG.name}</div>
              <div className="text-xs text-slate-500">{STORE_CONFIG.subtitle}</div>
            </div>
          </div>

          <div className="flex-1 min-w-[260px] max-w-xl">
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="ابحث عن الكتب، الدفاتر، الأدوات المدرسية والمكتبية..."
              className="w-full rounded-lg border border-slate-300 px-4 py-2 text-sm focus:outline-none focus:border-[#D49B35]"
            />
            <div className="mt-1.5 flex flex-wrap gap-2 text-[11px] text-slate-500">
              <span>عمليات البحث الشائعة:</span>
              {QUICK_SEARCHES.map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => setQuery(s)}
                  className="hover:text-[#132A4A] underline-offset-2 hover:underline"
                >
                  {s}
                </button>
              ))}
            </div>
          </div>

          <button
            type="button"
            onClick={() => setCartOpen(true)}
            className="rounded-lg bg-[#D49B35] text-[#132A4A] font-bold px-4 py-2.5 text-sm hover:opacity-95"
          >
            ({totalItems} أصناف - {totalPrice.toFixed(2)} ر.س) السلة
          </button>
        </div>

        {/* شريط الأقسام */}
        <nav className="border-t border-slate-100 bg-white">
          <div className="max-w-7xl mx-auto px-4 py-2.5 flex items-center gap-4 overflow-x-auto text-sm">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                className={`whitespace-nowrap px-2.5 py-1 rounded-md transition ${
                  activeCategory === cat
                    ? "bg-[#132A4A] text-white font-semibold"
                    : "text-slate-700 hover:bg-slate-100"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </nav>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-6 space-y-8">
        {/* البانر الرئيسي + بطاقة طلبات المدارس */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-4">
          <div className="lg:col-span-9 relative overflow-hidden rounded-2xl bg-[#132A4A] text-white min-h-[260px] flex items-center p-8">
            <img
              src={STORE_CONFIG.heroBannerSrc}
              alt="عروض العودة الدراسية"
              className="absolute inset-0 h-full w-full object-cover opacity-35"
            />
            <div className="relative z-10 max-w-lg space-y-3">
              <h1 className="text-3xl font-extrabold leading-tight">
                كل ما تحتاجه للتميز الدراسي والمكتبي
              </h1>
              <p className="text-sm text-slate-100">
                باقات توفيرية متكاملة لجميع المراحل | توصيل فوري داخل المدينة المنورة
              </p>
              <a
                href="#products"
                className="inline-block rounded-lg bg-[#D49B35] text-[#132A4A] font-bold px-5 py-2.5 text-sm"
              >
                تسوق العروض الآن ←
              </a>
            </div>
          </div>

          <div className="lg:col-span-3 rounded-2xl bg-[#132A4A] text-white p-6 flex flex-col justify-between">
            <div className="space-y-2">
              <h2 className="text-xl font-bold text-[#F5C451]">طلبات المدارس والجهات</h2>
              <p className="text-sm text-slate-200">اطلب تسعيرة فورية للكميات</p>
            </div>
            <a
              href={`https://wa.me/${STORE_CONFIG.whatsappNumber}?text=${encodeURIComponent("مرحباً مكتبة اليوم المشرق، أرغب بطلب تسعيرة لمدرسة/جهة.")}`}
              target="_blank"
              rel="noreferrer"
              className="mt-6 text-center rounded-lg bg-[#D49B35] text-[#132A4A] font-bold py-2.5 text-sm"
            >
              طلب تسعيرة
            </a>
          </div>
        </section>

        {/* العلامات التجارية */}
        <section className="space-y-3">
          <h2 className="text-lg font-bold">تصفح بأشهر العلامات التجارية</h2>
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3">
            {BRANDS.map((b) => (
              <button
                key={b.name}
                type="button"
                onClick={() => setQuery(b.name.split(" ")[0])}
                className="bg-white border border-slate-200 rounded-xl p-3 text-center hover:border-[#132A4A]"
              >
                <div className="text-sm font-extrabold text-[#132A4A]">{b.tag}</div>
                <div className="text-xs text-slate-600 mt-1 truncate">{b.name}</div>
              </button>
            ))}
          </div>
        </section>

        {/* المنتجات */}
        <section id="products" className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="text-xl font-bold">اكتشف أفضل اختياراتنا</h2>
            <div className="flex flex-wrap gap-2">
              {TAB_LABELS.map((t) => (
                <button
                  key={t.key}
                  type="button"
                  onClick={() => setActiveTab(t.key)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold ${
                    activeTab === t.key ? "bg-[#132A4A] text-white" : "bg-white text-slate-700 border"
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {filteredProducts.map((p) => (
              <div key={p.id} className="bg-white rounded-2xl border border-slate-200 p-4 flex flex-col justify-between">
                <div>
                  <div className="relative h-44 bg-slate-50 rounded-xl flex items-center justify-center overflow-hidden mb-3">
                    {p.badge && (
                      <span className="absolute top-2 right-2 bg-[#D49B35] text-[#132A4A] text-[11px] font-bold px-2 py-0.5 rounded">
                        {p.badge}
                      </span>
                    )}
                    <img src={p.image} alt={p.title} className="h-full w-full object-contain p-2" />
                  </div>
                  <h3 className="text-sm font-bold leading-snug">{p.title}</h3>
                  <p className="text-xs text-slate-500 mt-1">{p.brand}</p>
                  <div className="text-xs text-amber-600 mt-1">
                    ★ {p.rating} {p.reviewsCount ? `(${p.reviewsCount})` : ""}
                  </div>
                </div>

                <div className="mt-4 space-y-2">
                  <div className="flex items-baseline gap-2">
                    <span className="text-base font-extrabold">{p.price.toFixed(2)} ر.س</span>
                    {p.oldPrice && (
                      <span className="text-xs text-slate-400 line-through">{p.oldPrice.toFixed(2)} ر.س</span>
                    )}
                  </div>
                  <button
                    type="button"
                    onClick={() => addToCart(p)}
                    className="w-full rounded-lg bg-[#132A4A] text-white text-sm font-semibold py-2 hover:bg-[#1d3d69]"
                  >
                    أضف للسلة
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* لماذا اليوم المشرق */}
        <section className="grid grid-cols-2 lg:grid-cols-4 gap-4 bg-white rounded-2xl border border-slate-200 p-5 text-center text-sm font-semibold">
          <div>توصيل سريع بالمدينة المنورة</div>
          <div>استلام من الفرع في دقائق</div>
          <div>دفع آمن وتقسيط</div>
          <div>ضمان جودة المنتجات</div>
        </section>
      </main>

      {/* سلة الواتساب */}
      {cartOpen && (
        <div className="fixed inset-0 z-50 bg-black/50 flex justify-end">
          <div className="w-full max-w-md bg-white h-full p-6 flex flex-col justify-between">
            <div className="space-y-4 overflow-y-auto">
              <div className="flex items-center justify-between border-b pb-3">
                <h3 className="font-bold text-lg">سلة المشتريات</h3>
                <button type="button" onClick={() => setCartOpen(false)} className="text-sm text-slate-500">
                  إغلاق
                </button>
              </div>
              {cart.map((item) => (
                <div key={item.product.id} className="flex justify-between text-sm border-b pb-2">
                  <div>
                    <div className="font-semibold">{item.product.title}</div>
                    <div className="text-xs text-slate-500">الكمية: {item.qty}</div>
                  </div>
                  <div className="font-bold">{(item.product.price * item.qty).toFixed(2)} ر.س</div>
                </div>
              ))}
            </div>
            <div className="space-y-3 border-t pt-4">
              <div className="flex justify-between font-extrabold">
                <span>الإجمالي</span>
                <span>{totalPrice.toFixed(2)} ر.س</span>
              </div>
              <a
                href={whatsappOrderUrl}
                target="_blank"
                rel="noreferrer"
                className="block text-center rounded-lg bg-emerald-600 text-white font-bold py-3"
              >
                إرسال الطلب عبر واتساب
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
