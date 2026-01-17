"use server";

import { revalidatePath } from "next/cache";
import fs from "fs/promises";
import path from "path";

/* ================================
   TYPES
   ================================ */

export interface BlockConfig {
    id: string;
    type: string;
    props?: Record<string, any>;
}

/* ================================
   DEFAULT BLOCKS (Fallback when no saved config)
   ================================ */

const defaultBlocks: BlockConfig[] = [
    {
        id: "hero-1",
        type: "HERO_BANNER",
        props: {},
    },
    {
        id: "features-1",
        type: "SERVICE_FEATURES",
        props: {},
    },
    {
        id: "featured-products-1",
        type: "FEATURED_PRODUCTS",
        props: {
            title: "Nổi bật nhất",
            subtitle: "Sản phẩm",
            viewAllLink: "/san-pham",
        },
    },
    {
        id: "brands-1",
        type: "BRAND_CAROUSEL",
        props: {},
    },
    {
        id: "promo-1",
        type: "PROMO_BANNER",
        props: {},
    },
    {
        id: "promotional-1",
        type: "PROMOTIONAL_PRODUCTS",
        props: {},
    },
    {
        id: "categories-1",
        type: "CATEGORY_GRID",
        props: {
            title: "Khám phá theo nhu cầu",
            subtitle: "Danh mục",
        },
    },
];

/* ================================
   FILE PATH
   ================================ */

const DATA_DIR = path.join(process.cwd(), "data");
const CONFIG_FILE = path.join(DATA_DIR, "storefront.json");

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
   GET PAGE CONFIG
   Returns saved blocks or default blocks
   ================================ */

export async function getPageConfig(): Promise<BlockConfig[]> {
    try {
        await ensureDataDir();
        const data = await fs.readFile(CONFIG_FILE, "utf-8");
        const parsed = JSON.parse(data);

        // Return saved blocks if valid, otherwise defaults
        if (Array.isArray(parsed.blocks) && parsed.blocks.length > 0) {
            return parsed.blocks;
        }
        return defaultBlocks;
    } catch (error) {
        // File doesn't exist or invalid - return defaults
        console.log("[getPageConfig] Using default blocks");
        return defaultBlocks;
    }
}

/* ================================
   SAVE PAGE CONFIG
   Saves blocks to JSON file and revalidates homepage
   ================================ */

export async function savePageConfig(
    blocks: BlockConfig[]
): Promise<{ success: boolean; message: string }> {
    try {
        await ensureDataDir();

        const config = {
            blocks,
            updatedAt: new Date().toISOString(),
        };

        await fs.writeFile(CONFIG_FILE, JSON.stringify(config, null, 2), "utf-8");

        // ⚠️ CRITICAL: Revalidate homepage to show new layout immediately
        revalidatePath("/");

        console.log("[savePageConfig] Saved", blocks.length, "blocks");
        return { success: true, message: "Đã lưu cấu hình trang chủ!" };
    } catch (error) {
        console.error("[savePageConfig] Error:", error);
        return { success: false, message: "Lỗi khi lưu cấu hình" };
    }
}

/* ================================
   RESET TO DEFAULT
   ================================ */

export async function resetPageConfig(): Promise<{ success: boolean; message: string }> {
    try {
        await ensureDataDir();

        const config = {
            blocks: defaultBlocks,
            updatedAt: new Date().toISOString(),
        };

        await fs.writeFile(CONFIG_FILE, JSON.stringify(config, null, 2), "utf-8");
        revalidatePath("/");

        return { success: true, message: "Đã khôi phục cấu hình mặc định!" };
    } catch (error) {
        console.error("[resetPageConfig] Error:", error);
        return { success: false, message: "Lỗi khi khôi phục cấu hình" };
    }
}
