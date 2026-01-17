"use server";

import { revalidatePath } from "next/cache";
import fs from "fs/promises";
import path from "path";
import { getProducts } from "./products";

/* ================================
   TYPES
   ================================ */

export interface Category {
    id: string;
    name: string;
    slug: string;
    image: string;
    icon: string;
    description?: string;
    isActive: boolean;
    order: number;
}

export interface CategoryWithCount extends Category {
    productCount: number;
}

interface CategoriesData {
    categories: Category[];
    updatedAt: string;
}

/* ================================
   FILE PATH
   ================================ */

const DATA_DIR = path.join(process.cwd(), "data");
const CATEGORIES_FILE = path.join(DATA_DIR, "categories.json");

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
   GET ALL CATEGORIES
   ================================ */

export async function getCategories(): Promise<Category[]> {
    try {
        await ensureDataDir();
        const data = await fs.readFile(CATEGORIES_FILE, "utf-8");
        const parsed: CategoriesData = JSON.parse(data);
        return (parsed.categories || []).filter(c => c.isActive).sort((a, b) => a.order - b.order);
    } catch (error) {
        console.log("[getCategories] Error or file not found, returning empty array");
        return [];
    }
}

/* ================================
   GET ALL CATEGORIES (INCLUDING INACTIVE)
   For admin management
   ================================ */

export async function getAllCategories(): Promise<Category[]> {
    try {
        await ensureDataDir();
        const data = await fs.readFile(CATEGORIES_FILE, "utf-8");
        const parsed: CategoriesData = JSON.parse(data);
        return (parsed.categories || []).sort((a, b) => a.order - b.order);
    } catch (error) {
        console.log("[getAllCategories] Error or file not found, returning empty array");
        return [];
    }
}

/* ================================
   GET CATEGORIES WITH PRODUCT COUNT
   ================================ */

export async function getCategoriesWithCount(): Promise<CategoryWithCount[]> {
    try {
        const categories = await getCategories();
        const products = await getProducts();

        // Count products per category
        return categories.map(cat => {
            const count = products.filter(p =>
                p.category.toLowerCase() === cat.name.toLowerCase() &&
                p.status === "active"
            ).length;

            return {
                ...cat,
                productCount: count,
            };
        });
    } catch (error) {
        console.error("[getCategoriesWithCount] Error:", error);
        return [];
    }
}

/* ================================
   SAVE CATEGORY
   ================================ */

export async function saveCategory(
    category: Omit<Category, "id"> & { id?: string }
): Promise<{ success: boolean; message: string; category?: Category }> {
    try {
        await ensureDataDir();

        let data: CategoriesData;
        try {
            const fileContent = await fs.readFile(CATEGORIES_FILE, "utf-8");
            data = JSON.parse(fileContent);
        } catch {
            data = { categories: [], updatedAt: new Date().toISOString() };
        }

        let savedCategory: Category;

        if (category.id) {
            // Update existing
            const index = data.categories.findIndex(c => c.id === category.id);
            if (index === -1) {
                return { success: false, message: "Không tìm thấy danh mục" };
            }
            savedCategory = { ...data.categories[index], ...category } as Category;
            data.categories[index] = savedCategory;
        } else {
            // Create new
            savedCategory = {
                ...category,
                id: `cat-${Date.now()}`,
            } as Category;
            data.categories.push(savedCategory);
        }

        data.updatedAt = new Date().toISOString();

        await fs.writeFile(CATEGORIES_FILE, JSON.stringify(data, null, 2), "utf-8");
        revalidatePath("/");
        revalidatePath("/admin/danh-muc");
        revalidatePath("/san-pham");

        return { success: true, message: "Đã lưu danh mục!", category: savedCategory };
    } catch (error) {
        console.error("[saveCategory] Error:", error);
        return { success: false, message: "Lỗi khi lưu danh mục" };
    }
}

/* ================================
   DELETE CATEGORY
   ================================ */

export async function deleteCategory(
    id: string
): Promise<{ success: boolean; message: string }> {
    try {
        await ensureDataDir();

        const fileContent = await fs.readFile(CATEGORIES_FILE, "utf-8");
        const data: CategoriesData = JSON.parse(fileContent);

        const updatedCategories = data.categories.filter(c => c.id !== id);

        if (updatedCategories.length === data.categories.length) {
            return { success: false, message: "Không tìm thấy danh mục" };
        }

        data.categories = updatedCategories;
        data.updatedAt = new Date().toISOString();

        await fs.writeFile(CATEGORIES_FILE, JSON.stringify(data, null, 2), "utf-8");
        revalidatePath("/");
        revalidatePath("/admin/danh-muc");
        revalidatePath("/san-pham");

        return { success: true, message: "Đã xóa danh mục!" };
    } catch (error) {
        console.error("[deleteCategory] Error:", error);
        return { success: false, message: "Lỗi khi xóa danh mục" };
    }
}
