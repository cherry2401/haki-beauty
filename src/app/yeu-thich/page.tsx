"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { toast } from "sonner";
import { Heart, Trash2, ShoppingBag, ChevronRight, ArrowLeft } from "lucide-react";
import { cn } from "@/lib/cn";
import { useWishlistStore } from "@/store/wishlistStore";
import { useCartStore } from "@/store/cartStore";

/* ================================
   WISHLIST PAGE
   ================================ */

export default function WishlistPage() {
    const { items, removeItem, clearWishlist } = useWishlistStore();
    const { addItem: addToCart, openCart } = useCartStore();
    const [isMounted, setIsMounted] = useState(false);

    useEffect(() => {
        setIsMounted(true);
    }, []);

    const formatPrice = (price: number) => {
        return new Intl.NumberFormat("vi-VN", {
            style: "currency",
            currency: "VND",
        }).format(price);
    };

    const handleAddToCart = (product: typeof items[0]) => {
        addToCart(product, 1);
        removeItem(product.id);
        toast.success("Đã thêm vào giỏ hàng!", {
            description: product.name,
            action: {
                label: "Xem giỏ",
                onClick: () => openCart(),
            },
        });
    };

    const handleAddAllToCart = () => {
        items.forEach((product) => {
            addToCart(product, 1);
        });
        clearWishlist();
        toast.success("Đã thêm tất cả vào giỏ hàng!", {
            description: `${items.length} sản phẩm`,
            action: {
                label: "Xem giỏ",
                onClick: () => openCart(),
            },
        });
    };

    if (!isMounted) {
        return null;
    }

    return (
        <div className="min-h-screen bg-[var(--color-off-white)]">
            {/* Breadcrumb */}
            <nav className="bg-white border-b border-[var(--color-warm-gray)]">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-3">
                    <ol className="flex items-center gap-2 text-sm">
                        <li>
                            <Link href="/" className="text-[var(--color-stone)] hover:text-[var(--color-charcoal)]">
                                Trang chủ
                            </Link>
                        </li>
                        <ChevronRight className="h-4 w-4 text-[var(--color-stone)]" />
                        <li className="text-[var(--color-charcoal)] font-medium">Yêu thích</li>
                    </ol>
                </div>
            </nav>

            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
                {/* Header */}
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
                    <div>
                        <h1 className="font-serif text-3xl font-bold text-[var(--color-charcoal)]">
                            Sản phẩm yêu thích
                        </h1>
                        <p className="mt-1 text-[var(--color-stone)]">
                            {items.length} sản phẩm
                        </p>
                    </div>

                    {items.length > 0 && (
                        <div className="flex gap-3">
                            <button
                                onClick={handleAddAllToCart}
                                className="flex items-center gap-2 px-4 py-2 rounded-full bg-[var(--color-charcoal)] text-white font-medium hover:bg-[var(--color-sage)] transition-colors"
                            >
                                <ShoppingBag className="h-4 w-4" />
                                Thêm tất cả vào giỏ
                            </button>
                            <button
                                onClick={clearWishlist}
                                className="flex items-center gap-2 px-4 py-2 rounded-full border border-[var(--color-warm-gray)] text-[var(--color-stone)] hover:bg-[var(--color-soft-gray)] transition-colors"
                            >
                                <Trash2 className="h-4 w-4" />
                                Xóa tất cả
                            </button>
                        </div>
                    )}
                </div>

                {/* Empty State */}
                {items.length === 0 ? (
                    <div className="text-center py-16">
                        <div className="w-20 h-20 mx-auto rounded-full bg-[var(--color-soft-gray)] flex items-center justify-center mb-6">
                            <Heart className="h-10 w-10 text-[var(--color-stone)]" />
                        </div>
                        <h2 className="font-serif text-xl font-semibold text-[var(--color-charcoal)] mb-2">
                            Chưa có sản phẩm yêu thích
                        </h2>
                        <p className="text-[var(--color-stone)] mb-6">
                            Hãy khám phá và thêm sản phẩm bạn yêu thích vào đây
                        </p>
                        <Link
                            href="/san-pham"
                            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[var(--color-charcoal)] text-white font-medium hover:bg-[var(--color-sage)] transition-colors"
                        >
                            <ArrowLeft className="h-4 w-4" />
                            Khám phá sản phẩm
                        </Link>
                    </div>
                ) : (
                    /* Product Grid */
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                        {items.map((product, index) => (
                            <motion.div
                                key={product.id}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: index * 0.05 }}
                                className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-shadow"
                            >
                                {/* Image */}
                                <Link href={`/san-pham/${product.slug}`} className="block">
                                    <div className="relative aspect-[3/4]">
                                        <Image
                                            src={product.image}
                                            alt={product.name}
                                            fill
                                            className="object-cover group-hover:scale-105 transition-transform duration-500"
                                            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                                        />
                                        {/* Remove Button */}
                                        <button
                                            onClick={(e) => {
                                                e.preventDefault();
                                                removeItem(product.id);
                                            }}
                                            className="absolute top-3 right-3 p-2 rounded-full bg-white/90 text-[var(--color-rose)] hover:bg-[var(--color-rose)] hover:text-white transition-colors"
                                        >
                                            <Heart className="h-4 w-4 fill-current" />
                                        </button>
                                    </div>
                                </Link>

                                {/* Info */}
                                <div className="p-4">
                                    <p className="text-xs font-medium uppercase tracking-wider text-[var(--color-stone)] mb-1">
                                        {product.brand}
                                    </p>
                                    <Link href={`/san-pham/${product.slug}`}>
                                        <h3 className="font-medium text-[var(--color-charcoal)] line-clamp-2 hover:text-[var(--color-sage)] transition-colors">
                                            {product.name}
                                        </h3>
                                    </Link>

                                    <div className="flex items-center gap-2 mt-2">
                                        <span className="font-bold text-[var(--color-rose)]">
                                            {formatPrice(product.price)}
                                        </span>
                                        {product.originalPrice && (
                                            <span className="text-sm text-[var(--color-stone)] line-through">
                                                {formatPrice(product.originalPrice)}
                                            </span>
                                        )}
                                    </div>

                                    {/* Add to Cart */}
                                    <button
                                        onClick={() => handleAddToCart(product)}
                                        className={cn(
                                            "w-full mt-4 flex items-center justify-center gap-2",
                                            "py-2.5 rounded-full",
                                            "bg-[var(--color-charcoal)] text-white font-medium",
                                            "hover:bg-[var(--color-sage)] transition-colors"
                                        )}
                                    >
                                        <ShoppingBag className="h-4 w-4" />
                                        Thêm vào giỏ
                                    </button>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}
