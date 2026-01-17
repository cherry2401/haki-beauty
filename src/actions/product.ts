"use server";

import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";
import slugify from "slugify";

export async function createProduct(data: {
    name: string;
    sku: string;
    brand: string;
    category: string;
    description: string;
    ingredients: any[];
    usageSteps: any[];
    usageNote?: string;
    price: number;
    salePrice?: number | null;
    stock: number;
    status: string;
    images: string[];
}) {
    try {
        const session = await auth();
        // Strict Admin Check
        if (session?.user?.role !== "ADMIN") {
            return { error: "Unauthorized access" };
        }

        // Generate Slug
        let slug = slugify(data.name, { lower: true, strict: true, locale: "vi" });

        // Ensure slug uniqueness
        const existingProduct = await prisma.product.findUnique({
            where: { slug },
        });

        if (existingProduct) {
            slug = `${slug}-${Date.now()}`;
        }

        // Create Product
        const product = await prisma.product.create({
            data: {
                name: data.name,
                slug,
                sku: data.sku,
                brand: data.brand,
                category: data.category,
                description: data.description,

                // Pricing
                price: data.salePrice || data.price, // Current selling price
                originalPrice: data.salePrice ? data.price : null, // Original price if on sale

                stock: data.stock,
                status: data.status.toUpperCase(), // ACTIVE / DRAFT

                // JSON Fields (SQLite workaround)
                images: JSON.stringify(data.images),
                ingredients: JSON.stringify(data.ingredients),
                usageSteps: JSON.stringify(data.usageSteps),
                usageNote: data.usageNote,
            },
        });

        revalidatePath("/");
        revalidatePath("/admin/san-pham");

        return { success: true, productId: product.id };

    } catch (error) {
        console.error("Error creating product:", error);
        return { error: "Failed to create product" };
    }
}
