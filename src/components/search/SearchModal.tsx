"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { Search, X, Loader2, Clock, TrendingUp, ArrowRight } from "lucide-react";
import { cn } from "@/lib/cn";
import { searchProducts, SearchProductResult } from "@/lib/actions/products";

/* ================================
   SEARCH RESULT INTERFACE
   ================================ */

interface SearchResult {
    id: string;
    type: "product" | "blog" | "category";
    title: string;
    subtitle?: string;
    image?: string;
    price?: number;
    salePrice?: number | null;
    url: string;
}

const popularSearches = ["Serum Vitamin C", "Kem chống nắng", "Son môi", "Tẩy trang", "Retinol"];

/* ================================
   SEARCH MODAL COMPONENT
   ================================ */

interface SearchModalProps {
    isOpen: boolean;
    onClose: () => void;
}

export default function SearchModal({ isOpen, onClose }: SearchModalProps) {
    const [query, setQuery] = useState("");
    const [results, setResults] = useState<SearchResult[]>([]);
    const [isLoading, setIsLoading] = useState(false);
    const [selectedIndex, setSelectedIndex] = useState(-1);
    const [recentSearches, setRecentSearches] = useState<string[]>([]);
    const inputRef = useRef<HTMLInputElement>(null);
    const resultsRef = useRef<HTMLDivElement>(null);

    // Load recent searches from localStorage
    useEffect(() => {
        const saved = localStorage.getItem("haki_recent_searches");
        if (saved) {
            setRecentSearches(JSON.parse(saved));
        }
    }, []);

    // Focus input when modal opens
    useEffect(() => {
        if (isOpen) {
            setTimeout(() => inputRef.current?.focus(), 100);
        } else {
            setQuery("");
            setResults([]);
            setSelectedIndex(-1);
        }
    }, [isOpen]);

    // Search logic - calls server action
    const performSearch = useCallback(async (searchQuery: string) => {
        if (!searchQuery.trim() || searchQuery.trim().length < 2) {
            setResults([]);
            return;
        }

        setIsLoading(true);

        try {
            const productResults = await searchProducts(searchQuery, 5);

            // Transform to SearchResult format
            const formattedResults: SearchResult[] = productResults.map((p: SearchProductResult) => ({
                id: p.id,
                type: "product" as const,
                title: p.name,
                subtitle: p.brand,
                image: p.image,
                price: p.price,
                salePrice: p.salePrice,
                url: `/san-pham/${p.slug}`,
            }));

            setResults(formattedResults);
        } catch (error) {
            console.error("Search error:", error);
            setResults([]);
        } finally {
            setIsLoading(false);
        }
    }, []);

    // Debounced search (200ms)
    useEffect(() => {
        const timer = setTimeout(() => {
            performSearch(query);
        }, 200);
        return () => clearTimeout(timer);
    }, [query, performSearch]);

    // Keyboard navigation
    const handleKeyDown = (e: React.KeyboardEvent) => {
        if (e.key === "ArrowDown") {
            e.preventDefault();
            setSelectedIndex((prev) => Math.min(prev + 1, results.length - 1));
        } else if (e.key === "ArrowUp") {
            e.preventDefault();
            setSelectedIndex((prev) => Math.max(prev - 1, -1));
        } else if (e.key === "Enter" && selectedIndex >= 0 && results[selectedIndex]) {
            handleResultClick(results[selectedIndex]);
        } else if (e.key === "Escape") {
            onClose();
        }
    };

    // Handle result click
    const handleResultClick = (result: SearchResult) => {
        // Save to recent searches
        const updated = [query, ...recentSearches.filter((s) => s !== query)].slice(0, 5);
        setRecentSearches(updated);
        localStorage.setItem("haki_recent_searches", JSON.stringify(updated));
        onClose();
    };

    // Handle popular search click
    const handlePopularClick = (term: string) => {
        setQuery(term);
        inputRef.current?.focus();
    };

    const formatPrice = (price: number) => {
        return new Intl.NumberFormat("vi-VN").format(price) + "đ";
    };

    const renderPrice = (result: SearchResult) => {
        if (result.salePrice && result.salePrice < (result.price || 0)) {
            return (
                <>
                    <span className="text-[var(--color-rose)] font-semibold">{formatPrice(result.salePrice)}</span>
                    <span className="text-xs text-gray-400 line-through ml-1">{formatPrice(result.price || 0)}</span>
                </>
            );
        }
        return <span className="text-[var(--color-charcoal)] font-medium">{formatPrice(result.price || 0)}</span>;
    };

    return (
        <AnimatePresence>
            {isOpen && (
                <>
                    {/* Backdrop */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={onClose}
                        className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50"
                    />

                    {/* Modal */}
                    <motion.div
                        initial={{ opacity: 0, y: -20, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: -20, scale: 0.95 }}
                        transition={{ type: "spring", damping: 25, stiffness: 300 }}
                        className="fixed top-4 sm:top-[10%] left-4 right-4 sm:left-1/2 sm:-translate-x-1/2 sm:w-full sm:max-w-2xl z-50"
                    >
                        <div className="bg-white rounded-2xl shadow-2xl overflow-hidden">
                            {/* Search Input */}
                            <div className="flex items-center gap-3 p-4 border-b border-[var(--color-warm-gray)]">
                                <Search className="h-5 w-5 text-[var(--color-stone)]" />
                                <input
                                    ref={inputRef}
                                    type="text"
                                    value={query}
                                    onChange={(e) => setQuery(e.target.value)}
                                    onKeyDown={handleKeyDown}
                                    placeholder="Tìm kiếm sản phẩm, bài viết..."
                                    className="flex-1 text-lg outline-none placeholder:text-[var(--color-stone)]"
                                />
                                {isLoading && <Loader2 className="h-5 w-5 text-[var(--color-sage)] animate-spin" />}
                                <button
                                    onClick={onClose}
                                    className="p-1.5 rounded-full hover:bg-[var(--color-soft-gray)] transition-colors"
                                >
                                    <X className="h-5 w-5 text-[var(--color-stone)]" />
                                </button>
                            </div>

                            {/* Content */}
                            <div ref={resultsRef} className="max-h-[60vh] overflow-y-auto">
                                {/* No query - show suggestions */}
                                {!query && (
                                    <div className="p-4 space-y-6">
                                        {/* Recent Searches */}
                                        {recentSearches.length > 0 && (
                                            <div>
                                                <h3 className="flex items-center gap-2 text-sm font-medium text-[var(--color-stone)] mb-3">
                                                    <Clock className="h-4 w-4" />
                                                    Tìm kiếm gần đây
                                                </h3>
                                                <div className="flex flex-wrap gap-2">
                                                    {recentSearches.map((term) => (
                                                        <button
                                                            key={term}
                                                            onClick={() => handlePopularClick(term)}
                                                            className="px-3 py-1.5 rounded-full bg-[var(--color-soft-gray)] text-sm text-[var(--color-charcoal)] hover:bg-[var(--color-warm-gray)] transition-colors"
                                                        >
                                                            {term}
                                                        </button>
                                                    ))}
                                                </div>
                                            </div>
                                        )}

                                        {/* Popular Searches */}
                                        <div>
                                            <h3 className="flex items-center gap-2 text-sm font-medium text-[var(--color-stone)] mb-3">
                                                <TrendingUp className="h-4 w-4" />
                                                Tìm kiếm phổ biến
                                            </h3>
                                            <div className="flex flex-wrap gap-2">
                                                {popularSearches.map((term) => (
                                                    <button
                                                        key={term}
                                                        onClick={() => handlePopularClick(term)}
                                                        className="px-3 py-1.5 rounded-full border border-[var(--color-warm-gray)] text-sm text-[var(--color-charcoal)] hover:bg-[var(--color-soft-gray)] transition-colors"
                                                    >
                                                        {term}
                                                    </button>
                                                ))}
                                            </div>
                                        </div>
                                    </div>
                                )}

                                {/* Search Results */}
                                {query && results.length > 0 && (
                                    <div className="py-2">
                                        {results.map((result, index) => (
                                            <Link
                                                key={result.id}
                                                href={result.url}
                                                onClick={() => handleResultClick(result)}
                                                className={cn(
                                                    "flex items-center gap-4 px-4 py-3 transition-colors",
                                                    selectedIndex === index ? "bg-[var(--color-soft-gray)]" : "hover:bg-[var(--color-soft-gray)]"
                                                )}
                                            >
                                                {result.type === "product" && result.image && (
                                                    <div className="relative w-12 h-12 rounded-lg overflow-hidden bg-[var(--color-soft-gray)] flex-shrink-0">
                                                        <Image
                                                            src={result.image}
                                                            alt={result.title}
                                                            fill
                                                            className="object-cover"
                                                            sizes="48px"
                                                        />
                                                    </div>
                                                )}
                                                {result.type === "blog" && (
                                                    <div className="w-12 h-12 rounded-lg bg-[var(--color-sage)]/10 flex items-center justify-center flex-shrink-0">
                                                        <span className="text-2xl">📝</span>
                                                    </div>
                                                )}
                                                <div className="flex-1 min-w-0">
                                                    <p className="font-medium text-[var(--color-charcoal)] truncate">{result.title}</p>
                                                    <p className="text-sm text-[var(--color-stone)]">
                                                        {result.type === "product" && result.price
                                                            ? renderPrice(result)
                                                            : result.subtitle}
                                                    </p>
                                                </div>
                                                <ArrowRight className="h-4 w-4 text-[var(--color-stone)]" />
                                            </Link>
                                        ))}
                                    </div>
                                )}

                                {/* No Results */}
                                {query && !isLoading && results.length === 0 && (
                                    <div className="p-8 text-center">
                                        <p className="text-[var(--color-stone)]">
                                            Không tìm thấy kết quả cho "{query}"
                                        </p>
                                        <Link
                                            href="/san-pham"
                                            onClick={onClose}
                                            className="mt-4 inline-flex items-center gap-2 text-[var(--color-sage)] font-medium"
                                        >
                                            Xem tất cả sản phẩm
                                            <ArrowRight className="h-4 w-4" />
                                        </Link>
                                    </div>
                                )}
                            </div>

                            {/* Footer */}
                            <div className="px-4 py-2 border-t border-[var(--color-warm-gray)] bg-[var(--color-soft-gray)] text-xs text-[var(--color-stone)] flex items-center justify-between">
                                <span>Nhấn <kbd className="px-1.5 py-0.5 bg-white rounded border">↵</kbd> để chọn</span>
                                <span><kbd className="px-1.5 py-0.5 bg-white rounded border">ESC</kbd> để đóng</span>
                            </div>
                        </div>
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    );
}
