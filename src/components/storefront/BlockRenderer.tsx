"use client";

import React from "react";
import { Product } from "@/components/product/ProductCard";

/* ================================
   IMPORT ALL SECTION COMPONENTS
   NOTE: BlockRenderer is a client component, so we import
   the Client versions for data-driven components
   ================================ */

import HeroBanner from "@/components/sections/HeroBanner";
import BrandCarouselClient from "@/components/sections/BrandCarouselClient";
import PromoBanner from "@/components/sections/PromoBanner";
import PromotionalProductsClient from "@/components/sections/PromotionalProductsClient";
import ServiceFeaturesBar from "@/components/sections/ServiceFeaturesBar";
import FeaturedProductsClient from "@/components/sections/FeaturedProductsClient";
import CategoriesGridClient from "@/components/sections/CategoriesGridClient";

/* ================================
   TYPES
   ================================ */

export interface BlockConfig {
    id: string;
    type: string;
    props?: Record<string, any>;
}

interface Brand {
    id: string;
    name: string;
    slug: string;
    logo: string;
}

interface Category {
    id: string;
    name: string;
    slug: string;
    image: string;
    icon: string;
    productCount: number;
}

export interface InitialData {
    featuredProducts?: any[];
    promotionalProducts?: any[];
    brands?: Brand[];
    categories?: Category[];
}

/* ================================
   BLOCK COMPONENT REGISTRY
   Maps block types to real components
   ================================ */

const BLOCK_COMPONENTS: Record<string, React.ComponentType<any>> = {
    // Hero & Banner
    HERO_BANNER: HeroBanner,
    PROMO_BANNER: PromoBanner,

    // Brand
    BRAND_CAROUSEL: BrandCarouselClient,

    // Products
    FEATURED_PRODUCTS: FeaturedProductsClient,
    PROMOTIONAL_PRODUCTS: PromotionalProductsClient,

    // Features & Categories
    SERVICE_FEATURES: ServiceFeaturesBar,
    CATEGORY_GRID: CategoriesGridClient,
};

/* ================================
   BLOCK RENDERER COMPONENT
   ================================ */

interface BlockRendererProps {
    blocks: BlockConfig[];
    className?: string;
    initialData?: InitialData;
}

export function BlockRenderer({ blocks, className, initialData }: BlockRendererProps) {
    if (!blocks || blocks.length === 0) {
        return null;
    }

    // Get data props for a specific block type from initialData
    const getDataProps = (blockType: string) => {
        switch (blockType) {
            case "FEATURED_PRODUCTS":
                return initialData?.featuredProducts
                    ? { products: initialData.featuredProducts }
                    : {};
            case "PROMOTIONAL_PRODUCTS":
                return initialData?.promotionalProducts
                    ? { products: initialData.promotionalProducts }
                    : {};
            case "BRAND_CAROUSEL":
                return initialData?.brands
                    ? { brands: initialData.brands }
                    : {};
            case "CATEGORY_GRID":
                return initialData?.categories
                    ? { categories: initialData.categories }
                    : {};
            default:
                return {};
        }
    };

    return (
        <div className={className}>
            {blocks.map((block) => {
                const Component = BLOCK_COMPONENTS[block.type];

                if (!Component) {
                    // Unknown block type - skip silently in production
                    console.warn(`Unknown block type: ${block.type}`);
                    return null;
                }

                // Merge: initialData props first, then block config props (so config overrides)
                const dataProps = getDataProps(block.type);
                const mergedProps = { ...dataProps, ...(block.props || {}) };

                // Render the real component with merged props
                return <Component key={block.id} {...mergedProps} />;
            })}
        </div>
    );
}

/* ================================
   EXPORTS
   ================================ */

export default BlockRenderer;
export { BLOCK_COMPONENTS };

