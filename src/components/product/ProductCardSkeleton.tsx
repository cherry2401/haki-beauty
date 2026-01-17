"use client";

import { cn } from "@/lib/cn";

interface ProductCardSkeletonProps {
    className?: string;
}

/**
 * Skeleton loader for ProductCard
 * Used during data fetching to maintain layout stability
 */
export default function ProductCardSkeleton({ className }: ProductCardSkeletonProps) {
    return (
        <div className={cn("animate-pulse", className)}>
            {/* Image skeleton */}
            <div className="aspect-[3/4] rounded-2xl bg-[var(--color-warm-gray)]" />

            {/* Content skeleton */}
            <div className="mt-4 space-y-3">
                {/* Brand */}
                <div className="h-3 w-16 rounded-full bg-[var(--color-warm-gray)]" />

                {/* Product name - 2 lines */}
                <div className="space-y-2">
                    <div className="h-4 w-full rounded-full bg-[var(--color-warm-gray)]" />
                    <div className="h-4 w-3/4 rounded-full bg-[var(--color-warm-gray)]" />
                </div>

                {/* Rating */}
                <div className="flex gap-1">
                    {[1, 2, 3, 4, 5].map((i) => (
                        <div
                            key={i}
                            className="h-3.5 w-3.5 rounded bg-[var(--color-warm-gray)]"
                        />
                    ))}
                    <div className="ml-1 h-3.5 w-8 rounded-full bg-[var(--color-warm-gray)]" />
                </div>

                {/* Price */}
                <div className="flex gap-2 pt-1">
                    <div className="h-5 w-24 rounded-full bg-[var(--color-warm-gray)]" />
                    <div className="h-4 w-16 rounded-full bg-[var(--color-soft-gray)]" />
                </div>
            </div>
        </div>
    );
}
