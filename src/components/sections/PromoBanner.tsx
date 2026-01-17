"use client";

import Link from "next/link";
import { motion } from "framer-motion";

/* ================================
   PROMO BANNER COMPONENT
   ================================ */

export default function PromoBanner() {
    return (
        <section className="py-8 md:py-12 px-4 sm:px-6 lg:px-8 bg-white">
            <div className="mx-auto max-w-7xl">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="relative overflow-hidden rounded-2xl md:rounded-3xl"
                >
                    {/* Background gradient */}
                    <div className="absolute inset-0 bg-gradient-to-r from-[var(--color-rose)]/90 via-[var(--color-sage)]/80 to-[var(--color-blush)]" />

                    {/* Decorative elements */}
                    <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2" />
                    <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/10 rounded-full translate-y-1/2 -translate-x-1/2" />
                    <div className="absolute top-1/2 left-1/3 w-32 h-32 bg-white/5 rounded-full" />

                    {/* Content */}
                    <div className="relative px-6 py-12 md:px-12 md:py-16 lg:px-20 lg:py-20">
                        <div className="max-w-2xl">
                            {/* Badge */}
                            <span className="inline-block px-4 py-1 mb-4 text-xs font-bold uppercase tracking-widest text-white bg-white/20 rounded-full backdrop-blur-sm">
                                🔥 Ưu đãi đặc biệt
                            </span>

                            {/* Title */}
                            <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold text-white leading-tight mb-4">
                                Combo Dưỡng Ẩm <br className="hidden md:block" />
                                Mùa Đông
                            </h2>

                            {/* Subtitle */}
                            <p className="text-white/90 text-base md:text-lg mb-6 max-w-md">
                                Giảm tới <span className="font-bold text-2xl">50%</span> cho bộ sản phẩm dưỡng ẩm cao cấp.
                                Chỉ còn trong <span className="font-semibold">3 ngày!</span>
                            </p>

                            {/* CTA Button */}
                            <Link
                                href="/khuyen-mai"
                                className="inline-flex items-center gap-2 px-8 py-4 bg-white text-[var(--color-charcoal)] font-semibold rounded-full hover:bg-[var(--color-cream)] transition-all duration-300 shadow-lg hover:shadow-xl hover:scale-105"
                            >
                                Mua ngay
                                <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    className="h-5 w-5"
                                    fill="none"
                                    viewBox="0 0 24 24"
                                    stroke="currentColor"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth={2}
                                        d="M17 8l4 4m0 0l-4 4m4-4H3"
                                    />
                                </svg>
                            </Link>
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
