"use client";

import { motion } from "framer-motion";
import Image from "next/image";

/* ================================
   BRAND CAROUSEL CLIENT COMPONENT
   Handles animation and display
   ================================ */

interface Brand {
    id: string;
    name: string;
    slug: string;
    logo: string;
}

// Default brands when no data is passed
const defaultBrands: Brand[] = [
    { id: "1", name: "La Roche-Posay", slug: "la-roche-posay", logo: "" },
    { id: "2", name: "CeraVe", slug: "cerave", logo: "" },
    { id: "3", name: "The Ordinary", slug: "the-ordinary", logo: "" },
    { id: "4", name: "Bioderma", slug: "bioderma", logo: "" },
    { id: "5", name: "Vichy", slug: "vichy", logo: "" },
    { id: "6", name: "Innisfree", slug: "innisfree", logo: "" },
];

interface BrandCarouselClientProps {
    brands?: Brand[];
}

export default function BrandCarouselClient({ brands }: BrandCarouselClientProps) {
    // Ensure brands is always an array
    const safeBrands = brands && Array.isArray(brands) ? brands : defaultBrands;

    // Double the brands for seamless infinite scroll
    const duplicatedBrands = [...safeBrands, ...safeBrands];

    return (
        <section className="py-12 bg-[var(--color-soft-gray)] overflow-hidden">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 mb-8">
                <h2 className="font-serif text-2xl md:text-3xl font-semibold text-[var(--color-charcoal)] text-center">
                    Thương hiệu uy tín
                </h2>
                <p className="text-center text-[var(--color-stone)] mt-2">
                    Phân phối chính hãng từ các thương hiệu hàng đầu thế giới
                </p>
            </div>

            {/* Marquee Container */}
            <div className="relative">
                <motion.div
                    className="flex gap-12"
                    animate={{
                        x: [0, -50 * safeBrands.length * 8],
                    }}
                    transition={{
                        x: {
                            repeat: Infinity,
                            repeatType: "loop",
                            duration: 30,
                            ease: "linear",
                        },
                    }}
                >
                    {duplicatedBrands.map((brand, index) => (
                        <div
                            key={`${brand.id}-${index}`}
                            className="flex-shrink-0 w-32 h-16 flex items-center justify-center group cursor-pointer"
                        >
                            {brand.logo ? (
                                <div className="relative w-24 h-12 grayscale opacity-60 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-300">
                                    <Image
                                        src={brand.logo}
                                        alt={brand.name}
                                        fill
                                        className="object-contain"
                                    />
                                </div>
                            ) : (
                                <div className="grayscale opacity-60 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-300">
                                    <span className="text-lg font-medium text-[var(--color-charcoal)] whitespace-nowrap">
                                        {brand.name}
                                    </span>
                                </div>
                            )}
                        </div>
                    ))}
                </motion.div>

                {/* Gradient overlays for smooth edges */}
                <div className="absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-[var(--color-soft-gray)] to-transparent pointer-events-none" />
                <div className="absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-[var(--color-soft-gray)] to-transparent pointer-events-none" />
            </div>
        </section>
    );
}
