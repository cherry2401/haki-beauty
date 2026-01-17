"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
    Search,
    User,
    ShoppingBag,
    Menu,
    X,
    ChevronDown,
    ChevronRight,
} from "lucide-react";
import { cn } from "@/lib/cn";
import { useCartStore } from "@/store/cartStore";
import SearchModal from "@/components/search/SearchModal";

/* ================================
   TYPE DEFINITIONS
   ================================ */

interface SubCategory {
    name: string;
    href: string;
}

interface Category {
    name: string;
    href: string;
    subCategories?: SubCategory[];
    featuredImage?: string;
    featuredTitle?: string;
}

interface HeaderProps {
    className?: string;
}

/* ================================
   NAVIGATION DATA
   ================================ */

const categories: Category[] = [
    {
        name: "Chăm sóc da",
        href: "/cham-soc-da",
        featuredImage: "/images/skincare-featured.jpg",
        featuredTitle: "Bộ sưu tập mùa đông",
        subCategories: [
            { name: "Sữa rửa mặt", href: "/cham-soc-da/sua-rua-mat" },
            { name: "Toner", href: "/cham-soc-da/toner" },
            { name: "Serum & Tinh chất", href: "/cham-soc-da/serum" },
            { name: "Kem dưỡng ẩm", href: "/cham-soc-da/kem-duong-am" },
            { name: "Kem chống nắng", href: "/cham-soc-da/kem-chong-nang" },
            { name: "Mặt nạ", href: "/cham-soc-da/mat-na" },
            { name: "Tẩy trang", href: "/cham-soc-da/tay-trang" },
            { name: "Tẩy tế bào chết", href: "/cham-soc-da/tay-te-bao-chet" },
            { name: "Trị mụn", href: "/cham-soc-da/tri-mun" },
            { name: "Dưỡng mắt", href: "/cham-soc-da/duong-mat" },
            { name: "Dưỡng môi", href: "/cham-soc-da/duong-moi" },
            { name: "Xem tất cả", href: "/cham-soc-da" },
        ],
    },
    {
        name: "Trang điểm",
        href: "/trang-diem",
        featuredImage: "/images/makeup-featured.jpg",
        featuredTitle: "Xu hướng makeup 2024",
        subCategories: [
            { name: "Kem nền", href: "/trang-diem/kem-nen" },
            { name: "Phấn phủ", href: "/trang-diem/phan-phu" },
            { name: "Che khuyết điểm", href: "/trang-diem/che-khuyet-diem" },
            { name: "Son môi", href: "/trang-diem/son-moi" },
            { name: "Mascara", href: "/trang-diem/mascara" },
            { name: "Kẻ mắt", href: "/trang-diem/ke-mat" },
            { name: "Phấn mắt", href: "/trang-diem/phan-mat" },
            { name: "Phấn má", href: "/trang-diem/phan-ma" },
            { name: "Tạo khối & Highlight", href: "/trang-diem/contour-highlight" },
            { name: "Xem tất cả", href: "/trang-diem" },
        ],
    },
    {
        name: "Chăm sóc tóc",
        href: "/cham-soc-toc",
        subCategories: [
            { name: "Dầu gội", href: "/cham-soc-toc/dau-goi" },
            { name: "Dầu xả", href: "/cham-soc-toc/dau-xa" },
            { name: "Ủ tóc", href: "/cham-soc-toc/u-toc" },
            { name: "Tinh dầu dưỡng", href: "/cham-soc-toc/tinh-dau-duong" },
            { name: "Xịt dưỡng tóc", href: "/cham-soc-toc/xit-duong-toc" },
            { name: "Xem tất cả", href: "/cham-soc-toc" },
        ],
    },
    {
        name: "Chăm sóc cơ thể",
        href: "/cham-soc-co-the",
        subCategories: [
            { name: "Sữa tắm", href: "/cham-soc-co-the/sua-tam" },
            { name: "Dưỡng thể", href: "/cham-soc-co-the/duong-the" },
            { name: "Kem chống nắng body", href: "/cham-soc-co-the/kem-chong-nang-body" },
            { name: "Lăn khử mùi", href: "/cham-soc-co-the/lan-khu-mui" },
            { name: "Xem tất cả", href: "/cham-soc-co-the" },
        ],
    },
    {
        name: "Tạp chí & Mẹo",
        href: "/blog",
    },
    {
        name: "Thương hiệu",
        href: "/thuong-hieu",
    },
];

/* ================================
   ANIMATION VARIANTS
   ================================ */

const megaMenuVariants = {
    hidden: {
        opacity: 0,
        y: -10,
        transition: {
            duration: 0.2,
            ease: "easeInOut" as const,
        },
    },
    visible: {
        opacity: 1,
        y: 0,
        transition: {
            duration: 0.3,
            ease: [0.25, 0.46, 0.45, 0.94] as const,
        },
    },
};

const mobileMenuVariants = {
    hidden: {
        x: "-100%",
        transition: {
            type: "spring" as const,
            stiffness: 400,
            damping: 40,
        },
    },
    visible: {
        x: 0,
        transition: {
            type: "spring" as const,
            stiffness: 400,
            damping: 40,
        },
    },
};

const overlayVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1 },
};

const accordionVariants = {
    hidden: {
        height: 0,
        opacity: 0,
        transition: {
            height: { duration: 0.3 },
            opacity: { duration: 0.2 },
        },
    },
    visible: {
        height: "auto",
        opacity: 1,
        transition: {
            height: { duration: 0.3 },
            opacity: { duration: 0.3, delay: 0.1 },
        },
    },
};

/* ================================
   HEADER COMPONENT
   ================================ */

export default function Header({ className }: HeaderProps) {
    // State for mega menu (desktop)
    const [activeMegaMenu, setActiveMegaMenu] = useState<string | null>(null);
    const megaMenuTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

    // State for mobile menu
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [expandedMobileCategory, setExpandedMobileCategory] = useState<string | null>(null);

    // State for search
    const [isSearchOpen, setIsSearchOpen] = useState(false);

    // Cart state from Zustand store - subscribe to items changes
    const { openCart, items } = useCartStore();
    const [cartItemsCount, setCartItemsCount] = useState(0);

    // Update cart count when items change
    useEffect(() => {
        const count = items.reduce((acc, item) => acc + item.quantity, 0);
        setCartItemsCount(count);
    }, [items]);

    /* ===== MEGA MENU HANDLERS ===== */
    /**
     * Delay mechanism prevents abrupt menu closing when user moves cursor
     * between navigation item and mega menu dropdown
     */
    const handleMouseEnter = (categoryName: string) => {
        if (megaMenuTimeoutRef.current) {
            clearTimeout(megaMenuTimeoutRef.current);
        }
        setActiveMegaMenu(categoryName);
    };

    const handleMouseLeave = () => {
        megaMenuTimeoutRef.current = setTimeout(() => {
            setActiveMegaMenu(null);
        }, 150); // Small delay for better UX
    };

    /* ===== MOBILE MENU HANDLERS ===== */
    const toggleMobileMenu = () => {
        setIsMobileMenuOpen(!isMobileMenuOpen);
        setExpandedMobileCategory(null);
    };

    const toggleMobileCategory = (categoryName: string) => {
        setExpandedMobileCategory(
            expandedMobileCategory === categoryName ? null : categoryName
        );
    };

    /* ===== CLEANUP ===== */
    useEffect(() => {
        return () => {
            if (megaMenuTimeoutRef.current) {
                clearTimeout(megaMenuTimeoutRef.current);
            }
        };
    }, []);

    // Lock body scroll when mobile menu is open
    useEffect(() => {
        if (isMobileMenuOpen) {
            document.body.style.overflow = "hidden";
        } else {
            document.body.style.overflow = "";
        }
        return () => {
            document.body.style.overflow = "";
        };
    }, [isMobileMenuOpen]);

    /* ===== ACTIVE CATEGORY DATA ===== */
    const activeCategory = categories.find((cat) => cat.name === activeMegaMenu);

    return (
        <>
            <header
                className={cn(
                    "sticky top-0 z-50 w-full",
                    "bg-[var(--color-off-white)]/95 backdrop-blur-md",
                    "border-b border-[var(--color-warm-gray)]",
                    className
                )}
            >
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <div className="flex h-16 items-center justify-between lg:h-20">
                        {/* ===== MOBILE: HAMBURGER MENU ===== */}
                        <button
                            onClick={toggleMobileMenu}
                            className="lg:hidden p-2 -ml-2 rounded-full hover:bg-[var(--color-soft-gray)] transition-colors active:scale-95"
                            aria-label="Mở menu"
                            aria-expanded={isMobileMenuOpen}
                        >
                            <Menu className="h-6 w-6 text-[var(--color-charcoal)]" />
                        </button>

                        {/* ===== DESKTOP: LEFT NAVIGATION ===== */}
                        <nav className="hidden lg:flex items-center space-x-1">
                            {categories.slice(0, 3).map((category) => (
                                <div
                                    key={category.name}
                                    onMouseEnter={() => handleMouseEnter(category.name)}
                                    onMouseLeave={handleMouseLeave}
                                    className="relative"
                                >
                                    <Link
                                        href={category.href}
                                        className={cn(
                                            "flex items-center gap-1 px-4 py-2 rounded-full",
                                            "text-sm font-medium text-[var(--color-charcoal)]",
                                            "hover:bg-[var(--color-soft-gray)] transition-colors",
                                            "active:scale-95",
                                            activeMegaMenu === category.name && "bg-[var(--color-soft-gray)]"
                                        )}
                                    >
                                        {category.name}
                                        {category.subCategories && (
                                            <ChevronDown
                                                className={cn(
                                                    "h-4 w-4 transition-transform duration-200",
                                                    activeMegaMenu === category.name && "rotate-180"
                                                )}
                                            />
                                        )}
                                    </Link>
                                </div>
                            ))}
                        </nav>

                        {/* ===== LOGO (CENTER) ===== */}
                        <Link
                            href="/"
                            className="absolute left-1/2 -translate-x-1/2 lg:relative lg:left-auto lg:translate-x-0"
                        >
                            <h1 className="font-serif text-xl lg:text-2xl font-semibold tracking-tight text-[var(--color-sage)]">
                                HaKi
                                <span className="text-[var(--color-rose)]">Beauty</span>
                            </h1>
                        </Link>

                        {/* ===== DESKTOP: RIGHT NAVIGATION ===== */}
                        <nav className="hidden lg:flex items-center space-x-1">
                            {categories.slice(3).map((category) => (
                                <div
                                    key={category.name}
                                    onMouseEnter={() => handleMouseEnter(category.name)}
                                    onMouseLeave={handleMouseLeave}
                                    className="relative"
                                >
                                    <Link
                                        href={category.href}
                                        className={cn(
                                            "flex items-center gap-1 px-4 py-2 rounded-full",
                                            "text-sm font-medium text-[var(--color-charcoal)]",
                                            "hover:bg-[var(--color-soft-gray)] transition-colors",
                                            "active:scale-95",
                                            activeMegaMenu === category.name && "bg-[var(--color-soft-gray)]"
                                        )}
                                    >
                                        {category.name}
                                        {category.subCategories && (
                                            <ChevronDown
                                                className={cn(
                                                    "h-4 w-4 transition-transform duration-200",
                                                    activeMegaMenu === category.name && "rotate-180"
                                                )}
                                            />
                                        )}
                                    </Link>
                                </div>
                            ))}
                        </nav>

                        {/* ===== RIGHT ACTIONS ===== */}
                        <div className="flex items-center space-x-1">
                            {/* Search Button */}
                            <button
                                onClick={() => setIsSearchOpen(true)}
                                className="p-2.5 rounded-full hover:bg-[var(--color-soft-gray)] transition-colors active:scale-95"
                                aria-label="Tìm kiếm"
                            >
                                <Search className="h-5 w-5 text-[var(--color-charcoal)]" />
                            </button>

                            {/* Account Button */}
                            <Link
                                href="/tai-khoan"
                                className="hidden sm:flex p-2.5 rounded-full hover:bg-[var(--color-soft-gray)] transition-colors active:scale-95"
                                aria-label="Tài khoản"
                            >
                                <User className="h-5 w-5 text-[var(--color-charcoal)]" />
                            </Link>

                            {/* Cart Button */}
                            <button
                                onClick={openCart}
                                className="relative p-2.5 rounded-full hover:bg-[var(--color-soft-gray)] transition-colors active:scale-95"
                                aria-label="Giỏ hàng"
                            >
                                <ShoppingBag className="h-5 w-5 text-[var(--color-charcoal)]" />
                                {cartItemsCount > 0 && (
                                    <span className="absolute -top-0.5 -right-0.5 flex h-5 w-5 items-center justify-center rounded-full bg-[var(--color-rose)] text-[10px] font-bold text-white">
                                        {cartItemsCount}
                                    </span>
                                )}
                            </button>
                        </div>
                    </div>
                </div>

                {/* ===== MEGA MENU (DESKTOP) ===== */}
                <AnimatePresence>
                    {activeMegaMenu && activeCategory?.subCategories && (
                        <>
                            {/* Dark overlay behind mega menu */}
                            <motion.div
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                exit={{ opacity: 0 }}
                                transition={{ duration: 0.2 }}
                                className="fixed inset-0 top-16 lg:top-20 bg-black/30 backdrop-blur-[2px] z-40 hidden lg:block"
                                onClick={() => setActiveMegaMenu(null)}
                            />

                            {/* Mega Menu Panel */}
                            <motion.div
                                initial="hidden"
                                animate="visible"
                                exit="hidden"
                                variants={megaMenuVariants}
                                onMouseEnter={() => handleMouseEnter(activeMegaMenu)}
                                onMouseLeave={handleMouseLeave}
                                className="absolute left-0 right-0 top-full hidden lg:block z-50"
                            >
                                <div className="bg-white border-b border-[var(--color-warm-gray)] shadow-2xl">
                                    <div className="mx-auto max-w-7xl px-8 py-10">
                                        <div className="grid grid-cols-4 gap-10">
                                            {/* Category Groups (3 columns) */}
                                            <div className="col-span-3">
                                                {/* Group subcategories into columns */}
                                                <div className="grid grid-cols-3 gap-8">
                                                    {/* Column 1: Làm sạch group */}
                                                    <div>
                                                        <h4 className="font-bold text-gray-900 mb-4 text-sm uppercase tracking-wide">
                                                            Làm sạch
                                                        </h4>
                                                        <ul className="space-y-2.5">
                                                            {activeCategory.subCategories.slice(0, 4).map((subCat) => (
                                                                <li key={subCat.name}>
                                                                    <Link
                                                                        href={subCat.href}
                                                                        className={cn(
                                                                            "block text-gray-600 hover:text-[var(--color-rose)] transition-colors",
                                                                            "text-sm py-1",
                                                                            subCat.name === "Xem tất cả" && "font-semibold text-[var(--color-sage)]"
                                                                        )}
                                                                    >
                                                                        {subCat.name}
                                                                    </Link>
                                                                </li>
                                                            ))}
                                                        </ul>
                                                    </div>

                                                    {/* Column 2: Dưỡng ẩm group */}
                                                    <div>
                                                        <h4 className="font-bold text-gray-900 mb-4 text-sm uppercase tracking-wide">
                                                            Dưỡng ẩm
                                                        </h4>
                                                        <ul className="space-y-2.5">
                                                            {activeCategory.subCategories.slice(4, 8).map((subCat) => (
                                                                <li key={subCat.name}>
                                                                    <Link
                                                                        href={subCat.href}
                                                                        className={cn(
                                                                            "block text-gray-600 hover:text-[var(--color-rose)] transition-colors",
                                                                            "text-sm py-1",
                                                                            subCat.name === "Xem tất cả" && "font-semibold text-[var(--color-sage)]"
                                                                        )}
                                                                    >
                                                                        {subCat.name}
                                                                    </Link>
                                                                </li>
                                                            ))}
                                                        </ul>
                                                    </div>

                                                    {/* Column 3: Chuyên biệt group */}
                                                    <div>
                                                        <h4 className="font-bold text-gray-900 mb-4 text-sm uppercase tracking-wide">
                                                            Chuyên biệt
                                                        </h4>
                                                        <ul className="space-y-2.5">
                                                            {activeCategory.subCategories.slice(8).map((subCat) => (
                                                                <li key={subCat.name}>
                                                                    <Link
                                                                        href={subCat.href}
                                                                        className={cn(
                                                                            "block text-gray-600 hover:text-[var(--color-rose)] transition-colors",
                                                                            "text-sm py-1",
                                                                            subCat.name === "Xem tất cả" && "font-semibold text-[var(--color-sage)] mt-4 pt-4 border-t border-gray-200"
                                                                        )}
                                                                    >
                                                                        {subCat.name}
                                                                    </Link>
                                                                </li>
                                                            ))}
                                                        </ul>
                                                    </div>
                                                </div>
                                            </div>

                                            {/* Featured Image (1 column) */}
                                            <div className="col-span-1">
                                                <div className="relative h-full min-h-[280px] overflow-hidden rounded-2xl">
                                                    {activeCategory.featuredImage ? (
                                                        // eslint-disable-next-line @next/next/no-img-element
                                                        <img
                                                            src={activeCategory.featuredImage}
                                                            alt={activeCategory.featuredTitle || "Featured"}
                                                            className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
                                                        />
                                                    ) : (
                                                        /* Colorful placeholder when no image */
                                                        <div className="absolute inset-0 bg-gradient-to-br from-[var(--color-sage)]/20 via-[var(--color-blush)]/40 to-[var(--color-rose)]/30">
                                                            {/* Decorative circles */}
                                                            <div className="absolute top-6 right-6 w-32 h-32 rounded-full bg-[var(--color-cream)]/60 blur-2xl" />
                                                            <div className="absolute bottom-8 left-4 w-24 h-24 rounded-full bg-[var(--color-sage)]/30 blur-xl" />
                                                            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-16 h-16 rounded-full bg-white/40 blur-lg" />

                                                            {/* Content */}
                                                            <div className="absolute inset-0 flex flex-col items-center justify-center p-6">
                                                                {/* Icon */}
                                                                <div className="w-16 h-16 rounded-full bg-white/80 backdrop-blur flex items-center justify-center mb-4 shadow-lg">
                                                                    <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-[var(--color-sage)]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                                                                    </svg>
                                                                </div>
                                                                <p className="font-serif text-xl font-semibold text-[var(--color-charcoal)] text-center">
                                                                    {activeCategory.name}
                                                                </p>
                                                                <p className="text-sm text-[var(--color-stone)] mt-2 text-center">
                                                                    Khám phá bộ sưu tập
                                                                </p>
                                                                <Link
                                                                    href={activeCategory.href}
                                                                    className="mt-4 px-5 py-2 rounded-full bg-[var(--color-sage)] text-white text-sm font-medium hover:bg-[var(--color-sage)]/90 transition-colors shadow-md"
                                                                >
                                                                    Xem tất cả →
                                                                </Link>
                                                            </div>
                                                        </div>
                                                    )}
                                                    {activeCategory.featuredImage && activeCategory.featuredTitle && (
                                                        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent p-5">
                                                            <p className="font-serif text-white font-semibold text-lg">
                                                                {activeCategory.featuredTitle}
                                                            </p>
                                                            <Link
                                                                href={activeCategory.href}
                                                                className="inline-block mt-2 text-sm text-white/80 hover:text-white underline underline-offset-2"
                                                            >
                                                                Xem thêm →
                                                            </Link>
                                                        </div>
                                                    )}
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </motion.div>
                        </>
                    )}
                </AnimatePresence>
            </header>

            {/* ===== MOBILE MENU (OFF-CANVAS DRAWER) ===== */}
            <AnimatePresence>
                {isMobileMenuOpen && (
                    <>
                        {/* Overlay */}
                        <motion.div
                            initial="hidden"
                            animate="visible"
                            exit="hidden"
                            variants={overlayVariants}
                            className="fixed inset-0 z-50 bg-black/40 lg:hidden"
                            onClick={toggleMobileMenu}
                        />

                        {/* Drawer */}
                        <motion.aside
                            initial="hidden"
                            animate="visible"
                            exit="hidden"
                            variants={mobileMenuVariants}
                            className="fixed inset-y-0 left-0 z-50 w-80 max-w-[85vw] bg-[var(--color-off-white)] shadow-2xl lg:hidden"
                        >
                            {/* Drawer Header */}
                            <div className="flex items-center justify-between border-b border-[var(--color-warm-gray)] px-4 py-4">
                                <h2 className="font-serif text-xl font-semibold text-[var(--color-sage)]">
                                    HaKi<span className="text-[var(--color-rose)]">Beauty</span>
                                </h2>
                                <button
                                    onClick={toggleMobileMenu}
                                    className="p-2 rounded-full hover:bg-[var(--color-soft-gray)] transition-colors active:scale-95"
                                    aria-label="Đóng menu"
                                >
                                    <X className="h-5 w-5 text-[var(--color-charcoal)]" />
                                </button>
                            </div>

                            {/* Drawer Body - Scrollable */}
                            <nav className="h-[calc(100%-64px)] overflow-y-auto py-4">
                                {categories.map((category) => (
                                    <div key={category.name} className="border-b border-[var(--color-warm-gray)]/50">
                                        {category.subCategories ? (
                                            <>
                                                {/* Category with accordion */}
                                                <button
                                                    onClick={() => toggleMobileCategory(category.name)}
                                                    className={cn(
                                                        "flex w-full items-center justify-between px-6 py-4",
                                                        "text-left font-medium text-[var(--color-charcoal)]",
                                                        "hover:bg-[var(--color-soft-gray)] transition-colors",
                                                        "active:scale-[0.98]"
                                                    )}
                                                >
                                                    {category.name}
                                                    <ChevronRight
                                                        className={cn(
                                                            "h-5 w-5 transition-transform duration-300",
                                                            expandedMobileCategory === category.name && "rotate-90"
                                                        )}
                                                    />
                                                </button>

                                                {/* Accordion content */}
                                                <AnimatePresence>
                                                    {expandedMobileCategory === category.name && (
                                                        <motion.div
                                                            initial="hidden"
                                                            animate="visible"
                                                            exit="hidden"
                                                            variants={accordionVariants}
                                                            className="overflow-hidden bg-[var(--color-soft-gray)]/50"
                                                        >
                                                            {category.subCategories.map((subCat) => (
                                                                <Link
                                                                    key={subCat.name}
                                                                    href={subCat.href}
                                                                    onClick={toggleMobileMenu}
                                                                    className={cn(
                                                                        "block px-8 py-3",
                                                                        "text-sm text-[var(--color-stone)]",
                                                                        "hover:text-[var(--color-sage)] hover:bg-[var(--color-warm-gray)]/50",
                                                                        "transition-colors",
                                                                        subCat.name === "Xem tất cả" &&
                                                                        "text-[var(--color-sage)] font-medium"
                                                                    )}
                                                                >
                                                                    {subCat.name}
                                                                </Link>
                                                            ))}
                                                        </motion.div>
                                                    )}
                                                </AnimatePresence>
                                            </>
                                        ) : (
                                            <Link
                                                href={category.href}
                                                onClick={toggleMobileMenu}
                                                className={cn(
                                                    "block px-6 py-4",
                                                    "font-medium text-[var(--color-charcoal)]",
                                                    "hover:bg-[var(--color-soft-gray)] transition-colors"
                                                )}
                                            >
                                                {category.name}
                                            </Link>
                                        )}
                                    </div>
                                ))}

                                {/* Mobile Account Link */}
                                <div className="mt-4 px-6">
                                    <Link
                                        href="/tai-khoan"
                                        onClick={toggleMobileMenu}
                                        className="flex items-center gap-3 py-3 text-[var(--color-charcoal)] hover:text-[var(--color-sage)] transition-colors"
                                    >
                                        <User className="h-5 w-5" />
                                        <span className="font-medium">Tài khoản</span>
                                    </Link>
                                </div>
                            </nav>
                        </motion.aside>
                    </>
                )}
            </AnimatePresence>

            {/* ===== SEARCH MODAL ===== */}
            <SearchModal isOpen={isSearchOpen} onClose={() => setIsSearchOpen(false)} />
        </>
    );
}
