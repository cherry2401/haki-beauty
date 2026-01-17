import { getPromotionalProducts } from "@/lib/actions/products";
import PromotionalProductsClient from "./PromotionalProductsClient";

/* ================================
   PROMOTIONAL PRODUCTS SECTION (Server Component)
   Fetches promotional products from database
   ================================ */

interface PromotionalProductsProps {
    limit?: number;
}

export default async function PromotionalProducts({
    limit = 8,
}: PromotionalProductsProps) {
    // Fetch promotional products from database
    const dbProducts = await getPromotionalProducts(limit);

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
        badges: ["sale"] as ("best-seller" | "new" | "sale" | "limited")[],
        discountPercent: p.salePrice ? Math.round(((p.price - p.salePrice) / p.price) * 100) : undefined,
        inStock: p.stock > 0,
    }));

    return <PromotionalProductsClient products={products} />;
}
