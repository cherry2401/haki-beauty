"use client";

import { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, Sparkles } from "lucide-react";
import { cn } from "@/lib/cn";

/* ================================
   TYPE DEFINITIONS
   ================================ */

interface BannerSlide {
    id: string;
    title: string;
    subtitle: string;
    description?: string;
    ctaText: string;
    ctaLink: string;
    secondaryCtaText?: string;
    secondaryCtaLink?: string;
    image: string;
    heroImage?: string; // Floating product image (PNG transparent)
    mobileImage?: string;
    bgColor: string;
    textColor: "light" | "dark";
    tag?: string;
}

interface HeroBannerProps {
    slides?: BannerSlide[];
    autoPlayInterval?: number;
    className?: string;
}

/* ================================
   HELPER: Validate Image URL
   ================================ */

// Check if a string is a valid image URL (not empty, not a color code)
const isValidImageUrl = (url: string | undefined): url is string => {
    if (!url || typeof url !== 'string' || url.trim().length === 0) {
        return false;
    }

    // Must start with / or http/https
    if (!url.startsWith('/') && !url.startsWith('http://') && !url.startsWith('https://')) {
        return false;
    }

    // Must not be a hex color that somehow got saved
    if (url.startsWith('#') || url.startsWith('rgb') || url.startsWith('hsl')) {
        return false;
    }

    // Should have a valid image extension or be a dynamic route
    const validExtensions = ['.jpg', '.jpeg', '.png', '.gif', '.webp', '.svg', '.avif'];
    const hasValidExtension = validExtensions.some(ext => url.toLowerCase().includes(ext));
    const isApiRoute = url.includes('/api/') || url.includes('/uploads/');

    return hasValidExtension || isApiRoute;
};

/* ================================
   DEFAULT SLIDES DATA
   ================================ */

const defaultSlides: BannerSlide[] = [
    {
        id: "1",
        title: "Bộ Sưu Tập Mùa Đông",
        subtitle: "Dưỡng ẩm chuyên sâu",
        description: "Khám phá các sản phẩm dưỡng ẩm cao cấp, bảo vệ làn da bạn trong thời tiết khô hanh",
        ctaText: "Khám phá ngay",
        ctaLink: "/bo-suu-tap/mua-dong",
        secondaryCtaText: "Xem tất cả",
        secondaryCtaLink: "/cham-soc-da",
        image: "/images/hero/winter-collection.jpg",
        bgColor: "from-[#E8DFD6] via-[#F5F0EB] to-[#FDF9F6]",
        textColor: "dark",
        tag: "Mới",
    },
    {
        id: "2",
        title: "Flash Sale Cuối Tuần",
        subtitle: "Giảm đến 50%",
        description: "Ưu đãi có giới hạn! Nhanh tay sở hữu các sản phẩm yêu thích với giá cực sốc",
        ctaText: "Mua ngay",
        ctaLink: "/flash-sale",
        image: "/images/hero/flash-sale.jpg",
        bgColor: "from-[#FFE5E5] via-[#FFF0F0] to-[#FFF8F8]",
        textColor: "dark",
        tag: "Hot",
    },
    {
        id: "3",
        title: "Skincare Routine",
        subtitle: "Quy trình hoàn hảo",
        description: "Tìm hiểu quy trình skincare phù hợp với loại da của bạn từ các chuyên gia",
        ctaText: "Bắt đầu",
        ctaLink: "/skincare-routine",
        secondaryCtaText: "Tư vấn miễn phí",
        secondaryCtaLink: "/tu-van",
        image: "/images/hero/skincare-routine.jpg",
        bgColor: "from-[#D4E5D9] via-[#E8F0EA] to-[#F5FAF7]",
        textColor: "dark",
        tag: "Trending",
    },
];

/* ================================
   ANIMATION VARIANTS
   ================================ */

const slideVariants = {
    enter: (direction: number) => ({
        x: direction > 0 ? "100%" : "-100%",
        opacity: 0,
        scale: 0.95,
    }),
    center: {
        x: 0,
        opacity: 1,
        scale: 1,
        transition: {
            x: { type: "spring" as const, stiffness: 300, damping: 30 },
            opacity: { duration: 0.4 },
            scale: { duration: 0.4 },
        },
    },
    exit: (direction: number) => ({
        x: direction < 0 ? "100%" : "-100%",
        opacity: 0,
        scale: 0.95,
        transition: {
            x: { type: "spring" as const, stiffness: 300, damping: 30 },
            opacity: { duration: 0.3 },
        },
    }),
};

const contentVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: (custom: number) => ({
        opacity: 1,
        y: 0,
        transition: {
            delay: custom * 0.1 + 0.2,
            duration: 0.5,
            ease: [0.25, 0.46, 0.45, 0.94] as [number, number, number, number],
        },
    }),
};

/* ================================
   HERO BANNER COMPONENT
   ================================ */

export default function HeroBanner({
    slides = defaultSlides,
    autoPlayInterval = 5000,
    className,
}: HeroBannerProps) {
    const [[currentIndex, direction], setSlide] = useState([0, 0]);
    const [isAutoPlaying, setIsAutoPlaying] = useState(true);
    const [isHovering, setIsHovering] = useState(false);

    // Reset to slide 0 when slides data changes to force re-render with new content
    useEffect(() => {
        setSlide([0, 0]);
    }, [JSON.stringify(slides)]);

    const currentSlide = slides[currentIndex];

    /* ===== NAVIGATION FUNCTIONS ===== */
    const paginate = useCallback(
        (newDirection: number) => {
            setSlide(([prevIndex]) => {
                const nextIndex =
                    (prevIndex + newDirection + slides.length) % slides.length;
                return [nextIndex, newDirection];
            });
        },
        [slides.length]
    );

    const goToSlide = useCallback((index: number) => {
        setSlide(([prevIndex]) => {
            const direction = index > prevIndex ? 1 : -1;
            return [index, direction];
        });
    }, []);

    /* ===== AUTO-PLAY LOGIC ===== */
    useEffect(() => {
        if (!isAutoPlaying || isHovering) return;

        const interval = setInterval(() => {
            paginate(1);
        }, autoPlayInterval);

        return () => clearInterval(interval);
    }, [isAutoPlaying, isHovering, paginate, autoPlayInterval]);

    /* ===== KEYBOARD NAVIGATION ===== */
    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.key === "ArrowLeft") {
                paginate(-1);
            } else if (e.key === "ArrowRight") {
                paginate(1);
            }
        };

        window.addEventListener("keydown", handleKeyDown);
        return () => window.removeEventListener("keydown", handleKeyDown);
    }, [paginate]);

    return (
        <section
            className={cn(
                "relative w-full overflow-hidden",
                "h-[70vh] min-h-[500px] max-h-[700px]",
                "lg:h-[55vh] lg:min-h-[400px] lg:max-h-[600px]",
                className
            )}
            onMouseEnter={() => setIsHovering(true)}
            onMouseLeave={() => setIsHovering(false)}
            role="region"
            aria-label="Banner quảng cáo"
        >
            {/* ===== SLIDES ===== */}
            <AnimatePresence initial={false} custom={direction} mode="popLayout">
                <motion.div
                    key={currentSlide.id}
                    custom={direction}
                    variants={slideVariants}
                    initial="enter"
                    animate="center"
                    exit="exit"
                    className="absolute inset-0"
                >
                    {/* ===== FULL-BLEED BACKGROUND ===== */}
                    <div className="absolute inset-0">
                        {/* Fallback gradient background */}
                        {currentSlide.bgColor?.startsWith('#') || currentSlide.bgColor?.startsWith('rgb') ? (
                            <div
                                className="absolute inset-0"
                                style={{ background: currentSlide.bgColor }}
                            />
                        ) : (
                            <div className={cn(
                                "absolute inset-0 bg-gradient-to-br",
                                currentSlide.bgColor || "from-[#E8DFD6] via-[#F5F0EB] to-[#FDF9F6]"
                            )} />
                        )}

                        {/* Mobile: Background Image fills entire area */}
                        {isValidImageUrl(currentSlide.image) && (
                            <div className="lg:hidden absolute inset-0">
                                <Image
                                    src={currentSlide.image}
                                    alt={currentSlide.title}
                                    fill
                                    priority
                                    className="object-cover"
                                    sizes="100vw"
                                    onError={(e) => {
                                        const target = e.target as HTMLImageElement;
                                        target.style.display = "none";
                                    }}
                                />
                            </div>
                        )}

                        {/* Dark Overlay for text readability on mobile */}
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/30 to-transparent lg:hidden" />

                        {/* Desktop: Decorative background elements */}
                        <div className="hidden lg:block absolute inset-0 overflow-hidden pointer-events-none">
                            {/* Subtle floating blur circles */}
                            <div className="absolute top-20 left-[10%] w-72 h-72 rounded-full bg-white/15 blur-3xl" />
                            <div className="absolute bottom-10 left-[20%] w-48 h-48 rounded-full bg-[var(--color-blush)]/20 blur-3xl" />
                        </div>
                    </div>

                    {/* ===== DESKTOP SPLIT LAYOUT ===== */}
                    <div className="relative h-full mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                        <div className="flex h-full items-end lg:items-center pb-16 lg:pb-20">
                            {/* Left Column: Content (50%) - wider for long titles */}
                            <div className="w-full text-center lg:text-left lg:w-[50%]">
                                {/* Tag */}
                                {currentSlide.tag && (
                                    <motion.div
                                        custom={0}
                                        variants={contentVariants}
                                        initial="hidden"
                                        animate="visible"
                                        className="flex justify-center lg:justify-start"
                                    >
                                        <span
                                            className={cn(
                                                "inline-flex items-center gap-1.5 px-3 py-1 rounded-full",
                                                "text-xs font-semibold uppercase tracking-wider",
                                                "bg-white/20 text-white backdrop-blur-sm",
                                                "border border-white/30",
                                                "lg:bg-[var(--color-sage)]/10 lg:text-[var(--color-sage)]",
                                                "lg:border-[var(--color-sage)]/20"
                                            )}
                                        >
                                            <Sparkles className="h-3 w-3" />
                                            {currentSlide.tag}
                                        </span>
                                    </motion.div>
                                )}

                                {/* Subtitle */}
                                <motion.p
                                    custom={1}
                                    variants={contentVariants}
                                    initial="hidden"
                                    animate="visible"
                                    className="mt-3 text-xs sm:text-sm font-medium uppercase tracking-widest text-white/80 lg:text-[var(--color-stone)]"
                                >
                                    {currentSlide.subtitle}
                                </motion.p>

                                {/* Title - Single line with responsive sizing */}
                                <motion.h2
                                    custom={2}
                                    variants={contentVariants}
                                    initial="hidden"
                                    animate="visible"
                                    className="mt-2 font-serif text-2xl sm:text-3xl lg:text-4xl xl:text-5xl font-bold leading-tight text-white lg:text-[var(--color-charcoal)] lg:whitespace-nowrap"
                                >
                                    {currentSlide.title}
                                </motion.h2>

                                {/* Description */}
                                {currentSlide.description && (
                                    <motion.p
                                        custom={3}
                                        variants={contentVariants}
                                        initial="hidden"
                                        animate="visible"
                                        className="mt-3 text-sm sm:text-base lg:text-lg max-w-md mx-auto lg:mx-0 text-white/90 lg:text-[var(--color-stone)]"
                                    >
                                        {currentSlide.description}
                                    </motion.p>
                                )}

                                {/* CTAs */}
                                <motion.div
                                    custom={4}
                                    variants={contentVariants}
                                    initial="hidden"
                                    animate="visible"
                                    className="mt-6 flex flex-wrap justify-center lg:justify-start items-center gap-3 lg:gap-4"
                                >
                                    <Link
                                        href={currentSlide.ctaLink}
                                        className={cn(
                                            "inline-flex items-center justify-center",
                                            "px-6 py-3 rounded-full",
                                            "text-sm font-semibold",
                                            "bg-white text-[var(--color-charcoal)]",
                                            "lg:bg-[var(--color-sage)] lg:text-white",
                                            "hover:opacity-90",
                                            "transform transition-all duration-200",
                                            "hover:scale-105 active:scale-95",
                                            "shadow-lg"
                                        )}
                                    >
                                        {currentSlide.ctaText}
                                    </Link>

                                    {currentSlide.secondaryCtaText && currentSlide.secondaryCtaLink && (
                                        <Link
                                            href={currentSlide.secondaryCtaLink}
                                            className={cn(
                                                "inline-flex items-center justify-center",
                                                "px-6 py-3 rounded-full",
                                                "text-sm font-semibold",
                                                "bg-white/20 backdrop-blur-sm text-white",
                                                "border border-white/40",
                                                "lg:bg-white/80 lg:text-[var(--color-charcoal)]",
                                                "lg:border-[var(--color-warm-gray)]",
                                                "hover:bg-white/30 lg:hover:bg-white/90",
                                                "transform transition-all duration-200",
                                                "hover:scale-105 active:scale-95"
                                            )}
                                        >
                                            {currentSlide.secondaryCtaText}
                                        </Link>
                                    )}
                                </motion.div>
                            </div>

                            {/* Right Column: Hero Image Placeholder (50%) - Desktop Only */}
                            <motion.div
                                custom={5}
                                variants={contentVariants}
                                initial="hidden"
                                animate="visible"
                                className="hidden lg:flex lg:w-[50%] h-full items-end justify-end relative"
                            >
                                {/* Transparent image placeholder - ready for PNG */}
                                <div className="relative w-full max-w-xl h-[90%] translate-x-24">
                                    {/* Hero Image (Floating Product PNG) */}
                                    {isValidImageUrl(currentSlide.heroImage) ? (
                                        <Image
                                            src={currentSlide.heroImage}
                                            alt={currentSlide.title}
                                            fill
                                            priority
                                            className="object-contain object-bottom animate-float drop-shadow-2xl"
                                            sizes="50vw"
                                            onError={(e) => {
                                                const target = e.target as HTMLImageElement;
                                                target.style.display = "none";
                                            }}
                                        />
                                    ) : isValidImageUrl(currentSlide.image) ? (
                                        /* Fallback to background image */
                                        <Image
                                            src={currentSlide.image}
                                            alt={currentSlide.title}
                                            fill
                                            priority
                                            className="object-contain object-bottom"
                                            sizes="50vw"
                                            onError={(e) => {
                                                const target = e.target as HTMLImageElement;
                                                target.style.display = "none";
                                            }}
                                        />
                                    ) : null}
                                </div>
                            </motion.div>
                        </div>
                    </div>
                </motion.div>
            </AnimatePresence>

            {/* ===== NAVIGATION ARROWS (Hidden on Mobile) ===== */}
            <div className="hidden lg:flex absolute inset-y-0 left-0 right-0 items-center justify-between px-8 pointer-events-none">
                <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={() => paginate(-1)}
                    className={cn(
                        "pointer-events-auto",
                        "p-3 rounded-full",
                        "bg-white/80 backdrop-blur-sm",
                        "border border-white/50",
                        "shadow-lg",
                        "text-[var(--color-charcoal)]",
                        "hover:bg-white transition-colors",
                        "focus:outline-none focus:ring-2 focus:ring-[var(--color-sage)] focus:ring-offset-2"
                    )}
                    aria-label="Slide trước"
                >
                    <ChevronLeft className="h-6 w-6" />
                </motion.button>

                <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={() => paginate(1)}
                    className={cn(
                        "pointer-events-auto",
                        "p-3 rounded-full",
                        "bg-white/80 backdrop-blur-sm",
                        "border border-white/50",
                        "shadow-lg",
                        "text-[var(--color-charcoal)]",
                        "hover:bg-white transition-colors",
                        "focus:outline-none focus:ring-2 focus:ring-[var(--color-sage)] focus:ring-offset-2"
                    )}
                    aria-label="Slide tiếp theo"
                >
                    <ChevronRight className="h-6 w-6" />
                </motion.button>
            </div>

            {/* ===== DOTS NAVIGATION (Smaller & Subtle) ===== */}
            <div className="absolute bottom-4 lg:bottom-8 left-1/2 -translate-x-1/2 flex items-center gap-1.5 lg:gap-2">
                {slides.map((slide, index) => (
                    <button
                        key={slide.id}
                        onClick={() => goToSlide(index)}
                        className={cn(
                            "relative rounded-full transition-all duration-300",
                            "focus:outline-none",
                            index === currentIndex
                                ? "w-6 lg:w-8 h-1.5 lg:h-2 bg-white lg:bg-[var(--color-sage)]"
                                : "w-1.5 lg:w-2 h-1.5 lg:h-2 bg-white/50 lg:bg-[var(--color-charcoal)]/30 hover:bg-white/80"
                        )}
                        aria-label={`Đi đến slide ${index + 1}`}
                        aria-current={index === currentIndex ? "true" : undefined}
                    >
                        {/* Progress indicator for current slide */}
                        {index === currentIndex && isAutoPlaying && !isHovering && (
                            <motion.div
                                className="absolute inset-0 rounded-full bg-white/30 lg:bg-[var(--color-charcoal)]/20"
                                initial={{ scaleX: 0, originX: 0 }}
                                animate={{ scaleX: 1 }}
                                transition={{ duration: autoPlayInterval / 1000, ease: "linear" }}
                                key={`progress-${currentIndex}`}
                            />
                        )}
                    </button>
                ))}
            </div>

            {/* ===== PAUSE/PLAY INDICATOR (Hidden on Mobile) ===== */}
            <button
                onClick={() => setIsAutoPlaying(!isAutoPlaying)}
                className={cn(
                    "hidden lg:block absolute bottom-8 right-8",
                    "p-2 rounded-full",
                    "bg-white/60 backdrop-blur-sm",
                    "text-[var(--color-charcoal)]",
                    "hover:bg-white/80 transition-colors",
                    "text-xs font-medium"
                )}
                aria-label={isAutoPlaying ? "Tạm dừng" : "Tiếp tục"}
            >
                {isAutoPlaying ? "⏸" : "▶"}
            </button>
        </section>
    );
}
