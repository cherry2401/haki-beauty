"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useProductFilter } from "@/hooks/useProductFilter";
import { X, SlidersHorizontal, ChevronDown, ChevronUp } from "lucide-react";
import { cn } from "@/lib/cn";

/* ================================
   PRODUCT FILTERS COMPONENT
   Sidebar with category, price, brand filters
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

interface ProductFiltersProps {
    categories: Category[];
    brands: Brand[];
    priceRange: { min: number; max: number };
}

export function ProductFilters({ categories, brands, priceRange }: ProductFiltersProps) {
    const { filters, setFilter, setPriceRange, toggleBrand, isBrandSelected, resetFilters } = useProductFilter();

    // Local state for price inputs (for debounce)
    const [localMinPrice, setLocalMinPrice] = useState<string>(filters.minPrice?.toString() || "");
    const [localMaxPrice, setLocalMaxPrice] = useState<string>(filters.maxPrice?.toString() || "");

    // Collapsible sections
    const [openSections, setOpenSections] = useState({
        category: true,
        price: true,
        brand: true,
    });

    const toggleSection = (section: keyof typeof openSections) => {
        setOpenSections(prev => ({ ...prev, [section]: !prev[section] }));
    };

    // Sync local price with URL params
    useEffect(() => {
        setLocalMinPrice(filters.minPrice?.toString() || "");
        setLocalMaxPrice(filters.maxPrice?.toString() || "");
    }, [filters.minPrice, filters.maxPrice]);

    // Handle price change with debounce
    const handlePriceChange = (type: "min" | "max", value: string) => {
        if (type === "min") {
            setLocalMinPrice(value);
        } else {
            setLocalMaxPrice(value);
        }

        const minVal = type === "min" ? (value ? Number(value) : undefined) : (localMinPrice ? Number(localMinPrice) : undefined);
        const maxVal = type === "max" ? (value ? Number(value) : undefined) : (localMaxPrice ? Number(localMaxPrice) : undefined);

        setPriceRange(minVal, maxVal, 500);
    };

    // Check if any filter is active
    const hasActiveFilters = filters.category || filters.brand || filters.minPrice || filters.maxPrice;

    return (
        <div className="space-y-6">
            {/* Reset Filters */}
            {hasActiveFilters && (
                <button
                    onClick={resetFilters}
                    className="flex items-center gap-2 text-sm text-[var(--color-rose)] hover:underline"
                >
                    <X className="w-4 h-4" />
                    Xóa bộ lọc
                </button>
            )}

            {/* Category Section */}
            <div className="border-b pb-4">
                <button
                    onClick={() => toggleSection("category")}
                    className="flex items-center justify-between w-full py-2 font-semibold text-[var(--color-charcoal)]"
                >
                    <span>Danh mục</span>
                    {openSections.category ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                </button>

                {openSections.category && (
                    <ul className="mt-2 space-y-1">
                        <li>
                            <button
                                onClick={() => setFilter("category", undefined)}
                                className={cn(
                                    "w-full text-left px-3 py-2 rounded-lg text-sm transition-colors",
                                    !filters.category
                                        ? "bg-[var(--color-sage)] text-white font-medium"
                                        : "text-gray-600 hover:bg-gray-100"
                                )}
                            >
                                Tất cả
                            </button>
                        </li>
                        {categories.map(cat => (
                            <li key={cat.id}>
                                <button
                                    onClick={() => setFilter("category", cat.slug)}
                                    className={cn(
                                        "w-full text-left px-3 py-2 rounded-lg text-sm transition-colors",
                                        filters.category === cat.slug
                                            ? "bg-[var(--color-sage)] text-white font-medium"
                                            : "text-gray-600 hover:bg-gray-100"
                                    )}
                                >
                                    {cat.name}
                                    {cat.productCount !== undefined && (
                                        <span className="text-xs opacity-70 ml-2">({cat.productCount})</span>
                                    )}
                                </button>
                            </li>
                        ))}
                    </ul>
                )}
            </div>

            {/* Price Section */}
            <div className="border-b pb-4">
                <button
                    onClick={() => toggleSection("price")}
                    className="flex items-center justify-between w-full py-2 font-semibold text-[var(--color-charcoal)]"
                >
                    <span>Khoảng giá</span>
                    {openSections.price ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                </button>

                {openSections.price && (
                    <div className="mt-3 space-y-3">
                        <div className="flex gap-2 items-center">
                            <input
                                type="number"
                                value={localMinPrice}
                                onChange={(e) => handlePriceChange("min", e.target.value)}
                                placeholder={priceRange.min.toLocaleString()}
                                className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[var(--color-sage)]"
                            />
                            <span className="text-gray-400">—</span>
                            <input
                                type="number"
                                value={localMaxPrice}
                                onChange={(e) => handlePriceChange("max", e.target.value)}
                                placeholder={priceRange.max.toLocaleString()}
                                className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[var(--color-sage)]"
                            />
                        </div>
                        <p className="text-xs text-gray-500">
                            Từ {priceRange.min.toLocaleString()}đ đến {priceRange.max.toLocaleString()}đ
                        </p>
                    </div>
                )}
            </div>

            {/* Brand Section */}
            <div className="pb-4">
                <button
                    onClick={() => toggleSection("brand")}
                    className="flex items-center justify-between w-full py-2 font-semibold text-[var(--color-charcoal)]"
                >
                    <span>Thương hiệu</span>
                    {openSections.brand ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                </button>

                {openSections.brand && (
                    <ul className="mt-2 space-y-2">
                        {brands.map(brand => (
                            <li key={brand.id}>
                                <label className="flex items-center gap-3 cursor-pointer group">
                                    <input
                                        type="checkbox"
                                        checked={isBrandSelected(brand.slug)}
                                        onChange={() => toggleBrand(brand.slug)}
                                        className="w-4 h-4 rounded border-gray-300 text-[var(--color-sage)] focus:ring-[var(--color-sage)]"
                                    />
                                    <span className="text-sm text-gray-600 group-hover:text-[var(--color-charcoal)]">
                                        {brand.name}
                                    </span>
                                </label>
                            </li>
                        ))}
                    </ul>
                )}
            </div>
        </div>
    );
}

/* ================================
   MOBILE FILTER SHEET
   Drawer for mobile filter UI
   ================================ */

interface MobileFilterSheetProps extends ProductFiltersProps {
    isOpen: boolean;
    onClose: () => void;
}

export function MobileFilterSheet({ isOpen, onClose, ...filterProps }: MobileFilterSheetProps) {
    // Prevent body scroll when open
    useEffect(() => {
        if (isOpen) {
            document.body.style.overflow = "hidden";
        } else {
            document.body.style.overflow = "";
        }
        return () => {
            document.body.style.overflow = "";
        };
    }, [isOpen]);

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-50 md:hidden">
            {/* Backdrop */}
            <div
                className="absolute inset-0 bg-black/50"
                onClick={onClose}
            />

            {/* Sheet */}
            <div className="absolute inset-y-0 left-0 w-4/5 max-w-sm bg-white shadow-xl overflow-y-auto">
                {/* Header */}
                <div className="sticky top-0 bg-white border-b px-4 py-3 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                        <SlidersHorizontal className="w-5 h-5 text-[var(--color-sage)]" />
                        <h2 className="font-semibold text-lg">Bộ lọc</h2>
                    </div>
                    <button
                        onClick={onClose}
                        className="p-2 hover:bg-gray-100 rounded-lg"
                    >
                        <X className="w-5 h-5" />
                    </button>
                </div>

                {/* Filters */}
                <div className="p-4">
                    <ProductFilters {...filterProps} />
                </div>

                {/* Apply Button */}
                <div className="sticky bottom-0 bg-white border-t p-4">
                    <button
                        onClick={onClose}
                        className="w-full py-3 bg-[var(--color-sage)] text-white font-medium rounded-xl hover:bg-[var(--color-sage)]/90 transition-colors"
                    >
                        Áp dụng
                    </button>
                </div>
            </div>
        </div>
    );
}
