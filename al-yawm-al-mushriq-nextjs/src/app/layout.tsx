import type { Metadata } from "next";
import { Tajawal } from "next/font/google";
import "./globals.css";

const tajawal = Tajawal({
  subsets: ["arabic"],
  weight: ["400", "500", "700", "800"],
});

export const metadata: Metadata = {
  title: "مكتبة طيبة | قرطاسية، كتب، وإلكترونيات — المدينة المنورة",
  description:
    "متجر مكتبة طيبة في المدينة المنورة — واتساب 0557914190 وموقع الفرع على الخريطة.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ar" dir="rtl">
      <body className={tajawal.className}>{children}</body>
    </html>
  );
}
