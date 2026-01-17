import { getCategoriesWithCount } from "@/lib/actions/categories";
import Image from "next/image";

/* ================================
   CATEGORIES GRID SECTION (Server Component)
   Displays category cards with product count from database
   ================================ */

interface CategoriesGridProps {
    title?: string;
    subtitle?: string;
}

export default async function CategoriesGrid({
    title = "Khám phá theo nhu cầu",
    subtitle = "Danh mục",
}: CategoriesGridProps) {
    // Fetch categories with product count from database
    const categories = await getCategoriesWithCount();

    return (
        <section className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-7xl">
                <div className="text-center mb-12">
                    <p className="text-sm font-medium uppercase tracking-widest text-[var(--color-sage)] mb-2">
                        {subtitle}
                    </p>
                    <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[var(--color-charcoal)]">
                        {title}
                    </h2>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
                    {categories.map((category) => (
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
