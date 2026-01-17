"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import {
    User,
    Package,
    Heart,
    MapPin,
    Settings,
    LogOut,
    ChevronRight,
    Clock,
    CheckCircle2,
    Truck,
    XCircle,
} from "lucide-react";
import { cn } from "@/lib/cn";
import { useWishlistStore } from "@/store/wishlistStore";

/* ================================
   MOCK DATA
   ================================ */

interface Order {
    id: string;
    date: string;
    status: "pending" | "processing" | "shipping" | "delivered" | "cancelled";
    total: number;
    items: number;
}

const mockOrders: Order[] = [
    { id: "ORD-2026-001", date: "2026-01-12", status: "shipping", total: 1250000, items: 3 },
    { id: "ORD-2026-002", date: "2026-01-10", status: "delivered", total: 420000, items: 1 },
    { id: "ORD-2025-150", date: "2025-12-28", status: "delivered", total: 890000, items: 2 },
];

const mockUser = {
    name: "Nguyễn Văn A",
    email: "nguyenvana@email.com",
    phone: "0901234567",
    avatar: "https://i.pravatar.cc/100?img=3",
};

const statusConfig = {
    pending: { label: "Chờ xác nhận", icon: Clock, color: "text-amber-500 bg-amber-50" },
    processing: { label: "Đang xử lý", icon: Clock, color: "text-blue-500 bg-blue-50" },
    shipping: { label: "Đang giao", icon: Truck, color: "text-purple-500 bg-purple-50" },
    delivered: { label: "Đã giao", icon: CheckCircle2, color: "text-green-500 bg-green-50" },
    cancelled: { label: "Đã hủy", icon: XCircle, color: "text-red-500 bg-red-50" },
};

/* ================================
   DASHBOARD PAGE
   ================================ */

export default function DashboardPage() {
    const wishlistCount = useWishlistStore((state) => state.items.length);
    const [isMounted, setIsMounted] = useState(false);

    useEffect(() => {
        setIsMounted(true);
    }, []);

    const formatPrice = (price: number) => {
        return new Intl.NumberFormat("vi-VN", { style: "currency", currency: "VND" }).format(price);
    };

    const formatDate = (dateString: string) => {
        return new Date(dateString).toLocaleDateString("vi-VN", {
            day: "numeric",
            month: "short",
            year: "numeric",
        });
    };

    if (!isMounted) return null;

    return (
        <div className="min-h-screen bg-[var(--color-off-white)]">
            {/* Breadcrumb */}
            <nav className="bg-white border-b border-[var(--color-warm-gray)]">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-3">
                    <ol className="flex items-center gap-2 text-sm">
                        <li><Link href="/" className="text-[var(--color-stone)] hover:text-[var(--color-charcoal)]">Trang chủ</Link></li>
                        <ChevronRight className="h-4 w-4 text-[var(--color-stone)]" />
                        <li className="text-[var(--color-charcoal)] font-medium">Tài khoản</li>
                    </ol>
                </div>
            </nav>

            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
                <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
                    {/* ===== SIDEBAR ===== */}
                    <aside className="lg:col-span-1">
                        <div className="bg-white rounded-2xl p-6 shadow-sm">
                            {/* User Info */}
                            <div className="flex items-center gap-4 pb-6 border-b border-[var(--color-warm-gray)]">
                                <Image
                                    src={mockUser.avatar}
                                    alt={mockUser.name}
                                    width={56}
                                    height={56}
                                    className="rounded-full"
                                />
                                <div>
                                    <p className="font-semibold text-[var(--color-charcoal)]">{mockUser.name}</p>
                                    <p className="text-sm text-[var(--color-stone)]">{mockUser.email}</p>
                                </div>
                            </div>

                            {/* Menu */}
                            <nav className="mt-6 space-y-1">
                                {[
                                    { icon: Package, label: "Đơn hàng", href: "/tai-khoan/don-hang", count: mockOrders.length },
                                    { icon: Heart, label: "Yêu thích", href: "/yeu-thich", count: wishlistCount },
                                    { icon: MapPin, label: "Địa chỉ", href: "/tai-khoan/dia-chi" },
                                    { icon: Settings, label: "Cài đặt", href: "/tai-khoan/cai-dat" },
                                ].map((item) => (
                                    <Link
                                        key={item.label}
                                        href={item.href}
                                        className="flex items-center justify-between px-4 py-3 rounded-xl hover:bg-[var(--color-soft-gray)] transition-colors"
                                    >
                                        <span className="flex items-center gap-3 text-[var(--color-charcoal)]">
                                            <item.icon className="h-5 w-5 text-[var(--color-stone)]" />
                                            {item.label}
                                        </span>
                                        {item.count !== undefined && item.count > 0 && (
                                            <span className="px-2 py-0.5 rounded-full bg-[var(--color-sage)]/10 text-[var(--color-sage)] text-xs font-medium">
                                                {item.count}
                                            </span>
                                        )}
                                    </Link>
                                ))}

                                <button className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-[var(--color-rose)] hover:bg-[var(--color-rose)]/5 transition-colors">
                                    <LogOut className="h-5 w-5" />
                                    Đăng xuất
                                </button>
                            </nav>
                        </div>
                    </aside>

                    {/* ===== MAIN CONTENT ===== */}
                    <main className="lg:col-span-3 space-y-6">
                        {/* Welcome */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="bg-gradient-to-br from-[var(--color-sage)] to-[var(--color-charcoal)] rounded-2xl p-6 text-white"
                        >
                            <h1 className="font-serif text-2xl font-semibold">
                                Xin chào, {mockUser.name.split(" ").pop()}! 👋
                            </h1>
                            <p className="mt-2 text-white/80">
                                Chào mừng bạn quay lại. Đây là tổng quan tài khoản của bạn.
                            </p>
                        </motion.div>

                        {/* Quick Stats */}
                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                            {[
                                { label: "Đơn hàng", value: mockOrders.length, icon: Package },
                                { label: "Đang giao", value: mockOrders.filter(o => o.status === "shipping").length, icon: Truck },
                                { label: "Yêu thích", value: wishlistCount, icon: Heart },
                                { label: "Điểm tích lũy", value: "1,250", icon: User },
                            ].map((stat) => (
                                <motion.div
                                    key={stat.label}
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    className="bg-white rounded-xl p-4 shadow-sm"
                                >
                                    <stat.icon className="h-5 w-5 text-[var(--color-sage)] mb-2" />
                                    <p className="text-2xl font-bold text-[var(--color-charcoal)]">{stat.value}</p>
                                    <p className="text-sm text-[var(--color-stone)]">{stat.label}</p>
                                </motion.div>
                            ))}
                        </div>

                        {/* Recent Orders */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.1 }}
                            className="bg-white rounded-2xl p-6 shadow-sm"
                        >
                            <div className="flex items-center justify-between mb-6">
                                <h2 className="font-serif text-xl font-semibold text-[var(--color-charcoal)]">
                                    Đơn hàng gần đây
                                </h2>
                                <Link
                                    href="/tai-khoan/don-hang"
                                    className="text-sm text-[var(--color-sage)] font-medium hover:underline"
                                >
                                    Xem tất cả
                                </Link>
                            </div>

                            <div className="space-y-4">
                                {mockOrders.map((order) => {
                                    const status = statusConfig[order.status];
                                    return (
                                        <div
                                            key={order.id}
                                            className="flex items-center justify-between p-4 rounded-xl bg-[var(--color-soft-gray)] hover:bg-[var(--color-warm-gray)] transition-colors"
                                        >
                                            <div className="flex items-center gap-4">
                                                <div className={cn("p-2 rounded-full", status.color)}>
                                                    <status.icon className="h-5 w-5" />
                                                </div>
                                                <div>
                                                    <p className="font-medium text-[var(--color-charcoal)]">{order.id}</p>
                                                    <p className="text-sm text-[var(--color-stone)]">
                                                        {formatDate(order.date)} • {order.items} sản phẩm
                                                    </p>
                                                </div>
                                            </div>
                                            <div className="text-right">
                                                <p className="font-bold text-[var(--color-charcoal)]">
                                                    {formatPrice(order.total)}
                                                </p>
                                                <p className={cn("text-xs font-medium", status.color.split(" ")[0])}>
                                                    {status.label}
                                                </p>
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>
                        </motion.div>
                    </main>
                </div>
            </div>
        </div>
    );
}
