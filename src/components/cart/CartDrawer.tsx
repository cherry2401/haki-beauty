"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { X, Minus, Plus, ShoppingBag, Trash2 } from "lucide-react";
import { cn } from "@/lib/cn";
import { useCartStore } from "@/store/cartStore";

/* ================================
   CART DRAWER COMPONENT
   Responsive: Bottom Sheet on Mobile, Side Drawer on Desktop
   ================================ */

export default function CartDrawer() {
    const { items, isOpen, closeCart, removeItem, updateQuantity, getTotalPrice } = useCartStore();
    const [isMounted, setIsMounted] = useState(false);
    const [isMobile, setIsMobile] = useState(false);

    // Prevent hydration mismatch & detect mobile
    useEffect(() => {
        setIsMounted(true);

        const checkMobile = () => {
            setIsMobile(window.innerWidth < 768);
        };

        checkMobile();
        window.addEventListener("resize", checkMobile);
        return () => window.removeEventListener("resize", checkMobile);
    }, []);

    // Lock body scroll when open
    useEffect(() => {
        if (isOpen) {
            document.body.style.overflow = "hidden";
        } else {
            document.body.style.overflow = "";
        }
        return () => {
            document.body.style.overflow = "";
        };
    }, [isOpen]);

    const formatPrice = (price: number) => {
        return new Intl.NumberFormat("vi-VN", {
            style: "currency",
            currency: "VND",
        }).format(price);
    };

    if (!isMounted) return null;

    // Animation variants based on device
    const drawerVariants = {
        mobile: {
            initial: { y: "100%" },
            animate: { y: 0 },
            exit: { y: "100%" },
        },
        desktop: {
            initial: { x: "100%" },
            animate: { x: 0 },
            exit: { x: "100%" },
        },
    };

    const currentVariant = isMobile ? drawerVariants.mobile : drawerVariants.desktop;

    return (
        <AnimatePresence>
            {isOpen && (
                <>
                    {/* Backdrop */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={closeCart}
                        className="fixed inset-0 bg-black/50 z-50"
                    />

                    {/* Drawer */}
                    <motion.div
                        initial={currentVariant.initial}
                        animate={currentVariant.animate}
                        exit={currentVariant.exit}
                        transition={{ type: "spring", damping: 25, stiffness: 200 }}
                        className={cn(
                            "fixed bg-white z-50 shadow-2xl flex flex-col",
                            // Mobile: Bottom Sheet
                            "md:right-0 md:top-0 md:h-full md:w-full md:max-w-md",
                            // Desktop: Side Drawer
                            "max-md:bottom-0 max-md:left-0 max-md:right-0 max-md:h-[85vh] max-md:rounded-t-3xl"
                        )}
                    >
                        {/* Mobile Handle Bar */}
                        <div className="md:hidden flex justify-center pt-3 pb-2">
                            <div className="w-12 h-1.5 bg-gray-300 rounded-full" />
                        </div>

                        {/* Header */}
                        <div className={cn(
                            "flex items-center justify-between px-6 border-b border-[var(--color-warm-gray)]",
                            isMobile ? "py-3" : "py-4"
                        )}>
                            <div className="flex items-center gap-2">
                                <ShoppingBag className="h-5 w-5 text-[var(--color-charcoal)]" />
                                <h2 className="font-serif text-xl font-semibold text-[var(--color-charcoal)]">
                                    Giỏ hàng
                                </h2>
                                <span className="px-2 py-0.5 text-xs font-medium bg-[var(--color-sage)] text-white rounded-full">
                                    {items.length}
                                </span>
                            </div>
                            {/* Close button - visible on desktop, hidden on mobile (use swipe) */}
                            <button
                                onClick={closeCart}
                                className="p-2 hover:bg-[var(--color-soft-gray)] rounded-full transition-colors"
                                aria-label="Đóng giỏ hàng"
                            >
                                <X className="h-5 w-5" />
                            </button>
                        </div>

                        {/* Cart Items */}
                        <div className="flex-1 overflow-y-auto px-6 py-4">
                            {items.length === 0 ? (
                                <div className="flex flex-col items-center justify-center h-full text-center">
                                    <ShoppingBag className="h-16 w-16 text-[var(--color-warm-gray)] mb-4" />
                                    <p className="text-[var(--color-stone)] mb-4">
                                        Giỏ hàng của bạn đang trống
                                    </p>
                                    <button
                                        onClick={closeCart}
                                        className="px-6 py-2.5 bg-[var(--color-charcoal)] text-white rounded-full text-sm font-medium hover:bg-[var(--color-sage)] transition-colors"
                                    >
                                        Tiếp tục mua sắm
                                    </button>
                                </div>
                            ) : (
                                <div className="space-y-4">
                                    {items.map((item) => (
                                        <motion.div
                                            key={item.product.id}
                                            layout
                                            initial={{ opacity: 0, y: 20 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            exit={{ opacity: 0, x: -100 }}
                                            className="flex gap-4 p-3 bg-[var(--color-off-white)] rounded-xl"
                                        >
                                            {/* Product Image */}
                                            <div className="relative w-20 h-24 rounded-lg overflow-hidden flex-shrink-0">
                                                <Image
                                                    src={item.product.image}
                                                    alt={item.product.name}
                                                    fill
                                                    className="object-cover"
                                                    sizes="80px"
                                                />
                                            </div>

                                            {/* Product Info */}
                                            <div className="flex-1 min-w-0">
                                                <p className="text-xs text-[var(--color-stone)] uppercase tracking-wider">
                                                    {item.product.brand}
                                                </p>
                                                <h3 className="font-medium text-sm text-[var(--color-charcoal)] line-clamp-2 mt-0.5">
                                                    {item.product.name}
                                                </h3>
                                                <p className="text-sm font-bold text-[var(--color-rose)] mt-1">
                                                    {formatPrice(item.product.price)}
                                                </p>

                                                {/* Quantity Controls */}
                                                <div className="flex items-center justify-between mt-2">
                                                    <div className="flex items-center border border-[var(--color-warm-gray)] rounded-full">
                                                        <button
                                                            onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                                                            className="p-1.5 hover:bg-[var(--color-soft-gray)] rounded-l-full transition-colors"
                                                            aria-label="Giảm số lượng"
                                                        >
                                                            <Minus className="h-3 w-3" />
                                                        </button>
                                                        <span className="w-8 text-center text-sm font-medium">
                                                            {item.quantity}
                                                        </span>
                                                        <button
                                                            onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                                                            className="p-1.5 hover:bg-[var(--color-soft-gray)] rounded-r-full transition-colors"
                                                            aria-label="Tăng số lượng"
                                                        >
                                                            <Plus className="h-3 w-3" />
                                                        </button>
                                                    </div>

                                                    <button
                                                        onClick={() => removeItem(item.product.id)}
                                                        className="p-1.5 text-[var(--color-stone)] hover:text-[var(--color-rose)] transition-colors"
                                                        aria-label="Xóa sản phẩm"
                                                    >
                                                        <Trash2 className="h-4 w-4" />
                                                    </button>
                                                </div>
                                            </div>
                                        </motion.div>
                                    ))}
                                </div>
                            )}
                        </div>

                        {/* Footer */}
                        {items.length > 0 && (
                            <div className={cn(
                                "border-t border-[var(--color-warm-gray)] px-6 space-y-4",
                                isMobile ? "py-4 pb-6" : "py-4"
                            )}>
                                {/* Subtotal */}
                                <div className="flex items-center justify-between">
                                    <span className="text-[var(--color-stone)]">Tạm tính:</span>
                                    <span className="text-xl font-bold text-[var(--color-charcoal)]">
                                        {formatPrice(getTotalPrice())}
                                    </span>
                                </div>

                                {/* Checkout Button */}
                                <Link
                                    href="/thanh-toan"
                                    onClick={closeCart}
                                    className={cn(
                                        "block w-full py-4 rounded-full text-center",
                                        "bg-[var(--color-charcoal)] text-white",
                                        "font-semibold",
                                        "hover:bg-[var(--color-sage)] transition-colors"
                                    )}
                                >
                                    Thanh toán
                                </Link>

                                {/* Continue Shopping */}
                                <button
                                    onClick={closeCart}
                                    className="block w-full py-3 text-center text-[var(--color-stone)] text-sm hover:text-[var(--color-charcoal)] transition-colors"
                                >
                                    ← Tiếp tục mua sắm
                                </button>
                            </div>
                        )}
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    );
}

