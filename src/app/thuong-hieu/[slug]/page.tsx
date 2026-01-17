"use client";

import { use } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { ChevronRight, Star, Award, Verified, ArrowRight } from "lucide-react";
import { cn } from "@/lib/cn";
import ProductCard, { Product } from "@/components/product/ProductCard";

/* ================================
   MOCK DATA
   ================================ */

interface Brand {
    id: string;
    slug: string;
    name: string;
    logo: string;
    banner: string;
    description: string;
    country: string;
    foundedYear: number;
    productCount: number;
    rating: number;
    isOfficial: boolean;
}

const brands: Record<string, Brand> = {
    "the-ordinary": {
        id: "1",
        slug: "the-ordinary",
        name: "The Ordinary",
        logo: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=200&h=200&fit=crop",
        banner: "https://images.unsplash.com/photo-1556228720-195a672e8a03?w=1200&h=400&fit=crop",
        description: "The Ordinary là thương hiệu skincare nổi tiếng với triết lý \"Clinical formulations with integrity\". Các sản phẩm của The Ordinary được nghiên cứu và phát triển dựa trên các thành phần hoạt tính mạnh mẽ với giá thành phải chăng.",
        country: "Canada",
        foundedYear: 2016,
        productCount: 45,
        rating: 4.8,
        isOfficial: true,
    },
    "anessa": {
        id: "2",
        slug: "anessa",
        name: "Anessa",
        logo: "https://images.unsplash.com/photo-1556228720-195a672e8a03?w=200&h=200&fit=crop",
        banner: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=1200&h=400&fit=crop",
        description: "Anessa là thương hiệu kem chống nắng cao cấp đến từ Nhật Bản, thuộc tập đoàn Shiseido. Với công nghệ AQUA BOOSTER độc quyền, Anessa mang đến khả năng chống nắng vượt trội.",
        country: "Nhật Bản",
        foundedYear: 1992,
        productCount: 28,
        rating: 4.9,
        isOfficial: true,
    },
};

const brandProducts: Product[] = [
    {
        id: "1",
        name: "Serum Vitamin C 20% Pure Brightening",
        slug: "serum-vitamin-c-20-pure-brightening",
        brand: "The Ordinary",
        price: 420000,
        originalPrice: 520000,
        image: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=800&h=1000&fit=crop",
        rating: 4.8,
        reviewCount: 1247,
        badges: ["best-seller"],
        inStock: true,
    },
    {
        id: "5",
        name: "Niacinamide 10% + Zinc 1%",
        slug: "niacinamide-10-zinc-1",
        brand: "The Ordinary",
        price: 350000,
        image: "https://images.unsplash.com/photo-1617897903246-719242758050?w=800&h=1000&fit=crop",
        rating: 4.7,
        reviewCount: 892,
        inStock: true,
    },
    {
        id: "6",
        name: "Hyaluronic Acid 2% + B5",
        slug: "hyaluronic-acid-2-b5",
        brand: "The Ordinary",
        price: 280000,
        image: "https://images.unsplash.com/photo-1570194065650-d99fb4b38b8f?w=800&h=1000&fit=crop",
        rating: 4.6,
        reviewCount: 645,
        badges: ["new"],
        inStock: true,
    },
    {
        id: "7",
        name: "AHA 30% + BHA 2% Peeling Solution",
        slug: "aha-30-bha-2-peeling-solution",
        brand: "The Ordinary",
        price: 390000,
        image: "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=800&h=1000&fit=crop",
        rating: 4.5,
        reviewCount: 1023,
        inStock: true,
    },
];

/* ================================
   BRAND DETAIL PAGE
   ================================ */

export default function BrandDetailPage({ params }: { params: Promise<{ slug: string }> }) {
    const { slug } = use(params);
    const brand = brands[slug] || brands["the-ordinary"];

    return (
        <div className="min-h-screen bg-[var(--color-off-white)]">
            {/* Breadcrumb */}
            <nav className="bg-white border-b border-[var(--color-warm-gray)]">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-3">
                    <ol className="flex items-center gap-2 text-sm">
                        <li><Link href="/" className="text-[var(--color-stone)] hover:text-[var(--color-charcoal)]">Trang chủ</Link></li>
                        <ChevronRight className="h-4 w-4 text-[var(--color-stone)]" />
                        <li><Link href="/thuong-hieu" className="text-[var(--color-stone)] hover:text-[var(--color-charcoal)]">Thương hiệu</Link></li>
                        <ChevronRight className="h-4 w-4 text-[var(--color-stone)]" />
                        <li className="text-[var(--color-charcoal)] font-medium">{brand.name}</li>
                    </ol>
                </div>
            </nav>

            {/* Hero Banner */}
            <div className="relative h-48 sm:h-64 lg:h-80 overflow-hidden">
                <Image
                    src={brand.banner}
                    alt={brand.name}
                    fill
                    className="object-cover"
                    sizes="100vw"
                    priority
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
            </div>

            {/* Brand Info */}
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 -mt-16 relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="bg-white rounded-2xl shadow-lg p-6 sm:p-8"
                >
                    <div className="flex flex-col sm:flex-row gap-6">
                        {/* Logo */}
                        <div className="relative w-24 h-24 rounded-xl overflow-hidden bg-[var(--color-soft-gray)] flex-shrink-0">
                            <Image
                                src={brand.logo}
                                alt={brand.name}
                                fill
                                className="object-cover"
                                sizes="96px"
                            />
                        </div>

                        {/* Info */}
                        <div className="flex-1">
                            <div className="flex items-center gap-3">
                                <h1 className="font-serif text-2xl sm:text-3xl font-bold text-[var(--color-charcoal)]">
                                    {brand.name}
                                </h1>
                                {brand.isOfficial && (
                                    <span className="flex items-center gap-1 px-2 py-1 rounded-full bg-blue-100 text-blue-700 text-xs font-medium">
                                        <Verified className="h-3 w-3" />
                                        Official
                                    </span>
                                )}
                            </div>

                            <p className="mt-3 text-[var(--color-stone)] max-w-2xl">
                                {brand.description}
                            </p>

                            {/* Stats */}
                            <div className="flex flex-wrap gap-6 mt-4 pt-4 border-t border-[var(--color-warm-gray)]">
                                <div className="flex items-center gap-2">
                                    <Award className="h-5 w-5 text-[var(--color-sage)]" />
                                    <span className="text-sm text-[var(--color-stone)]">
                                        Thành lập: <strong className="text-[var(--color-charcoal)]">{brand.foundedYear}</strong>
                                    </span>
                                </div>
                                <div className="flex items-center gap-2">
                                    <Star className="h-5 w-5 text-amber-400 fill-current" />
                                    <span className="text-sm text-[var(--color-stone)]">
                                        Đánh giá: <strong className="text-[var(--color-charcoal)]">{brand.rating}/5</strong>
                                    </span>
                                </div>
                                <div className="text-sm text-[var(--color-stone)]">
                                    Xuất xứ: <strong className="text-[var(--color-charcoal)]">{brand.country}</strong>
                                </div>
                                <div className="text-sm text-[var(--color-stone)]">
                                    Số sản phẩm: <strong className="text-[var(--color-charcoal)]">{brand.productCount}</strong>
                                </div>
                            </div>
                        </div>
                    </div>
                </motion.div>
            </div>

            {/* Products */}
            <section className="py-12">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <div className="flex items-center justify-between mb-8">
                        <h2 className="font-serif text-2xl font-semibold text-[var(--color-charcoal)]">
                            Sản phẩm của {brand.name}
                        </h2>
                        <Link
                            href={`/san-pham?brand=${brand.slug}`}
                            className="flex items-center gap-1 text-[var(--color-sage)] font-medium hover:underline"
                        >
                            Xem tất cả
                            <ArrowRight className="h-4 w-4" />
                        </Link>
                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
                        {brandProducts.map((product, index) => (
                            <motion.div
                                key={product.id}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: index * 0.05 }}
                            >
                                <ProductCard product={product} />
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
}
