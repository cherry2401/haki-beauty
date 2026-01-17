"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MessageCircle, ShoppingBag } from "lucide-react";
import { cn } from "@/lib/cn";

/* ================================
   STICKY BOTTOM BAR (Mobile Only)
   ================================ */

interface StickyBottomBarProps {
    onBuyNow: () => void;
    onChat?: () => void;
    price: string;
    className?: string;
}

export default function StickyBottomBar({
    onBuyNow,
    onChat,
    price,
    className,
}: StickyBottomBarProps) {
    const [isVisible, setIsVisible] = useState(false);
    const [lastScrollY, setLastScrollY] = useState(0);

    useEffect(() => {
        const handleScroll = () => {
            const currentScrollY = window.scrollY;

            // Show bar when user scrolls down more than 200px
            if (currentScrollY > 200) {
                setIsVisible(true);
            } else {
                setIsVisible(false);
            }

            setLastScrollY(currentScrollY);
        };

        window.addEventListener("scroll", handleScroll, { passive: true });
        return () => window.removeEventListener("scroll", handleScroll);
    }, [lastScrollY]);

    return (
        <AnimatePresence>
            {isVisible && (
                <motion.div
                    initial={{ y: 100, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: 100, opacity: 0 }}
                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                    className={cn(
                        "fixed bottom-0 left-0 right-0 z-40 md:hidden",
                        "bg-white/95 backdrop-blur-md",
                        "border-t border-[var(--color-warm-gray)]",
                        "shadow-[0_-4px_20px_rgba(0,0,0,0.1)]",
                        "px-4 py-3",
                        className
                    )}
                >
                    <div className="flex items-center gap-3">
                        {/* Chat Button - Square, icon only */}
                        <button
                            onClick={onChat}
                            className={cn(
                                "flex items-center justify-center",
                                "w-12 h-12 rounded-xl",
                                "bg-gray-100",
                                "text-[var(--color-charcoal)]",
                                "active:scale-95 transition-transform"
                            )}
                            aria-label="Chat tư vấn"
                        >
                            <MessageCircle className="h-6 w-6" />
                        </button>

                        {/* Buy Now Button */}
                        <button
                            onClick={onBuyNow}
                            className={cn(
                                "flex-1 flex items-center justify-center gap-2",
                                "h-12 rounded-xl",
                                "bg-gradient-to-r from-[var(--color-charcoal)] to-[var(--color-sage)]",
                                "text-white font-semibold",
                                "shadow-lg shadow-[var(--color-charcoal)]/20",
                                "active:scale-[0.98] transition-transform"
                            )}
                        >
                            <ShoppingBag className="h-5 w-5" />
                            <span>Mua ngay</span>
                            <span className="text-white/70">•</span>
                            <span className="text-sm font-medium">{price}</span>
                        </button>
                    </div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}
