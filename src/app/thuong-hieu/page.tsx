"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { ChevronRight, Verified, Search } from "lucide-react";
import { cn } from "@/lib/cn";
import { useState } from "react";

/* ================================
   MOCK DATA
   ================================ */

const brands = [
    { id: "1", slug: "the-ordinary", name: "The Ordinary", logo: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=200&h=200&fit=crop", productCount: 45, isOfficial: true, category: "Skincare" },
    { id: "2", slug: "anessa", name: "Anessa", logo: "https://images.unsplash.com/photo-1556228720-195a672e8a03?w=200&h=200&fit=crop", productCount: 28, isOfficial: true, category: "Suncare" },
    { id: "3", slug: "3ce", name: "3CE", logo: "https://images.unsplash.com/photo-1586495777744-4413f21062fa?w=200&h=200&fit=crop", productCount: 120, isOfficial: true, category: "Makeup" },
    { id: "4", slug: "bioderma", name: "Bioderma", logo: "https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?w=200&h=200&fit=crop", productCount: 35, isOfficial: true, category: "Skincare" },
    { id: "5", slug: "innisfree", name: "Innisfree", logo: "https://images.unsplash.com/photo-1570194065650-d99fb4b38b8f?w=200&h=200&fit=crop", productCount: 89, isOfficial: true, category: "Skincare" },
    { id: "6", slug: "loreal", name: "L'Oréal Paris", logo: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=200&h=200&fit=crop", productCount: 156, isOfficial: true, category: "Makeup" },
    { id: "7", slug: "maybelline", name: "Maybelline", logo: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=200&h=200&fit=crop", productCount: 98, isOfficial: false, category: "Makeup" },
    { id: "8", slug: "cetaphil", name: "Cetaphil", logo: "https://images.unsplash.com/photo-1556228578-0d85b1a4d571?w=200&h=200&fit=crop", productCount: 24, isOfficial: true, category: "Skincare" },
];

const categories = ["Tất cả", "Skincare", "Makeup", "Suncare", "Haircare", "Bodycare"];

/* ================================
   BRAND LISTING PAGE
   ================================ */

export default function BrandListingPage() {
    const [searchQuery, setSearchQuery] = useState("");
    const [selectedCategory, setSelectedCategory] = useState("Tất cả");

    const filteredBrands = brands.filter((brand) => {
        const matchesSearch = brand.name.toLowerCase().includes(searchQuery.toLowerCase());
        const matchesCategory = selectedCategory === "Tất cả" || brand.category === selectedCategory;
        return matchesSearch && matchesCategory;
    });

    return (
        <div className="min-h-screen bg-[var(--color-off-white)]">
            {/* Breadcrumb */}
            <nav className="bg-white border-b border-[var(--color-warm-gray)]">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-3">
                    <ol className="flex items-center gap-2 text-sm">
                        <li><Link href="/" className="text-[var(--color-stone)] hover:text-[var(--color-charcoal)]">Trang chủ</Link></li>
                        <ChevronRight className="h-4 w-4 text-[var(--color-stone)]" />
                        <li className="text-[var(--color-charcoal)] font-medium">Thương hiệu</li>
                    </ol>
                </div>
            </nav>

            {/* Header */}
            <div className="bg-gradient-to-br from-[var(--color-sage)]/10 via-[var(--color-blush)]/10 to-[var(--color-cream)] py-12">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="font-serif text-4xl font-bold text-[var(--color-charcoal)]"
                    >
                        Thương hiệu
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        className="mt-4 text-lg text-[var(--color-stone)]"
                    >
                        Khám phá các thương hiệu mỹ phẩm hàng đầu thế giới
                    </motion.p>

                    {/* Search */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        className="mt-8 max-w-md mx-auto"
                    >
                        <div className="relative">
                            <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-[var(--color-stone)]" />
                            <input
                                type="text"
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                placeholder="Tìm thương hiệu..."
                                className="w-full pl-12 pr-4 py-3 rounded-full border border-[var(--color-warm-gray)] bg-white focus:outline-none focus:ring-2 focus:ring-[var(--color-sage)]"
                            />
                        </div>
                    </motion.div>
                </div>
            </div>

            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
                {/* Categories */}
                <div className="flex flex-wrap gap-2 mb-10 justify-center">
                    {categories.map((cat) => (
                        <button
                            key={cat}
                            onClick={() => setSelectedCategory(cat)}
                            className={cn(
                                "px-4 py-2 rounded-full text-sm font-medium transition-all",
                                selectedCategory === cat
                                    ? "bg-[var(--color-sage)] text-white"
                                    : "bg-white text-[var(--color-stone)] hover:bg-[var(--color-soft-gray)]"
                            )}
                        >
                            {cat}
                        </button>
                    ))}
                </div>

                {/* Brand Grid */}
                {filteredBrands.length === 0 ? (
                    <div className="text-center py-16">
                        <p className="text-[var(--color-stone)]">Không tìm thấy thương hiệu nào.</p>
                    </div>
                ) : (
                    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
                        {filteredBrands.map((brand, index) => (
                            <motion.div
                                key={brand.id}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: index * 0.05 }}
                            >
                                <Link
                                    href={`/thuong-hieu/${brand.slug}`}
                                    className="group block bg-white rounded-2xl p-6 shadow-sm hover:shadow-lg transition-all text-center"
                                >
                                    <div className="relative w-20 h-20 mx-auto rounded-full overflow-hidden bg-[var(--color-soft-gray)]">
                                        <Image
                                            src={brand.logo}
                                            alt={brand.name}
                                            fill
                                            className="object-cover group-hover:scale-110 transition-transform"
                                            sizes="80px"
                                        />
                                    </div>
                                    <div className="mt-4">
                                        <div className="flex items-center justify-center gap-1">
                                            <h3 className="font-semibold text-[var(--color-charcoal)] group-hover:text-[var(--color-sage)] transition-colors">
                                                {brand.name}
                                            </h3>
                                            {brand.isOfficial && (
                                                <Verified className="h-4 w-4 text-blue-500" />
                                            )}
                                        </div>
                                        <p className="text-sm text-[var(--color-stone)] mt-1">
                                            {brand.productCount} sản phẩm
                                        </p>
                                    </div>
                                </Link>
                            </motion.div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}
