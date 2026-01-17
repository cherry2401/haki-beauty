import { getBrands } from "@/lib/actions/brands";
import BrandCarouselClient from "./BrandCarouselClient";

/* ================================
   BRAND CAROUSEL SECTION (Server Component)
   Fetches brands from database
   ================================ */

export default async function BrandCarousel() {
    // Fetch brands from database
    const brands = await getBrands();

    return <BrandCarouselClient brands={brands} />;
}
