"use client";

import Image from "next/image";

/* ================================
   CATEGORIES GRID CLIENT COMPONENT
   Receives categories props and renders grid
   ================================ */

interface Category {
    id: string;
    name: string;
    slug: string;
    image: string;
    icon: string;
    productCount: number;
}

interface CategoriesGridClientProps {
    title?: string;
    subtitle?: string;
    categories?: Category[];
    columns?: number;
}

// Default categories when loading or no data
const defaultCategories: Category[] = [
    { id: "1", name: "Chăm sóc da", slug: "cham-soc-da", image: "", icon: "🧴", productCount: 0 },
    { id: "2", name: "Trang điểm", slug: "trang-diem", image: "", icon: "💄", productCount: 0 },
    { id: "3", name: "Chăm sóc tóc", slug: "cham-soc-toc", image: "", icon: "💇‍♀️", productCount: 0 },
    { id: "4", name: "Nước hoa", slug: "nuoc-hoa", image: "", icon: "🌸", productCount: 0 },
    { id: "5", name: "Chống nắng", slug: "chong-nang", image: "", icon: "☀️", productCount: 0 },
    { id: "6", name: "Chăm sóc cơ thể", slug: "cham-soc-co-the", image: "", icon: "🛁", productCount: 0 },
];

// Get grid columns class based on number (desktop only)
const getColumnsClass = (cols: number) => {
    switch (cols) {
        case 2: return "md:grid-cols-2";
        case 3: return "md:grid-cols-3";
        case 4: return "md:grid-cols-4";
        case 5: return "md:grid-cols-5";
        default: return "md:grid-cols-4";
    }
};

export default function CategoriesGridClient({
    title = "Khám phá theo nhu cầu",
    subtitle = "Danh mục",
    categories = defaultCategories,
    columns = 4,
}: CategoriesGridClientProps) {
    // Limit categories to specified columns count
    const displayCategories = categories.slice(0, columns);

    return (
        <section className="py-8 sm:py-16 px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-7xl">
                <div className="text-center mb-6 sm:mb-12">
                    <p className="text-xs sm:text-sm font-medium uppercase tracking-widest text-[var(--color-sage)] mb-1 sm:mb-2">
                        {subtitle}
                    </p>
                    <h2 className="font-serif text-2xl sm:text-4xl font-semibold text-[var(--color-charcoal)]">
                        {title}
                    </h2>
                </div>

                {/* Mobile: 4 columns grid, centered */}
                <div className="grid md:hidden grid-cols-4 gap-2 max-w-sm mx-auto">
                    {displayCategories.map((category) => (
                        <a
                            key={category.id}
                            href={`/danh-muc/${category.slug}`}
                            className="flex flex-col items-center text-center"
                        >
                            <div className="w-[72px] h-[72px] rounded-2xl bg-gradient-to-br from-[var(--color-soft-gray)] to-[var(--color-warm-gray)] flex items-center justify-center mb-2 hover:shadow-md transition-shadow">
                                <span className="text-3xl">{category.icon}</span>
                            </div>
                            <h3 className="text-[11px] font-medium text-[var(--color-charcoal)] leading-tight px-1">
                                {category.name}
                            </h3>
                        </a>
                    ))}
                </div>

                {/* Desktop: Grid layout */}
                <div className={`hidden md:grid ${getColumnsClass(columns)} gap-6`}>
                    {displayCategories.map((category) => (
                        <a
                            key={category.id}
                            href={`/danh-muc/${category.slug}`}
                            className="group relative aspect-square rounded-2xl bg-gradient-to-br from-[var(--color-soft-gray)] to-[var(--color-warm-gray)] overflow-hidden hover:shadow-xl transition-all duration-300"
                        >
                            {/* Background image if exists */}
                            {category.image && (
                                <Image
                                    src={category.image}
                                    alt={category.name}
                                    fill
                                    className="object-cover opacity-20 group-hover:opacity-30 transition-opacity"
                                />
                            )}

                            <div className="absolute inset-0 flex flex-col items-center justify-center p-4 text-center">
                                <span className="text-5xl mb-3 group-hover:scale-110 transition-transform">
                                    {category.icon}
                                </span>
                                <h3 className="font-serif text-lg font-semibold text-[var(--color-charcoal)]">
                                    {category.name}
                                </h3>
                                <p className="text-sm text-[var(--color-stone)]">
                                    {category.productCount} sản phẩm
                                </p>
                            </div>
                        </a>
                    ))}
                </div>
            </div>
        </section>
    );
}


