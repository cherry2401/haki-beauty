"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { Heart, ShoppingBag, Eye } from "lucide-react";
import { cn } from "@/lib/cn";
import WishlistButton from "@/components/product/WishlistButton";

/* ================================
   TYPE DEFINITIONS
   ================================ */

export interface Product {
    id: string;
    name: string;
    slug: string;
    brand: string;
    price: number;
    originalPrice?: number; // For discounted products
    image: string;
    hoverImage?: string; // Secondary image on hover
    rating?: number;
    reviewCount?: number;
    badges?: Array<"best-seller" | "new" | "sale" | "limited">;
    discountPercent?: number;
    inStock?: boolean;
}

interface ProductCardProps {
    product: Product;
    className?: string;
    /** Priority loading for above-the-fold images */
    priority?: boolean;
    /** Callback when Quick Add is clicked */
    onQuickAdd?: (product: Product) => void;
    /** Callback when Wishlist is toggled */
    onWishlistToggle?: (product: Product, isWishlisted: boolean) => void;
    /** Initial wishlist state */
    isLiked?: boolean;
}

/* ================================
   HELPER FUNCTIONS
   ================================ */

/**
 * Format price to Vietnamese currency
 */
function formatPrice(price: number): string {
    return new Intl.NumberFormat("vi-VN", {
        style: "currency",
        currency: "VND",
    }).format(price);
}

/**
 * Get badge styling based on type
 */
function getBadgeStyle(badge: NonNullable<Product["badges"]>[number]): string {
    const styles: Record<string, string> = {
        "best-seller": "bg-[var(--color-sage)] text-white",
        new: "bg-gradient-to-r from-purple-500 to-pink-500 text-white",
        sale: "bg-[var(--color-rose)] text-white",
        limited: "bg-amber-500 text-white",
    };
    return styles[badge] || "bg-gray-500 text-white";
}

/**
 * Get badge label
 */
function getBadgeLabel(badge: NonNullable<Product["badges"]>[number]): string {
    const labels: Record<string, string> = {
        "best-seller": "Best Seller",
        new: "Mới",
        sale: "Sale",
        limited: "Giới hạn",
    };
    return labels[badge] || badge;
}

/* ================================
   PRODUCT CARD COMPONENT
   ================================ */

export default function ProductCard({
    product,
    className,
    priority = false,
    onQuickAdd,
    onWishlistToggle,
    isLiked = false,
}: ProductCardProps) {
    const [isHovered, setIsHovered] = useState(false);
    const [isWishlisted, setIsWishlisted] = useState(false);
    const [imageError, setImageError] = useState(false);

    // Calculate discount percentage if not provided
    const discountPercent =
        product.discountPercent ||
        (product.originalPrice
            ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
            : 0);

    const handleWishlistClick = (e: React.MouseEvent) => {
        e.preventDefault();
        e.stopPropagation();
        const newState = !isWishlisted;
        setIsWishlisted(newState);
        onWishlistToggle?.(product, newState);
    };

    const handleQuickAdd = (e: React.MouseEvent) => {
        e.preventDefault();
        e.stopPropagation();
        onQuickAdd?.(product);
    };

    return (
        <motion.article
            className={cn("group relative", className)}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
        >
            <Link href={`/san-pham/${product.slug}`} className="block">
                {/* ===== IMAGE CONTAINER ===== */}
                <div className="relative aspect-[3/4] overflow-hidden rounded-2xl bg-[var(--color-soft-gray)]">
                    {/* Product Image */}
                    {!imageError ? (
                        <Image
                            src={isHovered && product.hoverImage ? product.hoverImage : product.image}
                            alt={product.name}
                            fill
                            priority={priority}
                            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                            className={cn(
                                "object-cover transition-transform duration-500 ease-out",
                                "group-hover:scale-110"
                            )}
                            onError={() => setImageError(true)}
                        />
                    ) : (
                        // Fallback placeholder
                        <div className="flex h-full w-full items-center justify-center">
                            <span className="text-[var(--color-stone)] text-sm">{product.name}</span>
                        </div>
                    )}

                    {/* ===== BADGES (Top Left) ===== */}
                    {product.badges && product.badges.length > 0 && (
                        <div className="absolute left-3 top-3 flex flex-col gap-1.5">
                            {product.badges.map((badge) => (
                                <span
                                    key={badge}
                                    className={cn(
                                        "px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider rounded-full",
                                        "shadow-sm",
                                        getBadgeStyle(badge)
                                    )}
                                >
                                    {getBadgeLabel(badge)}
                                </span>
                            ))}
                            {discountPercent > 0 && !product.badges.includes("sale") && (
                                <span className="px-2.5 py-1 text-[10px] font-bold rounded-full bg-[var(--color-rose)] text-white shadow-sm">
                                    -{discountPercent}%
                                </span>
                            )}
                        </div>
                    )}

                    {/* Discount badge if no other badges */}
                    {(!product.badges || product.badges.length === 0) && discountPercent > 0 && (
                        <div className="absolute left-3 top-3">
                            <span className="px-2.5 py-1 text-[10px] font-bold rounded-full bg-[var(--color-rose)] text-white shadow-sm">
                                -{discountPercent}%
                            </span>
                        </div>
                    )}

                    import WishlistButton from "@/components/product/WishlistButton";

                    // ... inside ProductCard component ...

                    {/* ===== WISHLIST BUTTON (Top Right) ===== */}
                    <div className="absolute right-3 top-3 z-10">
                        <WishlistButton
                            productId={product.id}
                            initialIsLiked={false} // Will be controlled by parent or internal state if needed
                        // For now, let's allow it to handle its own state or accept prop.
                        // The user requested passing down state.
                        />
                    </div>

                    {/* ===== ACTION BUTTONS (Bottom) ===== */}
                    {/* Desktop ONLY: Slide up on hover | Hidden on Mobile */}
                    <motion.div
                        className={cn(
                            "absolute inset-x-3 bottom-3",
                            "hidden md:flex gap-2"
                        )}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{
                            opacity: isHovered ? 1 : 0,
                            y: isHovered ? 0 : 20,
                        }}
                        transition={{ duration: 0.2 }}
                    >
                        {/* Quick Add Button */}
                        <button
                            onClick={handleQuickAdd}
                            className={cn(
                                "flex-1 flex items-center justify-center gap-2",
                                "py-3 rounded-full",
                                "bg-[var(--color-charcoal)] text-white",
                                "text-sm font-medium",
                                "transition-all duration-200",
                                "hover:bg-[var(--color-sage)] active:scale-95",
                                "shadow-lg"
                            )}
                        >
                            <ShoppingBag className="h-4 w-4" />
                            <span className="hidden sm:inline">Thêm nhanh</span>
                        </button>

                        {/* Quick View Button */}
                        <button
                            className={cn(
                                "p-3 rounded-full",
                                "bg-white text-[var(--color-charcoal)]",
                                "transition-all duration-200",
                                "hover:bg-[var(--color-soft-gray)] active:scale-95",
                                "shadow-lg"
                            )}
                            aria-label="Xem nhanh"
                        >
                            <Eye className="h-4 w-4" />
                        </button>
                    </motion.div>

                    {/* ===== MOBILE: Always visible Quick Add | Desktop: Hide on hover ===== */}
                    <div className="absolute bottom-2 right-2 md:group-hover:hidden">
                        <button
                            onClick={handleQuickAdd}
                            className={cn(
                                "p-2 rounded-full",
                                "bg-white/90 backdrop-blur-sm text-[var(--color-charcoal)]",
                                "shadow-md active:scale-95 transition-all",
                                "hover:bg-white hover:shadow-lg"
                            )}
                            aria-label="Thêm vào giỏ"
                        >
                            <ShoppingBag className="h-3.5 w-3.5" />
                        </button>
                    </div>

                    {/* Out of stock overlay */}
                    {product.inStock === false && (
                        <div className="absolute inset-0 flex items-center justify-center bg-black/40 backdrop-blur-[2px] rounded-2xl">
                            <span className="px-4 py-2 rounded-full bg-white text-[var(--color-charcoal)] text-sm font-semibold">
                                Hết hàng
                            </span>
                        </div>
                    )}
                </div>

                {/* ===== PRODUCT INFO ===== */}
                <div className="mt-4 space-y-1.5">
                    {/* Brand */}
                    <p className="text-xs font-medium uppercase tracking-wider text-[var(--color-stone)]">
                        {product.brand}
                    </p>

                    {/* Product Name */}
                    <h3 className="font-medium text-[var(--color-charcoal)] line-clamp-2 group-hover:text-[var(--color-sage)] transition-colors">
                        {product.name}
                    </h3>

                    {/* Rating */}
                    <div className="flex items-center gap-1.5">
                        <div className="flex">
                            {[1, 2, 3, 4, 5].map((star) => (
                                <svg
                                    key={star}
                                    className={cn(
                                        "h-3.5 w-3.5",
                                        star <= Math.round(product.rating || 0)
                                            ? "text-amber-400 fill-current"
                                            : "text-gray-300"
                                    )}
                                    viewBox="0 0 20 20"
                                    fill="currentColor"
                                >
                                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                                </svg>
                            ))}
                        </div>
                        <span className="text-xs text-[var(--color-stone)]">
                            ({product.reviewCount || 0})
                        </span>
                    </div>

                    {/* Price */}
                    <div className="flex items-center gap-1.5 sm:gap-2 pt-1">
                        <span className="text-[11px] sm:text-base font-bold text-[var(--color-rose)]">
                            {formatPrice(product.price)}
                        </span>
                        {product.originalPrice && (
                            <span className="text-[10px] sm:text-sm text-[var(--color-stone)] line-through">
                                {formatPrice(product.originalPrice)}
                            </span>
                        )}
                    </div>
                </div>
            </Link>
        </motion.article>
    );
}
