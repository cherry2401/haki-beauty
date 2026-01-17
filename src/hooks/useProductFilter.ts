"use client";

import { useCallback, useMemo, useRef, useEffect } from "react";
import { useRouter, useSearchParams, usePathname } from "next/navigation";

/* ================================
   PRODUCT FILTER HOOK
   Manages URL-based filtering with debounce
   ================================ */

interface FilterValues {
    category?: string;
    brand?: string;
    minPrice?: number;
    maxPrice?: number;
    sort?: string;
    page?: number;
}

export function useProductFilter() {
    const router = useRouter();
    const pathname = usePathname();
    const searchParams = useSearchParams();

    // Debounce timer ref
    const debounceTimer = useRef<NodeJS.Timeout | null>(null);

    // Parse current filter values from URL
    const filters = useMemo((): FilterValues => ({
        category: searchParams.get("category") || undefined,
        brand: searchParams.get("brand") || undefined,
        minPrice: searchParams.get("minPrice") ? Number(searchParams.get("minPrice")) : undefined,
        maxPrice: searchParams.get("maxPrice") ? Number(searchParams.get("maxPrice")) : undefined,
        sort: searchParams.get("sort") || undefined,
        page: searchParams.get("page") ? Number(searchParams.get("page")) : 1,
    }), [searchParams]);

    // Build URL with new params
    const buildUrl = useCallback((updates: Record<string, string | number | undefined | null>) => {
        const params = new URLSearchParams(searchParams.toString());

        Object.entries(updates).forEach(([key, value]) => {
            if (value === undefined || value === null || value === "") {
                params.delete(key);
            } else {
                params.set(key, String(value));
            }
        });

        // Reset to page 1 when filters change (except when changing page itself)
        if (!("page" in updates)) {
            params.delete("page");
        }

        const queryString = params.toString();
        return queryString ? `${pathname}?${queryString}` : pathname;
    }, [pathname, searchParams]);

    // Set filter immediately (for clicks, selects)
    const setFilter = useCallback((key: string, value: string | number | undefined | null) => {
        const url = buildUrl({ [key]: value });
        router.push(url, { scroll: false });
    }, [buildUrl, router]);

    // Set multiple filters at once
    const setFilters = useCallback((updates: Record<string, string | number | undefined | null>) => {
        const url = buildUrl(updates);
        router.push(url, { scroll: false });
    }, [buildUrl, router]);

    // Debounced filter (for sliders, typing)
    const setFilterDebounced = useCallback((key: string, value: string | number | undefined | null, delay: number = 500) => {
        if (debounceTimer.current) {
            clearTimeout(debounceTimer.current);
        }

        debounceTimer.current = setTimeout(() => {
            const url = buildUrl({ [key]: value });
            router.push(url, { scroll: false });
        }, delay);
    }, [buildUrl, router]);

    // Set price range with debounce
    const setPriceRange = useCallback((minPrice: number | undefined, maxPrice: number | undefined, delay: number = 500) => {
        if (debounceTimer.current) {
            clearTimeout(debounceTimer.current);
        }

        debounceTimer.current = setTimeout(() => {
            const url = buildUrl({ minPrice, maxPrice });
            router.push(url, { scroll: false });
        }, delay);
    }, [buildUrl, router]);

    // Toggle brand (add/remove from comma-separated list)
    const toggleBrand = useCallback((brandSlug: string) => {
        const currentBrands = filters.brand ? filters.brand.split(",") : [];

        let newBrands: string[];
        if (currentBrands.includes(brandSlug)) {
            newBrands = currentBrands.filter(b => b !== brandSlug);
        } else {
            newBrands = [...currentBrands, brandSlug];
        }

        const value = newBrands.length > 0 ? newBrands.join(",") : undefined;
        setFilter("brand", value);
    }, [filters.brand, setFilter]);

    // Check if a brand is selected
    const isBrandSelected = useCallback((brandSlug: string) => {
        if (!filters.brand) return false;
        return filters.brand.split(",").includes(brandSlug);
    }, [filters.brand]);

    // Reset all filters
    const resetFilters = useCallback(() => {
        router.push(pathname, { scroll: false });
    }, [pathname, router]);

    // Set page
    const setPage = useCallback((page: number) => {
        setFilter("page", page > 1 ? page : undefined);
    }, [setFilter]);

    // Cleanup debounce on unmount
    useEffect(() => {
        return () => {
            if (debounceTimer.current) {
                clearTimeout(debounceTimer.current);
            }
        };
    }, []);

    return {
        filters,
        setFilter,
        setFilters,
        setFilterDebounced,
        setPriceRange,
        toggleBrand,
        isBrandSelected,
        resetFilters,
        setPage,
    };
}
