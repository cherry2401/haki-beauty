import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import ClientLayout from "@/components/layout/ClientLayout";

/**
 * Inter - Clean, modern sans-serif for body text
 * Chosen for excellent readability at all sizes
 */
const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin", "vietnamese"],
  display: "swap",
});

/**
 * Playfair Display - Elegant serif for headings
 * Conveys luxury and sophistication for a premium cosmetics brand
 */
const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin", "vietnamese"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "HaKi Beauty | Mỹ phẩm cao cấp chính hãng",
  description:
    "Khám phá bộ sưu tập mỹ phẩm cao cấp từ các thương hiệu hàng đầu thế giới. Chăm sóc da, trang điểm, nước hoa chính hãng.",
  keywords: [
    "mỹ phẩm",
    "chăm sóc da",
    "trang điểm",
    "nước hoa",
    "skincare",
    "makeup",
  ],
};

import AuthProvider from "@/components/providers/AuthProvider";

// ...

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="vi">
      <body
        className={`${inter.variable} ${playfair.variable} antialiased`}
        style={{
          fontFamily: "var(--font-inter), system-ui, sans-serif",
        }}
      >
        <AuthProvider>
          <ClientLayout>{children}</ClientLayout>
        </AuthProvider>
      </body>
    </html>
  );
}
