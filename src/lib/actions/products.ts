"use server";

import { revalidatePath } from "next/cache";
import fs from "fs/promises";
import path from "path";

/* ================================
   TYPES
   ================================ */

export interface Product {
    id: string;
    name: string;
    slug: string;
    sku: string;
    brand: string;
    category: string;
    price: number;
    salePrice: number | null;
    stock: number;
    status: "active" | "draft" | "out_of_stock";
    isFeatured: boolean;
    image: string;
    hoverImage?: string;
    rating?: number;
    reviewCount?: number;
    description?: string;
}

interface ProductsData {
    products: Product[];
    updatedAt: string;
}

/* ================================
   FILE PATH
   ================================ */

const DATA_DIR = path.join(process.cwd(), "data");
const PRODUCTS_FILE = path.join(DATA_DIR, "products.json");

/* ================================
   HELPER: Ensure data directory exists
   ================================ */

async function ensureDataDir() {
    try {
        await fs.access(DATA_DIR);
    } catch {
        await fs.mkdir(DATA_DIR, { recursive: true });
    }
}

/* ================================
   GET ALL PRODUCTS
   ================================ */

export async function getProducts(): Promise<Product[]> {
    try {
        await ensureDataDir();
        const data = await fs.readFile(PRODUCTS_FILE, "utf-8");
        const parsed: ProductsData = JSON.parse(data);
        return parsed.products || [];
    } catch (error) {
        console.log("[getProducts] Error or file not found, returning empty array");
        return [];
    }
}

/* ================================
   SEARCH PRODUCTS
   Live search with keyword matching
   ================================ */

export interface SearchProductResult {
    id: string;
    name: string;
    slug: string;
    brand: string;
    price: number;
    salePrice: number | null;
    image: string;
}

export async function searchProducts(keyword: string, limit: number = 5): Promise<SearchProductResult[]> {
    try {
        if (!keyword || keyword.trim().length < 2) {
            return [];
        }

        const allProducts = await getProducts();
        const searchTerm = keyword.toLowerCase().trim();

        // Normalize Vietnamese for better search
        const normalizeVietnamese = (str: string) => {
            return str
                .toLowerCase()
                .normalize("NFD")
                .replace(/[\u0300-\u036f]/g, "")
                .replace(/đ/g, "d")
                .replace(/Đ/g, "D");
        };

        const normalizedSearch = normalizeVietnamese(searchTerm);

        // Filter active products matching keyword
        const matches = allProducts
            .filter(p => p.status === "active")
            .filter(p => {
                const nameMatch = p.name.toLowerCase().includes(searchTerm) ||
                    normalizeVietnamese(p.name).includes(normalizedSearch);
                const brandMatch = p.brand.toLowerCase().includes(searchTerm) ||
                    normalizeVietnamese(p.brand).includes(normalizedSearch);
                return nameMatch || brandMatch;
            })
            .slice(0, limit)
            .map(p => ({
                id: p.id,
                name: p.name,
                slug: p.slug,
                brand: p.brand,
                price: p.price,
                salePrice: p.salePrice,
                image: p.image,
            }));

        return matches;
    } catch (error) {
        console.error("[searchProducts] Error:", error);
        return [];
    }
}

/* ================================
   FILTER PARAMS INTERFACE
   ================================ */

export interface FilterParams {
    category?: string;
    brand?: string; // comma-separated: "loreal,maybelline"
    minPrice?: number;
    maxPrice?: number;
    sort?: "price_asc" | "price_desc" | "newest" | "popular";
    page?: number;
    limit?: number;
}

export interface FilteredProductsResult {
    products: Product[];
    total: number;
    page: number;
    totalPages: number;
    hasNext: boolean;
    hasPrev: boolean;
}

/* ================================
   GET FILTERED PRODUCTS
   Supports filtering, sorting, pagination
   ================================ */

export async function getFilteredProducts(params: FilterParams): Promise<FilteredProductsResult> {
    try {
        let products = await getProducts();

        // Filter only active products
        products = products.filter(p => p.status === "active");

        // Filter by category (match both slug and name)
        if (params.category) {
            const categoryFilter = params.category.toLowerCase();
            products = products.filter(p => {
                const catName = p.category.toLowerCase();
                const catSlug = catName.replace(/\s+/g, "-");
                // Also create a slug without diacritics for Vietnamese
                const catSlugNoDiacritics = catName
                    .normalize("NFD")
                    .replace(/[\u0300-\u036f]/g, "")
                    .replace(/đ/g, "d")
                    .replace(/Đ/g, "D")
                    .replace(/\s+/g, "-");
                return catName === categoryFilter ||
                    catSlug === categoryFilter ||
                    catSlugNoDiacritics === categoryFilter;
            });
        }

        // Filter by brand (comma-separated)
        if (params.brand) {
            const brands = params.brand.toLowerCase().split(",").map(b => b.trim());
            products = products.filter(p =>
                brands.includes(p.brand.toLowerCase().replace(/\s+/g, "-")) ||
                brands.includes(p.brand.toLowerCase())
            );
        }

        // Filter by price range
        if (params.minPrice !== undefined) {
            products = products.filter(p => {
                const effectivePrice = p.salePrice ?? p.price;
                return effectivePrice >= params.minPrice!;
            });
        }

        if (params.maxPrice !== undefined) {
            products = products.filter(p => {
                const effectivePrice = p.salePrice ?? p.price;
                return effectivePrice <= params.maxPrice!;
            });
        }

        // Sort
        switch (params.sort) {
            case "price_asc":
                products.sort((a, b) => (a.salePrice ?? a.price) - (b.salePrice ?? b.price));
                break;
            case "price_desc":
                products.sort((a, b) => (b.salePrice ?? b.price) - (a.salePrice ?? a.price));
                break;
            case "newest":
                // Assume products are already sorted by newest in data
                break;
            case "popular":
                products.sort((a, b) => (b.rating ?? 0) - (a.rating ?? 0));
                break;
            default:
                // Default: featured first, then by rating
                products.sort((a, b) => {
                    if (a.isFeatured && !b.isFeatured) return -1;
                    if (!a.isFeatured && b.isFeatured) return 1;
                    return (b.rating ?? 0) - (a.rating ?? 0);
                });
        }

        // Pagination
        const total = products.length;
        const page = params.page ?? 1;
        const limit = params.limit ?? 12;
        const totalPages = Math.ceil(total / limit);
        const startIndex = (page - 1) * limit;
        const paginatedProducts = products.slice(startIndex, startIndex + limit);

        return {
            products: paginatedProducts,
            total,
            page,
            totalPages,
            hasNext: page < totalPages,
            hasPrev: page > 1,
        };
    } catch (error) {
        console.error("[getFilteredProducts] Error:", error);
        return {
            products: [],
            total: 0,
            page: 1,
            totalPages: 0,
            hasNext: false,
            hasPrev: false,
        };
    }
}

/* ================================
   GET FEATURED PRODUCTS
   Returns products with isFeatured = true or top rated
   ================================ */

export async function getFeaturedProducts(limit: number = 8): Promise<Product[]> {
    try {
        const allProducts = await getProducts();

        // Filter active products
        const activeProducts = allProducts.filter(p => p.status === "active");

        // Prioritize featured products, then sort by rating
        const sorted = activeProducts.sort((a, b) => {
            // Featured products first
            if (a.isFeatured && !b.isFeatured) return -1;
            if (!a.isFeatured && b.isFeatured) return 1;
            // Then by rating
            return (b.rating || 0) - (a.rating || 0);
        });

        return sorted.slice(0, limit);
    } catch (error) {
        console.error("[getFeaturedProducts] Error:", error);
        return [];
    }
}

/* ================================
   GET PROMOTIONAL PRODUCTS
   Returns products with salePrice (on sale)
   ================================ */

export async function getPromotionalProducts(limit: number = 8): Promise<Product[]> {
    try {
        const allProducts = await getProducts();

        // Filter products with salePrice and active
        const promoProducts = allProducts.filter(
            p => p.status === "active" && p.salePrice !== null && p.salePrice < p.price
        );

        // Sort by discount percentage (highest first)
        const sorted = promoProducts.sort((a, b) => {
            const discountA = a.salePrice ? ((a.price - a.salePrice) / a.price) * 100 : 0;
            const discountB = b.salePrice ? ((b.price - b.salePrice) / b.price) * 100 : 0;
            return discountB - discountA;
        });

        return sorted.slice(0, limit);
    } catch (error) {
        console.error("[getPromotionalProducts] Error:", error);
        return [];
    }
}

/* ================================
   GET PRODUCT BY SLUG
   ================================ */

export async function getProductBySlug(slug: string): Promise<Product | null> {
    try {
        const allProducts = await getProducts();
        return allProducts.find(p => p.slug === slug) || null;
    } catch (error) {
        console.error("[getProductBySlug] Error:", error);
        return null;
    }
}

/* ================================
   SAVE PRODUCT
   ================================ */

export async function saveProduct(
    product: Omit<Product, "id"> & { id?: string }
): Promise<{ success: boolean; message: string; product?: Product }> {
    try {
        await ensureDataDir();
        const allProducts = await getProducts();

        let updatedProducts: Product[];
        let savedProduct: Product;

        if (product.id) {
            // Update existing
            const index = allProducts.findIndex(p => p.id === product.id);
            if (index === -1) {
                return { success: false, message: "Không tìm thấy sản phẩm" };
            }
            savedProduct = { ...allProducts[index], ...product } as Product;
            updatedProducts = [...allProducts];
            updatedProducts[index] = savedProduct;
        } else {
            // Create new
            savedProduct = {
                ...product,
                id: `product-${Date.now()}`,
            } as Product;
            updatedProducts = [...allProducts, savedProduct];
        }

        const data: ProductsData = {
            products: updatedProducts,
            updatedAt: new Date().toISOString(),
        };

        await fs.writeFile(PRODUCTS_FILE, JSON.stringify(data, null, 2), "utf-8");
        revalidatePath("/");
        revalidatePath("/admin/san-pham");

        return { success: true, message: "Đã lưu sản phẩm!", product: savedProduct };
    } catch (error) {
        console.error("[saveProduct] Error:", error);
        return { success: false, message: "Lỗi khi lưu sản phẩm" };
    }
}

/* ================================
   GET PRODUCTS BY IDS
   ================================ */

export async function getProductByIds(ids: string[]): Promise<Product[]> {
    try {
        const allProducts = await getProducts();
        return allProducts.filter((p) => ids.includes(p.id));
    } catch (error) {
        console.error("[getProductByIds] Error:", error);
        return [];
    }
}

/* ================================
   DELETE PRODUCT
   ================================ */

export async function deleteProduct(
    id: string
): Promise<{ success: boolean; message: string }> {
    try {
        await ensureDataDir();
        const allProducts = await getProducts();

        const updatedProducts = allProducts.filter(p => p.id !== id);

        if (updatedProducts.length === allProducts.length) {
            return { success: false, message: "Không tìm thấy sản phẩm" };
        }

        const data: ProductsData = {
            products: updatedProducts,
            updatedAt: new Date().toISOString(),
        };

        await fs.writeFile(PRODUCTS_FILE, JSON.stringify(data, null, 2), "utf-8");
        revalidatePath("/");
        revalidatePath("/admin/san-pham");

        return { success: true, message: "Đã xóa sản phẩm!" };
    } catch (error) {
        console.error("[deleteProduct] Error:", error);
        return { success: false, message: "Lỗi khi xóa sản phẩm" };
    }
}
