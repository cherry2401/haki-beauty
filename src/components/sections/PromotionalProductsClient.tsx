"use client";

import { useState, useRef } from "react";
import { motion } from "framer-motion";
import { toast } from "sonner";
import { ChevronLeft, ChevronRight } from "lucide-react";
import ProductCard, { Product } from "@/components/product/ProductCard";
import { useCartStore } from "@/store/cartStore";

/* ================================
   PROMOTIONAL PRODUCTS CLIENT COMPONENT
   Handles carousel and client-side interactions
   ================================ */

// Default promotional products with discounts
const defaultPromoProducts: Product[] = [
    {
        id: "promo-1",
        name: "Serum Vitamin C 20% Pure Brightening",
        slug: "serum-vitamin-c-20-pure-brightening",
        brand: "The Ordinary",
        price: 420000,
        originalPrice: 520000,
        image: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=400&h=533&fit=crop",
        rating: 4.8,
        reviewCount: 1247,
        badges: ["sale"],
        discountPercent: 19,
        inStock: true,
    },
    {
        id: "promo-2",
        name: "Son Kem Lì Velvet Lip Tint #503 Đỏ Nâu",
        slug: "son-kem-li-velvet-lip-tint-503",
        brand: "3CE",
        price: 280000,
        originalPrice: 350000,
        image: "https://images.unsplash.com/photo-1586495777744-4413f21062fa?w=400&h=533&fit=crop",
        rating: 4.6,
        reviewCount: 2103,
        badges: ["sale"],
        discountPercent: 20,
        inStock: true,
    },
    {
        id: "promo-3",
        name: "Kem Dưỡng Ẩm Ceramide Barrier Repair",
        slug: "kem-duong-am-ceramide-barrier",
        brand: "CeraVe",
        price: 490000,
        originalPrice: 580000,
        image: "https://images.unsplash.com/photo-1570194065650-d99fb4b38b8f?w=400&h=533&fit=crop",
        rating: 4.8,
        reviewCount: 734,
        badges: ["sale", "best-seller"],
        discountPercent: 15,
        inStock: true,
    },
    {
        id: "promo-4",
        name: "Mascara Volume Express Waterproof",
        slug: "mascara-volume-express-waterproof",
        brand: "Maybelline",
        price: 165000,
        originalPrice: 210000,
        image: "https://images.unsplash.com/photo-1512496015851-a90fb38ba796?w=400&h=533&fit=crop",
        rating: 4.4,
        reviewCount: 1023,
        badges: ["sale"],
        discountPercent: 21,
        inStock: true,
    },
    {
        id: "promo-5",
        name: "Nước Hoa Hồng Cấp Ẩm Hyaluronic Acid",
        slug: "nuoc-hoa-hong-hyaluronic-acid",
        brand: "Hada Labo",
        price: 155000,
        originalPrice: 195000,
        image: "https://images.unsplash.com/photo-1601049541289-9b1b7bbbfe19?w=400&h=533&fit=crop",
        rating: 4.9,
        reviewCount: 2891,
        badges: ["sale", "best-seller"],
        discountPercent: 20,
        inStock: true,
    },
];

interface PromotionalProductsClientProps {
    products?: Product[];
}

export default function PromotionalProductsClient({
    products,
}: PromotionalProductsClientProps) {
    // Use passed products or fallback to default
    const displayProducts = products && products.length > 0 ? products : defaultPromoProducts;

    const scrollContainerRef = useRef<HTMLDivElement>(null);
    const [canScrollLeft, setCanScrollLeft] = useState(false);
    const [canScrollRight, setCanScrollRight] = useState(true);
    const { addItem, openCart } = useCartStore();

    const handleQuickAdd = (product: Product) => {
        addItem(product, 1);
        toast.success("Đã thêm vào giỏ hàng!", {
            description: product.name,
            action: {
                label: "Xem giỏ",
                onClick: () => openCart(),
            },
        });
    };

    const handleWishlistToggle = (product: Product, isWishlisted: boolean) => {
        console.log("Wishlist toggle:", product.name, isWishlisted);
    };

    const checkScroll = () => {
        if (scrollContainerRef.current) {
            const { scrollLeft, scrollWidth, clientWidth } = scrollContainerRef.current;
            setCanScrollLeft(scrollLeft > 0);
            setCanScrollRight(scrollLeft < scrollWidth - clientWidth - 10);
        }
    };

    const scroll = (direction: "left" | "right") => {
        if (scrollContainerRef.current) {
            const scrollAmount = 320; // Approximate card width + gap
            scrollContainerRef.current.scrollBy({
                left: direction === "left" ? -scrollAmount : scrollAmount,
                behavior: "smooth",
            });
        }
    };

    return (
        <section className="py-12 md:py-16 px-4 sm:px-6 lg:px-8 bg-[var(--color-soft-gray)]">
            <div className="mx-auto max-w-7xl">
                {/* Section Header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="flex items-end justify-between mb-8"
                >
                    <div>
                        <p className="text-sm font-medium uppercase tracking-widest text-[var(--color-rose)] mb-2">
                            🔥 Hot Deals
                        </p>
                        <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[var(--color-charcoal)]">
                            Ưu đãi đặc biệt
                        </h2>
                    </div>

                    {/* Navigation Arrows - Desktop */}
                    <div className="hidden md:flex items-center gap-2">
                        <button
                            onClick={() => scroll("left")}
                            disabled={!canScrollLeft}
                            className="p-2 rounded-full border border-[var(--color-warm-gray)] hover:bg-[var(--color-cream)] disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
                            aria-label="Scroll left"
                        >
                            <ChevronLeft className="w-5 h-5" />
                        </button>
                        <button
                            onClick={() => scroll("right")}
                            disabled={!canScrollRight}
                            className="p-2 rounded-full border border-[var(--color-warm-gray)] hover:bg-[var(--color-cream)] disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
                            aria-label="Scroll right"
                        >
                            <ChevronRight className="w-5 h-5" />
                        </button>
                    </div>
                </motion.div>

                {/* Products Carousel */}
                <div className="relative">
                    <div
                        ref={scrollContainerRef}
                        onScroll={checkScroll}
                        className="flex gap-4 sm:gap-6 overflow-x-auto scrollbar-hide snap-x snap-mandatory pb-4"
                        style={{ scrollPaddingLeft: "1rem" }}
                    >
                        {displayProducts.map((product, index) => (
                            <motion.div
                                key={product.id}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                                className="flex-shrink-0 w-[70%] sm:w-[45%] md:w-[30%] lg:w-[23%] snap-start"
                            >
                                <ProductCard
                                    product={product}
                                    onQuickAdd={handleQuickAdd}
                                    onWishlistToggle={handleWishlistToggle}
                                />
                            </motion.div>
                        ))}
                    </div>
                </div>

                {/* View All Link */}
                <div className="mt-8 text-center">
                    <a
                        href="/khuyen-mai"
                        className="inline-flex items-center gap-2 px-6 py-3 bg-[var(--color-rose)] text-white font-medium rounded-full hover:bg-[var(--color-rose)]/90 transition-colors"
                    >
                        Xem tất cả ưu đãi
                        <span aria-hidden="true">→</span>
                    </a>
                </div>
            </div>
        </section>
    );
}
