"use client";

import React, { useMemo, useState } from "react";
import { CATALOG, CATEGORIES, ProductItem, STORE_CONTACT } from "@/data/catalog";

interface CartEntry {
  product: ProductItem;
  qty: number;
}

export default function Storefront() {
  const [selectedCategory, setSelectedCategory] = useState<string>("الكل");
  const [search, setSearch] = useState<string>("");
  const [cart, setCart] = useState<CartEntry[]>([]);
  const [cartOpen, setCartOpen] = useState<boolean>(false);
  const [previewItem, setPreviewItem] = useState<ProductItem | null>(null);

  const filteredProducts = useMemo(() => {
    const q = search.trim().toLowerCase();
    return CATALOG.filter((item) => {
      const matchCat = selectedCategory === "الكل" || item.category === selectedCategory;
      const matchQuery =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q);
      return matchCat && matchQuery;
    });
  }, [selectedCategory, search]);

  const totalCount = useMemo(
    () => cart.reduce((acc, entry) => acc + entry.qty, 0),
    [cart]
  );

  const totalPrice = useMemo(
    () => cart.reduce((acc, entry) => acc + entry.qty * entry.product.price, 0),
    [cart]
  );

  function addToCart(product: ProductItem) {
    setCart((prev) => {
      const existing = prev.find((e) => e.product.id === product.id);
      if (existing) {
        return prev.map((e) =>
          e.product.id === product.id ? { ...e, qty: e.qty + 1 } : e
        );
      }
      return [...prev, { product, qty: 1 }];
    });
    setCartOpen(true);
  }

  function updateQty(id: string, delta: number) {
    setCart((prev) =>
      prev
        .map((e) => (e.product.id === id ? { ...e, qty: e.qty + delta } : e))
        .filter((e) => e.qty > 0)
    );
  }

  function buildWhatsAppOrderUrl() {
    const lines = cart.map(
      (e) => `- ${e.product.name} × ${e.qty} (${e.qty * e.product.price} ر.س)`
    );
    const message = [
      `مرحباً ${STORE_CONTACT.brandName}، أرغب بتأكيد الطلب التالي:`,
      ...lines,
      `الإجمالي: ${totalPrice} ر.س`,
      `موقع الفرع (${STORE_CONTACT.city}): ${STORE_CONTACT.mapUrl}`,
    ].join("\n");
    return `${STORE_CONTACT.whatsappUrl}?text=${encodeURIComponent(message)}`;
  }

  return (
    <div className="page-shell" dir="rtl">
      <div className="top-strip">
        <div className="container strip-inner">
          <span>
            {STORE_CONTACT.brandName} — {STORE_CONTACT.city}
          </span>
          <div className="strip-links">
            <a href={STORE_CONTACT.whatsappUrl} target="_blank" rel="noopener noreferrer">
              واتساب: {STORE_CONTACT.whatsappDisplay}
            </a>
            <a href={STORE_CONTACT.mapUrl} target="_blank" rel="noopener noreferrer">
              موقع الخريطة
            </a>
          </div>
        </div>
      </div>

      <header className="site-header">
        <div className="container header-inner">
          <div className="brand-block">
            <div className="brand-mark">ط</div>
            <div>
              <div className="brand-name">{STORE_CONTACT.brandName}</div>
              <div className="brand-tagline">قرطاسية • كتب • إلكترونيات</div>
            </div>
          </div>

          <div className="search-wrap">
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="ابحث عن دفتر، حاسبة، سماعة، أو كتاب..."
              aria-label="بحث في المنتجات"
            />
          </div>

          <div className="header-actions">
            <a
              className="btn btn-wa"
              href={STORE_CONTACT.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              واتساب
            </a>
            <button className="btn btn-primary" onClick={() => setCartOpen(true)}>
              السلة ({totalCount})
            </button>
          </div>
        </div>
      </header>

      <main className="container main-content">
        <section className="hero-banner">
          <div>
            <span className="pill">توصيل داخل {STORE_CONTACT.city} واستلام من الفرع</span>
            <h1>متجر {STORE_CONTACT.brandName} للقرطاسية والكتب والإلكترونيات</h1>
            <p>
              تصفح المنتجات، أضفها إلى السلة، وأرسل طلبك مباشرة عبر الواتساب أو زر الفرع في
              المدينة المنورة.
            </p>
            <div className="hero-cta">
              <a className="btn btn-primary" href="#catalog">
                تصفح المنتجات
              </a>
              <a
                className="btn btn-wa"
                href={`${STORE_CONTACT.whatsappUrl}?text=${encodeURIComponent(
                  `مرحباً ${STORE_CONTACT.brandName}، أريد الاستفسار عن المنتجات والتوصيل.`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                طلب سريع واتساب
              </a>
              <a
                className="btn btn-ghost"
                href={STORE_CONTACT.mapUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                فتح موقع الخريطة
              </a>
            </div>
          </div>

          <aside className="contact-box">
            <h2>معلومات التواصل والفرع</h2>
            <p>
              <strong>رقم الواتساب:</strong>{" "}
              <span dir="ltr">{STORE_CONTACT.whatsappDisplay}</span>
            </p>
            <p>
              <strong>موقع الخريطة:</strong>{" "}
              <a href={STORE_CONTACT.mapUrl} target="_blank" rel="noopener noreferrer">
                عرض الموقع على خرائط جوجل
              </a>
            </p>
            <p>
              <strong>المدينة:</strong> {STORE_CONTACT.city}
            </p>
          </aside>
        </section>

        <section id="catalog" className="catalog-section">
          <div className="section-head">
            <h2>الأقسام والمنتجات</h2>
            <div className="category-pills">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  className={`pill-btn ${selectedCategory === cat ? "active" : ""}`}
                  onClick={() => setSelectedCategory(cat)}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {filteredProducts.length === 0 ? (
            <p className="empty-msg">لا توجد منتجات مطابقة لبحثك.</p>
          ) : (
            <div className="product-grid">
              {filteredProducts.map((item) => (
                <article key={item.id} className="product-card">
                  <div className="product-top">
                    <span className="cat-tag">{item.category}</span>
                    <span className="badge">{item.badge}</span>
                  </div>
                  <h3>{item.name}</h3>
                  <p>{item.description}</p>
                  <div className="product-bottom">
                    <strong className="price">{item.price} ر.س</strong>
                    <div className="card-btns">
                      <button className="btn btn-ghost" onClick={() => setPreviewItem(item)}>
                        معاينة
                      </button>
                      <button className="btn btn-primary" onClick={() => addToCart(item)}>
                        أضف
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>

        <section className="location-grid">
          <div className="location-card">
            <h3>التواصل المباشر والطلبات الجماعية</h3>
            <p>
              للاستفسار عن توفر الكميات أو تجهيز طلبات الجامعات والجهات في {STORE_CONTACT.city}
              تواصل معنا على الواتساب ({STORE_CONTACT.whatsappDisplay}).
            </p>
            <a
              className="btn btn-wa"
              href={STORE_CONTACT.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              مراسلة عبر الواتساب
            </a>
          </div>
          <div className="location-card">
            <h3>موقع الفرع على الخريطة</h3>
            <p>
              افتح الاتجاهات المباشرة إلى فرع {STORE_CONTACT.brandName} في {STORE_CONTACT.city}.
            </p>
            <a
              className="btn btn-primary"
              href={STORE_CONTACT.mapUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              الاتجاهات على الخريطة
            </a>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container footer-inner">
          <span>
            © 2026 {STORE_CONTACT.brandName} — {STORE_CONTACT.city}
          </span>
          <div className="footer-links">
            <a href={STORE_CONTACT.whatsappUrl} target="_blank" rel="noopener noreferrer">
              واتساب: {STORE_CONTACT.whatsappDisplay}
            </a>
            <a href={STORE_CONTACT.mapUrl} target="_blank" rel="noopener noreferrer">
              موقع الخريطة
            </a>
          </div>
        </div>
      </footer>

      <a
        className="floating-wa"
        href={STORE_CONTACT.whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
      >
        واتساب • {STORE_CONTACT.whatsappDisplay}
      </a>

      {previewItem && (
        <div className="backdrop" onClick={() => setPreviewItem(null)}>
          <div className="modal-card" onClick={(e) => e.stopPropagation()}>
            <span className="cat-tag">{previewItem.category}</span>
            <h3>{previewItem.name}</h3>
            <p>{previewItem.description}</p>
            <div className="modal-footer">
              <strong className="price">{previewItem.price} ر.س</strong>
              <div className="card-btns">
                <button className="btn btn-ghost" onClick={() => setPreviewItem(null)}>
                  إغلاق
                </button>
                <button
                  className="btn btn-primary"
                  onClick={() => {
                    addToCart(previewItem);
                    setPreviewItem(null);
                  }}
                >
                  أضف للسلة
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {cartOpen && (
        <div className="backdrop" onClick={() => setCartOpen(false)}>
          <aside className="drawer-card" onClick={(e) => e.stopPropagation()}>
            <div>
              <div className="drawer-head">
                <h3>سلة المشتريات</h3>
                <button className="btn btn-ghost" onClick={() => setCartOpen(false)}>
                  إغلاق
                </button>
              </div>

              {cart.length === 0 ? (
                <p className="empty-msg">السلة فارغة حالياً.</p>
              ) : (
                <div className="cart-list">
                  {cart.map(({ product, qty }) => (
                    <div key={product.id} className="cart-row">
                      <div>
                        <div className="cart-title">{product.name}</div>
                        <div className="cart-sub">{product.price} ر.س</div>
                      </div>
                      <div className="qty-box">
                        <button onClick={() => updateQty(product.id, -1)}>-</button>
                        <span>{qty}</span>
                        <button onClick={() => updateQty(product.id, 1)}>+</button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="drawer-foot">
              <div className="total-row">
                <span>الإجمالي</span>
                <strong>{totalPrice} ر.س</strong>
              </div>
              {cart.length > 0 ? (
                <a
                  className="btn btn-wa full-btn"
                  href={buildWhatsAppOrderUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  إرسال الطلب عبر الواتساب
                </a>
              ) : (
                <button className="btn btn-ghost full-btn" disabled>
                  أضف منتجات لإرسال الطلب
                </button>
              )}
            </div>
          </aside>
        </div>
      )}
    </div>
  );
}
