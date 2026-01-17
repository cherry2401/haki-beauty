"use server";

import { revalidatePath } from "next/cache";
import fs from "fs/promises";
import path from "path";

/* ================================
   TYPES
   ================================ */

export interface Brand {
    id: string;
    name: string;
    slug: string;
    logo: string;
    description?: string;
    isActive: boolean;
    order: number;
}

interface BrandsData {
    brands: Brand[];
    updatedAt: string;
}

/* ================================
   FILE PATH
   ================================ */

const DATA_DIR = path.join(process.cwd(), "data");
const BRANDS_FILE = path.join(DATA_DIR, "brands.json");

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
   GET ALL BRANDS
   ================================ */

export async function getBrands(): Promise<Brand[]> {
    try {
        await ensureDataDir();
        const data = await fs.readFile(BRANDS_FILE, "utf-8");
        const parsed: BrandsData = JSON.parse(data);
        return (parsed.brands || []).filter(b => b.isActive).sort((a, b) => a.order - b.order);
    } catch (error) {
        console.log("[getBrands] Error or file not found, returning empty array");
        return [];
    }
}

/* ================================
   GET ALL BRANDS (Including inactive - for admin)
   ================================ */

export async function getAllBrands(): Promise<Brand[]> {
    try {
        await ensureDataDir();
        const data = await fs.readFile(BRANDS_FILE, "utf-8");
        const parsed: BrandsData = JSON.parse(data);
        return (parsed.brands || []).sort((a, b) => a.order - b.order);
    } catch (error) {
        console.log("[getAllBrands] Error or file not found, returning empty array");
        return [];
    }
}

/* ================================
   SAVE BRAND
   ================================ */

export async function saveBrand(
    brand: Omit<Brand, "id"> & { id?: string }
): Promise<{ success: boolean; message: string; brand?: Brand }> {
    try {
        await ensureDataDir();

        let data: BrandsData;
        try {
            const fileContent = await fs.readFile(BRANDS_FILE, "utf-8");
            data = JSON.parse(fileContent);
        } catch {
            data = { brands: [], updatedAt: new Date().toISOString() };
        }

        let savedBrand: Brand;

        if (brand.id) {
            // Update existing
            const index = data.brands.findIndex(b => b.id === brand.id);
            if (index === -1) {
                return { success: false, message: "Không tìm thấy thương hiệu" };
            }
            savedBrand = { ...data.brands[index], ...brand } as Brand;
            data.brands[index] = savedBrand;
        } else {
            // Create new
            const maxOrder = data.brands.reduce((max, b) => Math.max(max, b.order), 0);
            savedBrand = {
                ...brand,
                id: `brand-${Date.now()}`,
                order: brand.order || maxOrder + 1,
            } as Brand;
            data.brands.push(savedBrand);
        }

        data.updatedAt = new Date().toISOString();

        await fs.writeFile(BRANDS_FILE, JSON.stringify(data, null, 2), "utf-8");
        revalidatePath("/");
        revalidatePath("/admin/thuong-hieu");
        revalidatePath("/san-pham");

        return { success: true, message: "Đã lưu thương hiệu!", brand: savedBrand };
    } catch (error) {
        console.error("[saveBrand] Error:", error);
        return { success: false, message: "Lỗi khi lưu thương hiệu" };
    }
}

/* ================================
   DELETE BRAND
   ================================ */

export async function deleteBrand(
    id: string
): Promise<{ success: boolean; message: string }> {
    try {
        await ensureDataDir();

        const fileContent = await fs.readFile(BRANDS_FILE, "utf-8");
        const data: BrandsData = JSON.parse(fileContent);

        const updatedBrands = data.brands.filter(b => b.id !== id);

        if (updatedBrands.length === data.brands.length) {
            return { success: false, message: "Không tìm thấy thương hiệu" };
        }

        data.brands = updatedBrands;
        data.updatedAt = new Date().toISOString();

        await fs.writeFile(BRANDS_FILE, JSON.stringify(data, null, 2), "utf-8");
        revalidatePath("/");
        revalidatePath("/admin/thuong-hieu");
        revalidatePath("/san-pham");

        return { success: true, message: "Đã xóa thương hiệu!" };
    } catch (error) {
        console.error("[deleteBrand] Error:", error);
        return { success: false, message: "Lỗi khi xóa thương hiệu" };
    }
}
