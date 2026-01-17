"use client";

import { useState } from "react";
import { useProductFilter } from "@/hooks/useProductFilter";
import ProductCard, { Product } from "@/components/product/ProductCard";
import { ChevronDown, ChevronLeft, ChevronRight, SlidersHorizontal, LayoutGrid, List } from "lucide-react";
import { cn } from "@/lib/cn";

/* ================================
   PRODUCT GRID COMPONENT
   Displays products with sort, view toggle, pagination
   ================================ */

interface ProductGridProps {
    products: Product[];
    total: number;
    page: number;
    totalPages: number;
    hasNext: boolean;
    hasPrev: boolean;
    onOpenFilter?: () => void;
    wishlistIds?: string[];
}

const SORT_OPTIONS = [
    { value: "", label: "Mặc định" },
    { value: "newest", label: "Mới nhất" },
    { value: "popular", label: "Phổ biến nhất" },
    { value: "price_asc", label: "Giá tăng dần" },
    { value: "price_desc", label: "Giá giảm dần" },
];

export function ProductGrid({
    products,
    total,
    page,
    totalPages,
    hasNext,
    hasPrev,
    onOpenFilter,
    wishlistIds = [],
}: ProductGridProps) {
    const { filters, setFilter, setPage } = useProductFilter();
    const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
    const [sortOpen, setSortOpen] = useState(false);

    const currentSort = SORT_OPTIONS.find(o => o.value === (filters.sort || "")) || SORT_OPTIONS[0];

    return (
        <div className="space-y-4">
            {/* Top Bar */}
            <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b">
                {/* Left: Count & Mobile Filter Button */}
                <div className="flex items-center gap-3">
                    {/* Mobile Filter Button */}
                    <button
                        onClick={onOpenFilter}
                        className="md:hidden flex items-center gap-2 px-4 py-2 border border-gray-200 rounded-xl text-sm font-medium hover:bg-gray-50 transition-colors"
                    >
                        <SlidersHorizontal className="w-4 h-4" />
                        Bộ lọc
                    </button>

                    <p className="text-sm text-gray-600">
                        Hiển thị <span className="font-medium text-[var(--color-charcoal)]">{total}</span> sản phẩm
                    </p>
                </div>

                {/* Right: Sort & View Toggle */}
                <div className="flex items-center gap-3">
                    {/* Sort Dropdown */}
                    <div className="relative">
                        <button
                            onClick={() => setSortOpen(!sortOpen)}
                            className="flex items-center gap-2 px-4 py-2 border border-gray-200 rounded-xl text-sm font-medium hover:bg-gray-50 transition-colors"
                        >
                            <span>{currentSort.label}</span>
                            <ChevronDown className={cn("w-4 h-4 transition-transform", sortOpen && "rotate-180")} />
                        </button>

                        {sortOpen && (
                            <>
                                <div
                                    className="fixed inset-0 z-10"
                                    onClick={() => setSortOpen(false)}
                                />
                                <div className="absolute right-0 top-full mt-2 w-48 bg-white border border-gray-200 rounded-xl shadow-lg z-20 py-1 overflow-hidden">
                                    {SORT_OPTIONS.map(option => (
                                        <button
                                            key={option.value}
                                            onClick={() => {
                                                setFilter("sort", option.value || undefined);
                                                setSortOpen(false);
                                            }}
                                            className={cn(
                                                "w-full px-4 py-2 text-left text-sm transition-colors",
                                                filters.sort === option.value || (!filters.sort && !option.value)
                                                    ? "bg-[var(--color-sage)]/10 text-[var(--color-sage)] font-medium"
                                                    : "text-gray-600 hover:bg-gray-50"
                                            )}
                                        >
                                            {option.label}
                                        </button>
                                    ))}
                                </div>
                            </>
                        )}
                    </div>

                    {/* View Toggle (Desktop only) */}
                    <div className="hidden sm:flex border border-gray-200 rounded-xl overflow-hidden">
                        <button
                            onClick={() => setViewMode("grid")}
                            className={cn(
                                "p-2 transition-colors",
                                viewMode === "grid" ? "bg-[var(--color-sage)] text-white" : "text-gray-500 hover:bg-gray-50"
                            )}
                        >
                            <LayoutGrid className="w-4 h-4" />
                        </button>
                        <button
                            onClick={() => setViewMode("list")}
                            className={cn(
                                "p-2 transition-colors",
                                viewMode === "list" ? "bg-[var(--color-sage)] text-white" : "text-gray-500 hover:bg-gray-50"
                            )}
                        >
                            <List className="w-4 h-4" />
                        </button>
                    </div>
                </div>
            </div>

            {/* Product Grid */}
            {products.length > 0 ? (
                <div className={cn(
                    "grid gap-4 sm:gap-6",
                    viewMode === "grid"
                        ? "grid-cols-2 sm:grid-cols-3 lg:grid-cols-4"
                        : "grid-cols-1"
                )}>
                    {products.map(product => (
                        <ProductCard
                            key={product.id}
                            product={product}
                            isLiked={wishlistIds.includes(product.id)}
                        />
                    ))}
                </div>
            ) : (
                <div className="py-16 text-center">
                    <p className="text-gray-500">Không tìm thấy sản phẩm phù hợp</p>
                    <p className="text-sm text-gray-400 mt-1">Thử thay đổi bộ lọc để tìm kiếm</p>
                </div>
            )}

            {/* Pagination */}
            {totalPages > 1 && (
                <div className="flex items-center justify-center gap-2 pt-8">
                    <button
                        onClick={() => setPage(page - 1)}
                        disabled={!hasPrev}
                        className={cn(
                            "p-2 rounded-lg border transition-colors",
                            hasPrev
                                ? "border-gray-200 hover:bg-gray-50 text-gray-600"
                                : "border-gray-100 text-gray-300 cursor-not-allowed"
                        )}
                    >
                        <ChevronLeft className="w-5 h-5" />
                    </button>

                    {/* Page Numbers */}
                    {Array.from({ length: totalPages }, (_, i) => i + 1)
                        .filter(p => p === 1 || p === totalPages || Math.abs(p - page) <= 1)
                        .map((p, idx, arr) => {
                            // Add ellipsis
                            const showEllipsisBefore = idx > 0 && arr[idx - 1] !== p - 1;

                            return (
                                <span key={p} className="flex items-center gap-2">
                                    {showEllipsisBefore && <span className="text-gray-400">...</span>}
                                    <button
                                        onClick={() => setPage(p)}
                                        className={cn(
                                            "w-10 h-10 rounded-lg font-medium transition-colors",
                                            p === page
                                                ? "bg-[var(--color-sage)] text-white"
                                                : "border border-gray-200 text-gray-600 hover:bg-gray-50"
                                        )}
                                    >
                                        {p}
                                    </button>
                                </span>
                            );
                        })}

                    <button
                        onClick={() => setPage(page + 1)}
                        disabled={!hasNext}
                        className={cn(
                            "p-2 rounded-lg border transition-colors",
                            hasNext
                                ? "border-gray-200 hover:bg-gray-50 text-gray-600"
                                : "border-gray-100 text-gray-300 cursor-not-allowed"
                        )}
                    >
                        <ChevronRight className="w-5 h-5" />
                    </button>
                </div>
            )}
        </div>
    );
}

/* ================================
   SKELETON LOADING
   ================================ */

export function ProductGridSkeleton() {
    return (
        <div className="space-y-4">
            {/* Top Bar Skeleton */}
            <div className="flex items-center justify-between pb-4 border-b">
                <div className="h-5 w-32 bg-gray-200 rounded animate-pulse" />
                <div className="flex gap-3">
                    <div className="h-10 w-28 bg-gray-200 rounded-xl animate-pulse" />
                    <div className="h-10 w-20 bg-gray-200 rounded-xl animate-pulse hidden sm:block" />
                </div>
            </div>

            {/* Grid Skeleton */}
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
                {Array.from({ length: 8 }).map((_, i) => (
                    <div key={i} className="space-y-3">
                        <div className="aspect-square bg-gray-200 rounded-2xl animate-pulse" />
                        <div className="space-y-2">
                            <div className="h-4 bg-gray-200 rounded animate-pulse" />
                            <div className="h-4 w-2/3 bg-gray-200 rounded animate-pulse" />
                            <div className="h-5 w-1/2 bg-gray-200 rounded animate-pulse" />
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
