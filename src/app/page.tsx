import BlockRenderer from "@/components/storefront/BlockRenderer";
import { getPageConfig } from "@/lib/actions/storefront";
import { getFeaturedProducts, getPromotionalProducts } from "@/lib/actions/products";
import { getBrands } from "@/lib/actions/brands";
import { getCategoriesWithCount } from "@/lib/actions/categories";

/* ================================
   HOME PAGE (Server Component)
   Loads blocks from server action
   Pre-fetches data for all sections
   ================================ */

export default async function Home() {
  // Load blocks config from file storage
  const blocks = await getPageConfig();

  // Pre-fetch all data for sections at server level
  const [featuredProducts, promotionalProducts, brands, categories] = await Promise.all([
    getFeaturedProducts(8),
    getPromotionalProducts(8),
    getBrands(),
    getCategoriesWithCount(),
  ]);

  // Bundle all data to pass to client component
  const initialData = {
    featuredProducts,
    promotionalProducts,
    brands,
    categories,
  };

  return (
    <div className="min-h-screen bg-[var(--color-off-white)]">
      <BlockRenderer blocks={blocks} initialData={initialData} />
    </div>
  );
}

