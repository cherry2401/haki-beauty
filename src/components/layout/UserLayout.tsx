"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/cn";
import {
    User,
    ClipboardList,
    MapPin,
    Heart,
    LogOut,
    ChevronRight,
} from "lucide-react";

/* ================================
   SIDEBAR MENU ITEMS
   ================================ */

const menuItems = [
    {
        href: "/tai-khoan/thong-tin",
        label: "Thông tin tài khoản",
        icon: User,
    },
    {
        href: "/tai-khoan/don-hang",
        label: "Lịch sử đơn hàng",
        icon: ClipboardList,
    },
    {
        href: "/tai-khoan/dia-chi",
        label: "Sổ địa chỉ",
        icon: MapPin,
    },
    {
        href: "/tai-khoan/yeu-thich",
        label: "Sản phẩm yêu thích",
        icon: Heart,
    },
];

/* ================================
   USER LAYOUT COMPONENT
   ================================ */

interface UserLayoutProps {
    children: React.ReactNode;
    user?: {
        name?: string | null;
        email?: string | null;
        image?: string | null;
    };
}

export default function UserLayout({ children, user }: UserLayoutProps) {
    const pathname = usePathname();

    return (
        <div className="min-h-screen bg-[var(--color-soft-gray)]">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
                {/* Header */}
                <div className="mb-6">
                    <h1 className="font-serif text-2xl md:text-3xl font-semibold text-[var(--color-charcoal)]">
                        Tài khoản của tôi
                    </h1>
                    <p className="text-[var(--color-stone)] mt-1">
                        Quản lý thông tin và đơn hàng của bạn
                    </p>
                </div>

                <div className="flex flex-col lg:flex-row gap-6">
                    {/* ===== SIDEBAR ===== */}
                    <aside className="w-full lg:w-64 flex-shrink-0">
                        <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
                            {/* User Info Header */}
                            <div className="p-4 border-b border-gray-100">
                                <div className="flex items-center gap-3">
                                    <div className="w-12 h-12 rounded-full bg-[var(--color-blush)] flex items-center justify-center overflow-hidden">
                                        {user?.image ? (
                                            <img src={user.image} alt={user.name || "User"} className="w-full h-full object-cover" />
                                        ) : (
                                            <User className="w-6 h-6 text-[var(--color-sage)]" />
                                        )}
                                    </div>
                                    <div className="overflow-hidden">
                                        <p className="font-medium text-[var(--color-charcoal)] truncate">
                                            {user?.name || "Khách hàng"}
                                        </p>
                                        <p className="text-sm text-[var(--color-stone)] truncate">
                                            {user?.email || ""}
                                        </p>
                                    </div>
                                </div>
                            </div>

                            {/* Navigation Menu */}
                            <nav className="p-2">
                                {menuItems.map((item) => {
                                    const isActive = pathname === item.href;
                                    const Icon = item.icon;

                                    return (
                                        <Link
                                            key={item.href}
                                            href={item.href}
                                            className={cn(
                                                "flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200",
                                                isActive
                                                    ? "bg-[var(--color-cream)] text-[var(--color-charcoal)] font-medium"
                                                    : "text-[var(--color-stone)] hover:bg-[var(--color-soft-gray)] hover:text-[var(--color-charcoal)]"
                                            )}
                                        >
                                            <Icon className="w-5 h-5" />
                                            <span className="flex-1">{item.label}</span>
                                            <ChevronRight
                                                className={cn(
                                                    "w-4 h-4 transition-opacity",
                                                    isActive ? "opacity-100" : "opacity-0"
                                                )}
                                            />
                                        </Link>
                                    );
                                })}

                                {/* Logout Button */}
                                <form
                                    action={async () => {
                                        // Dynamic import client-side is tricky for server actions in onClick,
                                        // but for now we will rely on a separate button or component.
                                        // Actually, better to use signOut from next-auth/react or a server action passed down
                                        window.location.href = "/api/auth/signout";
                                    }}
                                >
                                    <button
                                        type="submit"
                                        className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-red-500 hover:bg-red-50 transition-colors mt-2"
                                    >
                                        <LogOut className="w-5 h-5" />
                                        <span>Đăng xuất</span>
                                    </button>
                                </form>
                            </nav>
                        </div>
                    </aside>

                    {/* ===== MAIN CONTENT ===== */}
                    <main className="flex-1 min-w-0">{children}</main>
                </div>
            </div>
        </div>
    );
}
