"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { showAddToCartToast } from "@/lib/toast-helpers";
import {
    Heart,
    ShoppingBag,
    Minus,
    Plus,
    Star,
    Truck,
    Shield,
    RotateCcw,
    ChevronRight,
    Check,
} from "lucide-react";
import { toast } from "sonner";
import { cn } from "@/lib/cn";
import ProductCard, { Product } from "@/components/product/ProductCard";
import ProductReviews from "@/components/product/ProductReviews";
import ProductAccordion from "@/components/product/ProductAccordion";
import StickyBottomBar from "@/components/product/StickyBottomBar";
import { useCartStore } from "@/store/cartStore";

/* ================================
   VARIANT INTERFACE
   ================================ */

interface Variant {
    id: string;
    name: string;
    price: number;
    salePrice?: number | null;
    stock: number;
}

/* ================================
   MOCK DATA - Replace with API
   ================================ */

const allProducts: (Product & { variants?: Variant[] })[] = [
    {
        id: "1",
        name: "Serum Vitamin C 20% Pure Brightening",
        slug: "serum-vitamin-c-20-pure-brightening",
        brand: "The Ordinary",
        price: 420000,
        originalPrice: 520000,
        image: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=800&h=1000&fit=crop",
        hoverImage: "https://images.unsplash.com/photo-1617897903246-719242758050?w=800&h=1000&fit=crop",
        rating: 4.8,
        reviewCount: 1247,
        badges: ["best-seller"],
        inStock: true,
        variants: [
            { id: "v1", name: "30ml", price: 420000, salePrice: 350000, stock: 10 },
            { id: "v2", name: "50ml", price: 650000, salePrice: 590000, stock: 5 },
            { id: "v3", name: "100ml", price: 1100000, salePrice: null, stock: 0 },
        ],
    },
    {
        id: "2",
        name: "Kem Chống Nắng Light Airy SPF50+ PA++++",
        slug: "kem-chong-nang-light-airy-spf50",
        brand: "Anessa",
        price: 650000,
        image: "https://images.unsplash.com/photo-1556228720-195a672e8a03?w=800&h=1000&fit=crop",
        rating: 4.9,
        reviewCount: 892,
        badges: ["new"],
        inStock: true,
    },
    {
        id: "3",
        name: "Son Kem Lì Velvet Lip Tint #503 Đỏ Nâu",
        slug: "son-kem-li-velvet-lip-tint-503",
        brand: "3CE",
        price: 280000,
        originalPrice: 350000,
        image: "https://images.unsplash.com/photo-1586495777744-4413f21062fa?w=800&h=1000&fit=crop",
        rating: 4.6,
        reviewCount: 2103,
        badges: ["sale"],
        discountPercent: 20,
        inStock: true,
    },
    {
        id: "4",
        name: "Nước Tẩy Trang Micellar Water Cho Da Nhạy Cảm",
        slug: "nuoc-tay-trang-micellar-water",
        brand: "Bioderma",
        price: 380000,
        image: "https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?w=800&h=1000&fit=crop",
        rating: 4.7,
        reviewCount: 1567,
        inStock: true,
    },
];

// Product gallery images
const productImages = [
    "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=800&h=1000&fit=crop",
    "https://images.unsplash.com/photo-1617897903246-719242758050?w=800&h=1000&fit=crop",
    "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=800&h=1000&fit=crop",
    "https://images.unsplash.com/photo-1570194065650-d99fb4b38b8f?w=800&h=1000&fit=crop",
];

/* ================================
   PRODUCT DETAIL PAGE
   ================================ */

interface ProductDetailPageProps {
    params: Promise<{
        slug: string;
    }>;
}

export default function ProductDetailPage({ params }: ProductDetailPageProps) {
    const [selectedImage, setSelectedImage] = useState(0);
    const [quantity, setQuantity] = useState(1);
    const [isWishlisted, setIsWishlisted] = useState(false);

    // Find product by slug (in real app, fetch from API)
    // For demo, using first product
    const product = allProducts[0];
    const relatedProducts = allProducts.slice(1, 5);

    // Variant state - default to first variant if exists
    const [selectedVariant, setSelectedVariant] = useState<Variant | null>(
        product.variants?.[0] || null
    );

    // Calculate effective price based on variant or base product
    const effectivePrice = selectedVariant?.salePrice ?? selectedVariant?.price ?? product.price;
    const originalPrice = selectedVariant?.price ?? product.originalPrice ?? product.price;
    const hasDiscount = effectivePrice < originalPrice;
    const discountPercent = hasDiscount
        ? Math.round(((originalPrice - effectivePrice) / originalPrice) * 100)
        : 0;

    // Check if current selection is in stock
    const isInStock = selectedVariant ? selectedVariant.stock > 0 : product.inStock;

    const { addItem, openCart } = useCartStore();

    const handleAddToCart = () => {
        // Add product with variant info
        const productToAdd = {
            ...product,
            // Override price with variant price if selected
            price: effectivePrice,
            originalPrice: hasDiscount ? originalPrice : undefined,
            // Include variant name in product name for cart display
            name: selectedVariant
                ? `${product.name} - ${selectedVariant.name}`
                : product.name,
        };
        addItem(productToAdd, quantity);

        // Show toast instead of opening cart
        toast.success("Đã thêm vào giỏ hàng!", {
            description: selectedVariant
                ? `${product.name} - ${selectedVariant.name} x${quantity}`
                : `${product.name} x${quantity}`,
            action: {
                label: "Xem giỏ",
                onClick: () => openCart(),
            },
        });
    };

    // Buy Now handler - adds to cart and opens it
    const handleBuyNow = () => {
        const productToAdd = {
            ...product,
            price: effectivePrice,
            originalPrice: hasDiscount ? originalPrice : undefined,
            name: selectedVariant
                ? `${product.name} - ${selectedVariant.name}`
                : product.name,
        };
        addItem(productToAdd, quantity);
        openCart();
    };

    const formatPrice = (price: number) => {
        return new Intl.NumberFormat("vi-VN", {
            style: "currency",
            currency: "VND",
        }).format(price);
    };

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
                        <li>
                            <Link href="/san-pham" className="text-[var(--color-stone)] hover:text-[var(--color-charcoal)]">
                                Sản phẩm
                            </Link>
                        </li>
                        <ChevronRight className="h-4 w-4 text-[var(--color-stone)]" />
                        <li className="text-[var(--color-charcoal)] font-medium truncate max-w-[200px]">
                            {product.name}
                        </li>
                    </ol>
                </div>
            </nav>

            {/* Main Product Section */}
            <section className="py-8 lg:py-12">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
                        {/* ===== IMAGE GALLERY ===== */}
                        <div className="space-y-4">
                            {/* Main Image */}
                            <motion.div
                                key={selectedImage}
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                className="relative aspect-[4/5] rounded-2xl overflow-hidden bg-[var(--color-soft-gray)]"
                            >
                                <Image
                                    src={productImages[selectedImage]}
                                    alt={product.name}
                                    fill
                                    priority
                                    className="object-cover"
                                    sizes="(max-width: 1024px) 100vw, 50vw"
                                />

                                {/* Badges */}
                                {product.badges && product.badges.length > 0 && (
                                    <div className="absolute left-4 top-4 flex flex-col gap-2">
                                        {product.badges.map((badge) => (
                                            <span
                                                key={badge}
                                                className={cn(
                                                    "px-3 py-1.5 text-xs font-bold uppercase tracking-wider rounded-full shadow",
                                                    badge === "best-seller" && "bg-[var(--color-sage)] text-white",
                                                    badge === "new" && "bg-gradient-to-r from-purple-500 to-pink-500 text-white",
                                                    badge === "sale" && "bg-[var(--color-rose)] text-white"
                                                )}
                                            >
                                                {badge === "best-seller" ? "Best Seller" : badge === "new" ? "Mới" : "Sale"}
                                            </span>
                                        ))}
                                        {discountPercent > 0 && (
                                            <span className="px-3 py-1.5 text-xs font-bold rounded-full bg-[var(--color-rose)] text-white shadow">
                                                -{discountPercent}%
                                            </span>
                                        )}
                                    </div>
                                )}
                            </motion.div>

                            {/* Thumbnails */}
                            <div className="flex gap-3 overflow-x-auto pb-2">
                                {productImages.map((img, index) => (
                                    <button
                                        key={index}
                                        onClick={() => setSelectedImage(index)}
                                        className={cn(
                                            "relative w-20 h-24 flex-shrink-0 rounded-lg overflow-hidden",
                                            "border-2 transition-all",
                                            selectedImage === index
                                                ? "border-[var(--color-sage)] ring-2 ring-[var(--color-sage)]/20"
                                                : "border-transparent hover:border-[var(--color-warm-gray)]"
                                        )}
                                    >
                                        <Image
                                            src={img}
                                            alt={`${product.name} - Hình ${index + 1}`}
                                            fill
                                            className="object-cover"
                                            sizes="80px"
                                        />
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* ===== PRODUCT INFO ===== */}
                        <div className="lg:py-4">
                            {/* Brand */}
                            <p className="text-sm font-medium uppercase tracking-wider text-[var(--color-stone)]">
                                {product.brand}
                            </p>

                            {/* Title */}
                            <h1 className="mt-2 font-serif text-2xl sm:text-3xl lg:text-4xl font-semibold text-[var(--color-charcoal)]">
                                {product.name}
                            </h1>

                            {/* Rating */}
                            <div className="mt-4 flex items-center gap-3">
                                <div className="flex items-center gap-1">
                                    {[1, 2, 3, 4, 5].map((star) => (
                                        <Star
                                            key={star}
                                            className={cn(
                                                "h-5 w-5",
                                                star <= Math.round(product.rating || 0)
                                                    ? "text-amber-400 fill-current"
                                                    : "text-gray-300"
                                            )}
                                        />
                                    ))}
                                </div>
                                <span className="text-sm text-[var(--color-stone)]">
                                    {product.rating || 0} ({product.reviewCount || 0} đánh giá)
                                </span>
                            </div>

                            {/* Variant Selector */}
                            {product.variants && product.variants.length > 0 && (
                                <div className="mt-6 pt-6 border-t border-[var(--color-warm-gray)]">
                                    <p className="text-sm font-medium text-[var(--color-charcoal)] mb-3">
                                        Dung tích: <span className="font-semibold">{selectedVariant?.name}</span>
                                    </p>
                                    <div className="flex flex-wrap gap-2">
                                        {product.variants.map((variant) => {
                                            const isSelected = selectedVariant?.id === variant.id;
                                            const isOutOfStock = variant.stock === 0;

                                            return (
                                                <button
                                                    key={variant.id}
                                                    onClick={() => !isOutOfStock && setSelectedVariant(variant)}
                                                    disabled={isOutOfStock}
                                                    className={cn(
                                                        "relative px-4 py-2.5 rounded-xl border-2 transition-all",
                                                        "text-sm font-medium",
                                                        isSelected
                                                            ? "border-[var(--color-charcoal)] bg-[var(--color-charcoal)] text-white"
                                                            : isOutOfStock
                                                                ? "border-gray-200 bg-gray-100 text-gray-400 cursor-not-allowed"
                                                                : "border-[var(--color-warm-gray)] hover:border-[var(--color-charcoal)] text-[var(--color-charcoal)]"
                                                    )}
                                                >
                                                    {isSelected && (
                                                        <Check className="absolute -top-1 -right-1 w-4 h-4 p-0.5 bg-[var(--color-sage)] text-white rounded-full" />
                                                    )}
                                                    <span>{variant.name}</span>
                                                    {isOutOfStock && (
                                                        <span className="ml-1 text-xs">(Hết hàng)</span>
                                                    )}
                                                </button>
                                            );
                                        })}
                                    </div>
                                </div>
                            )}

                            {/* Price - Dynamic based on variant */}
                            <div className="mt-4 flex items-baseline gap-2">
                                <span className="text-xl sm:text-2xl lg:text-3xl font-bold text-[var(--color-rose)]">
                                    {formatPrice(effectivePrice)}
                                </span>
                                {hasDiscount && (
                                    <span className="text-sm sm:text-base text-[var(--color-stone)] line-through">
                                        {formatPrice(originalPrice)}
                                    </span>
                                )}
                                {discountPercent > 0 && (
                                    <span className="ml-2 px-2 py-0.5 bg-[var(--color-rose)]/10 text-[var(--color-rose)] text-sm font-semibold rounded">
                                        -{discountPercent}%
                                    </span>
                                )}
                            </div>

                            {/* Product Accordion */}
                            <div className="mt-6 pt-6 border-t border-[var(--color-warm-gray)]">
                                <ProductAccordion />
                            </div>

                            {/* Quantity & Add to Cart */}
                            <div className="mt-8 space-y-4">
                                {/* Quantity Selector */}
                                <div className="flex items-center gap-4">
                                    <span className="text-sm font-medium text-[var(--color-charcoal)]">
                                        Số lượng:
                                    </span>
                                    <div className="flex items-center border border-[var(--color-warm-gray)] rounded-full">
                                        <button
                                            onClick={() => setQuantity(Math.max(1, quantity - 1))}
                                            className="p-3 hover:bg-[var(--color-soft-gray)] rounded-l-full transition-colors"
                                            aria-label="Giảm số lượng"
                                        >
                                            <Minus className="h-4 w-4" />
                                        </button>
                                        <span className="w-12 text-center font-medium">
                                            {quantity}
                                        </span>
                                        <button
                                            onClick={() => setQuantity(quantity + 1)}
                                            className="p-3 hover:bg-[var(--color-soft-gray)] rounded-r-full transition-colors"
                                            aria-label="Tăng số lượng"
                                        >
                                            <Plus className="h-4 w-4" />
                                        </button>
                                    </div>
                                </div>

                                {/* Action Buttons */}
                                <div className="flex gap-3">
                                    <motion.button
                                        whileTap={isInStock ? { scale: 0.98 } : {}}
                                        onClick={handleAddToCart}
                                        disabled={!isInStock}
                                        className={cn(
                                            "flex-1 flex items-center justify-center gap-2",
                                            "py-4 rounded-full",
                                            "font-semibold",
                                            "shadow-lg transition-colors",
                                            isInStock
                                                ? "bg-[var(--color-charcoal)] text-white hover:bg-[var(--color-sage)]"
                                                : "bg-gray-200 text-gray-500 cursor-not-allowed"
                                        )}
                                    >
                                        <ShoppingBag className="h-5 w-5" />
                                        {isInStock ? "Thêm vào giỏ hàng" : "Hết hàng"}
                                    </motion.button>

                                    <motion.button
                                        whileTap={{ scale: 0.9 }}
                                        onClick={() => setIsWishlisted(!isWishlisted)}
                                        className={cn(
                                            "p-4 rounded-full border-2",
                                            "transition-all",
                                            isWishlisted
                                                ? "bg-[var(--color-rose)]/10 border-[var(--color-rose)] text-[var(--color-rose)]"
                                                : "border-[var(--color-warm-gray)] text-[var(--color-charcoal)] hover:border-[var(--color-rose)] hover:text-[var(--color-rose)]"
                                        )}
                                        aria-label={isWishlisted ? "Xóa khỏi yêu thích" : "Thêm vào yêu thích"}
                                    >
                                        <Heart className={cn("h-5 w-5", isWishlisted && "fill-current")} />
                                    </motion.button>
                                </div>
                            </div>

                            {/* Features */}
                            <div className="mt-8 grid grid-cols-3 gap-4 pt-8 border-t border-[var(--color-warm-gray)]">
                                <div className="text-center">
                                    <div className="mx-auto w-12 h-12 rounded-full bg-[var(--color-soft-gray)] flex items-center justify-center">
                                        <Truck className="h-5 w-5 text-[var(--color-sage)]" />
                                    </div>
                                    <p className="mt-2 text-xs text-[var(--color-stone)]">
                                        Miễn phí ship từ 500K
                                    </p>
                                </div>
                                <div className="text-center">
                                    <div className="mx-auto w-12 h-12 rounded-full bg-[var(--color-soft-gray)] flex items-center justify-center">
                                        <Shield className="h-5 w-5 text-[var(--color-sage)]" />
                                    </div>
                                    <p className="mt-2 text-xs text-[var(--color-stone)]">
                                        100% Chính hãng
                                    </p>
                                </div>
                                <div className="text-center">
                                    <div className="mx-auto w-12 h-12 rounded-full bg-[var(--color-soft-gray)] flex items-center justify-center">
                                        <RotateCcw className="h-5 w-5 text-[var(--color-sage)]" />
                                    </div>
                                    <p className="mt-2 text-xs text-[var(--color-stone)]">
                                        Đổi trả 30 ngày
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Related Products - Moved above Reviews */}
            <section className="py-8 lg:py-12 bg-white">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <div className="flex items-end justify-between mb-6">
                        <div>
                            <p className="text-sm font-medium uppercase tracking-widest text-[var(--color-sage)] mb-2">
                                Gợi ý cho bạn
                            </p>
                            <h2 className="font-serif text-xl sm:text-2xl font-semibold text-[var(--color-charcoal)]">
                                Sản phẩm liên quan
                            </h2>
                        </div>
                        <Link
                            href="/san-pham"
                            className="hidden sm:flex items-center gap-2 text-[var(--color-sage)] font-medium hover:underline underline-offset-4"
                        >
                            Xem tất cả
                            <ChevronRight className="h-4 w-4" />
                        </Link>
                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
                        {relatedProducts.map((prod) => (
                            <ProductCard key={prod.id} product={prod} />
                        ))}
                    </div>
                </div>
            </section>

            {/* Product Reviews */}
            <ProductReviews productId={product.id} productName={product.name} />

            {/* Sticky Bottom Bar (Mobile Only) */}
            <StickyBottomBar
                onBuyNow={handleAddToCart}
                onChat={() => alert('Tính năng Chat sẽ được phát triển!')}
                price={formatPrice(product.price)}
            />

            {/* Spacer for sticky bar on mobile */}
            <div className="h-20 md:hidden" />
        </div>
    );
}
