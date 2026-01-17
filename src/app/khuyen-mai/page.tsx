"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { ChevronRight, Clock, Flame, Percent, Gift, Tag, ArrowRight } from "lucide-react";
import { cn } from "@/lib/cn";
import ProductCard, { Product } from "@/components/product/ProductCard";

/* ================================
   MOCK DATA
   ================================ */

interface Promotion {
    id: string;
    title: string;
    description: string;
    code?: string;
    discount: string;
    endDate: string;
    image: string;
    type: "flash-sale" | "coupon" | "bundle";
}

const promotions: Promotion[] = [
    {
        id: "1",
        title: "Flash Sale Cuối Tuần",
        description: "Giảm đến 50% các sản phẩm skincare hot nhất",
        discount: "Giảm 50%",
        endDate: "2026-01-15",
        image: "https://images.unsplash.com/photo-1556228720-195a672e8a03?w=600&h=300&fit=crop",
        type: "flash-sale",
    },
    {
        id: "2",
        title: "Mã giảm giá BEAUTY20",
        description: "Áp dụng cho đơn hàng từ 500K",
        code: "BEAUTY20",
        discount: "Giảm 20%",
        endDate: "2026-01-31",
        image: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=600&h=300&fit=crop",
        type: "coupon",
    },
    {
        id: "3",
        title: "Combo Skincare Tiết Kiệm",
        description: "Mua 2 tặng 1 - Serum + Toner + Kem dưỡng",
        discount: "Tiết kiệm 400K",
        endDate: "2026-02-14",
        image: "https://images.unsplash.com/photo-1570194065650-d99fb4b38b8f?w=600&h=300&fit=crop",
        type: "bundle",
    },
];

const saleProducts: Product[] = [
    {
        id: "1",
        name: "Serum Vitamin C 20% Pure Brightening",
        slug: "serum-vitamin-c-20-pure-brightening",
        brand: "The Ordinary",
        price: 294000,
        originalPrice: 420000,
        image: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=800&h=1000&fit=crop",
        rating: 4.8,
        reviewCount: 1247,
        badges: ["sale"],
        discountPercent: 30,
        inStock: true,
    },
    {
        id: "2",
        name: "Kem Chống Nắng Light Airy SPF50+",
        slug: "kem-chong-nang-light-airy-spf50",
        brand: "Anessa",
        price: 520000,
        originalPrice: 650000,
        image: "https://images.unsplash.com/photo-1556228720-195a672e8a03?w=800&h=1000&fit=crop",
        rating: 4.9,
        reviewCount: 892,
        badges: ["sale"],
        discountPercent: 20,
        inStock: true,
    },
    {
        id: "3",
        name: "Son Kem Lì Velvet Lip Tint #503",
        slug: "son-kem-li-velvet-lip-tint-503",
        brand: "3CE",
        price: 196000,
        originalPrice: 280000,
        image: "https://images.unsplash.com/photo-1586495777744-4413f21062fa?w=800&h=1000&fit=crop",
        rating: 4.6,
        reviewCount: 2103,
        badges: ["sale"],
        discountPercent: 30,
        inStock: true,
    },
    {
        id: "4",
        name: "Nước Tẩy Trang Micellar Water",
        slug: "nuoc-tay-trang-micellar-water",
        brand: "Bioderma",
        price: 304000,
        originalPrice: 380000,
        image: "https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?w=800&h=1000&fit=crop",
        rating: 4.7,
        reviewCount: 1567,
        badges: ["sale"],
        discountPercent: 20,
        inStock: true,
    },
];

/* ================================
   COUNTDOWN COMPONENT
   ================================ */

function Countdown({ endDate }: { endDate: string }) {
    const end = new Date(endDate).getTime();
    const now = Date.now();
    const diff = Math.max(0, end - now);

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));

    return (
        <div className="flex items-center gap-1 text-sm">
            <Clock className="h-4 w-4" />
            <span className="font-medium">{days}d {hours}h {minutes}m</span>
        </div>
    );
}

/* ================================
   PROMOTIONS PAGE
   ================================ */

export default function PromotionsPage() {
    const [copiedCode, setCopiedCode] = useState<string | null>(null);

    const handleCopyCode = (code: string) => {
        navigator.clipboard.writeText(code);
        setCopiedCode(code);
        setTimeout(() => setCopiedCode(null), 2000);
    };

    const getPromoIcon = (type: Promotion["type"]) => {
        switch (type) {
            case "flash-sale": return Flame;
            case "coupon": return Percent;
            case "bundle": return Gift;
        }
    };

    return (
        <div className="min-h-screen bg-[var(--color-off-white)]">
            {/* Breadcrumb */}
            <nav className="bg-white border-b border-[var(--color-warm-gray)]">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-3">
                    <ol className="flex items-center gap-2 text-sm">
                        <li><Link href="/" className="text-[var(--color-stone)] hover:text-[var(--color-charcoal)]">Trang chủ</Link></li>
                        <ChevronRight className="h-4 w-4 text-[var(--color-stone)]" />
                        <li className="text-[var(--color-charcoal)] font-medium">Khuyến mãi</li>
                    </ol>
                </div>
            </nav>

            {/* Header */}
            <div className="bg-gradient-to-br from-[var(--color-rose)]/10 via-[var(--color-blush)]/20 to-[var(--color-cream)] py-12">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[var(--color-rose)] text-white text-sm font-medium mb-4"
                    >
                        <Flame className="h-4 w-4" />
                        Đang diễn ra
                    </motion.div>
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="font-serif text-4xl font-bold text-[var(--color-charcoal)]"
                    >
                        Khuyến mãi hot
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        className="mt-4 text-lg text-[var(--color-stone)]"
                    >
                        Ưu đãi độc quyền - Số lượng có hạn!
                    </motion.p>
                </div>
            </div>

            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
                {/* Promotion Banners */}
                <section className="mb-16">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {promotions.map((promo, index) => {
                            const Icon = getPromoIcon(promo.type);
                            return (
                                <motion.div
                                    key={promo.id}
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: index * 0.1 }}
                                    className="group relative rounded-2xl overflow-hidden bg-white shadow-sm hover:shadow-xl transition-all"
                                >
                                    {/* Image */}
                                    <div className="relative aspect-[2/1]">
                                        <Image
                                            src={promo.image}
                                            alt={promo.title}
                                            fill
                                            className="object-cover group-hover:scale-105 transition-transform duration-500"
                                            sizes="(max-width: 768px) 100vw, 33vw"
                                        />
                                        <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />

                                        {/* Badge */}
                                        <div className={cn(
                                            "absolute top-4 left-4 flex items-center gap-1 px-3 py-1 rounded-full text-white text-xs font-bold",
                                            promo.type === "flash-sale" && "bg-[var(--color-rose)]",
                                            promo.type === "coupon" && "bg-purple-500",
                                            promo.type === "bundle" && "bg-[var(--color-sage)]"
                                        )}>
                                            <Icon className="h-3 w-3" />
                                            {promo.discount}
                                        </div>

                                        {/* Content */}
                                        <div className="absolute bottom-4 left-4 right-4 text-white">
                                            <h3 className="font-semibold text-lg">{promo.title}</h3>
                                            <p className="text-sm text-white/80 mt-1">{promo.description}</p>
                                            <div className="flex items-center justify-between mt-3">
                                                <Countdown endDate={promo.endDate} />
                                                {promo.code && (
                                                    <button
                                                        onClick={() => handleCopyCode(promo.code!)}
                                                        className="px-3 py-1 rounded-full bg-white/20 backdrop-blur text-xs font-medium hover:bg-white/30 transition-colors"
                                                    >
                                                        {copiedCode === promo.code ? "Đã copy!" : promo.code}
                                                    </button>
                                                )}
                                            </div>
                                        </div>
                                    </div>
                                </motion.div>
                            );
                        })}
                    </div>
                </section>

                {/* Sale Products */}
                <section>
                    <div className="flex items-center justify-between mb-8">
                        <div>
                            <h2 className="font-serif text-2xl font-semibold text-[var(--color-charcoal)] flex items-center gap-2">
                                <Tag className="h-6 w-6 text-[var(--color-rose)]" />
                                Sản phẩm giảm giá
                            </h2>
                            <p className="text-[var(--color-stone)] mt-1">Săn deal hot - Giá cực sốc</p>
                        </div>
                        <Link
                            href="/san-pham?sale=true"
                            className="flex items-center gap-1 text-[var(--color-sage)] font-medium hover:underline"
                        >
                            Xem tất cả
                            <ArrowRight className="h-4 w-4" />
                        </Link>
                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
                        {saleProducts.map((product, index) => (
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
                </section>

                {/* Coupon CTA */}
                <section className="mt-16 p-8 bg-gradient-to-r from-[var(--color-sage)] to-[var(--color-charcoal)] rounded-2xl text-white text-center">
                    <h3 className="font-serif text-2xl font-semibold mb-2">Đăng ký nhận mã giảm giá</h3>
                    <p className="text-white/80 mb-6">Nhận ngay voucher 50K cho đơn hàng đầu tiên!</p>
                    <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
                        <input
                            type="email"
                            placeholder="Email của bạn"
                            className="flex-1 px-4 py-3 rounded-full text-[var(--color-charcoal)] focus:outline-none"
                        />
                        <button className="px-6 py-3 rounded-full bg-[var(--color-rose)] font-semibold hover:bg-[var(--color-rose)]/90 transition-colors">
                            Đăng ký
                        </button>
                    </div>
                </section>
            </div>
        </div>
    );
}
