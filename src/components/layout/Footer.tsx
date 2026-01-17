"use client";

import Link from "next/link";
import { Mail, Phone, MapPin, Facebook, Instagram, Send, ChevronDown } from "lucide-react";
import { cn } from "@/lib/cn";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

/* ================================
   FOOTER COMPONENT
   ================================ */

const quickLinks = [
    { name: "Trang chủ", href: "/" },
    { name: "Sản phẩm", href: "/san-pham" },
    { name: "Về chúng tôi", href: "/ve-chung-toi" },
    { name: "Liên hệ", href: "/lien-he" },
];

const policyLinks = [
    { name: "Chính sách đổi trả", href: "/chinh-sach/doi-tra" },
    { name: "Chính sách bảo mật", href: "/chinh-sach/bao-mat" },
    { name: "Điều khoản sử dụng", href: "/chinh-sach/dieu-khoan" },
    { name: "Hướng dẫn mua hàng", href: "/huong-dan-mua-hang" },
];

const socialLinks = [
    { name: "Facebook", href: "https://facebook.com", icon: Facebook },
    { name: "Instagram", href: "https://instagram.com", icon: Instagram },
    {
        name: "TikTok", href: "https://tiktok.com", icon: () => (
            <svg className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor">
                <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z" />
            </svg>
        )
    },
];

/* ================================
   COLLAPSIBLE SECTION COMPONENT
   ================================ */

interface FooterSectionProps {
    title: string;
    children: React.ReactNode;
    defaultOpen?: boolean;
}

function FooterSection({ title, children, defaultOpen = false }: FooterSectionProps) {
    const [isOpen, setIsOpen] = useState(defaultOpen);

    return (
        <div className="border-b border-white/10 sm:border-0">
            {/* Mobile: Collapsible header */}
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="w-full flex items-center justify-between py-4 sm:hidden"
            >
                <h3 className="text-sm font-semibold uppercase tracking-wider text-white">
                    {title}
                </h3>
                <motion.div
                    animate={{ rotate: isOpen ? 180 : 0 }}
                    transition={{ duration: 0.2 }}
                >
                    <ChevronDown className="h-4 w-4 text-gray-400" />
                </motion.div>
            </button>

            {/* Desktop: Always visible header */}
            <h3 className="hidden sm:block text-sm font-semibold uppercase tracking-wider text-white mb-4">
                {title}
            </h3>

            {/* Mobile: Collapsible content */}
            <AnimatePresence initial={false}>
                {isOpen && (
                    <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.2 }}
                        className="overflow-hidden sm:hidden"
                    >
                        <div className="pb-4">
                            {children}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Desktop: Always visible content */}
            <div className="hidden sm:block">
                {children}
            </div>
        </div>
    );
}

export default function Footer() {
    const [email, setEmail] = useState("");
    const [isSubscribed, setIsSubscribed] = useState(false);

    const handleSubscribe = (e: React.FormEvent) => {
        e.preventDefault();
        if (email) {
            // TODO: Integrate with newsletter API
            console.log("Subscribe:", email);
            setIsSubscribed(true);
            setEmail("");
            setTimeout(() => setIsSubscribed(false), 3000);
        }
    };

    return (
        <footer className="bg-[var(--color-charcoal)] text-white">
            {/* Main Footer Content */}
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 sm:py-12 lg:py-16">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-0 sm:gap-8 lg:gap-12">
                    {/* ===== BRAND & NEWSLETTER ===== */}
                    <div className="sm:col-span-2 lg:col-span-1 pb-6 sm:pb-0 border-b border-white/10 sm:border-0">
                        <Link href="/" className="inline-block">
                            <span className="font-serif text-2xl font-bold text-white">
                                Ha<span className="text-[var(--color-rose-light)]">Ki</span>Beauty
                            </span>
                        </Link>
                        <p className="mt-4 text-sm text-gray-400 leading-relaxed">
                            Mỹ phẩm cao cấp chính hãng. Cam kết 100% sản phẩm authentic với giá tốt nhất thị trường.
                        </p>

                        {/* Newsletter */}
                        <div className="mt-6">
                            <p className="text-sm font-medium text-white mb-3">
                                Đăng ký nhận ưu đãi
                            </p>
                            <form onSubmit={handleSubscribe} className="flex gap-2">
                                <input
                                    type="email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    placeholder="Email của bạn"
                                    className={cn(
                                        "flex-1 px-4 py-2.5 rounded-full",
                                        "bg-white/10 border border-white/20",
                                        "text-sm text-white placeholder:text-gray-500",
                                        "focus:outline-none focus:ring-2 focus:ring-[var(--color-sage)]",
                                        "transition-all"
                                    )}
                                />
                                <button
                                    type="submit"
                                    className={cn(
                                        "p-2.5 rounded-full",
                                        "bg-[var(--color-sage)] text-white",
                                        "hover:bg-[var(--color-sage-light)]",
                                        "transition-colors",
                                        "active:scale-95"
                                    )}
                                    aria-label="Đăng ký"
                                >
                                    <Send className="h-4 w-4" />
                                </button>
                            </form>
                            {isSubscribed && (
                                <p className="mt-2 text-xs text-[var(--color-sage-light)]">
                                    ✓ Đăng ký thành công!
                                </p>
                            )}
                        </div>
                    </div>

                    {/* ===== QUICK LINKS ===== */}
                    <FooterSection title="Liên kết nhanh">
                        <ul className="space-y-2 sm:space-y-3">
                            {quickLinks.map((link) => (
                                <li key={link.name}>
                                    <Link
                                        href={link.href}
                                        className="text-sm text-gray-400 hover:text-white transition-colors"
                                    >
                                        {link.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </FooterSection>

                    {/* ===== POLICIES ===== */}
                    <FooterSection title="Chính sách">
                        <ul className="space-y-2 sm:space-y-3">
                            {policyLinks.map((link) => (
                                <li key={link.name}>
                                    <Link
                                        href={link.href}
                                        className="text-sm text-gray-400 hover:text-white transition-colors"
                                    >
                                        {link.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </FooterSection>

                    {/* ===== CONTACT INFO ===== */}
                    <FooterSection title="Liên hệ">
                        <ul className="space-y-2 sm:space-y-3">
                            <li className="flex items-start gap-3">
                                <MapPin className="h-4 w-4 text-[var(--color-sage-light)] mt-0.5 flex-shrink-0" />
                                <span className="text-sm text-gray-400">
                                    123 Nguyễn Huệ, Quận 1, TP. Hồ Chí Minh
                                </span>
                            </li>
                            <li className="flex items-center gap-3">
                                <Phone className="h-4 w-4 text-[var(--color-sage-light)] flex-shrink-0" />
                                <a
                                    href="tel:0901234567"
                                    className="text-sm text-gray-400 hover:text-white transition-colors"
                                >
                                    0901 234 567
                                </a>
                            </li>
                            <li className="flex items-center gap-3">
                                <Mail className="h-4 w-4 text-[var(--color-sage-light)] flex-shrink-0" />
                                <a
                                    href="mailto:hello@hakibeauty.vn"
                                    className="text-sm text-gray-400 hover:text-white transition-colors"
                                >
                                    hello@hakibeauty.vn
                                </a>
                            </li>
                        </ul>

                        {/* Social Links */}
                        <div className="mt-4 sm:mt-6 flex items-center gap-3">
                            {socialLinks.map((social) => {
                                const Icon = social.icon;
                                return (
                                    <a
                                        key={social.name}
                                        href={social.href}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className={cn(
                                            "p-2.5 rounded-full",
                                            "bg-white/10",
                                            "hover:bg-[var(--color-sage)] hover:scale-110",
                                            "transition-all duration-200"
                                        )}
                                        aria-label={social.name}
                                    >
                                        <Icon className="h-5 w-5" />
                                    </a>
                                );
                            })}
                        </div>
                    </FooterSection>
                </div>
            </div>

            {/* Bottom Bar */}
            <div className="border-t border-white/10">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-4">
                    <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
                        <p className="text-xs text-gray-500">
                            © 2024 HaKi Beauty. Tất cả quyền được bảo lưu.
                        </p>
                        <div className="flex items-center gap-4">
                            <img
                                src="https://upload.wikimedia.org/wikipedia/commons/5/5e/Visa_Inc._logo.svg"
                                alt="Visa"
                                className="h-6 opacity-50"
                            />
                            <img
                                src="https://upload.wikimedia.org/wikipedia/commons/2/2a/Mastercard-logo.svg"
                                alt="Mastercard"
                                className="h-6 opacity-50"
                            />
                            <img
                                src="https://upload.wikimedia.org/wikipedia/vi/f/fe/MoMo_Logo.png"
                                alt="MoMo"
                                className="h-6 opacity-50"
                            />
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
}

