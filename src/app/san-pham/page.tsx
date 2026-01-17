import { Suspense } from "react";
import { getFilteredProducts, FilterParams } from "@/lib/actions/products";
import { getCategories } from "@/lib/actions/categories";
import { getBrands } from "@/lib/actions/brands";
import { getWishlistIds } from "@/actions/wishlist";
import ProductListingClient from "./ProductListingClient";
import { ProductGridSkeleton } from "@/components/shop/ProductGrid";

/* ================================
   SHOP PAGE - SERVER COMPONENT
   Reads searchParams and fetches filtered products
   ================================ */

interface ShopPageProps {
    searchParams: Promise<{
        category?: string;
        brand?: string;
        minPrice?: string;
        maxPrice?: string;
        sort?: string;
        page?: string;
    }>;
}

export const metadata = {
    title: "Danh sách sản phẩm | HaKi Beauty",
    description: "Khám phá bộ sưu tập mỹ phẩm cao cấp chính hãng với giá tốt nhất",
};

export default async function ShopPage({ searchParams }: ShopPageProps) {
    // Await searchParams (Next.js 15+)
    const params = await searchParams;

    // Build filter params
    const filterParams: FilterParams = {
        category: params.category,
        brand: params.brand,
        minPrice: params.minPrice ? Number(params.minPrice) : undefined,
        maxPrice: params.maxPrice ? Number(params.maxPrice) : undefined,
        sort: params.sort as FilterParams["sort"],
        page: params.page ? Number(params.page) : 1,
        limit: 12,
    };

    // Fetch data in parallel
    const [productsResult, categories, brands, wishlistIds] = await Promise.all([
        getFilteredProducts(filterParams),
        getCategories(),
        getBrands(),
        getWishlistIds(),
    ]);

    // Calculate price range from all products
    const priceRange = { min: 0, max: 5000000 };

    return (
        <div className="min-h-screen bg-[var(--color-off-white)]">
            {/* Header */}
            <div className="bg-[var(--color-soft-gray)] py-8 px-4">
                <div className="max-w-7xl mx-auto">
                    <h1 className="font-serif text-3xl sm:text-4xl font-semibold text-[var(--color-charcoal)]">
                        Sản phẩm
                    </h1>
                    <p className="text-[var(--color-stone)] mt-2">
                        Khám phá bộ sưu tập mỹ phẩm cao cấp
                    </p>
                </div>
            </div>

            {/* Main Content */}
            <div className="max-w-7xl mx-auto px-4 py-8">
                <Suspense fallback={<ProductGridSkeleton />}>
                    <ProductListingClient
                        categories={categories}
                        brands={brands}
                        priceRange={priceRange}
                        productsResult={productsResult}
                        wishlistIds={wishlistIds}
                    />
                </Suspense>
            </div>
        </div>
    );
}
