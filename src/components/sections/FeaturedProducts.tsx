import { getFeaturedProducts, Product as DBProduct } from "@/lib/actions/products";
import FeaturedProductsClient from "./FeaturedProductsClient";

/* ================================
   FEATURED PRODUCTS SECTION (Server Component)
   Fetches products from database and passes to client component
   ================================ */

interface FeaturedProductsProps {
    title?: string;
    subtitle?: string;
    limit?: number;
    viewAllLink?: string;
    viewAllText?: string;
}

export default async function FeaturedProducts({
    title = "Nổi bật nhất",
    subtitle = "Sản phẩm",
    limit = 8,
    viewAllLink = "/san-pham",
    viewAllText = "Xem tất cả",
}: FeaturedProductsProps) {
    // Fetch products from database
    const dbProducts = await getFeaturedProducts(limit);

    // Transform to ProductCard format
    const products = dbProducts.map(p => ({
        id: p.id,
        name: p.name,
        slug: p.slug,
        brand: p.brand,
        price: p.salePrice || p.price,
        originalPrice: p.salePrice ? p.price : undefined,
        image: p.image,
        hoverImage: p.hoverImage,
        rating: p.rating || 0,
        reviewCount: p.reviewCount || 0,
        badges: [
            ...(p.isFeatured ? ["best-seller"] : []),
            ...(p.salePrice ? ["sale"] : []),
        ] as ("best-seller" | "new" | "sale" | "limited")[],
        discountPercent: p.salePrice ? Math.round(((p.price - p.salePrice) / p.price) * 100) : undefined,
        inStock: p.stock > 0,
    }));

    return (
        <FeaturedProductsClient
            title={title}
            subtitle={subtitle}
            products={products}
            viewAllLink={viewAllLink}
            viewAllText={viewAllText}
        />
    );
}

