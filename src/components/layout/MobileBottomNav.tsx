"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, Heart, ShoppingBag, User } from "lucide-react";
import { cn } from "@/lib/cn";
import { useCartStore } from "@/store/cartStore";

/* ================================
   MOBILE BOTTOM NAVIGATION
   ================================ */

const navItems = [
    { id: "home", label: "Trang chủ", href: "/", icon: Home },
    { id: "wishlist", label: "Yêu thích", href: "/yeu-thich", icon: Heart },
    { id: "cart", label: "Giỏ hàng", href: "#cart", icon: ShoppingBag, isCart: true },
    { id: "account", label: "Tài khoản", href: "/tai-khoan", icon: User },
];

export default function MobileBottomNav() {
    const pathname = usePathname();
    const { items, openCart } = useCartStore();
    const cartItemCount = items.reduce((acc, item) => acc + item.quantity, 0);

    // Hide on product detail pages
    const isProductDetailPage = pathname.startsWith("/san-pham/") && pathname !== "/san-pham";
    if (isProductDetailPage) return null;

    const isActive = (href: string) => {
        if (href === "/") return pathname === "/";
        return pathname.startsWith(href);
    };

    return (
        <nav
            className={cn(
                "fixed bottom-0 left-0 right-0 z-40 md:hidden",
                "bg-white border-t border-[var(--color-warm-gray)]",
                "shadow-[0_-2px_10px_rgba(0,0,0,0.05)]"
            )}
        >
            <div className="flex items-center justify-around h-14">
                {navItems.map((item) => {
                    const Icon = item.icon;
                    const active = !item.isCart && isActive(item.href);

                    if (item.isCart) {
                        return (
                            <button
                                key={item.id}
                                onClick={openCart}
                                className="flex flex-col items-center justify-center gap-0.5 py-2 px-4 relative"
                            >
                                <div className="relative">
                                    <Icon className="h-5 w-5 text-[var(--color-stone)]" />
                                    {cartItemCount > 0 && (
                                        <span className="absolute -top-1.5 -right-1.5 min-w-[16px] h-4 px-1 flex items-center justify-center rounded-full bg-[var(--color-rose)] text-white text-[10px] font-bold">
                                            {cartItemCount > 99 ? "99+" : cartItemCount}
                                        </span>
                                    )}
                                </div>
                                <span className="text-[10px] text-[var(--color-stone)]">
                                    {item.label}
                                </span>
                            </button>
                        );
                    }

                    return (
                        <Link
                            key={item.id}
                            href={item.href}
                            className="flex flex-col items-center justify-center gap-0.5 py-2 px-4"
                        >
                            <Icon
                                className={cn(
                                    "h-5 w-5 transition-colors",
                                    active
                                        ? "text-[var(--color-charcoal)]"
                                        : "text-[var(--color-stone)]"
                                )}
                            />
                            <span
                                className={cn(
                                    "text-[10px] transition-colors",
                                    active
                                        ? "text-[var(--color-charcoal)] font-medium"
                                        : "text-[var(--color-stone)]"
                                )}
                            >
                                {item.label}
                            </span>
                        </Link>
                    );
                })}
            </div>
        </nav>
    );
}
