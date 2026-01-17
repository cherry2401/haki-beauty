"use client";

import { useState } from "react";
import { ProductFilters, MobileFilterSheet } from "@/components/shop/ProductFilters";
import { ProductGrid } from "@/components/shop/ProductGrid";
import { Product } from "@/components/product/ProductCard";

/* ================================
   PRODUCT LISTING CLIENT
   Combines filters sidebar and product grid
   ================================ */

interface Category {
    id: string;
    name: string;
    slug: string;
    productCount?: number;
}

interface Brand {
    id: string;
    name: string;
    slug: string;
}

interface FilteredProductsResult {
    products: Product[];
    total: number;
    page: number;
    totalPages: number;
    hasNext: boolean;
    hasPrev: boolean;
}

interface ProductListingClientProps {
    categories: Category[];
    brands: Brand[];
    priceRange: { min: number; max: number };
    productsResult: FilteredProductsResult;
    wishlistIds?: string[];
}

export default function ProductListingClient({
    categories,
    brands,
    priceRange,
    productsResult,
    wishlistIds = [],
}: ProductListingClientProps) {
    const [isMobileFilterOpen, setIsMobileFilterOpen] = useState(false);

    // Transform to expected format
    const filterCategories = categories.map(cat => ({
        id: cat.id,
        name: cat.name,
        slug: cat.slug,
        productCount: (cat as any).productCount,
    }));

    const filterBrands = brands.map(brand => ({
        id: brand.id,
        name: brand.name,
        slug: brand.slug,
    }));

    return (
        <div className="flex flex-col lg:flex-row gap-8">
            {/* Desktop Sidebar */}
            <aside className="hidden lg:block w-64 flex-shrink-0">
                <div className="sticky top-24 bg-white rounded-2xl p-6 shadow-sm">
                    <ProductFilters
                        categories={filterCategories}
                        brands={filterBrands}
                        priceRange={priceRange}
                    />
                </div>
            </aside>

            {/* Main Content */}
            <div className="flex-1">
                <ProductGrid
                    products={productsResult.products}
                    total={productsResult.total}
                    page={productsResult.page}
                    totalPages={productsResult.totalPages}
                    hasNext={productsResult.hasNext}
                    hasPrev={productsResult.hasPrev}
                    onOpenFilter={() => setIsMobileFilterOpen(true)}
                    wishlistIds={wishlistIds}
                />
            </div>

            {/* Mobile Filter Sheet */}
            <MobileFilterSheet
                isOpen={isMobileFilterOpen}
                onClose={() => setIsMobileFilterOpen(false)}
                categories={filterCategories}
                brands={filterBrands}
                priceRange={priceRange}
            />
        </div>
    );
}
