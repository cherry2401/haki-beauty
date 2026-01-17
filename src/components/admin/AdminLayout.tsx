"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/cn";
import {
    LayoutDashboard,
    Package,
    Tag,
    ShoppingCart,
    Users,
    Palette,
    ChevronDown,
    ChevronRight,
    Menu,
    X,
    LogOut,
    Settings,
    PlusCircle,
    List,
    Percent,
    Ticket,
    BarChart3,
    Grid3x3,
} from "lucide-react";

/* ================================
   MENU STRUCTURE
   ================================ */

interface MenuItem {
    href?: string;
    label: string;
    icon: React.ReactNode;
    children?: { href: string; label: string; icon: React.ReactNode }[];
}

const menuItems: MenuItem[] = [
    {
        href: "/admin",
        label: "Tổng quan",
        icon: <LayoutDashboard className="w-5 h-5" />,
    },
    {
        label: "Sản phẩm",
        icon: <Package className="w-5 h-5" />,
        children: [
            { href: "/admin/san-pham", label: "Danh sách", icon: <List className="w-4 h-4" /> },
            { href: "/admin/san-pham/them-moi", label: "Thêm mới", icon: <PlusCircle className="w-4 h-4" /> },
            { href: "/admin/thuong-hieu", label: "Thương hiệu", icon: <Tag className="w-4 h-4" /> },
            { href: "/admin/danh-muc", label: "Danh mục", icon: <Grid3x3 className="w-4 h-4" /> },
        ],
    },
    {
        label: "Marketing",
        icon: <Tag className="w-5 h-5" />,
        children: [
            { href: "/admin/marketing/chien-dich", label: "Chiến dịch Sale", icon: <Percent className="w-4 h-4" /> },
            { href: "/admin/marketing/voucher", label: "Mã giảm giá", icon: <Ticket className="w-4 h-4" /> },
        ],
    },
    {
        label: "Giao diện",
        icon: <Palette className="w-5 h-5" />,
        children: [
            { href: "/admin/giao-dien/trang-tri", label: "Trang trí Shop", icon: <BarChart3 className="w-4 h-4" /> },
            { href: "/admin/giao-dien/menu", label: "Menu & Navigation", icon: <List className="w-4 h-4" /> },
        ],
    },
    {
        href: "/admin/don-hang",
        label: "Đơn hàng",
        icon: <ShoppingCart className="w-5 h-5" />,
    },
    {
        href: "/admin/khach-hang",
        label: "Khách hàng",
        icon: <Users className="w-5 h-5" />,
    },
];

/* ================================
   ADMIN LAYOUT COMPONENT
   ================================ */

interface AdminLayoutProps {
    children: React.ReactNode;
}

export default function AdminLayout({ children }: AdminLayoutProps) {
    const pathname = usePathname();
    const [sidebarOpen, setSidebarOpen] = useState(false);
    const [expandedMenus, setExpandedMenus] = useState<string[]>(["Sản phẩm", "Marketing"]);

    const toggleMenu = (label: string) => {
        setExpandedMenus((prev) =>
            prev.includes(label) ? prev.filter((l) => l !== label) : [...prev, label]
        );
    };

    const isActive = (href: string, exact: boolean = false) => {
        if (href === "/admin") return pathname === "/admin";
        if (exact) return pathname === href;
        return pathname.startsWith(href);
    };

    const renderMenuItem = (item: MenuItem) => {
        const hasChildren = item.children && item.children.length > 0;
        const isExpanded = expandedMenus.includes(item.label);
        const isItemActive = item.href ? isActive(item.href) : item.children?.some((c) => isActive(c.href));

        if (hasChildren) {
            return (
                <div key={item.label}>
                    <button
                        onClick={() => toggleMenu(item.label)}
                        className={cn(
                            "w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all",
                            isItemActive
                                ? "bg-[var(--color-sage)]/10 text-[var(--color-sage)]"
                                : "text-gray-600 hover:bg-gray-100"
                        )}
                    >
                        {item.icon}
                        <span className="flex-1 text-left font-medium">{item.label}</span>
                        {isExpanded ? (
                            <ChevronDown className="w-4 h-4" />
                        ) : (
                            <ChevronRight className="w-4 h-4" />
                        )}
                    </button>

                    {isExpanded && (
                        <div className="ml-4 mt-1 space-y-1">
                            {item.children?.map((child) => (
                                <Link
                                    key={child.href}
                                    href={child.href}
                                    onClick={() => setSidebarOpen(false)}
                                    className={cn(
                                        "flex items-center gap-3 px-4 py-2.5 rounded-xl transition-all",
                                        isActive(child.href, true)
                                            ? "bg-[var(--color-sage)] text-white"
                                            : "text-gray-500 hover:bg-gray-100 hover:text-gray-700"
                                    )}
                                >
                                    {child.icon}
                                    <span className="text-sm">{child.label}</span>
                                </Link>
                            ))}
                        </div>
                    )}
                </div>
            );
        }

        return (
            <Link
                key={item.href}
                href={item.href!}
                onClick={() => setSidebarOpen(false)}
                className={cn(
                    "flex items-center gap-3 px-4 py-3 rounded-xl transition-all",
                    isActive(item.href!)
                        ? "bg-[var(--color-sage)] text-white"
                        : "text-gray-600 hover:bg-gray-100"
                )}
            >
                {item.icon}
                <span className="font-medium">{item.label}</span>
            </Link>
        );
    };

    return (
        <div className="min-h-screen bg-gray-50">
            {/* Mobile Overlay */}
            {sidebarOpen && (
                <div
                    className="fixed inset-0 bg-black/50 z-40 lg:hidden"
                    onClick={() => setSidebarOpen(false)}
                />
            )}

            {/* ===== SIDEBAR ===== */}
            <aside
                className={cn(
                    "fixed top-0 left-0 z-50 h-full w-72 bg-white shadow-xl transition-transform duration-300",
                    "lg:translate-x-0",
                    sidebarOpen ? "translate-x-0" : "-translate-x-full"
                )}
            >
                {/* Logo */}
                <div className="h-16 flex items-center justify-between px-6 border-b">
                    <Link href="/admin" className="font-serif text-xl font-semibold text-[var(--color-charcoal)]">
                        HaKi<span className="text-[var(--color-rose)]">Admin</span>
                    </Link>
                    <button
                        onClick={() => setSidebarOpen(false)}
                        className="lg:hidden p-2 rounded-lg hover:bg-gray-100"
                    >
                        <X className="w-5 h-5" />
                    </button>
                </div>

                {/* Navigation */}
                <nav className="p-4 space-y-1 overflow-y-auto h-[calc(100vh-8rem)]">
                    {menuItems.map(renderMenuItem)}
                </nav>

                {/* Footer */}
                <div className="absolute bottom-0 left-0 right-0 p-4 border-t bg-white">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-[var(--color-sage)] flex items-center justify-center text-white font-medium">
                            A
                        </div>
                        <div className="flex-1 min-w-0">
                            <p className="font-medium text-sm text-gray-900 truncate">Admin</p>
                            <p className="text-xs text-gray-500 truncate">admin@hakibeauty.vn</p>
                        </div>
                        <button className="p-2 hover:bg-gray-100 rounded-lg">
                            <Settings className="w-4 h-4 text-gray-500" />
                        </button>
                    </div>
                </div>
            </aside>

            {/* ===== MAIN CONTENT ===== */}
            <div className="lg:ml-72">
                {/* Top Header */}
                <header className="h-16 bg-white border-b sticky top-0 z-30 flex items-center px-4 lg:px-8">
                    <button
                        onClick={() => setSidebarOpen(true)}
                        className="lg:hidden p-2 rounded-lg hover:bg-gray-100 mr-4"
                    >
                        <Menu className="w-5 h-5" />
                    </button>

                    <div className="flex-1">
                        <h1 className="font-semibold text-gray-900">Admin Dashboard</h1>
                    </div>

                    <div className="flex items-center gap-2">
                        <Link
                            href="/"
                            target="_blank"
                            className="px-4 py-2 text-sm text-gray-600 hover:bg-gray-100 rounded-lg"
                        >
                            Xem Shop →
                        </Link>
                    </div>
                </header>

                {/* Page Content */}
                <main className="p-4 lg:p-8">{children}</main>
            </div>
        </div>
    );
}
